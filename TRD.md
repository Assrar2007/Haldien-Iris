# trd.md — Halden Iris: Technical Requirements Document

> **Version 1.0 · Status: Issued for implementation handoff**
> Derived from `design.md` v1.1 (corrected), `prd.md` v1.1 (corrected) and the v1.1 Design + PRD Re-validation Report (verdict **READY**, 98%, 0 blockers).
> This is an **architecture and technical specification**. It contains contract sketches (types, tables, diagrams) but **no application implementation**.

**Notation.** `D-nn` = CDR decision (design.md §0). `FR-nnn` / `AC-nn` / `OPD-nn` / `F-nn` = PRD IDs. `M-nn` = design.md motion catalog entry. **TD-nn** = *TRD implementation decision* (§25): a technical choice made where the sources were silent. A TD never creates, removes or alters a product requirement. 

---

## 1. DOCUMENT CONTROL

| Field | Value |
|---|---|
| Title | Halden Iris — Technical Requirements Document |
| File | `trd.md` |
| Version / status | 1.0 · Issued for implementation handoff |
| Product | Halden Iris (fictional concept product; all figures illustrative — D-01) |
| Source documents | (1) `design.md` v1.1 — Visual, UX, Motion & Component Design System · (2) `prd.md` v1.1 — Product Requirements · (3) `Halden_Iris_v1.1_Design_PRD_Revalidation_Report.docx` |
| Scope | Everything required to implement routes `/`, `/specs`, `not-found`, the Reserve modal, the content/data layer, state/URL layer, motion/scroll layer, art system, accessibility, performance, SEO, testing, security and deployment for **P0 + P1**. P2 is specified only as a post-QA extension point. P3 is out of scope. |
| Out of scope | Production code, `master-prompt.md`, any backend/database/auth/payment/inventory, analytics, additional models/routes/lenses/finishes/kits/cards/sections/pinned scenes. |
| Intended audience | The coding agent / developer implementing the site; QA engineers; the architect who will derive `master-prompt.md`. |

### 1.1 Authority hierarchy

```text
1. design.md §0 Canonical Decisions Register (CDR), D-01 … D-22
2. prd.md (product behaviour, FR/AC, resolved OPDs)
3. re-validation report
4. this TRD's architectural interpretation (TD-nn)
```

`design.md` also lists `trd.md` above `prd.md` in its own authority line. The two are reconciled as follows: **the TRD is authoritative for technical mechanism and is never authoritative for product behaviour.** If a TD ever appears to contradict an FR, AC, OPD or CDR entry, the TD is wrong and must be changed.

Where the Proposed OPDs (OPD-01–08, 10, 12–15) are concerned, this TRD **adopts the PRD's Proposed resolution verbatim** and only adds the technical contract needed to implement it (§9, §16). It does not promote any Proposed OPD to a new product requirement.

### 1.2 Change-control principle

1. A CDR change requires a coordinated edit of `design.md`, `prd.md`, this TRD and `master-prompt.md` (design.md §0).
2. A TD may be changed by the architect without product approval **only if** observable behaviour, copy, data and acceptance results are unchanged. Otherwise it needs a PRD change.
3. Anything on the "MUST NOT INTRODUCE" list (§27.4) requires an explicit new product decision.
4. Every TD that deviates from an *implementation hint* in design.md (e.g. "GSAP timeline" for M-01) states the deviation, the reason and the rejected alternative (§25). Implementation hints are not CDR entries; observable outcomes (durations, easings, copy, structure) are preserved.

---

## 2. SYSTEM OVERVIEW

### 2.1 Purpose
A premium, cinematic, single-page product showcase for a fictional full-frame camera system (three models: Iris S, Iris Pro, Iris Cine) with a full spec page, a not-found page, an in-page Reserve modal, and one global, URL-synchronised product selection that drives every model-dependent value on the site.

### 2.2 Architectural philosophy
1. **Static first.** The site is a pure static export. Every route is pre-rendered HTML that is complete, crawlable and legible with **no JavaScript** (Hero content, all copy, all tables, FAQ).
2. **Server Components own content; client islands own interaction.** Client code exists only where state, effects, observers or motion are required.
3. **CSS is the first motion/state engine.** Scene gating, first-paint hero state, theme, finish colourways and model highlighting are expressed in CSS keyed to `html` data-attributes. JavaScript upgrades behaviour; it does not gate first paint.
4. **GSAP only where scroll-scrubbing is required.** GSAP is never loaded unless the scene gate (D-12) passes, so the mobile/short/reduced-motion payload carries zero GSAP.
5. **One source of truth** for every fact (`src/content/*`) and for the selection (`ProductState`).
6. **Native browser scrolling is never replaced** (§11).

### 2.3 Rendering model

| Concern | Decision |
|---|---|
| Build | `next build` with `output: 'export'` → `out/` (HTML, JS, CSS, fonts, static assets) |
| Routes | `/` → `index.html`; `/specs` → `specs.html`; `not-found` → `404.html` |
| Rendering | All pages statically generated (SSG) at build. No `getServerSideProps`, no route handlers, no middleware, no ISR, no image optimisation server. |
| Server Components | Layout shell, all section markup, copy, tables, footnotes, footer, procedural art SVG markup |
| Client Components | Only the islands in §6.2 |
| Hydration | Standard React 19 hydration of islands; server and first client render both use `DEFAULT_STATE` (§8.1) |
| Runtime data | None. No `fetch` at runtime except the optional Reserve endpoint POST (§16). |

### 2.4 Architecture diagram

```mermaid
flowchart TB
  subgraph Build["Build time (Node)"]
    C["src/content/* (canonical data)"] --> RSC["React Server Components"]
    RSC --> HTML["Static HTML + inline SVG art"]
    S["scripts/* (originality, budgets, env, OG, CSP)"] --> Gate["CI gates"]
  end
  subgraph Host["Static host / CDN (HTTPS)"]
    HTML --> Page["/ · /specs · 404"]
    Hdr["_headers (cache, security)"]
  end
  subgraph Browser["Browser runtime"]
    Page --> CSS["CSS: tokens, themes, SCENE_MQ, [data-model|finish|kit]"]
    Page --> Boot["Inline bootstrap (.js, data-model)"]
    Page --> Islands["Client islands (state, tabs, configurator, rails...)"]
    Islands --> PS["ProductStateProvider (single source)"]
    PS --> URL["URL (history.replaceState)"]
    PS --> Attr["html[data-model|finish|kit]"]
    Attr --> CSS
    Islands -->|"only if SCENE_MQ matches"| Motion["lazy motion chunk: GSAP + ScrollTrigger + @gsap/react"]
    Motion --> Scenes["4 pinned scenes (hero, viewer, sensor, lenses)"]
    Islands -->|"Reserve submit"| EP["Optional NEXT_PUBLIC_RESERVE_ENDPOINT"]
    Islands -.->|"no endpoint / failure"| MT["mailto: fallback"]
  end
```

### 2.5 Client/server boundary — summary

| Layer | Server (RSC, build time) | Client (hydrated island) |
|---|---|---|
| Content & layout | Sections, headings, copy, cards, tables, footer, footnotes, FAQ, ownership, values | — |
| Art | All SVG markup (`ProductArt`, `LensArt`, `IrisAperture`, `SensorStack`, `PortDiagram`, `SceneArt`) | Thin wrappers only where a dynamic accessible name or fallback swap is needed |
| State | — | `ProductStateProvider`, selectors, URL sync, notice/announcer |
| Interaction | — | Tabs, rails, hotspots, sliders, configurator, modal, menu, scroll-spy |
| Motion | CSS (intro keyframes, reveal transitions, pulse) | Scene drivers (GSAP), counters (rAF), AF loop (rAF) |

### 2.6 Deployment model
Any static host that serves `out/` over HTTPS, serves `404.html` for unknown paths, serves extensionless routes (`/specs` → `specs.html`), and honours a `_headers`-style header file or equivalent (§21). No server runtime. No edge functions. The Reserve endpoint, if configured, is a **third-party/external URL** owned by the operator; it is not part of this system.

### 2.7 External integration boundary
Exactly one optional outbound integration: `POST` to `NEXT_PUBLIC_RESERVE_ENDPOINT` (§16.2). Everything else is same-origin. No analytics, tags, pixels, fonts-CDN or third-party scripts at runtime (fonts are self-hosted at build via `next/font`).

---

## 3. ARCHITECTURAL PRINCIPLES

| # | Principle | Technical rule (what / where) | How it is validated |
|---|---|---|---|
| P-1 | **Canonical data ownership** | Every product fact lives once in `src/content/models.ts` (+ `options.ts`, `lenses.ts`, `footnotes.ts`, …). JSX contains no product literals (ESLint `react/jsx-no-literals` on `components/**`). Compare, `/specs`, Models, Sensor, Endurance, Viewfinder, Connectivity and Configurator all read the same objects. | `tests/unit/content-parity.test.ts` (rendered DOM vs data), ESLint, AC-49 cross-section check |
| P-2 | **Minimal client JavaScript** | Server Components by default. Client islands listed in §6.2 are the *complete* set. Children-passing pattern keeps server markup inside client wrappers. | Bundle gate `scripts/check-budgets.mjs` (D-15), `"use client"` allow-list test |
| P-3 | **Progressive enhancement** | No-JS = full content + static scene layouts. JS adds interaction. Motion chunk loaded only when SCENE_MQ matches. | Playwright with `javaScriptEnabled:false` (AC-05, EC-20) |
| P-4 | **Native browser behaviour first** | Native scroll, native anchors (instant), native `<input type=range>`, `<details>`, `<table>`, native horizontal overflow rails. | Scroll-hijack e2e suite (§20) |
| P-5 | **Deterministic state** | `ProductState` transitions are pure functions; invalid states are unrepresentable at render time; totals are integer arithmetic. | Exhaustive 81-state unit test (§19) |
| P-6 | **Accessibility-first interaction** | Keyboard behaviour per design §9 is part of each component contract; ARIA only where native semantics are insufficient. | axe + keyboard e2e (AC-43/44) |
| P-7 | **Reduced-motion parity** | Static equivalent carries 100% of information; same functional AC pass in animated, reduced and gate-failed states (FR-166). | AC-38/40 matrix run in 3 modes |
| P-8 | **Performance-budget enforcement** | D-15 numbers are CI assertions, not guidelines (§14). | Lighthouse CI + bundle script, build fails on breach |
| P-9 | **Procedural visual system** | Default art = procedural SVG/CSS with node budgets; optional raster/video overrides always carry an SVG fallback (D-17). | Node-count test, asset-fallback e2e (EC-21) |
| P-10 | **Originality** | Ban-list scan on `src/` and `public/` (D-22); original motifs only. | `scripts/check-originality.mjs` in CI |
| P-11 | **Single-writer rule** | Only `ProductStateProvider` writes `ProductState`, the URL query, and `html[data-model|finish|kit]`. | Code review rule + unit test on write sites (§8.2) |
| P-12 | **No hidden modes** | The scene gate is one constant (`SCENE_MQ`) mirrored in CSS and JS and parity-tested. | `tests/unit/gate-parity.test.ts` |

