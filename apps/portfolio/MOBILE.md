# Mobile audit — the redesign at `/preview`

Measured 2026-08-14 in Chrome (device emulation, `mobile` + `touch`) at **390×844
@2x** and **360×780@2x**, branch `portfolio-redesign`. Every number below is a
live `getBoundingClientRect()` / `getComputedStyle()` reading, not an estimate.

The conclusion up front: **there is no mobile design.** There is a desktop design
that has been allowed to reflow, plus five breakpoint blocks totalling ~40 lines
across eight sections. Two of those five blocks never execute at all. The rest of
this document separates the *systemic* causes (§1) from the *per-section* damage
(§3), because roughly two thirds of the visible symptoms come from five root
causes and fixing those changes the whole page at once.

---

## 1. Five systemic causes

### 1.1 The type scale collapses at the clamp floor — this is the "eyebrows look like body text" complaint

Every size token is `clamp(min, N·cqw, max)`. On a 390px screen the `cqw` term is
tiny, so **every token sits on its own `min`**. The mins were each chosen for
legibility in isolation, never as a set, so they do not preserve the scale:

| token | mobile | desktop max | % of max retained |
|---|---|---|---|
| `--size-hero` | 36px | 98px | 37% |
| `--size-display` | 27px | 70px | 39% |
| `--size-feature` | 20px | 42px | 48% |
| `--size-statement` | 17px | 30px | 57% |
| `--size-lead` | 15px | 21px | 71% |
| `--size-body` | 14px | 16.5px | **85%** |
| `--size-meta` | 11.5px | 14px | **82%** |
| `--size-label` | 10px | 11.5px | **87%** |

The display end shrinks to ~37%; the label end only to ~87%. Net effect:

- desktop `hero : body` = 98 / 16.5 = **5.9×**
- mobile `hero : body` = 36 / 14 = **2.6×**

The scale is compressed **2.3×**. Worth being precise about *where*: the
`label : body` ratio is 0.71 on mobile against 0.70 on desktop — proportionally
unchanged. So the eyebrows are not too large relative to body text. Two other
things produce the reported symptom:

1. **The loud end has no authority left.** With nothing on the page above 36px,
   there is no voice for a 10px eyebrow to feel quiet *against*. Hierarchy is
   comparative; flatten the top and the bottom rises to meet it.
2. **Optical weight, not point size.** 10px mono, uppercase, at
   `letter-spacing: 0.18em` occupies more horizontal space and more visual
   attention than 14px sans body text. Tracking is a display-scale device
   applied at caption scale.

Absolute size compounds it: label 10 → meta 11.5 → body 14 leaves the whole
small end inside 4px, so nothing there is distinguishable at a glance.

**The mechanism.** `clamp(min, N·cqw, max)` has no intercept term, so it is a
line through the origin — you can pick the desktop value or the mobile value,
never both. Every token's mobile value was therefore whatever its own floor
happened to be, chosen in isolation. The fix is
`clamp(mobile, calc(C + N·cqw), desktop)`, which passes through both chosen
endpoints.

**39 distinct text roles render at 10px on mobile** — every eyebrow, every `.cta`,
every stat label, the FAQ tags, the price/time labels, the copyright, the legal
links, the social tile icons.

**Rethink, not a resize.** Don't just raise the mins; that flattens the scale from
the other end. The label tier needs to stop being a *size* signal on mobile and
become a *treatment* signal:

- Give the scale a second anchor. Tokens should interpolate between a **mobile
  set** and a **desktop set**, not bottom out independently. Either
  `clamp(mobileValue, preferred, desktopValue)` with mins re-derived from a
  single ratio (e.g. mobile 1.20 minor-third vs desktop 1.33 perfect-fourth), or
  a `@media (max-width: 640px)` block that restates all eight tokens as a
  coherent set.
- Reduce tracking with size. `0.18em`–`0.24em` is a display-scale device; at 10px
  it destroys word shape and inflates optical weight. Tracking should be a
  function of the tier (`--track-label` scaling down as the token does).
- Drop uppercase on the longest eyebrows. `WHAT LANDS IN YOUR ACCOUNTS` at 10px
  mono uppercase + 0.24em is 4 words of pure noise; sentence case at 11px reads
  faster and shrinks the block.
- Let the *big* end keep more of its authority: 36px for `--size-hero` on a
  390px screen is timid — the H1 is the hero on mobile (see §3.1).

