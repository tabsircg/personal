# Project context for Claude

Non-obvious durable decisions; update when something would surprise a future you. Companion: per-project memory at `~/.claude/projects/-home-tabsir-ap-reactp-personal/memory/` (auto-loaded via `MEMORY.md`) — memory follows *you*, this file follows the *code*.

- **Commit after every meaningful change** — not once per feature, not once per line. Follow global commit rules.
- **Write zero comments** — not `//`, `/* */`, JSDoc, or section banners. Name the variable, extract the function. Banned: change/diff/history refs (`// switched to X`) · JSDoc on exports (the signature is the docs) · restating a line · labelling a section · annotating an obvious guard.
- Allowed only if it cannot live in code **and** its absence would cause a wrong change (measured benchmark, undocumented external quirk) — bar almost never met, target zero. Everything else → this file, a repo `.md`, or the commit message. Grep changed files for comment markers before reporting work done.

## Layout

| path | what |
|---|---|
| `apps/admin/` | Next 16 admin/CMS for blog + portfolio data. Port 5000. |
| `apps/portfolio/` | Next 16 public site consuming admin's REST API. Port 3001. |
| `apps/analytics-worker/` | CF Worker at analytics.tabsircg.com — ingest + the Tinybird `.datasource` DDL. |
| `packages/schemas/` | `@tabsircg/schemas` — Zod schemas, `ApiResponse`/`CursorPage`, and `@tabsircg/schemas/analytics` (the `analytics_events` column contract; used by worker ingest, admin's Stripe webhook, admin's dashboard). `@tabsircg/analytics-contract` was folded in here and deleted — one shared package, not two. |
| `packages/analytics/` | `@tabsircg/analytics` — browser tracker SDK + crawler middleware. On npm. |
| `packages/analytics-mcp/` | `@tabsircg/analytics-mcp` — MCP server over the analytics contract. |

- Single repo, pnpm workspace. History merged from two repos via `git filter-repo --to-subdirectory-filter` → `git log --follow apps/admin/src/...` walks into pre-monorepo commits. Pre-merge originals at `/home/tabsir/ap/reactp/personal.old/`, safe to delete.
- `@tabsircg/schemas` exports TypeScript **source** via `exports` — no build, no `dist`, no `"development"` condition. Both apps set `transpilePackages: ["@tabsircg/schemas"]` → Turbopack reads the `.ts` inline and HMRs it; a schema edit reaches both apps with no rebuild. Works only because it's internal-only; publishing would need a real build + dual `development`/`production` conditions — **don't add a build step "just in case."**
- Root: `pnpm tc` · `dev` · `dev:admin` · `dev:portfolio` · `build`. `pnpm-lock.yaml` root-only; `allowBuilds: sharp: true` in root `pnpm-workspace.yaml` (per-app files deleted).

## Which push rebuilds which app (`ignoreCommand`)