---

## 4. TECHNOLOGY STACK

### 4.1 Required stack (D-02, D-19)

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Next.js 15** (App Router), `output: 'export'` | Latest 15.x patch at scaffold; exact version pinned in lockfile |
| UI runtime | **React 19** | Server Components + client islands |
| Language | **TypeScript** `strict: true` | Also `noUncheckedIndexedAccess`, `noImplicitOverride`, `exactOptionalPropertyTypes`; no `any` |
| Styling | **CSS Modules** + `src/styles/tokens.css` / `themes.css` (custom properties) | Breakpoints are literal values in CSS (design §12) |
| Animation | **GSAP 3** + **ScrollTrigger** + **`@gsap/react`** | Scene drivers only (§10) |
| Fonts | `next/font` (Bricolage Grotesque, Hanken Grotesk, JetBrains Mono), latin subset, variable (D-07) | TD-16 |
| Unit/component | **Vitest** + **Testing Library** (+ jsdom/happy-dom) | D-19 |
| E2E / visual / scroll | **Playwright** | D-19 |
| Accessibility | **`@axe-core/playwright`** | D-19 |
| Performance | **Lighthouse CI** (mobile preset) | D-19, D-15 |
| Package manager | npm, committed `package-lock.json` | Exact versions for `gsap`, `@gsap/react`, `next`, `react` |
| Node | Active LTS (≥ 20) | Build and CI only |

### 4.2 Linting / formatting / repo tooling (supporting, not product dependencies)

| Tool | Purpose |
|---|---|
| ESLint (`eslint-config-next`, `eslint-plugin-jsx-a11y`) | Code + a11y lint; no `any`; `ScrollTrigger.create` allowed only in the four scene drivers; pin allowed only for the four D-11 scenes; all snap APIs/configuration prohibited in every directory; no `localStorage`/analytics identifiers; `react/jsx-no-literals` on components |
| Stylelint | Bans every `scroll-snap-*` declaration and global `scroll-behavior: smooth`, hex colours outside token files, animated layout props, `box-shadow`/`filter` in transitions; allow-lists media-query literals |
| Prettier | Formatting |
| `tsc --noEmit` | Type gate |
| Custom Node scripts (`scripts/`) | Originality scan, budget gate, env validation, OG image render (Playwright), CSP/header generation, contrast check, parity checks |

### 4.3 Build / export specifics (`next.config`)

| Setting | Value | Reason |
|---|---|---|
| `output` | `'export'` | D-02 |
| `images.unoptimized` | `true` | No image server in static export; default art has no raster images |
| `trailingSlash` | `false` | Emits `specs.html`; canonical `/specs` (TD-17) |
| `reactStrictMode` | `true` | Dev-time double-invoke catches non-idempotent effects/GSAP setup |
| `poweredByHeader` | n/a (no server) | — |
| `experimental` | none required | Do not opt into experimental flags |
| `browserslist` | `last 2 Chrome versions, last 2 Edge versions, last 2 Firefox versions, last 2 Safari versions, iOS >= 16.4, last 2 Samsung versions` | D-16; keeps transpilation minimal |
| `NEXT_PUBLIC_*` | `NEXT_PUBLIC_RESERVE_ENDPOINT` (optional), `NEXT_PUBLIC_SITE_URL` (build config, TD-19) | Inlined at build |

### 4.4 Explicitly prohibited technologies

| Category | Prohibited |
|---|---|
| Motion/scroll | Framer Motion (and `motion`), **Lenis**, any smooth-scroll library, Locomotive, `scroll-snap` CSS, Lottie, CSS scroll-driven-animations migration (P3) |
| 3D / GPU | Three.js, WebGL, WebGPU, `<canvas>` shaders |
| Styling | Tailwind, any UI kit (MUI, Chakra, Radix themes, shadcn, etc.) |
| State | Redux, Zustand, Jotai, MobX, Recoil, XState, React Query/SWR |
| Backend | Database, ORM, auth libraries, session/cookie auth, payment SDKs, server actions, API routes, edge/middleware |
| Telemetry | Analytics, A/B testing, tag managers, session replay, error-reporting SaaS |
| Media | Required video; required raster assets |
| Other | Additional fonts, icon libraries (use ≤12 inline SVG icons), i18n libraries |

**Enforcement:** `tests/unit/no-banned-deps.test.ts` reads `package.json` + lockfile and fails on any of the above (name-pattern list in `tests/fixtures/banned-deps.json`). Stylelint/ESLint rules enforce the CSS/API-level bans.

### 4.5 Deployment assumptions
Static hosting with HTTPS; extensionless route resolution; custom 404; `_headers`-style config (Netlify / Cloudflare Pages / equivalent). Hosting vendor is **not** frozen (the report confirms this is an implementation decision); the contract is in §21. GitHub Pages–style hosts that cannot serve `/specs` for `specs.html` are unsupported unless `trailingSlash` is flipped (TD-17).

---

## 5. PROJECT STRUCTURE

The sources name `content/`, `components/`, `styles/`, `scripts/` (design §7, §8, §12; D-17, D-22). The structure below adapts the generic template accordingly (`content/` replaces `data/`).

```text
halden-iris/
├─ next.config.ts                 # output:'export', images.unoptimized, trailingSlash:false
├─ tsconfig.json                  # strict + extra strict flags
├─ package.json / package-lock.json
├─ .env.example                   # NEXT_PUBLIC_RESERVE_ENDPOINT, NEXT_PUBLIC_SITE_URL
├─ eslint.config.mjs · .stylelintrc.json · .prettierrc
├─ vitest.config.ts · playwright.config.ts · lighthouserc.json
├─ scripts/
│  ├─ check-originality.mjs       # D-22 scan of src/ and public/
│  ├─ check-budgets.mjs           # D-15 JS gzip + page-weight gate on out/
│  ├─ check-contrast.mjs          # token-pair contrast across 4 themes
│  ├─ check-gate-parity.mjs       # SCENE_MQ in CSS == JS constant
│  ├─ validate-env.mjs            # endpoint/site-url validation (fails build)
│  ├─ build-headers.mjs           # writes out/_headers (CSP hashes, cache)
│  └─ generate-og.mjs             # renders OG/Twitter PNG via Playwright
├─ public/
│  ├─ favicon.svg · robots.txt (or app/robots.ts)
│  └─ assets/                     # OPTIONAL override assets only (empty by default)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # html, fonts, bootstrap script, Providers, nav, footer, modal root
│  │  ├─ page.tsx                 # "/" — 14 sections in D-09 order
│  │  ├─ specs/page.tsx           # "/specs"
│  │  ├─ not-found.tsx            # 404.html
│  │  ├─ sitemap.ts · robots.ts   # force-static
│  │  ├─ opengraph-image.png · twitter-image.png   # generated by scripts/generate-og.mjs
│  │  └─ globals.css              # imports tokens/themes/base
│  ├─ styles/
│  │  ├─ tokens.css               # design §12 verbatim (+ art-finish block, TD-15)
│  │  ├─ themes.css               # [data-theme] maps, verbatim
│  │  ├─ base.css                 # reset, focus ring, html data-attr rules, SCENE_MQ blocks
│  │  └─ utilities.css            # .visually-hidden, .container helpers (no utility-class framework)
│  ├─ content/                    # THE canonical data layer (server+client importable, pure)
│  │  ├─ models.ts · options.ts · lenses.ts · hotspots.ts
│  │  ├─ copy.ts · highlights.ts · viewer.ts · sensor.ts · intelligence.ts
│  │  ├─ endurance.ts · viewfinder.ts · compare.ts · ownership.ts · values.ts
│  │  ├─ faq.ts · footnotes.ts · reserve.ts · site.ts · assets.ts
│  ├─ lib/
│  │  ├─ product/                 # types, availability, resolve, pricing, format, url, bootstrap, selectors
│  │  ├─ motion/                  # gate.ts, loader.ts, refresh.ts, scenes/{hero,viewer,sensor,lenses}.ts, split-lines.ts
│  │  ├─ art/                     # path builder, view/part registries, node-budget helpers
│  │  ├─ a11y/                    # focus-trap, inert helper, announce, id helpers
│  │  ├─ dom/                     # scroll-to-anchor (instant), hash-restore, observers
│  │  └─ seo/                     # metadata builders (titles, descriptions, canonical)
│  ├─ providers/
│  │  ├─ Providers.tsx            # composes providers (client)
│  │  ├─ ProductStateProvider.tsx
│  │  └─ ReserveProvider.tsx      # modal open/close/trigger (UI state, not product state)
│  ├─ hooks/                      # useSceneGate, useReducedMotion, useMotionBudget, useCountTo,
│  │                              # useFocusTrap, useRailControls, useSectionSpy, useInView
│  ├─ components/
│  │  ├─ layout/                  # Section, Container, SkipLink, GlobalNav, MobileMenu, ProductBar, Footer
│  │  ├─ sections/                # Hero, HighlightsRail, ProductViewer, SensorStory, ModelSelector,
│  │  │                           # IntelligenceSection, EnduranceSection, ViewfinderSection,
│  │  │                           # LensEcosystem, ConnectivitySection, Configurator, CompareSection,
│  │  │                           # OwnershipGrid, ValuesSection (one folder each)
│  │  ├─ specs/                   # SpecsPage parts: ModelSwitcher, SpecTable, Faq
│  │  ├─ reserve/                 # ReserveModal, ReserveForm
│  │  ├─ ui/                      # Button, Tabs, SegmentedControl, Slider, Modal, Popover, Counter,
│  │  │                           # Eyebrow, FootnoteRef, Icon, BenchBar, SpecChip, ConflictNotice
│  │  ├─ art/                     # ProductArt, LensArt, IrisAperture, PhotositeGrid, SensorStack,
│  │  │                           # PortDiagram, AutofocusScene, SceneArt, ArtDefs
│  │  ├─ motion/                  # SceneHost, RevealController, HeadingMasks, FootnoteController,
│  │  │                           # scene drivers (HeroDriver, ViewerDriver, SensorDriver, LensDriver)
│  │  └─ a11y/                    # LiveAnnouncer, VisuallyHidden, FocusReturn
│  └─ types/                      # ambient + shared types (ProductState, Content types)
└─ tests/
   ├─ unit/ · component/ · integration/
   ├─ e2e/                        # Playwright journeys + scroll/pin/a11y/perf specs
   ├─ visual/                     # screenshot baselines (chromium, pinned fonts)
   ├─ perf/                       # network/CLS/INP collectors
   └─ fixtures/                   # banned-deps.json, reference builds RB-1..3, viewport matrix
```