### 1.2 Two `@container` blocks never match — the mobile layouts they describe have never once rendered

Every section is *itself* the `container-type: inline-size` element (`.plate`),
and **no section has a container ancestor** (verified: `nearestAncestorContainer:
null` for all eight). An element cannot be its own query container. So any
`@container` rule whose **selector subject is the section itself** is dead code:

| rule | subject | matches? |
|---|---|---|
| `@container (max-width:900px) { .notes { --notes-fit: … } }` | `.notes` | **never** |
| `@container (max-width:900px) { .about__figure … }` | descendant | yes |
| `@container (max-width:900px) { .skills__head … }` | descendant | yes |
| `@container (min-width:640px) { .footer__nav … }` | descendant | yes (false at 390) |

The notes one is the expensive one — see §3.7, it is why the card renders at
**145×106px**.

**Rethink.** Pick one and enforce it: either sections stop being their own
containers (move `container-type` to a wrapper inside each section, so the
section can be queried), or section-level overrides move to `@media`. Mixing the
two silently produces rules that look right in review and do nothing at runtime.

### 1.3 `cqw` inside a section resolves against the *viewport*, not the section

Same cause. `100cqw` measured inside all seven sections = **390px** — the
viewport, because there is no ancestor container to resolve against. It is
numerically correct today only because the page is full-bleed. The moment a page
`max-width` is introduced (and §5 argues one is needed) every `cqw` coefficient
on the page becomes wrong by the gutter amount, silently. All the
`min(14cqw, 130px)` / `26cqw` / `44cqw` arithmetic is resting on a coincidence.

### 1.4 Desktop-first flex idioms that overflow rather than wrap

`.services__main-row` is the worst case and it is a one-line fix. The
`@media (max-width: 1100px)` block flips it to `flex-direction: column` but
**leaves `flex-wrap: wrap` in place**. A column-direction *wrap* container sizes
its cross axis (width) from item **max-content**, not from the container — so the
flex line becomes 411px inside a 342px parent.

Verified live: setting `flex-wrap: nowrap` takes the services section from
**25 overflowing elements to 0**.

Everything downstream is a symptom of that one declaration: the pull-quote cut
mid-word (`"…since Mar|`), the `[ START WITH THIS →` CTA with its arrow and
bracket sliced off, `FIXED PRICE` truncated, `FIRST MILESTONE REFUNDABL|`, and
every `.services__item` rule running past the screen edge. `body { overflow-x:
hidden }` hides the horizontal scrollbar, so this has been shipping invisibly.

### 1.5 The "shrink the desktop composition" reflex

Three sections respond to a narrow viewport by scaling the desktop artboard down
instead of re-composing it:

- **Notes** — `transform: scale()` on a 1000×730 card. At 390px the scale factor
  is **0.1446**, so the caption title declared at 20px renders **2.9px** tall,
  the dek **2.0px**, the meta **1.4px**. Unreadable is an understatement.
- **Projects** — the 3D dolly keeps all four stations and 640vh of scroll, and
  compensates by hiding the DOM that carries the information (§3.5).
- **Footer** — a 600px-tall conveyor canvas in which the belt occupies ~180px;
  the rest is empty, and the crates run off both edges.

A scaled-down desktop composition is never a mobile composition. Each of these
needs a genuinely different arrangement of the same content, not a smaller one.

---

## 2. What a phone user simply cannot see

Content that renders on desktop and is **absent or illegible** on a phone. This
is the most serious category — it is not styling, it is missing information:

| lost | mechanism | file |
|---|---|---|
| **All four project names** | `layoutDOM()` narrow branch sets `.projects__head` `display:none` | `toys/projects-dolly.ts:591` |
| **All project metrics** | `const so = narrow ? 0 : …` — stats panel opacity forced to 0 | `toys/projects-dolly.ts:1361` |
| **All project stacks** | `.projects__stack` `display:none` in narrow branch | `toys/projects-dolly.ts:594` |
| **The entire video testimonial** | `.voice__stage` computes to **height 0** | `voice.css:260` |
| **6 of 7 social link labels** | `.tile__name` computes to **width 0** | `footer.css:188` |
| **The "THIS PAGE" section index** | gated behind `@container (min-width: 640px)` | `footer.css:275` |
| **The notes card's title/dek/meta** | scaled to 2.9px / 2.0px / 1.4px | `notes.css:9` |
| **~70px of the services column** | clipped by `overflow-x: hidden` | `services.css:552` |

