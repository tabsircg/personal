# Portfolio backlog

Ground rule for every item below: design first, ignore what the schema currently
holds. Invent whatever elements the design needs — the backend gets updated after.

- [ ] **Services refactor** — rebuild from the ground up, new layout and box style. ← current
- [ ] **Long-page monotony** — vary background value, container width, heading placement and accent rate per section; no new colours, no new animation. `--spacing-section-sm` (2vw) and `--spacing-section-lg` (6vw) already exist in `@theme` for this — currently 0 uses, staged and unclaimed.
- [ ] **Hero revamp** — lead with real project visuals instead of the photo (photo moves to About, About's stats move to Hero), work-focused with a bleed/atmosphere treatment. Blocked: no good project visuals yet.
- [ ] **Copy rewrite** — re-word the whole site as a landing page that has to sell, via the shipfast skill.
- [ ] **Typography pass** — `@theme` type scale and spacing tokens exist (`text-display` through `text-micro`, `spacing-*`, `radius-*`); remaining work is banning `text-[`/`leading-[`/`rounded-[` escapes and pushing section-level hierarchy further.