### 5.1 Directory responsibilities

| Directory | Responsibility | Rules |
|---|---|---|
| `src/app` | Route files, metadata, global CSS entry | Route files compose sections; no logic. `layout.tsx` is the only place providers/nav/footer mount. |
| `src/content` | Canonical, typed, *pure* data. No React, no DOM, no side effects. | Only place for copy and numbers (FR-176). Importable by RSC, islands, tests and scripts. Every record carries `illustrative: true` where required (§7.1). |
| `src/lib/product` | The product-state domain: types, availability, conflict resolution, pricing, formatting, URL codec, bootstrap string. | Pure functions, 100% unit-tested. No React imports (except `selectors.ts` hooks). |
| `src/lib/motion` | Motion plumbing: gate constant, lazy loader, refresh scheduler, the four scene factories. | Pinning is allowed only in the four canonical scene drivers; `ScrollTrigger.create` only in those drivers. Snap APIs/configuration are prohibited everywhere, including this directory. Native browser scrolling remains canonical. |
| `src/providers` | React context providers | One writer per concern (P-11). |
| `src/components/sections` | One folder per homepage section | Server Component default; island files named `*.client.tsx`. |
| `src/components/ui` | Reusable primitives | No product data inside. |
| `src/components/art` | Procedural SVG art | Server Components. Node budgets enforced. |
| `src/components/motion` | Hosts/drivers/controllers that attach behaviour to server markup | Client; GSAP imports permitted **only** in `*Driver.client.tsx` (lazy). |
| `src/styles` | Tokens, themes, base | `tokens.css` and `themes.css` copied verbatim from design §12 (plus TD-15 block). |
| `scripts` | Build/CI gates | Node ESM; no runtime impact. |
| `tests` | All automated tests | Mirrors layers in §19. |

### 5.2 File conventions
- `*.module.css` colocated with its component; no global class names except in `base.css`/`utilities.css`.
- `*.client.tsx` = file starts with `"use client"`. A test enumerates every `"use client"` file and compares against the allow-list in §6.2.
- Path alias `@/` → `src/`.
- No barrel re-exports from `content/` (keeps tree-shaking and import provenance obvious).

---

## 6. COMPONENT ARCHITECTURE

### 6.1 Composition hierarchy

```text
RootLayout (RSC)
├─ SkipLink
├─ GlobalNav (client menu island below 1024px)
├─ ProductBar (client observer; P1)
├─ main#main
│  ├─ /: Hero → HighlightsRail → ProductViewer → SensorStory → ModelSelector
│  │     → Intelligence → Endurance → Viewfinder → LensEcosystem
│  │     → Connectivity → Configurator → Compare → Ownership → Values
│  ├─ /specs: SpecsIntro → ModelSwitcher → grouped SpecTables → FAQ
│  └─ not-found: NotFoundContent
├─ Footer (RSC, shared footnotes/concept notice)
├─ ReserveModal host (client UI state only)
└─ one ProductStateProvider around routes that render model-dependent controls
```

The homepage order, IDs, themes and responsibilities are fixed by D-09/D-10. Section bodies and copy are RSC by default. A section is not marked client merely because it contains a small interactive island: pass server-rendered children into client wrappers where possible. Every client file is enumerated below; adding one requires updating the allow-list and proving necessity.

### 6.2 Complete client-island allow-list

Only these files/subtrees may contain `"use client"` or import browser-only APIs. Exact leaf files are implementation names; adding an island requires a TD update, not a product change.

| Island | Responsibility / inputs | Data and ProductState | Accessibility and motion | Component boundary |
|---|---|---|---|---|
| `providers/Providers.client.tsx` | Compose providers; accepts server-rendered children | Owns `ProductStateProvider`; owns Reserve UI state separately | No visual motion; context is not itself a focus trap | Client shell around RSC children |
| `providers/ProductStateProvider.client.tsx` | Single writer for product selection; initializer uses normalized URL/bootstrap state | Canonical selectors and pure product functions | Announces conflicts and debounced total; no visual-only state in domain | Client provider |
| `components/layout/GlobalNav.client.tsx` | Mobile menu toggle/sheet; nav links supplied by site data | Reads current model only if required for summary; Reserve provider | Menu focus trap, Escape, restore focus, inert/scroll lock; sheet transition per M-16 | Nav shell otherwise server-rendered |
| `components/layout/ProductBar.client.tsx` | Hero observer and section scroll spy | Reads selected model for Reserve summary | Observer only; M-16 entry/exit; absent below specified breakpoint/mobile landscape | Client bar |
| `components/sections/Hero.client.tsx` | Hero intro and scene host; accepts RSC hero copy/art | Opens modal from current build | Only M-01/M-02; owns Hero pin driver when gate passes | Small client wrapper; Hero copy/art remain RSC |
| `components/sections/HighlightsRail.client.tsx` | Native rail controls/progress; cards as children | No ProductState | Focusable labelled region, arrow-key movement; no snapping or programmatic smooth movement | Island around RSC cards |
| `components/sections/ProductViewer.client.tsx` | Stages, counter and finish swatches | Reads finish; swatch updates finish via provider | M-06 in gate; static stacked equivalent otherwise; stage text remains in DOM | RSC shell + client stage controller |
| `components/sections/SensorStory.client.tsx` | Readout meter and scene phases | Reads model selectors | M-07; static diagram and final accessible values out of gate/reduced | RSC shell + client driver |
| `components/sections/ModelSelector.client.tsx` | WAI-ARIA model tabs/panel | Reads/writes `model`; all figures from canonical selectors | Roving tabindex; M-09 only when motion allowed | Client control with server data props |
| `components/sections/Intelligence.client.tsx` | Pointer/touch-follow demo and static step controls | Reads model follow factor | M-10 rAF paused offscreen; static controls in reduced mode | RSC features + client stage |
| `components/sections/Endurance.client.tsx` | Ring/counters | Reads model | M-08/M-11; immediate values reduced/save-data/low-memory | RSC tiles + client counters |
| `components/sections/Viewfinder.client.tsx` | Native range control and preview | Reads model nits/verdict; stop data is canonical | M-12 direct manipulation; range name/value text exposed | RSC explanatory copy + client control |
| `components/sections/LensEcosystem.client.tsx` | Native fallback rail or gated horizontal scene | No ProductState; lens data static | M-13 only in gate; native controls otherwise | RSC cards + client track driver |
| `components/sections/Connectivity.client.tsx` | One-open-at-a-time hotspot controls/popovers | Reads model-specific port/card/battery values | Buttons, dialog semantics, Escape/focus return; M-14 pulse only | RSC diagram + client hotspot controller |
| `components/sections/Configurator.client.tsx` | Four option groups, preview selection and price | Reads/writes full ProductState; derived totals only | Radio semantics, disabled reasons, polite total announcement; M-15 | RSC shell with interactive form island |
| `components/sections/Compare.client.tsx` | Choose actions and selected-column state | Reads model, writes model on Choose | Semantic table stays RSC; native contained horizontal overflow | Client controls around server table |
| `components/specs/ModelSwitcher.client.tsx` | Sticky model selector | Reads/writes model | Tabs/segmented-control keyboard support; no required transition | RSC tables with client selector |
| `components/reserve/ReserveModal.client.tsx` | Modal visibility and submission state | Reads current build snapshot; never mutates product state | Focus trap, Escape, inert background, restore trigger; reduced-motion-safe | Shared dialog client island |
| `components/a11y/LiveAnnouncer.client.tsx` | Announce conflict/status messages | Receives provider messages | `aria-live="polite"`; no duplicate per-frame announcements | Small utility island |
| `components/motion/SceneDrivers.client.tsx` | Lazy import GSAP scene drivers when gate passes | Receives immutable scene data and selected values | Registers only Hero/Viewer/Sensor/Lens drivers; reverts all contexts | No section-wide client conversion |

The client boundary test allows only the listed provider/layout/interaction/motion files. Art components, Footer, FAQ `<details>`, tables, copy, ownership cards, and static section structures remain Server Components. If a listed control is split into helper files, those helpers remain inside its island and are explicitly enumerated by the same allow-list check.

### 6.3 Component contracts