---

## 3. Per-section findings

### 3.1 Hero

- **The two top badges each wrap to two lines** and nearly collide. `.hero__top`
  is `justify-content: space-between; gap: var(--space-4)`; `TABSIR — FULL-STACK
  DEVELOPER` and `OPEN FOR WORK — Q3 2026` need ~200px each and get ~160px. They
  consume ~100px of vertical space at 10px type.
- **The hierarchy is inverted.** The TABSIR particle wordmark — the whole point of
  the section — is confined to `min-height: clamp(64px, 7cqw, 150px)` = **64px**
  of band on mobile, while the H1 runs 36px × 3 lines. On desktop the wordmark
  leads; on mobile it is a decorative smudge above a headline that dominates it.
- **~200px of dead space** between the wordmark band and the H1: `.hero__center`
  is `justify-content: flex-end` with `.hero__mark { flex: 1 }`, so all the slack
  in an 844px-tall grid row pools in one gap.
- **`.hero__stat-label` wraps to three lines** in a 112px cell (`SHIPPING / TO /
  PRODUCTION`), making the three stat cells wildly unequal in height.
- Both hero CTAs are 10px type; `.cta--quiet` is **25px tall** (§4).

**Rethink.** On a phone the wordmark should either *be* the headline treatment
(particles rendering the H1's first line, so there is one focal object rather
than two competing ones) or be dropped to a compact signature and the vertical
budget given to the H1 + subhead + CTA, which is what actually converts. The
badge row wants to become a single line ("● OPEN FOR WORK — Q3 2026") with the
role moving into the subhead. Stats want two rows of two, or a single horizontal
scroller, not three 112px columns.

### 3.2 Skills

- **`.skills__scale` truncates silently.** `justify-content: space-between` +
  `gap: var(--space-5)` (48px) tries to fit `SCALE — 14 UNITS ON IT — GRAB ONE`
  and `( GRAB · THROW · READ )` into 342px. `.skills__scale-line` has
  `white-space: nowrap; overflow: hidden`, so it renders as `SCALE — 14 UNIT`
  with the rest cut off. There is no ellipsis — it just stops.
- **Crate physics is ratio-scaled from a 1920×1080 artboard.** The 14 crates keep
  desktop pixel heights (`clamp(48px, 4.6cqw, 84px)` → floor 48/38/30px) but the
  yard is 342px wide, so they stack six rows deep and the pile fills the stage
  edge to edge. There is no room for the drop to read as a drop.
- Legend (`DAILY / REGULAR / OCCASIONAL`) spans 24→321px — effectively edge to
  edge at 10px.
- Drag on a crate uses `touch-action: none`, correct — but a crate is 62×31px
  (§4), below the touch minimum.

**Rethink.** The crate yard is a *width*-hungry toy in a *height*-rich viewport.
Rotate the premise: on mobile, fewer crates (top 8 by weight), sized off the yard
width rather than clamped px, dropping into a taller/narrower well. The
scale/readout line should stack to two rows instead of competing for one.

### 3.3 About

- **Callout text is indented ~46px** from the section gutter (text starts at 71px
  vs. the 24px gutter used by the heading and everything else). Caused by
  `.leader--left { flex-direction: row-reverse }` in the ≤900px block placing the
  dot + line inside the text's left edge. Two different left margins in one
  section.
- **~200px of dead vertical space** between the last callout and `.about__base`,
  from stacked `--stack-head` (64) + `--stack-block` (96) + `--space-5` (48) that
  were tuned for a three-column figure that no longer exists here.
- **The portrait is 220px wide, centred**, while every sibling is full-bleed to
  the gutter — `.about__plateau { width: clamp(220px, 28cqw, 440px) }` floors at
  220 and `justify-items: center` centres it. It reads as an unrelated inset.
- The caption below it (`TABSIR — FULL-STACK DEVELOPER` / `DHAKA · UTC+6`) wraps
  both halves to two lines with `space-between`, producing a ragged block.
- Section is **1402px** tall for two callouts and one photo.

**Rethink.** The desktop figure is "portrait flanked by leader lines" — a
horizontal idea. Stacked, the leader lines are meaningless decoration pointing at
nothing. On mobile they should become a plain labelled list flush to the gutter,
the portrait should go full-bleed-to-gutter (342px, not 220px), and the caption
should stack rather than justify.