- Both apps → [scripts/vercel-should-build.sh](scripts/vercel-should-build.sh) via `"ignoreCommand": "bash ../../scripts/vercel-should-build.sh <app>"`. Logic must **not** be inline: Vercel caps `ignoreCommand`/`buildCommand`/`installCommand`/`devCommand` at **256 chars** (admin's rule is 385 inline); editors validate against `https://openapi.vercel.sh/vercel.json`.
- **Inverted semantics: exit 0 skips, non-zero builds.** `git diff --quiet` exits 0 when unchanged → "nothing I depend on changed → skip". Every failure path (no argument · no parent commit · missing script → 127) is non-zero, i.e. *build*. Never a silent skip.
- Watch list is **default-include + a small exclude list**, never an enumeration of source paths — a new directory must fail toward building, not toward shipping stale.
- Watched per app: own dir · `packages/schemas` · lockfile · `pnpm-workspace.yaml` · root `package.json`.
- **Admin also watches `packages/analytics`** — its `next.config.ts` sets `transpilePackages` *and* aliases `@tabsircg/analytics{,/sdk,/react}` to that package's `src`, so admin compiles it from source. Portfolio doesn't depend on it; neither app depends on `apps/analytics-worker` → worker-only pushes build nothing.
- Excluded via `:(exclude)`: `*.md` (no app imports markdown — verified, no mdx dep) · `.claude/` · admin's `src/test/` (all 10 test files, no app code imports them) · `packages/analytics/**/*.test.ts`. Intended: a docs-only push deploys nothing, and a type error in an excluded test surfaces on the next real build — `pnpm test` guards tests.
- Not cosmetic: `4941f20` (2026-08-05) touched only `README`/docs + `packages/analytics/src`; the old rule rebuilt **portfolio**, which shipped the empty site. Current rule builds admin only. Editing the script rebuilds nothing by design — it decides *whether* to build, never what gets built.

## Wire contracts (admin → portfolio)

- `wrapRoute` ([appUtils.ts](apps/admin/src/lib/appUtils.ts)) wraps every response; portfolio's `fetchJson` unwraps. `type ApiResponse<T> = { status: "success"; data: T } | { status: "error"; message: string }` — 200 → success branch, 400 (Zod) and 500 → error branch.
- Error mapping: `ZodError` → 400 · `throw new HttpError(status, msg)` → that status · anything else → generic 500, real cause logged server-side. **Don't `throw new Error("Not found")` for a 404 — use `HttpError`.**
- Pagination, only on `/api/blogs`: `data` wrapped in `CursorPage<T>` = `{ items: T[], nextCursor: string | null }`. `nextCursor` = `` `${orderByValue}__${blogId}` `` (last item's `orderBy` value + doc id as tiebreaker); pass back as `?cursor=…`, the route decodes both halves into `startAfter(value, docId)`, `null` = end of stream.
- **The `__${blogId}` suffix is load-bearing** — without it, docs sharing an `orderBy` value get skipped or duplicated across pages.
- **Wire** types (`@tabsircg/schemas/blog`) are the source of truth for what crosses apps. **View** types in [posts.ts](apps/portfolio/src/lib/posts.ts) (`Post`, `PostMeta`, `Neighbour`) are presentation-only — `date` is an ISO string not ms, `excerpt` falls back to `dek`. Never put view types in the shared package.
- `PublishedBlogDB.content` / `BlogDraftDB.content` are `JSON.stringify(DocContent)` strings in Firestore; the form-data type uses raw `DocContent`. [blogUtils.ts](apps/admin/src/lib/blogUtils.ts) converts at the boundary; portfolio's posts.ts parses into `Post.body` for `<DocRenderer>`.
- **Featured** = `featuredAt: number | null` in `blogSystemMetaSchema`, **not** a boolean; highest non-null value among published wins. Action-only (`featureBlog(blogId)`, or `GET /api/blogs/featured`) — the form binds no input to it. No `unfeatureBlog`: accept "there's always a featured post" once anything has been featured. `formDataToPublishedDB` preserves it on republish (parallel to `publishedAt`); editing content neither bumps nor clears it.
- Firestore composite index `(status, featuredAt desc)` is required, in [firestore.indexes.json](apps/admin/firestore.indexes.json) beside `(status, createdAt desc)` and the `kind`/`schemaType` combinations Manage-Posts can produce. **Any new equality filter or `orderBy` on `/api/blogs` needs its own index there** + `firebase deploy --only firestore:indexes`, else the query 500s with `FAILED_PRECONDITION`.

## Portfolio

- [posts.ts](apps/portfolio/src/lib/posts.ts): `getFeaturedBlog()` → `/api/blogs/featured`, the `/blog` featured slot · `getRecentBlogs(limit, cursor?)` → one page for the index list · `getBlogNav()` → `/api/blogs/nav` (`{slug, title, publishedAt}`, all published) where a full list is needed · `getPost(slug)` → post + `prev`/`next`, computed server-side by `/api/blogs/[slug]`. Neighbours are no longer computed by paginating every blog client-side → `/blog/:slug` doesn't scale with post count.
- **A failed admin fetch must fail the build — never fall back to empty.** `fetchJson` (posts.ts) and `getPageData` ([pageData.ts](apps/portfolio/src/lib/pageData.ts)) **throw** on a transport error or a non-OK/`status: "error"` response. Only a literal 404 → `null` (genuinely absent post); only `data: null` → the empty `UNCONFIGURED` page shape (CMS with nothing in it).
- Why: both used to `catch` and return empty → a bad admin response during `next build` became a **permanently empty static site**. Build green, Next prerendered `/`, `/blog`, `/sitemap.xml` with no content, and those pages only revalidate on the `page-data`/`blogs` tags admin POSTs on a *content mutation*, so nothing regenerated. Shipped 2026-08-05, empty until manually rebuilt.
- The API never had to be *unreachable*: `wrapRoute` turns any error into a 500 carrying `{status: "error"}`, and the old code read that as success-with-no-data — one Firestore hiccup sufficed. **Don't "fix" it with a time-based `export const revalidate`**: on-demand tag revalidation is the design, a timer duplicates it and doesn't touch the build-time hole.
- **Intro removed** — the hero renders unconditionally on first paint; smooth wheel scrolling lives in `scroll-island.tsx`.
- In `globals.css`: the `rise-in` keyframe animates the `translate:` longhand (not `transform:`) so it composes with Tailwind's `translate-*` utilities, which v4 emits to `translate:`.
- **No `content-visibility` anywhere.** The old section list was measured at ~3ms of forced reflow on a 980-node page, still named the pre-redesign ids, and `contain-intrinsic-size: 100dvh` was a guess per section. It also breaks any toy that measures `offsetWidth`/`getBoundingClientRect()` at mount, since skipped layout returns zeros — Skills and Projects both do. Don't reintroduce it; this page's cost is GPU and canvas, not DOM layout.
- In `globals.css`: `@theme inline` (not `@theme`) is required for `--font-sans`/`--font-serif`/`--font-mono` so next/font's per-request values, set on `<html style>` in `layout.tsx`, resolve at the use site.

### Projects dolly — the portrait split

- **Two layouts, one predicate, expressed twice.** `narrow` in [projects-dolly.ts](apps/portfolio/src/toys/projects-dolly.ts) (`wrap.clientWidth < 780 || aspect < 0.95`) and `@media (max-width: 780px), (max-aspect-ratio: 95/100)` in [projects.css](apps/portfolio/src/components/sections/projects/projects.css) must agree — the sticky is `100vh` and the wrap is `inset: 0`, so they measure the same box. They're linked by nothing but this line; change one, change the other. CSS owns the DOM layout (JS used to inline ~12 styles in a `layoutDOM()` — it doesn't any more, so the panel is correct on first paint, before the toy's `fonts.ready` mount).
- Portrait puts `.projects__col` along the bottom (`top: auto; bottom: 0`), so it hugs the bottom edge and **grows upward** as a row expands — no `_railShift` needed, that stays wide-only.
- The scene frames into whatever the panel leaves. `panelReserve()` measures the panel *as if its tallest row were open* (`col.offsetHeight − Σ open exp heights + max inner scrollHeight`) so the framing is stable while a row animates; `buildPath()` folds it into the height constraint and sets `lift`. **`lift` is subtracted from the camera position and the lookAt target equally** — that translates the eye, leaving orientation untouched, so the hero rises in frame with zero keystone. Tilting the lookAt alone (what `ly: -4` used to do) trapezoids the slab at the 62° portrait fov.
- `FLAT_POSTS_TALL` stacks the standby slabs above/below the hero instead of flanking it (`FLAT_POSTS_WIDE`). They're tuned so **~30% of each slab is occluded by the hero** — the layered read the wide layout gets for free from its side-by-side slabs. Portrait has no lateral room for that: the hero spans 93% of the width, because a 1.6-aspect slab in a portrait frame is width-bound and 242px tall is its ceiling on a 416×870 screen. Re-tuning `y`/`s` without re-checking the occlusion fraction is what makes them read as stray bars.
- **No hint callouts and no url/status anywhere.** The "TAP ME" overlays, the 3D caption plane (`urlMat`/`urlPl`), and their helpers (`tex`, `textTex`, `Station.textFade`) are gone by request — tapping a standby slab is self-evident, and the caption rendered ~6px tall on a phone. `projectsData.url`/`.status` are now unread by any view; the fields were left in the content file deliberately.
- Panel budget: the stack pills are a masked single-row scroller in portrait, and the primary CTA drops to `padding: 7px` there (the 44px touch target survives via the `pointer: coarse` `::after`). Without the scroller a 375×667 phone hands the panel 61% of the screen; it now sits at ~52% there and ~40% on a 416×870.

## Design system (premium-ds) — read before writing any UI

- **Never hand-roll a control premium-ds ships** — no raw `<button>`, `<input>`, `<select>`, `<textarea>`, or skinned `<div>`. Check the `exports` map in `node_modules/premium-ds/package.json` first: button, text-field, number-field, otp-field, textarea, checkbox, toggle, radio-group, select, multi-select, date/time fields, table, pagination, tabs, popover, sheet, dialog, tooltip, alert, toast, badge/tag/avatar families, collapse. Debt: ~17 files still use raw `<button>` (Sidebar, MetricsBar, BotPanel, GoalsTab, JourneyTimeline, write-post + portfolio modals, …) — pre-existing, not a licence to add more; convert opportunistically.
- **Source of truth is `node_modules`, not the sibling checkout.** Registry dependency pinned `^0.8.0` (`b5433e5`, which also deleted the root `.pnpmfile.mjs`) — **no longer** a workspace link to `/home/tabsir/ap/reactp/premium-ds`, so editing that sibling does nothing for admin. To change DS behaviour: edit sibling → build → publish → bump `apps/admin/package.json` → reinstall.
- The tarball ships **both `dist/` and `src/`**, and `withPremiumDS(nextConfig)` aliases every export subpath to the `source` condition → Turbopack compiles `node_modules/premium-ds/src/**/*.tsx`. Read that (or `dist/`'s `.d.ts`) when checking an API; the sibling can be ahead of the release.

| trap (read the `.d.ts` — not guessable) | rule |
|---|---|
| `Button` icons | `iconLeft`/`iconRight`. An icon in `children` breaks `.btn`'s flex layout, renders visibly wrong. |
| DOM attributes | `Button` does **not** forward top-level `aria-label`; use `htmlProps={{ "aria-label": … }}`. Same on most DS components. |
| `Button` sizes | `sm` 28px · `md` 36px (default) · `lg` 40px · `icon` square at `--control-height-sm`. |
| `Select` label | No visible-label prop, only `ariaLabel`. Visible label beside a `TextField` → the `field-label` utility in `globals.css`. `TextField` *does* have `label`. |
| `Select` trigger | Hardcodes `variant="ghost"`; restyle via `triggerProps={{ variant, fullWidth, className }}`, not on `Select`. |

- **Overriding DS styles needs `!`.** Its stylesheet imports before Tailwind in `globals.css`, so its rules win at equal specificity — `.btn { justify-content: center }` beats a bare `justify-between`. Use `justify-between!`, `px-2!`. House pattern, not a hack.
- **`TabPanel` no longer remounts children** (premium-ds `222eee4`, in 0.8.0) — a keyed `motion.div` became an imperative entrance so panels keep content state. Consequence: **a tab's entry animation must live in the tab's own component**; anything relying on the remount silently stopped animating. Pattern: `funnel-reveal` in `globals.css` / `FunnelRiver`.
- Any project-owned `@utility` must be added to `tailwindcss.whitelist` in `apps/admin/eslint.config.mjs` or the linter flags it.

## Conventions and gotchas

- Admin sets `exactOptionalPropertyTypes: true` → **never** pass `undefined` for an optional prop; use `{...(x ? { prop: … } : {})}`. Portfolio lacks the flag.
- `@open-notion/editor` is a `peerDependency` of `@tabsircg/schemas` (only `DocContent` referenced); both apps have it as a direct dep.
- Each app has its own `.env` — Next doesn't load env files from the workspace root, so shared values like `SERVER_TOKEN` are duplicated.
- `serverToken` is portfolio's auth to admin's API, enforced in [proxy.ts](apps/admin/src/proxy.ts) not per-route, and scoped to public portfolio-facing endpoints only: `/api/blogs*` · `/api/config*` · `/api/site-config` · `GET /api/page-data`. It deliberately does **not** reach the analytics dashboard, content writes, or the upload presigner — those need the admin JWT cookie.
- Admin pushes content by POSTing tags to portfolio's `/api/revalidate` (`sendRevalidateRequest` in blogUtils.ts). Tags: `blogs` + `blog:${slug}` (via `revalidateBlog`) · `page-data` · `site-config` · `blog-config`. **Add a portfolio-visible config write and you must emit its tag**, or the public site stays stale until a redeploy.
- Adding an optional field with a Zod `.default(…)` is non-breaking for existing Firestore docs — Zod fills it on read. Migration needed only to *backfill*; those go in [migrateBlogSchema.ts](apps/admin/src/scripts/migrateBlogSchema.ts), run `dryRun: true` first.

## Agent access (MCP)

- `POST /api/mcp` ([route.ts](apps/admin/src/app/api/mcp/route.ts), 22 lines); implementation in [src/mcp/](apps/admin/src/mcp/).
- **It does not go through the REST routes.** Tools import `src/lib/*` and `src/actions/*` and call them in-process — the same functions the routes call. So route params/response shapes can change freely without touching MCP, and a change *inside* `lib`/`actions` reaches both callers at once. A signature change breaks `pnpm tc` on the MCP file — the intended sync mechanism. **Never add a parallel `/api/agent/*` REST surface** — a second copy of every schema with nothing to catch drift.
- Auth: bearer `MCP_TOKEN`, checked in proxy.ts in its own branch — deliberately **not** `SERVER_TOKEN`; portfolio's `serverToken` is rejected on `/api/mcp`. Covered by [proxyAuth.test.ts](apps/admin/src/test/mcp/proxyAuth.test.ts). ⚠️ `BYPASS_AUTH=1` short-circuits proxy.ts *before* the MCP branch → `/api/mcp` fully open. Fine locally, fatal on a public host.
- `analytics_query` runs caller SQL against Tinybird behind [sql.ts](apps/admin/src/mcp/sql.ts): SELECT/WITH only · single statement · forced LIMIT · keyword denylist. It strips comments *and* string literals before scanning, so `WHERE event_name = 'delete'` passes while `SELECT 1; DROP …` doesn't. Both directions tested — keep it that way.
- Deletes registered only when `MCP_ALLOW_DELETES=1`. Everything mutating carries `annotations` (`destructiveHint`, `openWorldHint`) driving the client's permission prompt.
- Resources are **generated, not hand-written**: analytics schema from `@tabsircg/schemas/analytics` · Firestore doc from `Collections` · site list from Firestore at request time. Adding a column or collection needs no MCP edit.
- Both MCP packages are on the v2 SDK (`@modelcontextprotocol/server@^2.0.0`), replacing monolithic `@modelcontextprotocol/sdk@1.x`. v2 requires zod v4 and takes `inputSchema` as `z.object(…)` — the bare `{ field: z.string() }` raw shape is deprecated. `createMcpHandler` returns a Web-standard `fetch(Request) → Response`, so no Next adapter.

## Open work / future concerns

- **Load-more UX on `/blog`** — server supports cursor pagination; the index renders only the first 30. UI not wired.
- **No `unfeatureBlog`** — by design; revisit only if you need a "no featured post" state.
- **`serverToken` residual exposure** — scoped to public reads at the proxy, but a holder can still read draft blog *metadata* via `/api/blogs?status=draft` (portfolio only ever sends `status=published`). Low risk while it stays server-only; if admin ever gets a public hostname, force `status=published` for token callers. Also a single static shared secret with no rotation.
- **Analytics ingest rate limiting lives in the Cloudflare WAF, not the app** — a free-tier rate-limiting rule in front of the Worker, so it's coarse. The Worker itself accepts anyone who knows a registered `websiteId` and sends a matching `Origin`. Unknown `websiteId`s are negatively cached 10s per isolate: cost control, not rate limiting.
- **Crawler ingest is token-gated, browser ingest is not.** The middleware puts `bot.ip`/`bot.userAgent` in the body (from the proxy's forwarding headers on the crawler's own request) rather than the Worker deriving them from `CF-Connecting-IP`, so crawl payloads must send `X-Ingest-Token` matching the Worker's `INGEST_TOKEN`. Browser events stay `Origin`-only because a secret shipped in `cgd.js` is public. **Deploy order matters:** set the secret before the middleware ships, or every crawl event 403s.
- **`CRAWLER_CATEGORIES` is duplicated** — `packages/analytics/src/middleware/signatures.ts:1-12` and `BOT_CATEGORY_NAMES` in `packages/schemas/src/analytics.ts:7-18` are two identical 10-element arrays linked by nothing; drift means the Worker 400s valid crawler events. `@tabsircg/schemas` is already a devDependency of `packages/analytics`, so a type-only `satisfies readonly BotCategory[]` would catch it at build time without adding a runtime dep to the browser SDK.