| Component group | Responsibility and props/data | State / dependencies | Server/client | A11y and motion contract |
|---|---|---|---|---|
| `Container`, `Section`, `SkipLink` | Layout width, section ID/theme, first-focus link | Tokens only | Server | Main/section labels and 112px anchor offset; no motion |
| `GlobalNav`, `MobileMenu`, `ProductBar` | Global links and section navigation | ProductState read-only; Reserve UI context | Nav RSC + menu/bar island | Menu focus behavior; M-16 only; native instant anchors |
| `Hero`, `HighlightsRail` | Hero content/CTA; five highlight cards | Hero reads state only for modal summary; rail none | RSC content + listed island | M-01/02; rail uses native overflow and no snap |
| `ProductViewer`, `SensorStory` | Five product views; sensor stack and readout | finish/model selectors | RSC data/art + driver | M-06/07; stage text always in DOM |
| `ModelSelector`, capability sections | Model tabs and sensor/intelligence/endurance/viewfinder values | model read-only except selector writes | RSC content + controls | M-08–12 only as designed; values have text equivalents |
| `LensEcosystem`, `ConnectivitySection` | Six lenses; six port hotspots | lenses static; connectivity reads model | RSC data/art + controls | M-13/14; focusable hotspots and native rail fallback |
| `Configurator`, `CompareSection` | Valid build and table comparison | Full state read; configurator/Choose are writers through provider actions | RSC structure + islands | Radio groups, table headers, scoped horizontal overflow |
| `OwnershipGrid`, `ValuesSection`, `Footer` | Six ownership cards, three values blocks, concept/footnotes | Static content; values may receive state-free art | Server | Semantic headings/lists; motion only nonessential reveal/parallax per gate |
| `SpecsPage`, `SpecTable`, `Faq` | Full canonical spec groups, six FAQs | model switcher reads/writes shared selection | RSC except switcher | `<table>` with caption/`th scope`; FAQ uses native `<details>` |
| `ReserveModal`, `ReserveForm` | Build summary, name/email, external submission/fallback | Build snapshot read-only | Client | Modal contract in §13/§16; no payment/order semantics |
| UI primitives | Button, Tabs, Slider, Modal, Popover, Counter, BenchBar, SpecChip, FootnoteRef, Icon | No embedded product facts | Server if static; client only for behavior | Reusable keyboard/name/focus contracts; ≤12 inline SVG icons |
| ProductArt family | ProductArt, LensArt, IrisAperture, PhotositeGrid, SensorStack, PortDiagram, AutofocusScene, SceneArt | Props from canonical data (model/finish/view) | SVG/CSS art is RSC; thin state wrapper if attributes change | Decorative art hidden; meaningful art labelled; no motion logic inside art |
| Motion/accessibility utilities | SceneHost, drivers, RevealController, HeadingMasks, LiveAnnouncer, FocusReturn | Props/ref/context only | Client utilities | Drivers own GSAP lifecycle; a11y helpers never own product state |

No component may embed a duplicate product number or copy string in JSX. Motion is attached to stable semantic markup and must not remove or reorder accessible content.

---

## 7. DATA ARCHITECTURE

### 7.1 Canonical source and data modules

`src/content/` is the only source of product facts, copy, price, policy text, and footnotes. Modules are pure, typed, serializable data; no React, DOM, or side effects. `models.ts` is authoritative for model specifications, base prices and allowed finishes; `options.ts` for finish/kit/card availability and add-ons; `lenses.ts`, `hotspots.ts`, `viewfinder.ts`, `compare.ts`, `ownership.ts`, `faq.ts`, `copy.ts`, `footnotes.ts`, `assets.ts` and `site.ts` hold their respective canonical collections. `compare.ts` contains row/group keys and selectors, not copied model values.

All figures and policy records carry `illustrative: true` where required. Renderers consume data; they do not restate values. Tests compare Compare, `/specs`, section displays, URL/configurator and the source objects.

### 7.2 Canonical model fields

| Field | Iris S | Iris Pro | Iris Cine |
|---|---|---|---|
| Sensor | 33 MP stacked full-frame | 45 MP stacked full-frame | 45 MP stacked full-frame |
| Readout, full frame | 8.3 ms | 4.1 ms | 2.0 ms |
| Electronic burst | 20 fps | 40 fps | 60 fps |
| Subject lock vs Gen 1 | 1.8× | 2.6× | 3.1× |
| Readout speed vs S | 1.0× | 2.0× | 4.1× |
| Max usable ISO | 51,200 | 102,400 | 204,800 |
| Stabilisation | 6.5 stops | 8 stops | 9 stops |
| Video | 4K 60p 10-bit | 6K 60p 12-bit | 8K 60p RAW internal |
| Viewfinder | 3.7M-dot OLED, 1,000 nits | 5.76M-dot OLED, 2,000 nits | 9.4M-dot OLED, 3,000 nits |
| Battery / charge to 60% | 720 shots / 30 min | 640 shots / 25 min | 560 shots / 20 min |
| Weight with battery | 598 g | 652 g | 745 g |
| Cards | 2× SD UHS-II | SD UHS-II + CFexpress B | 2× CFexpress B |
| Data / video out | USB-C 10 Gbps / Micro HDMI | USB-C 20 Gbps / Full HDMI | USB-C 40 Gbps / Full HDMI |
| Wireless | Wi-Fi 6, BT 5.3 | Wi-Fi 6E, BT 5.4 | Wi-Fi 6E, BT 5.4 |
| Finishes | Graphite, Bone | Graphite, Bone, Forge | Graphite, Bone, Forge |
| Base price | ₹1,49,900 | ₹2,19,900 | ₹3,49,900 |

Other canonical data: follow factors S/Pro/Cine = 0.14/0.22/0.34; hotspot values follow model fields; all model/product figures illustrative. No value may be inferred from a product name or replaced with a plausible estimate.

### 7.3 Options, add-ons and compatibility

| Dimension | Values | Add-on | Availability |
|---|---|---:|---|
| Finish | Graphite, Bone, Forge | Forge +₹5,000 | Forge on Pro/Cine only |
| Kit | Body only, Zoom 24–70 f/2.8, Prime Trio (35/50/85) | ₹0, +₹74,900, +₹1,89,900 | Prime Trio on Pro/Cine only |
| Card | 128 GB, 512 GB, 1 TB | ₹0, +₹8,900, +₹16,900 | All models |

The exact six lens records and their focal lengths, apertures, weights and best-for text are transcribed from design §8.4. The six hotspots and model-dependent values come from design §8.5. No additional lenses or options are permitted.

### 7.4 Collections and exact cardinalities

| Data collection | Contract |
|---|---|
| Highlights | Exactly 5, canonical order/copy/anchor destinations from PRD |
| Product viewer | Exactly 5 stages: Body, Grip, Top deck, Rear, Mount |
| Sensor | Three captions and four layers: microlens, colour filter, photodiode, logic |
| Intelligence | Three features: Subject memory, Predictive lock, Eye priority |
| Lenses | Exactly 6 records, fixed across models |
| Hotspots | Exactly 6, in design order |
| Ownership | Exactly 6 cards: Pay your way, Guided setup, Trade-in, Two-year cover, Free delivery, Student pricing; each `policyIsIllustrative: true` |
| FAQ | Exactly 6 Q&As at `/specs#faq`; PRD OPD-11 wording and order |
| Values | Exactly 3 illustrative blocks |
| Footnotes | At least 11, method plus “Illustrative figure for a concept product.” |

Comparison groups MUST be, in order: **Imaging; Speed & Tracking; Video & Viewfinder; Endurance & Build; Storage & I/O; Finishes & Price.** Specs and Compare use one grouping definition and the same model selectors.

The six ownership records carry this exact body copy and `policyIsIllustrative: true`:

| Card | Canonical body copy |
|---|---|
| Pay your way | A concept-friendly payment path is shown here for the experience only. No payment is collected. |
| Guided setup | A guided first-use setup helps configure the body, kit and card around the build you selected. |
| Trade-in | This concept illustrates a trade-in path; no real valuation, eligibility or offer is provided. |
| Two-year cover | A two-year coverage concept is shown for storytelling only. It is not a real warranty or service commitment. |
| Free delivery | Delivery is presented as part of the concept journey; no real fulfilment or delivery promise is made. |
| Student pricing | A student-pricing concept is included for comparison; no real eligibility or discount exists. |

The FAQ contains exactly these six canonical Q&As, in order, on `/specs#faq`:

1. **Is Halden Iris a real camera?** No. Halden Iris is a fictional concept product created for design demonstration. Its specifications, prices and ownership policies are illustrative.
2. **Which Iris model is right for me?** Iris S is positioned for storytellers and weekend editors, Iris Pro for working photographers and hybrid shooters, and Iris Cine for film crews and broadcast.
3. **Can I change the model after building a configuration?** Yes. Changing the model updates the shared product state and resets only options that are unavailable on the new model.
4. **Are the specifications and prices real?** No. They are illustrative figures used to demonstrate the product experience and configuration logic.
5. **Can I reserve an Iris?** The Reserve flow is a demonstration only. It collects no payment and does not create a real order or inventory reservation.
6. **Why are some ownership benefits shown?** They demonstrate how an ownership layer could be presented. They are illustrative and do not represent real commercial terms.

Lens records are fixed: Prime 24 f/1.4, 520 g, “Interiors, landscapes, street”; Prime 35 f/1.4, 480 g, “Documentary, travel”; Prime 50 f/1.2, 690 g, “Portraits, low light”; Prime 85 f/1.4, 640 g, “Portraits, events”; Zoom 24–70 f/2.8, 810 g, “One-lens days”; Tele 70–200 f/2.8, 1,320 g, “Sport, wildlife”. Hotspots, in order: Data port; Video out; Card bay; Mic in; Headphone out; Battery door. Their model-dependent values are selected from the canonical models/options, never duplicated.

### 7.5 Viewfinder and other derived data

The three stops are exactly Studio — 500 lux; Overcast — 10,000 lux; Noon — 90,000 lux. Model brightness is S 1,000 nits, Pro 2,000 nits, Cine 3,000 nits. Per-model verdict strings are the resolved PRD OPD-09 content. Slider `aria-valuetext` names the stop and lux. Values are sourced once and never synthesized in components.

Price is integer arithmetic: base price + finish add-on + kit add-on + card add-on. Format only for display with `Intl.NumberFormat('en-IN', {style:'currency', currency:'INR'})`. Reference fixture totals: RB-1 ₹1,49,900; RB-2 ₹3,03,700; RB-3 ₹5,61,700. These are QA fixtures, not special product behavior.

### 7.6 Copy, footnotes and assets

All copy from the corrected PRD/design copy deck lives in `copy.ts` or the relevant content module. Footnote IDs, methods and references derive from design §8.6. `assets.ts` is an optional override manifest with dimensions, format, alt/meaningful flag, fallback art key and illustrative status. Missing/failed overrides always select procedural SVG/CSS art. No video dependency.

---

## 8. PRODUCT STATE MANAGEMENT