### 3.4 Services — the worst section

27 overflowing elements at 360px, worst offender **75px past the edge**.

- Root cause in §1.4 — `flex-wrap: wrap` surviving the switch to
  `flex-direction: column`. One-line fix, verified 25 → 0 overflows.
- **`.services__description` stays `text-align: right`** when stacked. On desktop
  it is the right-hand column of a two-column intro; on mobile it is a
  right-aligned, ragged-left paragraph directly under a left-aligned title.
- **`.services__dial-inner` keeps `max-width: min(860px, max(44cqw, 500px))`** — a
  hard **500px floor** — and `padding: 0 clamp(56px, 6.4cqw, 122px)` = 56px each
  side. The `@media (max-width: 1100px)` block overrides `[data-ref="dialCol"]`
  but not the inner, so the override is half-applied.
- The dial is a **1:1 aspect-ratio drag control** with four labels pinned N/E/S/W.
  At 342px the E/W labels get `max-width: min(14cqw, 130px)` = 55px, and
  `STALLED LAUNCH` sits 11px past the right edge.
- `.services__faq-header-title` has `margin-left: clamp(0px, 6.4cqw, 123px)`
  which floors to **0**, so the label and the title collide on one line.
- `.services__faq-wrapper { padding-left: clamp(48px, 5cqw, 96px) }` indents the
  entire FAQ 48px from the gutter — 14% of the screen width — to make room for a
  connector rail drawn by `services-dial.ts` that is barely visible at this size.

**Rethink.** A radial dial is a pointing device for a mouse. On touch, in 342px,
it is a 300px circle you must drag precisely with a thumb that covers a quarter
of it. The same four-way choice wants to be four tappable rows (or a segmented
control / horizontal chip scroller) with the answer panel below — same content,
same interaction model (pick a symptom → see the fix), a native touch idiom.
The FAQ should lose the 48px rail indent and its connector on mobile.

### 3.5 Projects

- **The project names are gone** (§2). What a phone user sees is `01 02 03 04`,
  a role kicker, and a dek. The dek does not name the product.
- **The metrics are gone** (§2) — the strongest proof points on the page.
- **5402px of scroll** (`height: 640vh`) = **6.4 viewports** for four projects,
  with sticky + scroll-snap hijacking the gesture the whole way.
- **The 3D slab occupies ~28% of the viewport height**, with ~450px of empty space
  above it and ~300px below (`narrow` framing uses `fH = 0.46`).
- **The URL/status plane is clipped on the left** — `…nternal — NDA — LIVE` starts
  off-screen. Its world-space `x: -8.25` is not compensated in the narrow camera
  path.
- **The bottom sheet is inset `4.5vw`** = 17.5px, not the 24px `--gutter` — a
  visibly different left edge from every other section.
- `.projects__mintick` tap targets are **29×24px** (§4).
- `.projects__frame` (inset ~10px) plus the global `body::after` frame (inset
  20px) puts **two nested rectangles** around a 390px screen.

**Rethink.** WebGL at 640vh on a phone is a battery and data cost paid for a
result the user cannot read. Either (a) render the dolly but restore the DOM
information — name, metrics and stack in the sheet, and cut the scroll to ~200vh
by removing the inter-station travel; or (b) drop to a non-3D mobile track: four
full-bleed cards with the media placeholder, name, metrics, stack and CTA, in a
horizontal snap-scroller. (b) is honest about the medium and costs ~4 viewports
less scroll. Either way the names and metrics must come back.

### 3.6 Voice

- **The entire testimonial player is invisible.** `@media (max-width: 899px)` sets
  `.voice [data-stage] { height: auto !important }`, but `.voice__slab` inside is
  `position: absolute`, so the stage collapses to **height 0**. The canvas, the
  sound button, the timecode and the progress bar all render into nothing. The
  section is **308px tall** and consists of a title, a quote, and a name.
- The orphaned `"` glyph (`.voice__quote`, `position: absolute; bottom: 100%`)
  floats alone above the text with nothing to attach to.
- `.voice__roster` is `display: none` with no rule anywhere restoring it.