### 8.1 Type and defaults

```ts
type ProductState = {
  model: 's' | 'pro' | 'cine';
  finish: 'graphite' | 'bone' | 'forge';
  kit: 'body' | 'zoom' | 'primes';
  card: '128gb' | '512gb' | '1tb';
};
const DEFAULT_STATE = { model:'pro', finish:'graphite', kit:'body', card:'128gb' };
```

Allowed tokens/defaults are the PRD Proposed OPD-01/02 resolutions. They are adopted verbatim for implementation and are not new product behavior.

### 8.2 Single writer and transitions

Only `ProductStateProvider` commits selection changes. Callers dispatch typed intent actions (`setModel`, `setFinish`, `setKit`, `setCard`, `hydrateFromUrl`); a pure reducer/transition function validates the entire candidate before publishing it. Components never call `history`, mutate root data attributes, or maintain duplicate model/build state. Temporary pointer positions, modal visibility and animation progress are local UI state, not ProductState.

`setModel(next)` retains compatible finish/kit/card. If Forge or Prime Trio becomes unavailable, only that conflicting field resets to its default (Graphite or Body); a polite visible notice identifies the reset. No invalid state is observable. A failed/invalid URL token falls back per field; a valid model with conflicting finish/kit is kept while those fields reset (OPD-04).

### 8.3 Selectors and derived values

Pure selectors: `selectModel(state)`, `selectFinish`, `selectKit`, `selectCard`, `selectAvailability`, `selectPriceLines`, `selectTotal`, `selectLensPreview`, `selectViewfinder`, `selectConnectivity`, `selectCompareColumn`. Each reads canonical data only. Totals use integer rupees. A selector must be deterministic and has no DOM, network, clock, or random dependency.

### 8.4 Propagation

| Consumer | State dependencies |
|---|---|
| Hero/Reserve summary | Current build snapshot when opening modal |
| ProductViewer | finish; swatches dispatch finish |
| Sensor/Models/Intelligence/Endurance/Viewfinder | model |
| Connectivity hotspots | model |
| Configurator/art/price | model, finish, kit, card |
| Compare/Specs | model highlight/switcher; canonical model records for every column |
| URL/root `data-*` attrs | complete normalized state |

Every consumer receives selectors or typed props, never a copied partial global store. Comparison rows remain all models while selection only controls emphasis.

---

## 9. URL STATE

### 9.1 Codec contract

Query keys and tokens are `model=s|pro|cine`, `finish=graphite|bone|forge`, `kit=body|zoom|primes`, `card=128gb|512gb|1tb`. Serializer emits all four keys in that stable order and omits no default field; hash is preserved. Query is canonical state for shareable builds. URL parameters never contain PII or reservation form data.

### 9.2 Initialization and conflicts

At static build, render defaults. A minimal bootstrap reads `location.search` before interactive controls become available and normalizes through the same pure codec; React hydrates against the normalized state and must not produce a visible mismatch. Invalid/unknown values reset only their field to default, without a visible error (OPD-01/02). Compatibility resolution follows §8.2. No localStorage/sessionStorage persistence.

### 9.3 Write, history and navigation

After a committed user selection, use `history.replaceState` to replace the current URL, preserving path, unrelated supported hash, and scroll position; do not add an entry for each selection. On `popstate`, deserialize the current URL and dispatch a hydration transition without writing back recursively. Hash navigation uses native instant anchor behavior with the canonical 112px scroll offset. Refresh/share reconstructs selection from the URL.

Between `/` and `/specs`, preserve the serialized query and selected model (OPD-14); navigation links add no undocumented parameters. Canonical SEO URLs omit transient build query values and point to the route URL without query/hash. A direct invalid deep link falls back deterministically; it never creates an invalid combination.

---

## 10. MOTION ARCHITECTURE

### 10.1 Loading and lifecycle

The single `SCENE_MQ` is `(min-width:1024px) and (min-height:600px) and (prefers-reduced-motion:no-preference)`. It is mirrored in CSS/JS and parity-tested. Only after it matches may the motion loader import GSAP 3, ScrollTrigger and `@gsap/react`. Register plugins once. Each driver uses `useGSAP`/`gsap.context()` scoped to its root and returns/reverts every context, listener, observer and trigger on unmount or gate change. No section mounts its own global ticker.

All four drivers use native vertical page scroll, `ease:'none'`, `scrub:0.6`. Start at the scene top (`top top`); end values below are exact D-11 lengths. There is no additional pin and no snapping feature/API/property is used.

| Scene | Trigger / pin / start-end | Timeline and static behavior |
|---|---|---|
| Hero | `#overview`; pin scene root; `top top` → `+=160vh` | M-02: 9 aperture blades, product scale/translation, headline recedes, bloom/cue. In gate intro M-01. Out of gate: open iris, visible art, no pin; static under reduced motion. |
| ProductViewer | `#explore`; pin root; `top top` → `+=500vh` | M-06: five 100vh stages and pose keyframes, captions/counter; reversible. Else five stacked view blocks with same text/order. |
| SensorStory | `#sensor`; pin root; `top top` → `+=400vh` | M-07: grid → four-layer stack → readout scan. Else static labelled exploded diagram, three captions, final values. |
| LensEcosystem | `#lenses`; pin root; `top top` → distance `(trackWidth - viewportWidth) + 100vh` | M-13 bounded horizontal transform tied to vertical scroll. Else native horizontal rail with keyboard/touch/button access. |

GSAP duration is scroll distance for the scrubs; M-02/06/07/13 timings, holds, stage values and easing remain design-defined. `refresh()` is scheduled after fonts, image decode when relevant, and debounced resize/orientation change (200 ms); it is not called every frame. Resize recalculates the gate; leaving the gate reverts pins and restores static layout without stale spacer height. Scene setup is idempotent under React Strict Mode. Cleanup includes `ScrollTrigger.kill()` for owned triggers and context revert.

No motion code may set global scroll state, intercept wheel/touch, change scroll speed, or add a fifth pin. Stage text remains present and in reading order; opacity emphasis cannot remove it from the accessibility tree.

---

## 11. SCROLL ARCHITECTURE

**Authoritative rule: NATIVE BROWSER SCROLLING.** The page never substitutes a virtual scroll model.

The following mechanisms are prohibited everywhere in source and generated CSS: scroll-jacking; wheel/touch-wheel interception; smooth-scroll libraries; global `scroll-behavior: smooth`; CSS `scroll-snap-*`; GSAP `snap`; ScrollTrigger snap; page-level snapping or equivalent mechanisms. Native anchor navigation is instant. Lint/CI rejects forbidden declarations and configuration in every directory; scene code receives no exception. The word “snap” in policy or test descriptions is not an API permission.

Allowed: native anchors; native overflow rails; keyboard/button movement by one card using instant/native `scrollTo({behavior:'auto'})`; and bounded `translateX` of the LensEcosystem track while the browser continues its normal vertical scroll through that one pinned scene. Lens movement is a visual response to consumed native scroll distance: no wheel event is prevented, no global scroll position is rewritten, and leaving the scene resumes ordinary page scrolling. Thus it does not hijack page scrolling. No rail uses CSS snap points.

---

## 12. RESPONSIVE ARCHITECTURE

Breakpoints are only 480, 768, 1024, 1280, 1536 and 1920 px; `short` is landscape with `max-height:500px`. Containers, gutters, columns, fonts, spacing and themes come from design §§3/6/12. Do not add breakpoints.

| Context | Layout/navigation | Interaction/art/motion |
|---|---|---|
| <480 portrait | 4-column grid, 20px gutter; compact type scale; menu nav; no ProductBar | Stacked scenes, native rails, 44px targets, no pins |
| 480–767 | Same mobile structure, 4 columns | Same fallbacks, no ProductBar/pins |
| 768–1023 | 8 columns, 32px gutter; ProductBar per design rules | Tablet stacked media/control layouts; no pins (<1024) |
| 1024–1279 | 12 columns, 48px gutter; desktop nav; product label behavior per AC-03 | Pins only if height≥600 and motion allowed |
| 1280–1535 | 12 columns, up to 1440 container | Canonical desktop composition; pins under gate |
| 1536+ | 64px gutter, max container 1680 | Wider art/grid; pins under gate |
| Short landscape | Auto-height sections, hero two-column where possible, nav 48px, art ≤80vh, safe areas | No ProductBar, no pins; scene static equivalents |

Typography/spacing use fluid token clamps from the design system. Nav becomes a full-height menu sheet below 1024. Rails remain internally scrollable and must not create body overflow. Configurator art is desktop sticky; tablet stacks; mobile preview sticks near top with 40vh art height as specified. Compare uses a contained horizontal scroller and sticky first column on narrow screens. SVG art scales through viewBox/preserveAspectRatio and uses responsive CSS dimensions; essential labels never depend on hover. Touch uses native gestures, no long-press and no custom drag library requirement.

---

## 13. ACCESSIBILITY ARCHITECTURE

Target WCAG 2.2 AA and PRD AC-43/44. Use `header`, `nav`, `main`, `footer`, one route `h1`, sequential section `h2`, card `h3`; every section has `aria-labelledby`. The skip link is first focusable. Buttons are buttons, links are links, lists are lists, comparison/specifications are real tables with caption and scoped headers.

| Pattern | Contract |
|---|---|
| Keyboard/focus | Logical DOM order; visible 2px focus ring with required contrast; no trap except menu/modal; sticky bars never obscure focus; 112px scroll offset. |
| Tabs | WAI-ARIA tablist/tab/tabpanel; roving tabindex; Left/Right/Home/End; activation per PRD. Selection propagates globally. |
| Rails | Labelled focusable region; arrows move one card; controls identify region; no snap points. |
| Hotspots/popovers | Named buttons with `aria-expanded`, `aria-controls`; one open; Escape closes and returns focus; arrow keys move hotspot focus. Non-modal popovers do not trap focus. |
| Slider | Native range input with label, min/max/step and `aria-valuetext` such as “Midday, 90,000 lux”; legibility not conveyed by color alone. |
| Configurator | Four labelled radio groups; unavailable options expose reason through `aria-describedby`; total and reset notice announced politely (total debounce ≈400ms). |
| Modal | `role=dialog`, `aria-modal=true`, accessible title; initial focus inside; Tab trap, Escape close, inert background, restore invoking control; scroll lock only while modal open. |
| FAQ/tables | Six native `<details>` entries; tables have captions, row/column headers and scoped `th`; mobile overflow region named and keyboard accessible. |
| Art | Decorative SVG `aria-hidden=true`, `focusable=false`; meaningful product art has concise role/name; never duplicate large path descriptions. |
| Motion/DOM parity | Reduced motion disables pins/scrubs/parallax/tweens/line-split. Every scene's copy, order and actions remain in DOM in all modes. Stage emphasis never uses `display:none`/`aria-hidden` for required content. |
| Contrast/touch/zoom | Text ≥4.5:1, UI/large text ≥3:1; 44×44 targets with spacing; 200% text zoom and reflow at 320 CSS px. Respect reduced transparency and high contrast preferences. |

Automated axe checks are necessary but not sufficient; complete keyboard journey and screen-reader review are release gates. No critical operation depends on pointer, color, motion, hover, or audio.

---

## 14. PERFORMANCE ARCHITECTURE

All D-15 budgets are hard release gates: initial JS ≤200KB gzip; initial route page ≤1.2MB; LCP ≤2.0s; CLS ≤0.05; INP/TBT ≤200ms; Lighthouse Performance ≥90, Accessibility 100, Best Practices ≥95, SEO ≥95 on the defined mobile profile.

| Budget | Enforcement |
|---|---|
| RSC/client split | Server-render copy, tables, footer, FAQ, art markup and section structure. CI rejects any client directive outside §6.2 allow-list. |
| Hydration | Hydrate only listed controls; server and initial client use normalized default/bootstrap state; no whole-page provider-induced client rendering. Test no-JS parity. |
| Code splitting / GSAP | GSAP, ScrollTrigger and `@gsap/react` reside in a separate dynamic chunk imported only after the scene gate matches. No GSAP in reduced/mobile bundle path. Bundle report checks route initial JS and chunk attribution. |
| Assets | Inline/procedural SVG/CSS default; no raster/video LCP. Optional art is lazy below fold with dimensions/fallback; no runtime third-party assets. |
| Fonts | Self-host via `next/font`, Latin variable subsets, preload only display face needed for first view; metric-compatible fallback; no layout shift. |
| SVG | ≤400 nodes per scene art; SensorStack ≤1,200 nodes, using pattern fills rather than per-photosite DOM nodes. CI node-count fixture. |
| Layout stability | Reserve aspect ratios/dimensions for art and optional assets; no injected height on load; ScrollTrigger refresh after settled fonts/resize; pin spacing measured and reverted. CLS collector checks modal/pins/fonts. |
| Work scheduling | Counters/reticle run only while visible; rAF work is bounded and paused offscreen; transforms/opacity only except allowed SVG stroke/clip properties; no per-frame React state. |
| Budgets | `scripts/check-budgets.mjs` gzips route initial JS and totals initial transferred page resources from build manifest; fails CI at threshold. Lighthouse CI runs production static host, mobile preset and pinned version/config. |

No “budget pass” is inferred from a local development build. Record build commit, browser/profile and measured results as release evidence. A breach requires reducing implementation cost without removing specified information or behavior.

---

## 15. ASSET + PRODUCT ART ARCHITECTURE

Procedural SVG/CSS is the default under D-17. `ProductArt` composes view/part registries and finish/model props; `LensArt` represents only the six canonical lens records. `IrisAperture`, `PhotositeGrid`, `SensorStack`, `PortDiagram`, `AutofocusScene` and `SceneArt` are reusable art primitives. They render as semantic SVG/CSS without canvas/WebGL. The art layer has no product state writer and no GSAP imports.

Model variants come from canonical model values and `view`/part keys. Finish variants use named CSS variables/classes from the token system; do not add colors. Responsive sizing uses SVG viewBox and CSS, never alternate art that hides product information. SVG node budgets are ≤400 per scene and ≤1,200 for SensorStack. Pattern fills are preferred to repeated nodes.

Optional raster overrides are listed in `content/assets.ts` with intrinsic dimensions, loading priority, descriptive/decorative status and an SVG fallback. They are never required for LCP or comprehension. Video may be an optional enhancement only if the source document explicitly permits it; it may never be a required dependency, may not block interaction, and must have an equivalent static SVG/CSS scene. Reduced motion, failed fetch, unsupported format and save-data all fall back to static art. Decorative art is hidden from AT; meaningful art receives a concise accessible name.

---

## 16. RESERVE ARCHITECTURE

Reserve is an in-page modal and a concept demonstration. There is no backend, API route, server action, database, account, payment, order, or inventory. The modal displays a snapshot of the current model/finish/kit/card and itemized illustrative total; opening or closing it does not mutate ProductState.

### 16.1 Form and validation

Use the OPD-06 proposed field set: required full name (`autocomplete="name"`) and email (`autocomplete="email"`). Visible labels, input types, inline validation messages and `aria-describedby` links are required. Client validation checks required values and browser email validity; it is usability validation, not identity verification. No payment or address fields.

### 16.2 Submission modes

If `NEXT_PUBLIC_RESERVE_ENDPOINT` is a valid explicitly configured HTTPS endpoint, submit a documented JSON contract containing the two entered fields plus the illustrative build summary and concept marker. Validate scheme/host at build; do not permit `javascript:`, mixed-content or arbitrary runtime URL overrides. Use POST, bounded timeout, disabled duplicate submit during request, and no automatic retry. Treat response only as demo confirmation; never claim an actual reservation/order.

With no endpoint, submit via `mailto:` to the configured support address with URL-encoded subject/body and build summary. If endpoint submission fails, retain entered data, show the OPD-05 inline error, and offer “Send by e-mail instead.” Do not claim delivery. If the mail handler cannot open, keep the summary visible and provide a copyable text fallback; this is a technical fallback, not a new reservation channel. No PII is stored in URL, analytics or browser storage.

### 16.3 States and accessibility

States: idle → invalid (field errors) or submitting → success / failure. Success uses the OPD-06 concept/no-payment wording; failure preserves values and a fallback action. A polite status message announces transitions. Modal focus behavior follows §13: initial focus in dialog, focus trap, Escape, inert background, restore opener, no loss of build state. Loading does not use an indefinite spinner; disable duplicate submit and keep status text visible. Respect safe areas and reflow at 320px.

---

## 17. ROUTING + NAVIGATION

Exactly these routes exist: `/`, `/specs`, and framework not-found. Static export emits homepage, specs page and 404 document. Reserve remains a modal. Unknown paths show the specified not-found heading, sentence, shared nav/footer and link home (OPD-12). Hosting must map extensionless `/specs` to the exported page and serve the custom 404.

Global navigation links use native anchors and instant navigation: Iris → `#overview` on home (from specs, home); Lenses → `#lenses`; Compare → `#compare`; Specs → `/specs`; Reserve opens shared modal. Cross-route anchors navigate to `/` with the current query preserved and the requested hash. ProductBar scroll spy is observational only. Anchor offsets use 112px. Query state behavior is fully specified in §9; hash navigation does not add product-state history entries. No extra routes or route handlers.

---

## 18. SEO + METADATA

Use OPD-07 proposed titles verbatim: `/` “Halden Iris — Light, answered.”; `/specs` “Specifications — Halden Iris”; not-found “Page not found — Halden Iris”. Each description is one sentence identifying a fictional concept full-frame system and illustrative specifications/prices. Canonicals identify clean route URLs without configuration query or hash. `NEXT_PUBLIC_SITE_URL` is required for absolute metadata at deployment/build; invalid/missing production URL fails metadata validation rather than emitting a guessed domain.

Provide Open Graph and Twitter/X title, description, site URL and generated original concept image for each route. Image contains only Halden identity and concept designation; no reference-brand assets or commercial claim. Robots policy allows indexing of published demo routes unless deployment config explicitly marks a preview `noindex`. Generate sitemap for `/` and `/specs`; not-found excluded. Structured data is not required: fictional product data could imply a real purchasable product or price, so do not emit Product/Offer schema. No real-world commercial availability is claimed.

---

## 19. TESTING ARCHITECTURE

Required tools: Vitest + Testing Library, Playwright, `@axe-core/playwright`, Lighthouse CI (D-19). Tests use canonical data, fixed viewport/motion profiles and deterministic fixtures; no test fixture becomes special-case application logic.

| Layer | Required coverage |
|---|---|
| Unit | ProductState normalization and transitions; URL codec; defaults/invalid tokens/conflicts; option availability; integer price lines and RB-1/2/3 totals; selectors; canonical record counts/groups; viewfinder data; asset fallback metadata; scene-gate parity; no-banned-dependency/pattern checks. |
| Component | Configurator groups/disabled reasons/announcements; Tabs keyboard; native rails; FAQ count/order; Reserve validation/focus states; comparison table semantics; Specs table parity; hotspots; accessible names and reduced-motion rendering. |
| Integration | Model switch updates every dependent section, art, price, Compare highlight, Specs switcher, URL/root attrs; finish/kit/card propagation; reload/deep links; popstate; Compare/Specs/canonical parity; endpoint absent/success/failure fallback. |
| E2E | PRD journeys A–G; nav/menu and direct routes; exact section order/IDs; static fallback; no-JS content; scene gate, exactly four pins, backward scrub, resize cleanup; native scroll/no interception; modal keyboard/focus; mobile/table overflow; reduced motion/save-data; no horizontal page overflow. |
| Performance | Production export in Lighthouse CI; D-15 budgets; bundle gzip and page weight gate; LCP source check; CLS during font/pin/modal; INP/TBT; record browser/profile. |
| Accessibility | Axe on all routes; contrast script across themes; complete keyboard journey; manual screen-reader pass; 200% text and 320px reflow; modal/menu focus; scene DOM parity. |
| Originality / static host | Ban-list/manual originality review; no console warnings/errors; direct refresh on `/specs`; not-found behavior; security headers/CSP; asset fallback. |

Tests assert observable behavior rather than private implementation detail except where the architecture itself is a hard constraint: client allow-list, no prohibited scroll mechanism, no fifth pin, no backend route/dependency and canonical data ownership.

---