**Rethink.** `height: auto` was the right instinct and the wrong mechanism. The
stage needs an intrinsic mobile height (`aspect-ratio: 16 / 10` on the slab
wrapper, or a `clamp()` height that does not depend on `cqw` bottoming out). The
3D `preserve-3d` tilt should be dropped on touch — it costs compositing and reads
as a rendering artefact at this size — leaving a flat, full-width player.

### 3.7 Notes

- **The card renders at 145×106px** (122×89px at 360px). Chain:
  `.notes` is its own container → the `@container (max-width:900px)` override of
  `--notes-fit` never applies (§1.2) → the desktop formula runs:
  `100cqw − 2·gutter − stack-block − 26cqw` = `390 − 48 − 96 − 101.4` = **144.6px**.
- `--notes-scale` therefore = **0.1446**, so the card's own type renders at
  **2.9px** (title), **2.0px** (dek), **1.4px** (meta).
- **The peel hot-zone is 23×23px** (`.notes__hot`, designed 156×156, scaled). The
  section's one interaction is a 23px target.
- The `.notes__rail` list below it is fine and readable — it is currently doing
  all the work the card was supposed to do.

**Rethink.** Deleting the dead `@container` rule fixes the arithmetic but leaves
a 342×250px card whose caption still scales to ~7px. The card cannot be a scaled
artboard on mobile; it needs to become a real DOM card at real type sizes, with
the peel gesture either removed or replaced by a swipe on a full-width card
stack. The `poly()` output in `notes-peel.ts` emits pixel coordinates, so it must
emit percentages before the card can be genuinely fluid.

### 3.8 Footer

- **6 of 7 social tiles show no label.** `.footer__tiles` is
  `grid-template-columns: repeat(4, minmax(0, 1fr))` — hard-coded 4 columns. At
  390px each cell is **74px**; `.tile` has `padding: var(--space-4)` (24px each
  side) leaving 26px of content for a `flex: none` 34px icon. Measured
  `.tile__name` width: **0px** on six tiles. They render as unlabelled 2-letter
  boxes: `GH`, `X`, `UP`, `PH`, `FB`, `DC`.
- **The conveyor canvas is 600px tall** with the belt band ~180px of it; ~250px of
  empty black above and below. Crates run off both edges — at most 1.5 crates are
  visible at once on a screen where the scene is the section's whole idea.
- The gantry post draws **through** the `ANALYTICS MCP` crate (pre-existing, in
  `footer-belt.ts`).
- The in-canvas hint `( grab a crate · pull the lever )` is drawn at ~10px and is
  overlapped by the gantry.
- `.footer__sky` is `width: min(760px, 72%)` = 281px, sitting at `top: 64px` — in
  the empty region *above* the belt, ~300px away from it.
- **Inverted hierarchy in the search columns**: `.footer__column-head` (`Build`,
  `Fix & scale`, `Automate`) is `--size-label` = **10px**, while the items under
  it are `--size-body` = **14px**. The heading is smaller than its own children.
- `.footer__nav` ("THIS PAGE" index) is hidden below 640px (§2) — the one
  navigation aid on a 13,000px page is desktop-only.
- Legal links (`Privacy`, `Terms`) are 10px, **49×16px** tap targets (§4).

**Rethink.** Tiles want `repeat(auto-fit, minmax(150px, 1fr))` — two columns at
390px, four at desktop — which restores every label with no other change. The
conveyor should crop its canvas height to the belt band on mobile (~260px) rather
than reserving 600px for empty sky, and the sky panel should sit under the belt
in flow rather than absolutely positioned over dead space. Column heads should
move up a tier (`--size-meta` minimum) so they outrank their items.

---

## 4. Touch targets below 44×44

WCAG 2.2 AA (2.5.8) minimum is 24×24; the practical iOS/Android guidance is 44×44.
Measured at 390px:

| element | size | where |
|---|---|---|
| `.notes__hot` (peel gesture) | **23×23** | notes — the section's only interaction |
| `.projects__mintick` | **29×24** | projects — the only mobile project switcher |
| `.crate--light` | **62×31** | skills |
| `.crate--regular` | **81×40** | skills |
| `.cta--ghost` (`DROP AGAIN ↺`) | 89×**16** | skills |
| `.services__symptom-label` | 106×**16** | services dial |
| `.services__footer-link` | 133×**21** | services |
| `.cta--quiet` (`HELLO@TABSIRCG.COM`) | 133×**25** | hero |
| `.footer__base-links a` | 49×**16** | footer |
| `.cta` (all variants) | ×**42** | everywhere — 2px under |