## 20. CRITICAL ACCEPTANCE TEST MATRIX

“D” maps CDR, “FR/AC” map corrected PRD, and “Test” names the implementation-level gate. Every row is release blocking for P0/P1 unless explicitly described otherwise.

| Requirement | Source trace | Acceptance evidence |
|---|---|---|
| Exact homepage section order, IDs and themes | D-09/D-10; FR-006; AC-48 | Playwright DOM order/IDs/theme snapshot equals canonical list. |
| Exactly four pinned scenes | D-11/D-12; FR-160; AC-40/48 | In-gate trigger inventory is precisely Hero, Viewer, Sensor, Lenses; all other components report no pin. |
| Scene gate and cleanup | D-12; FR-145/161; AC-05/08/11/18/40/42 | Test ≥1024×600/no-preference enables; all outside conditions disable; resize/unmount leaves no trigger/spacer. |
| Native scroll; NO snapping | D-11; FR-006/170; AC-48 | Static scan rejects snap APIs/properties/config everywhere; inspect computed CSS; verify native anchors/rail; no wheel listener prevents default. |
| NO CSS scroll snapping, ScrollTrigger snap, global smooth scroll, smooth-scroll library, or wheel interception | D-11; NG-09; AC-48 | CSS/JS/dependency lint and Playwright wheel/anchor behavior; no exceptions in scenes. |
| Reduced-motion parity | D-12/D-13; FR-159–166; AC-38/40 | Reduced profile has no pins/scrub/parallax/tweens/line splits; identical text/actions and final values. |
| One ProductState and URL persistence | D-14; FR-084/134–141; AC-14/23/24 | Cross-section model/build change, reload, direct query and browser back/forward stay normalized. |
| Invalid/conflicting recovery | FR-089/138/141; OPD-04; AC-25 | Invalid field defaulting; S+Forge/Prime Trio resets only conflicting fields, keeps model and announces reason. |
| Configurator total/compatibility | FR-080–089; AC-20–22 | RB-1 ₹1,49,900; RB-2 ₹3,03,700; RB-3 ₹5,61,700, line items, unavailable reasons and exact option set. |
| Canonical data, Compare and Specs parity | D-14; FR-093/125–130/176; AC-26/35/49 | Every displayed model value equals canonical source across sections/table/specs; comparison groups exact six names/order. |
| Viewfinder lux/nits | OPD-09; FR-060–065; AC-17 | Stops 500/10,000/90,000 lux and model peaks 1,000/2,000/3,000 nits; exact accessible text/verdicts. |
| Ownership and FAQ cardinality | OPD-11; FR-101/128; AC-28/36 | Exactly six ordered illustrative cards and exactly six ordered FAQ entries. |
| Keyboard journey/modal focus | FR-153/155; AC-32/44 | Keyboard-only journey; Escape closes; trap only menu/modal; focus returns to invoking Reserve control. |
| WCAG and axe | D-15; FR-151–158; AC-43/44 | Zero axe violations all routes, manual keyboard/AT evidence, AA contrast and zoom/reflow. |
| Lighthouse/performance D-15 | D-15; FR-182; AC-45 | Production mobile run meets all numeric budgets; bundle/page gates pass with captured report. |
| D-16 browsers | D-16; FR-183; AC-46 | Full functional suite on last two Chrome/Edge/Firefox/Safari, iOS Safari ≥16.4, last two Samsung Internet. |
| No horizontal page overflow | FR-146/149; AC-41/42 | Playwright viewport sweep from 320px; contained Compare/rails may scroll internally only. |
| Asset fallback/art constraints | D-17; FR-173/174; AC-49 | Missing optional art resolves to SVG/CSS; no required raster/video; SVG node budget passes. |
| Originality | D-22; FR-177; AC-47 | Automated banned-term scan plus manual review confirms no borrowed brand identity/assets/copy/layout reproduction. |
| No console errors/warnings | FR-178; AC-49 | Browser console collector clean for all journeys and route/motion profiles. |
| Static export/no backend | D-02/D-03; NG-05; AC-49 | Export contains required pages; dependency/route scan finds no server/API/database/auth/payment/inventory. |

---

## 21. SECURITY + DEPLOYMENT

Security is limited to the static site and optional external form integration. Serve HTTPS only; configure HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, restrictive `Permissions-Policy`, and CSP with only required self-hosted scripts/styles/fonts and the explicitly configured endpoint in `connect-src`. Avoid inline script where possible; if Next bootstrap requires it, generate hashes/nonces compatible with static hosting and test the actual deployed policy. Do not use `unsafe-eval` in production.

`NEXT_PUBLIC_RESERVE_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` are public build-time configuration, never secrets. Endpoint must be HTTPS and allowlisted by deployment configuration. The endpoint owner is responsible for CORS, abuse controls and retention. Client has bounded payload/timeout and no automatic retry. No form content is logged or persisted. Do not add analytics, cookies or identifiers.

Pin dependencies with lockfile, review advisories before release, avoid unused packages, and run dependency audit in CI. Static HTML/assets may use long immutable caching for hashed resources; HTML/metadata should revalidate according to host semantics. Verify direct `/specs`, custom 404, MIME types, CSP, fallback assets and cache rules from the production host. Host choice remains open; no server runtime or edge worker is required.

---

## 22. BROWSER SUPPORT

Support last two stable Chrome, Edge, Firefox and Safari; iOS Safari ≥16.4; last two Samsung Internet releases (D-16). Test the full critical journey and scene/fallback behavior. Feature-detect optional blur and motion APIs; unsupported blur becomes solid nav, unsupported scene capability uses static layout. Do not polyfill by adding a prohibited framework or changing product behavior.

---

## 23. IMPLEMENTATION PHASING

P0 + P1 together constitute launch scope (D-21/PRD §19.2). P2 is post-QA only; P3 is out of scope.

| Phase | Scope and dependencies | Exit evidence |
|---|---|---|
| 0 — Foundation | Static Next scaffold/export, tokens/themes, fonts, route shell, content types/data, lint/banned-tech/budget gates, product domain/codec tests. | Export and no-JS semantic pages; D-02 stack and D-15 gates wired. |
| 1 — P0 core | Art system, global nav, Hero, Highlights, Viewer, Models, Lens native rail, Connectivity, Configurator, Compare, Ownership, Values, Footer/footnotes; provider/URL state; reduced/static paths; responsive/a11y baseline. | P0 functional tests, RB fixture totals, no invalid states, zero extra pins. |
| 2 — P1 completion | Sensor, Intelligence, Endurance, Viewfinder, gated Lens pinned variant, ProductBar, swatches, Reserve modal/optional endpoint/mailto, `/specs`, FAQ, not-found, metadata/OG, originality scan, Lighthouse CI. | Full AC matrix, keyboard/axe, D-15/D-16, deployment smoke tests. |
| 3 — Release QA | Cross-browser, responsive/motion matrix, manual visual review, static-host headers/routing, perf retest. | All P0/P1 acceptance rows pass; no console errors; implementation handoff accepted. |
| Post-QA P2 | ModelSwitcher in ProductBar, copy-build-link, pause-animation toggle, route View Transitions, optional asset pipeline polish only after new ACs and QA. | Add acceptance criteria before build; preserve all CDR. |
| P3 — excluded | 3D/WebGL, shader, AR, sound, video-dependent experience, CSS scroll-driven migration. | Not implemented absent a new product decision and coordinated CDR/PRD change. |

Recommended ordering follows dependency direction: data/types → pure state/URL → static route/semantic content → reusable controls/art → local interactions → four scene drivers → Reserve and metadata → automated/manual QA. Avoid parallel copies of canonical data.

---

## 24. TRACEABILITY MATRIX

The following maps every canonical decision to PRD requirements, architecture and evidence. PRD FR/AC ranges are cross-references; implementation uses the exact acceptance text in the corrected PRD and §20 of this TRD.

| CDR | PRD trace | Technical architecture | Component/system | Test evidence |
|---|---|---|---|---|
| D-01 Fictional identity/illustrative | FR-113/114; AC-30/49 | Visible concept notice; illustrative data flags | `site`, Footer, all data | Copy/flag check; originality review |
| D-02 Stack/static export/prohibitions | FR-173–178; AC-49 | §§2/4/21; no backend runtime | App/export | Build/dependency/route scan |
| D-03 No backend/reserve boundary | FR-115–124; AC-32–34 | §16 external POST/mailto only | Reserve modal/form | Endpoint/no-endpoint/failure tests |
| D-04 Breakpoints/short | FR-142/143; AC-41/42 | §12 gate/context matrix | Layout and scene gate | Viewport sweep |
| D-05 Containers/gutters | FR-142; AC-41 | Tokens and container variants | Container | Visual viewport checks |
| D-06 Grid | FR-142; AC-41 | 4/8/12 column grid | Section/layout | Screenshot/layout checks |
| D-07 Fonts | FR-179/182; AC-45/48 | Self-hosted next/font | Root layout/tokens | Font/FOUT/CLS check |
| D-08 Palette | FR-167–172; AC-48 | Theme token map | Theme + CSS modules | Contrast/theme scan |
| D-09 Order and IDs | FR-006; AC-48 | Fixed section composition | Homepage | DOM order/ID assertion |
| D-10 Themes | FR-167–172; AC-48 | Fixed theme attribute per section | Section | Computed theme check |
| D-11 Four pins/native scroll | FR-006/160/170; AC-40/48 | §§10/11 | Four scene drivers only | Trigger inventory + no-snap scan |
| D-12 Scene gate/static equivalents | FR-145/161/166; AC-06/09/12/18/40 | One mirrored `SCENE_MQ` | Gate/scene drivers | Gate and parity tests |
| D-13 Motion values | FR-159–165; AC-05/08/11/38 | Preserve scrub 0.6/reveal timings | Motion utilities | Reduced/in-gate scene tests |
| D-14 ProductState/URL | FR-084/134–141; AC-14/23–25 | §§8/9 single writer | Provider/selectors | Unit + propagation + popstate |
| D-15 Budgets | FR-182; AC-43/45 | §14 hard CI gates | Bundle/perf scripts | Lighthouse and size reports |
| D-16 Browsers | FR-183; AC-46 | §22 | Whole application | Browser matrix |
| D-17 Art/fallback | FR-173/174; AC-49 | §15 procedural assets | Art family/manifest | Node budget/fallback test |
| D-18 en-IN/₹ | FR-082/175; AC-21/49 | Intl currency formatter | Price selectors | Exact fixture totals |
| D-19 Test stack | PRD §20/25; AC-43–51 | §19 | Vitest/Playwright/axe/LHCI | CI reports |
| D-20 Routes/modal | FR-001/115/125/132; AC-32/35–37 | §17 static route map | App router/nav/modal | Direct route/404 checks |
| D-21 Priority model | PRD §19; AC scope | §23 launch/P2/P3 | Release plan | Scope audit |
| D-22 Originality ban | FR-177; AC-47 | Automated scan + manual review | Script/content/art | Ban list and originality pass |

---

## 25. TECHNICAL DECISION REGISTER

These TDs resolve implementation mechanisms only. Where an entry adopts a PRD Proposed OPD, it is explicitly labeled as an adopted proposed resolution, not a newly invented product behavior.

| ID | Decision and rationale | Alternatives / rejected | Impact and observable behavior |
|---|---|---|---|
| TD-01 | Use a static Next App Router export (D-02). | Server runtime rejected: no backend and no dynamic data requirement. | Pre-rendered routes; same content with JS disabled. |
| TD-02 | Keep content RSC; client islands only per §6.2. | Whole-page client app rejected for hydration/bundle cost. | Interactions work while static copy/tables remain in HTML. |
| TD-03 | Canonical records live in pure `src/content` modules. | Per-component constants rejected because they diverge. | All views render the same values. |
| TD-04 | ProductState uses one provider and pure transition functions. | External state libraries rejected by source constraints. | Model/build changes propagate consistently. |
| TD-05 | URL is durable/shareable selection; writes replace current entry. | Local storage/new history entry per option rejected; OPD-01/02/04 adopted. | Refresh/share reproduces build; option changes do not flood Back history. |
| TD-06 | Dynamically import GSAP only when scene gate passes. | Eager import rejected for mobile/reduced JS budget. | No pinned motion outside the canonical gate. |
| TD-07 | Four isolated scene factories own their triggers and cleanup. | Global trigger manager rejected as harder to scope/teardown. | Exactly four reversible scenes; resize/unmount restores normal layout. |
| TD-08 | Native anchors and overflow rails use instant movement. | Smooth scroll/snapping/virtual scroll rejected by D-11. | Browser scroll remains native; rails remain directly operable. |
| TD-09 | Static art is SVG/CSS with optional manifested override. | Required raster/video rejected by D-17. | Missing media retains meaningful visual fallback. |
| TD-10 | Use native range, details and table semantics, enhancing as needed. | Div-based replicas rejected for accessibility. | Familiar keyboard/screen-reader operation and table semantics. |
| TD-11 | Reserve endpoint is optional HTTPS build config; mailto fallback. | API route/server action rejected by no-backend constraint. | No endpoint still offers the specified email handoff. |
| TD-12 | Avoid Product/Offer structured data. | Schema rejected because fictional product could appear purchasable. | Search metadata identifies concept without commercial claim. |
| TD-13 | Use app-router not-found export and host extensionless route mapping. | Additional route/rewrite service rejected. | `/specs` and 404 work on supported static hosts. |
| TD-14 | CI owns budget, originality, contrast, gate parity and no-snap scans. | Manual-only checks rejected for repeatable hard constraints. | Violations fail release pipeline before deployment. |
| TD-15 | Add only finish-specific art CSS variables to design tokens where needed. | Unregistered colors rejected. | Graphite/Bone/Forge recoloring follows canonical palette system. |
| TD-16 | Self-host canonical variable fonts via `next/font`. | Runtime font CDN rejected for privacy/performance. | No third-party runtime request; font metrics controlled. |
| TD-17 | Preserve extensionless `/specs` via static host mapping for `specs.html`. | Trailing-slash change rejected absent need; hosting vendors can provide mapping. | Canonical route remains `/specs`, direct refresh succeeds. |
| TD-18 | No structured product commerce schema; static metadata only. | Offer/availability markup rejected. | Metadata cannot imply real inventory, price offer or purchase. |
| TD-19 | `NEXT_PUBLIC_SITE_URL` supplies build-time absolute canonical/social URLs. | Guessing domain rejected. | Build fails if production URL is absent/invalid; no invented hostname. |
| TD-20 | Proposed OPDs remain as PRD-proposed resolutions in implementation contracts. | Silently inventing alternate product behavior rejected. | Resolved behavior matches cited proposal; owner may still review proposals. |

No TD changes content, models, price, scene count, copy, routes or audience. If observable behavior changes, revise the PRD/design before implementation.

---

## 26. RISKS + MITIGATIONS

| Risk | Probability / impact | Mitigation | Validation |
|---|---|---|---|
| GSAP lifecycle complexity/duplicate triggers | Medium / High | Four scoped contexts, gate parity, strict-mode idempotence, centralized cleanup | Trigger inventory, mount/unmount/resize e2e |
| Static export route/404 differences by host | Medium / High | Host contract for extensionless mapping and custom 404 | Production-host direct refresh and unknown-route checks |
| Hydration/bootstrap state mismatch | Medium / High | Shared pure codec/defaults; normalize before interactive hydration; no separate writer | SSR/hydration console and deep-link tests |
| Bundle exceeds 200KB gzip | Medium / High | RSC allow-list, conditional GSAP chunk, bundle report, no UI libraries | CI gzip budget per initial route |
| URL conflicts/unknown query values | Medium / Medium | Pure token parser and compatibility normalization; URL remains only persistent state | Exhaustive state/codec tests and browser history tests |
| Responsive pin failures | Medium / High | Single scene gate, static fallback, debounced refresh/revert | Viewport/orientation matrix including gate boundaries |
| Reduced-motion content parity | Low / High | DOM parity by construction; only visual motion changes | Same functional suite in reduced/out-of-gate modes |
| SVG complexity/layout/performance | Medium / High | Node ceilings, patterns, transform-only scene effects | CI node-count, Lighthouse, screenshot review |
| Browser differences in ScrollTrigger/SVG | Medium / Medium | D-16 matrix and static fallback on unsupported conditions | Cross-browser scene and interaction suite |
| Accessibility regressions from animated scenes/modals | Medium / High | Semantic server markup, focus contracts, axe plus manual run | Keyboard/AT tests and static parity |
| D-15 metrics fail on slower devices | Medium / High | Early performance budgets, lazy below-fold islands, no required media | Production mobile Lighthouse/Web Vitals |
| Reserve endpoint unavailable/CORS/abuse | Medium / Medium | Optional external HTTPS contract, timeout, no retry, mailto fallback; endpoint owner handles controls | Simulated success/failure/no endpoint and deployed CORS check |
| Optional art asset unavailable | Low / Low | Manifested static fallback with intrinsic dimensions | Block/404 asset request in e2e |
| CSP conflicts with static Next output | Medium / Medium | Generate/test hashes and exact connect-src; no unsafe-eval | Deployed CSP report and browser console |

---

## 27. IMPLEMENTATION HANDOFF

### 27.1 MUST BUILD

Implement the static Next.js 15/React 19/strict TypeScript export, exact routes and homepage order, tokenized CSS Modules, canonical typed content, one ProductState provider and URL codec, procedural ProductArt system, P0/P1 components and controls, four gated ScrollTrigger scenes with static equivalents, Specs/FAQ, Reserve modal with optional HTTPS endpoint and email fallback, SEO metadata, responsive layouts, WCAG behavior, D-15 budgets and D-19 testing gates.

### 27.2 MUST PRESERVE

Preserve CDR D-01 through D-22: fictional Halden product and concept labeling; specified stack and prohibitions; no backend; exact breakpoints/containers/grid/fonts/palette; exact homepage order/themes; exactly four pins and native scroll; scene gate and motion values; one `{model,finish,kit,card}` state; D-15 budgets; D-16 browsers; procedural art/fallback; en-IN/₹; test stack; exact routes; priority model; originality restrictions. The design CDR remains the authority for product behavior.

### 27.3 MUST TEST

Run every acceptance row in §20 and relevant PRD AC-01–AC-51: state/URL and fixture totals; canonical data/Compare/Specs parity; exact lux/nits and content counts; four-scene inventory/gate/cleanup/static parity; no snapping/smooth scrolling/wheel interception; responsive and browser matrix; keyboard/modal/axe/WCAG; Lighthouse/D-15; asset fallback; originality; console cleanliness; static routing/security headers.

### 27.4 MUST NOT INTRODUCE

Do not introduce a backend, database, authentication, payment, inventory, accounts, analytics, A/B tests, Tailwind, UI kits, Framer Motion, Lenis, Three.js, WebGL, WebGPU, Lottie, required video or raster, extra models/routes/lenses/finishes/kits/cards/FAQ entries/pinned scenes, page-level snapping, CSS scroll snapping, GSAP/ScrollTrigger snapping, global smooth scrolling, wheel interception, alternative page order, additional localization, or OS theme switching. No exception for a scene directory. Any product-scope change requires a coordinated source-document decision.

---

## 28. FINAL TRD SELF-AUDIT

| Audit | Result |
|---|---|
| Completeness | Sections 1–28 are present; referenced implementation sections are defined. |
| CDR | D-01 through D-22 are retained and traced in §24/§27. |
| Product data | Single canonical `src/content` source; option/card/lens/viewfinder/copy/footnote/asset collections defined. |
| State | One ProductState writer, deterministic selectors/transitions and URL synchronization. |
| Motion | Exactly four named pinned scenes; only their drivers may pin. |
| Scroll | Native browser scroll. Snapping, smooth-scroll mechanisms and wheel interception are prohibited everywhere. |
| Accessibility | WCAG 2.2 AA architecture and test evidence specified. |
| Performance | Every D-15 budget has an enforcement method. |
| Testing | Unit/component/integration/E2E/performance/a11y/browser requirements mapped to FR/AC/CDR. |
| Originality | D-22 automated and manual checks retained. |
| Scope | No new product requirements; proposed OPD resolutions are adopted as cited implementation contracts. |

**TRD STATUS: COMPLETE — READY FOR FINAL REVIEW**