`.cta` at 42px is a `var(--space-2)` (12px) vertical padding on 10px type. Raising
`--size-label` on mobile per §1.1 fixes most of this row for free; the rest need
explicit `min-height` / hit-area padding.

---

## 5. Cross-cutting

- **Total page height: 13,328px at 390px wide — 15.8 viewports.** Projects alone
  is 6.4. For a portfolio landing page that is a lot of thumb.
- **The fixed frame (`body::after`, `inset: var(--frame-inset)` = 20px)** costs
  **10.3% of a 390px screen** on the horizontal, and sits at `z-index: 90` over
  everything. It is a desktop framing device; at phone width it is a border that
  competes with the 24px gutter right next to it.
- **`--grid-step: 96px`** gives the background grid ~4 columns on a phone — heavy
  and unrelated to any layout the content actually uses.
- **`--gutter` floors at 24px** while `--pad-block` floors at 48px, so the
  horizontal and vertical rhythms diverge by 2× at the bottom of the range.
- **Space tokens don't scale at all.** `--space-1..8` are fixed px (8…128), so
  `--stack-region` is 128px on a 390px screen — a third of the viewport width as
  vertical whitespace. This is the direct source of the "random voids" in about,
  hero and footer. They need a mobile set, same as type.
- No `@media (hover: hover)` guard anywhere — every `:hover` state is dead weight
  on touch, and several (`.nav-row:hover { padding-left }`) will stick after a tap.

---

## 6. Order of work

Ordered by damage-per-line-changed.

**Landed** — measured after: **zero** content overflow in any section at 390px and
360px, and desktop at 1920px is byte-identical on every token.

1. ✅ **`flex-wrap: nowrap` on `.services__main-row` in the ≤1100px block.** One
   declaration, 25 → 0 overflowing elements. (§1.4)
2. ✅ **`.footer__tiles` to 2 columns below 900px.** Restores all 7 social labels;
   6 of 7 handles now fit without ellipsis. (§3.8)
3. ✅ **`.voice__stage` given an intrinsic height** — `clamp(230px, 62cqw, 420px)`
   instead of `height: auto`. The testimonial player now renders at 242px. (§3.6)
4. ✅ **Every section-level `@container` block converted to `@media`.** The dead
   `.notes` rule now fires; the card went 145px → 342px. (§1.2)
5. ✅ **Type scale re-derived with an intercept term** —
   `clamp(mobile, calc(C + N·cqw), desktop)`. A pure `clamp(min, N·cqw, max)`
   cannot hit a chosen mobile *and* desktop value independently, which is the
   mechanical reason the mins bottomed out incoherently. Mobile set is now
   42/31/23/19/16.5/15/12.5/11. (§1.1)
6. ✅ **Stack, grid and frame tokens made fluid** — `--stack-region` 128 → 64px on
   mobile, `--frame-inset` 20 → 10px. (§5)
7. ✅ **Tracking tokenised** into `--track-tight` / `--track-label` / `--track-wide`
   / `--track-cta`, each reduced ~45% below 640px. All 22 hard-coded
   `letter-spacing` values ≥ 0.15em now reference a token. (§1.1)
8. ✅ **Touch targets** — `.cta` is 44px; quiet/ghost variants and the footer legal
   links get a 44px `::after` hit band under `(pointer: coarse)`; mininav ticks
   are 44×44. (§4)

**Remaining**

9. **Restore project names, metrics and stack to the mobile sheet** — still hidden
   by `layoutDOM()`'s narrow branch. This is toy code, not CSS. (§3.5, §2)
10. **Re-compose, don't rescale.** The notes card is 342px now but its caption
    still renders at ~7px because the card is a `scale()`d 1000px artboard — the
    container fix was necessary and not sufficient. Same class of work for the
    services dial (a radial drag control on touch), the projects track (640vh),
    and the footer conveyor (600px canvas around a 180px belt).
    (§1.5, §3.4, §3.5, §3.7, §3.8)
11. **Drop `preserve-3d` on touch in voice** — the slab tilt shrinks the sound
    button's rendered box to 40×43 even though its layout box is 44×44. (§3.6)

**Known and accepted**: the skills crates stay under 44px because crate size *is*
the data (how often a tool is reached for), and the interaction is a drag, not a
tap.
