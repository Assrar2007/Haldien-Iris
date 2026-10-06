# design.md — Halden Iris: Visual, UX, Motion & Component Design System

> Status: v1.1 · Companion docs: `prd.md`, `trd.md`, `master-prompt.md`
> Authority order if documents ever disagree: **§0 Canonical Decisions Register (CDR) in this file → trd.md → prd.md → master-prompt.md.** The master prompt must never override the CDR.

---

## 0. Canonical Decisions Register (CDR)

Every other document repeats these decisions verbatim. Do not change one without changing all four files.

| ID | Decision |
|---|---|
| D-01 | **Product (original, fictional):** brand **Halden**, product **Halden Iris**, a full-frame mirrorless camera system in three models: **Iris S**, **Iris Pro**, **Iris Cine**. Site is a *concept/demo*; footer carries a concept notice. All figures are illustrative. |
| D-02 | **Stack:** Next.js 15 (App Router, `output: 'export'` static), React 19, TypeScript (strict), **CSS Modules + `tokens.css` custom properties**, **GSAP 3 + ScrollTrigger + `@gsap/react`**. **Not used:** Lenis, Framer Motion, Three.js/WebGL, Lottie, Tailwind, UI kits, state libraries. |
| D-03 | **No backend.** RSC for static content, client islands for interactive parts. Reserve form posts to optional `NEXT_PUBLIC_RESERVE_ENDPOINT`; without it falls back to `mailto:`. |
| D-04 | **Breakpoints:** `sm 480 · md 768 · lg 1024 · xl 1280 · 2xl 1536 · 3xl 1920` (min-width). Plus `short` = `(orientation: landscape) and (max-height: 500px)` for mobile landscape. |
| D-05 | **Containers:** narrow 720 · content 1200 · wide 1440 · max 1680. **Gutters:** 20 (<768) · 32 (768–1023) · 48 (1024–1535) · 64 (≥1536). |
| D-06 | **Grid:** 4 col (<768) · 8 col (768–1023) · 12 col (≥1024). Gap 16 / 20 / 24. |
| D-07 | **Fonts (self-hosted via `next/font`, latin subset, variable):** Bricolage Grotesque (display), Hanken Grotesk (text), JetBrains Mono (data/labels). |
| D-08 | **Palette:** Void `#0B0B0D`, Graphite `#141417`, Carbon `#1C1C21`, Paper `#F3F0EA`, Paper-2 `#E9E5DD`, Ink `#121214`, Ivory text `#F4F1EC`, single accent **Ember `#FF5A2C`**, data accent **Amber `#FFC857`**. Full tokens in §12. |
| D-09 | **Page order & IDs (route `/`):** `#overview` Hero → `#highlights` → `#explore` ProductViewer → `#sensor` → `#models` → `#intelligence` → `#endurance` → `#viewfinder` → `#lenses` → `#connectivity` → `#build` Configurator → `#compare` → `#why-halden` Ownership → `#values` → Footer. |
| D-10 | **Themes per section:** Hero dark · Highlights dark · Viewer dark-2 · Sensor dark · Models light · Intelligence dark-2 · Endurance dark · Viewfinder dark-2 · Lenses dark · Connectivity light-2 · Build light · Compare light-2 · Ownership light · Values dark · Footer light-2. |
| D-11 | **Pinned (scroll-scrubbed) scenes — exactly four:** Hero (`+=160vh`), ProductViewer (`+=500vh`), SensorStory (`+=400vh`), LensEcosystem horizontal (`+=track overflow + 100vh`). Nothing else pins. No scroll snapping, no smooth-scroll library, native scroll only. |
| D-12 | **Scene gate (`SCENE_MQ`):** `(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)`. Outside it, scenes render as stacked static layouts (§5.3). |
| D-13 | **Scrub smoothing:** `scrub: 0.6`. **Reveal defaults:** 700 ms `expo.out`, 24 px rise, once. |
| D-14 | **Global state:** single `ProductStateProvider` = `{ model: 's'|'pro'|'cine', finish, kit, card }`, URL-synced (`?model=pro&finish=bone&kit=zoom&card=512`). Default `model=pro`. |
| D-15 | **Budgets:** initial JS ≤ 200 KB gzip (route `/`), initial page weight ≤ 1.2 MB, LCP ≤ 2.0 s, CLS ≤ 0.05, INP ≤ 200 ms, TBT ≤ 200 ms (Lighthouse mobile). Lighthouse: Perf ≥ 90, A11y 100, BP ≥ 95, SEO ≥ 95. |
| D-16 | **Browsers:** last 2 stable Chrome, Edge, Firefox, Safari; iOS Safari ≥ 16.4; Samsung Internet last 2. |
| D-17 | **Assets:** default is procedural **SVG/CSS art** (`ProductArt`, `LensArt`, etc.). Optional overrides via `content/assets.ts` manifest. No video is required. |
| D-18 | **Locale/currency:** `en-IN`, prices in ₹ via `Intl.NumberFormat`. |
| D-19 | **Test stack:** Vitest + Testing Library (unit), Playwright (e2e/visual/scroll-scene), `@axe-core/playwright`, Lighthouse CI. |
| D-20 | **Routes:** `/` (P0), `/specs` (P1), `not-found` (P1). Reserve is an in-page modal (P1). |
| D-21 | **Priorities:** P0 essential · P1 important · P2 enhancement · P3 experimental. Build = all P0 + P1. P2 only after QA passes. P3 never built unless asked. |
| D-22 | **Originality ban list** (scanned by `scripts/check-originality.mjs` in `src/` and `public/`): `Apple`, `MacBook`, `macOS`, `iPhone`, `Liquid Retina`, `Neural Engine`, `Think different`, `M5`, `Space Black`. |

---

## 1. Reference analysis

**Method and honesty note.** The reference page (Apple India MacBook Pro overview) was read as extracted text and structure: section order, headings, link targets, image alt-text and footnotes. Computed CSS, video files and live scroll behaviour were **not** observable. Items marked **[Observed]** come from the page content. Items marked **[Inferred]** are professional reconstructions of the likely mechanics, to be used as *principles*, not measurements.

### 1.1 Page structure [Observed]

1. Global nav (Store, Mac, iPad … Support, search, bag) → **local nav** (product name; Overview / Tech Specs / Compare / Switch; primary "Buy" button).
2. **Hero:** product name, one-line tagline, chip-family line, single CTA, hero artwork that morphs shape (a V formed by two laptops referencing the chip name).
3. **"Get the highlights"** horizontal media-card gallery, five cards, each pairing one big statement with one image; plus "Watch the film".
4. **"Take a closer look"** product viewer: a sticky stage cycling through size → colour → display → connectivity → camera → audio → durability, each with one short paragraph.
5. **Performance:** chip-tier explainer; tabbed per chip with spec chips (cores, memory) and **benchmark bars normalised to an old baseline (1×)**; sub-tabs per size.
6. **AI:** three stacked subsections (apps, in-app tools, system AI) then a privacy sub-block.
7. **Battery:** one oversized claim ("Up to 24 hours") with a secondary comparison stat.
8. **OS showcase** with four sub-features; **device continuity** with a tabbed five-feature demo.
9. **App categories:** nine-tab selector, each tab = one image, one sentence, list of app names.
10. **Display:** stat strip (nits, contrast, colours) then four sub-features (nano-texture, EDR, ProMotion, multi-display).
11. **Camera**, **Ports & connectivity**, **Security** (three icon columns).
12. **Upgrade selector** ("select your current model" → personalised benefit list), trade-in.
13. **"Why buy here"** card strip (financing, customise, education, setup, delivery, trade-in, specialist, app).
14. **Keep exploring** two-product contrast card, **Environment** (3 expandable claims), **Values** (3 columns).
15. Footer with sitemap, **53 numbered footnotes** (each claim carries a superscript reference), legal links.

### 1.2 Design mechanics behind the effect

**Hierarchy by scale jump, not decoration** [Inferred]. Display headlines sit roughly 3–5× the body size, with only about 4–5 distinct sizes visible per viewport. A page that uses few sizes with big ratios reads as confident; many close sizes read as busy. Weight stays narrow (regular for body, semibold for heads), so size and colour carry hierarchy.

**One idea per viewport.** Each section's first screen holds one claim, one visual and almost nothing else. Detail is pushed *down* (scroll) or *in* (tabs, modals, footnotes) instead of *across*. This progressive disclosure keeps content density low while the total content remains very large.

**Whitespace is structural.** Section padding is large (inferred ~100–180 px desktop) and text columns are narrow (headlines ~20–30 characters/line, body ~45–60). Narrow measure + large margins make small copy look intentional.

**Colour blocking for pacing** [Observed in alt text/section content, inferred in values]. Alternating dark and light sections create a rhythm of "cinema" (dark, product-as-light-source) and "reading" (light, comparison/decision). Section backgrounds match the photography background so product images dissolve into the page with no visible rectangle.

**Elevation without shadows.** Cards rely on luminance steps (a slightly lighter surface than the background) and large radii (inferred 24–40 px for media cards) instead of drop shadows. Depth comes from overlap and scale, not blur.

**Numbers as typography.** Claims ("Up to 24 hours") are set as huge numerals with a small unit and a footnote marker. The number is the graphic. Benchmarks are bars normalised to a 1× baseline so comparison is perceived in length, not read.

**Footnote system as trust layer** [Observed]. Every performance claim has a superscript linking to precise test conditions at the page end. This allows bold front-of-page claims while staying accountable.

**Tabs and selectors as the interaction core** [Observed]. Chip tabs, app categories, continuity features and the upgrade selector are all the same pattern: a small control that swaps one visual + one paragraph. Interaction is cheap to build, easy to understand, and keeps scroll length bounded.

**Scroll as a timeline** [Inferred from structure: "product viewer", "hero artwork morph", frame-based media names like `startframe/endframe`]. Heroes and viewer sections are almost certainly scroll-scrubbed sequences: image/video frames tied to scroll position, with copy swapped at thresholds. Everything else uses simple enter-viewport reveals.

### 1.3 What we borrow vs. what we do differently

| Borrowed principle | Our original execution |
|---|---|
| Big-number typographic claims | Mono-labelled numerals with ember tick marks, counted up on entry |
| One idea per viewport | Same pacing, but **asymmetric left-anchored** layouts, not centre-stacked |
| Scrubbed hero/viewer | Hero is an **aperture iris opening**; viewer is a **camera-pose orbit** |
| Dark/light rhythm | **Warm** graphite + ivory/paper, one ember accent, **stacked-sheet seams** |
| Tabbed disclosure | Model tabs drive *every* section via global state (D-14) |
| Footnote trust layer | Same discipline, original numbering/typographic treatment |
| Benchmark bars vs baseline | Bars with amber fill + tick for "Gen 1 = 1.0×" baseline |

---

## 2. Original design direction: "Calibrated Warmth"

**Premise.** Halden Iris is an instrument. The site should feel like looking through a precisely machined viewfinder: dark, quiet, exact, then warm when light arrives.

**Signature motifs (use consistently; they are the identity):**
1. **The Iris.** Nine-blade aperture. Hero reveal, section-open ornament, loading-free transitions, button focus ring echo.
2. **Photosite grid.** A fine dot/cell grid used in Sensor, backgrounds of data panels and Values.
3. **Registration marks.** Small crosshair corners on media and data panels, plus mono labels (`F/1.4 · 1/4000 · ISO 100`) as eyebrows.
4. **Stacked sheets.** Theme changes happen as a rounded-top "sheet" sliding over the previous one (radius 32 desktop / 20 mobile, 1 px top highlight line). No gradients across seams.
5. **Ember as light.** Accent appears only where light "enters": CTAs, active states, data fills, the iris opening. Never decorative text colour at body size.

**Voice.** Short declaratives, concrete nouns, no hype adjectives. Headlines ≤ 8 words. Body ≤ 28 words per paragraph in hero/feature blocks.

**Layout posture.** Display headlines **left-aligned on a 12-col grid, spanning cols 1–7** with media bleeding right. Centre alignment is reserved for the hero tagline and the Configurator price. This alone separates us from the reference's centre-stacked rhythm.

---

## 3. Visual system

### 3.1 Colour

| Role | Token | Hex | Use |
|---|---|---|---|
| Background deepest | `--c-void` | `#0B0B0D` | Dark themes' base |
| Background | `--c-graphite` | `#141417` | dark-2 base |
| Surface | `--c-carbon` | `#1C1C21` | cards on dark |
| Surface raised | `--c-carbon-2` | `#24242A` | hover/pressed cards on dark |
| Light base | `--c-paper` | `#F3F0EA` | light theme base |
| Light base 2 | `--c-paper-2` | `#E9E5DD` | light-2 base |
| Light card | `--c-paper-card` | `#FBFAF7` | cards on light |
| Ink | `--c-ink` | `#121214` | text on light |
| Ivory | `--c-ivory` | `#F4F1EC` | text on dark |
| Ember | `--c-ember` | `#FF5A2C` | primary accent |
| Ember hover | `--c-ember-hi` | `#FF7348` | hover |
| Ember deep | `--c-ember-lo` | `#D93F14` | pressed, text-on-light accent |
| Amber | `--c-amber` | `#FFC857` | data fills, baseline ticks |

**Contrast rules (verified targets):** Ivory on Void ≥ 15:1; secondary text `#A9A6A0` on Void ≈ 8:1; tertiary `#86837E` on Void ≈ 5:1 (large/non-essential only); Ink on Paper ≥ 15:1; light secondary `#5B5851` on Paper ≈ 6.4:1; Void text on Ember button ≈ 6.9:1. Ember `#FF5A2C` as **text on Paper fails 4.5:1** → use `--c-ember-lo` for accent text on light. All pairs must be re-verified with a script in QA.

**Gradients (restrained):** (1) *Hero bloom*: radial, Ember at 14% alpha → transparent, 60% radius, behind product only. (2) *Sheet highlight*: 1 px linear top line `rgba(255,255,255,.10)`. (3) *Metal sheen* inside ProductArt (linear, 3 stops). No full-section gradients, no gradient text.

### 3.2 Typography

| Style | Family | Size (fluid) | Weight | Line-height | Tracking | Use |
|---|---|---|---|---|---|---|
| `display-xxl` | Display | `clamp(3.5rem, 2rem + 7.5vw, 8.5rem)` | 600 | 0.95 | -0.04em | Hero title only |
| `display-xl` | Display | `clamp(2.75rem, 1.6rem + 5vw, 6rem)` | 600 | 0.98 | -0.035em | Section statements |
| `display-l` | Display | `clamp(2.25rem, 1.5rem + 3.2vw, 4rem)` | 600 | 1.02 | -0.03em | Sub-statements, big numerals |
| `headline` | Display | `clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)` | 600 | 1.1 | -0.02em | Card/feature heads |
| `title` | Display | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 600 | 1.25 | -0.01em | Small heads |
| `body-l` | Text | `clamp(1.125rem, 1.05rem + 0.3vw, 1.375rem)` | 400 | 1.45 | 0 | Lead paragraphs |
| `body` | Text | `1rem` | 400 | 1.55 | 0 | Default |
| `caption` | Text | `0.8125rem` | 400 | 1.45 | 0.01em | Captions |
| `eyebrow` | Mono | `0.75rem` | 500 | 1.3 | 0.12em, uppercase | Labels, data |
| `footnote` | Text | `0.75rem` | 400 | 1.5 | 0.005em | Legal |
| `numeral` | Display | `clamp(4rem, 2rem + 10vw, 11rem)` | 600 | 0.9 | -0.05em | Big stat numbers (`font-variant-numeric: tabular-nums`) |

**Measure:** headlines max **14 ch per display line at xxl, ≈ 22 ch at xl/l**; body max **62 ch**; captions max 46 ch. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. Hanging punctuation where supported. Never justify.

**Fallbacks:** each `next/font` instance gets `adjustFontFallback` so swap causes < 0.01 CLS. Stacks: Display → `system-ui, "Segoe UI", Roboto, sans-serif`; Text same; Mono → `ui-monospace, "SF Mono", Menlo, monospace`.

### 3.3 Grid, containers, spacing

- Containers per D-05; `Container` component takes `size="narrow|content|wide|max"`. Hero and media may bleed full-width; text never does.
- Grid per D-06; gap 16/20/24. Display statements span cols **1–7** (≥1024), **1–6** (768–1023), **1–4** (<768). Supporting media spans the remainder or bleeds right.
- **Spacing scale (4 px base):** `0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`. **Section padding-block:** `clamp(96px, 12vw, 192px)`; **intra-section gap** between statement and media: 64–96 px desktop / 40 px mobile.
- **Density rule:** a viewport holds at most one `display-*` + one `body-l` + one primary media + ≤ 1 CTA. Anything more is moved into disclosure (tabs, hotspots, footnotes).

### 3.4 Radius, elevation, borders

- Radius: `--r-xs 6` (inputs) · `--r-sm 12` (chips, tooltips) · `--r-md 20` (cards) · `--r-lg 32` (media, sheets, desktop) · `--r-sheet-sm 20` (sheets, mobile) · `--r-pill 999`.
- Elevation on dark: `--shadow-1: inset 0 1px 0 rgba(255,255,255,.06)` (surface highlight), `--shadow-2: 0 12px 40px -12px rgba(0,0,0,.6)`, `--glow-ember: 0 0 0 1px rgba(255,90,44,.4), 0 8px 32px -8px rgba(255,90,44,.45)`. On light: `--shadow-1l: 0 1px 0 rgba(18,18,20,.06)`, `--shadow-2l: 0 16px 40px -20px rgba(18,18,20,.25)`.
- Borders: 1 px `--line` (white 10% on dark, ink 12% on light). Never 2 px except focus.

### 3.5 Themes

`[data-theme]` on `<Section>` remaps semantic tokens (`--bg, --surface, --surface-2, --text, --text-2, --text-3, --line, --accent, --accent-text`). Four themes: `dark`, `dark-2`, `light`, `light-2` (§12). No OS dark-mode switching: the page is intentionally cinematic. `color-scheme: dark light` is set so native controls adapt per section.

### 3.6 Product imagery & art direction

- **Default art is procedural SVG** (D-17). `ProductArt` renders the camera body from layered primitives (rounded body path, grip, top deck dials, lens mount, rear screen, hot-shoe) with a **3-stop metal sheen**, an inner highlight stroke, and a soft contact shadow ellipse. Views: `front`, `three-quarter`, `top`, `rear`, `side-ports`. Props: `view`, `finish`, `lens`, `progress` (pose morph 0–1).
- **Backgrounds match the artwork** so there are no rectangles. A faint ember bloom sits behind the product on dark; a soft paper shadow on light.
- **Lighting rule:** key light top-left, rim light cool-neutral from right (never colour-tinted). Specular highlights live on edges only.
- **Missing raster/video assets** (see master prompt): never ship grey boxes or stock hot-links. Use `ProductArt`, `LensArt`, `SensorStack`, `PortDiagram`.
- **If real assets are supplied** via `content/assets.ts`: AVIF/WebP + PNG fallback, transparent background cut-outs for product, 16:9 posters for any video, always paired with an SVG fallback.

---

## 4. Section blueprint

Legend: **P** = priority (D-21). **Theme** per D-10. All sections are `<Section id data-theme>` with an accessible `aria-labelledby` heading.

### 4.0 GlobalNav (P0) and ProductBar (P1)
- **GlobalNav:** fixed, height 64 (desktop) / 56 (mobile). Left: Halden wordmark + iris glyph. Centre (≥1024): `Iris · Lenses · Specs · Compare`. Right: `Reserve` (Button, ember, small). <1024: wordmark + MenuToggle. Transparent at top; after 8 px scroll: `rgba(11,11,13,.72)` + `backdrop-filter: blur(20px) saturate(140%)` (solid `#0B0B0D` fallback via `@supports not`). Does not hide on scroll.
- **MobileMenu:** full-height sheet; large links (display-l); focus trap; Esc closes; body scroll locked; link stagger 40 ms.
- **ProductBar:** 48 px bar under GlobalNav that **slides in once Hero exits** (M-16). Left: "Iris" + scroll-spy label of current section (from D-09 list). Right: Reserve. Hidden <768 (GlobalNav already has Reserve). P2 adds the global ModelSwitcher (segmented S / Pro / Cine) here.

### 4.1 Hero `#overview` — theme dark — P0
- **Purpose:** emotional hook + product understood in 3 seconds.
- **Content:** eyebrow `HALDEN IRIS · FULL-FRAME`; `display-xxl` **"Light, answered."**; body-l "A full-frame camera system with a sensor that reads faster than motion and autofocus that decides before you do."; CTAs: **Reserve yours** (primary) + **Explore Iris** (ghost → `#explore`); mono strip `3 MODELS · 33–45 MP · UP TO 60 FPS`.
- **Visual:** `IrisAperture` (9 blades, SVG) centred, 78vmin, closed at load; `ProductArt` three-quarter behind/inside it. Ember bloom.
- **Interaction:** M-01 intro, then M-02 scrub (iris opens, product emerges, headline recedes). Scroll cue (mono "SCROLL", 1 px line) fades after first scroll.
- **Fallback (<SCENE_MQ):** iris is open, product visible, no pin; intro animation only (once, 900 ms) unless reduced-motion (static).

### 4.2 HighlightsRail `#highlights` — dark — P0
- Heading "The short version." Five cards (media-card 4:5 desktop, 3:4 mobile; width 38vw clamp 300–560), each: mono index `01`, headline, 1 sentence, art. Cards: **Models · Intelligence · Endurance · Viewfinder · Lenses**; each links to its section.
- Native horizontal overflow rail with prev/next buttons (≥768) and a progress bar (1 px track, ember thumb). The rail MUST NOT use CSS scroll snapping; button activation advances by one card width + gap using native, instant scrolling.  Left padding aligns with container; trailing peek 8 vw.

### 4.3 ProductViewer `#explore` — dark-2 — P0 (swatches P1)
- Heading "Look closer."; pinned stage with `ProductArt` posing through **5 stages**: `Body` (three-quarter) → `Grip` (side) → `Top deck` (top) → `Rear` (rear, screen + joystick) → `Mount` (front, lens off, sensor visible). Each stage: one `headline` + ≤ 24-word body at left; mono stage counter `02 / 05`; progress dots at right.
- Last stage reveals `SwatchPicker` (Graphite, Bone, Forge) that live-recolours `ProductArt` (P1).
- Fallback: five stacked blocks, each with its own static `ProductArt` view.

### 4.4 SensorStory `#sensor` — dark — P1
- Heading "A sensor that reads faster than motion." Pinned 3-phase scene (M-07): photosite grid → exploded 4-layer stack (microlens, colour filter, photodiode, logic) → readout scan sweep with live `ReadoutMeter` (ms, from selected model: S 8.3 / Pro 4.1 / Cine 2.0) and photosite count (33/45 MP).
- Fallback: static exploded diagram + three captions + counter showing final value.

### 4.5 ModelSelector `#models` — light — P0
- Heading "Three bodies. One standard." Tabs: **Iris S · Iris Pro · Iris Cine** (ARIA tabs, §9). Panel: persona line, `ProductArt` (front) recoloured, 4 spec chips (Sensor, Burst, Stabilisation, Video), price, **three `BenchBar`s**: *Subject lock* (1.8 / 2.6 / 3.1×), *Sensor readout* (derived 1.0 / 2.0 / 4.1× vs S: use values in §8.3), *Low-light ceiling* (ISO). Bars include an amber **Gen 1 = 1.0×** tick. Footnote refs on each bar.
- Tab selection **sets global model** (D-14). Panel crossfades.

### 4.6 IntelligenceSection `#intelligence` — dark-2 — P1
- Heading "Autofocus that leads, not follows." `AutofocusScene`: SVG field with a subject dot; the user moves pointer/finger; a tracking reticle follows with **lag set by model** (S 0.14 · Pro 0.22 · Cine 0.34 lerp factor per frame at 60 fps), displaying `LOCK 96%` style mono readouts. Three features beside it: **Subject memory · Predictive lock · Eye priority**. Fallback: three static poses with step buttons.

### 4.7 EnduranceSection `#endurance` — dark — P1
- Heading "A full shoot day. Then the walk home." `RingGauge` with shots per charge (S 720 / Pro 640 / Cine 560) counted up; `numeral` style. Tiles: **Charge to 60% in 30 / 25 / 20 min**, **USB-C power delivery**, **Hot-swappable cell**. Footnote refs.

### 4.8 ViewfinderSection `#viewfinder` — dark-2 — P1
- Heading "Bright where it counts." `LightSlider` (Studio → Overcast → Noon) drives an SVG scene brightness overlay; a `ViewfinderPanel` shows how readable the finder remains (peak nits per model: 1,000 / 2,000 / 3,000) with a legibility bar and a one-line verdict. Direct manipulation (no animation delay).

### 4.9 LensEcosystem `#lenses` — dark — P1 (P0 as native horizontal rail)
- Heading "Glass, matched to silicon." Six `LensCard`s (§8.4) with `LensArt`, focal length as `display-l` numeral, aperture, weight, "best for". Desktop SCENE_MQ: pinned horizontal travel (M-13). Otherwise: native horizontal rail identical to HighlightsRail behaviour, without CSS scroll snapping or page-level snap behavior.

### 4.10 ConnectivitySection `#connectivity` — light-2 — P0
- Heading "Everything within reach." `PortDiagram` (side view of body) with six hotspots (§8.5). Click/focus opens `Popover` with detail; model-specific values update.

### 4.11 Configurator `#build` — light — P0
- Heading "Build yours." Left: sticky `ProductArt` (recolours/changes lens by kit). Right: 4 `OptionGroup`s (Model · Finish · Kit · Card) as radio cards. Bottom: `PriceSummary` (itemised, total as `display-l`, `en-IN`), **Reserve** primary, **Copy build link** (P2). Constraints: Forge finish only on Pro/Cine; Prime Trio only on Pro/Cine (disabled options show reason text). Selections update URL (D-14).

### 4.12 CompareSection `#compare` — light-2 — P0
- Heading "Side by side." Three-column `CompareTable` with grouped rows (§8.3), sticky header (model name, price, **Choose** → sets model, scrolls `#build`). Highlight row of currently selected model column (accent underline). Mobile: horizontally scrollable with sticky first column, or accordion by group (decision: **sticky-first-column scroll**).

### 4.13 OwnershipGrid `#why-halden` — light — P0
- Heading "Buying it should feel as good as using it." Six cards: **Pay your way · Guided setup · Trade-in · Two-year cover · Free delivery · Student pricing**. Static copy marked illustrative in data file (`policyIsIllustrative: true`).

### 4.14 ValuesSection `#values` — dark — P0
- Heading "Built to be kept." Three blocks: **Recycled magnesium alloy body (≥ 60%) · Repair-first design (published parts guide) · Plastic-free packaging**. Photosite grid backdrop, subtle parallax (M-18).

### 4.15 Footer — light-2 — P0
- Sitemap columns (Product: Overview, Specs, Compare, Build; Explore: Lenses, Connectivity; Support: `mailto:` + FAQ anchor to `/specs#faq`), **Footnotes** (ordered list, ids `fn-1…`), concept notice ("Halden Iris is a concept product created for design demonstration. All specifications and prices are illustrative."), copyright. Footnote targets highlight on arrival (M-19).

### 4.16 `/specs` page — P1
Full spec sheet: grouped definition tables per model with sticky model switcher and an FAQ section (`#faq`, 6 Q&As in `<details>`). Same nav/footer.

---

## 5. Motion system

### 5.1 Principles
1. **Motion explains, never decorates.** Every animation reveals structure, state or cause.
2. **Scroll-linked motion is linear and smoothed** (`ease: "none"`, `scrub: 0.6`); **time-based motion uses expo-out for entering, quart in-out for repositioning.**
3. **Only `transform` and `opacity`** animate (plus `stroke-dashoffset`, `clip-path` on masks). Never animate layout props, `filter: blur` on large areas, or `box-shadow`.
4. **No scroll-jacking:** page always scrolls at native speed; pins add scroll length, never intercept. Component-local horizontal rails may overflow and be directly manipulated, but they do not change page scroll behavior and do not use CSS scroll snapping.
5. **Budget:** ≤ 6 simultaneously animating elements per scene; `will-change: transform` applied only during active scenes and removed after.
6. Each pinned scene has a **static equivalent** carrying 100% of its information (D-12).

### 5.2 Motion catalog (each: TRIGGER → CHANGES → DURATION → EASING → SCROLL REL. → UX → IMPLEMENTATION)

**M-01 Page intro** — Trigger: first paint of `/` after fonts ready (max wait 600 ms). Changes: GlobalNav fades 0→1; hero title lines rise from 100% (masked); body, CTAs fade up 24 px; iris stays closed. Duration: 900 ms title, 600 ms rest, stagger 70 ms. Easing: `expo.out`. Scroll rel.: none (time). UX: calm, confident arrival, no spinner. Impl.: GSAP timeline in `Hero` client island; SSR markup visible with `opacity:1` default; JS sets initial state in `useGSAP` pre-paint via `gsap.set` guarded by `.js` class on `<html>` to avoid FOUC *and* keep no-JS usable.

**M-02 Hero iris scrub** — Trigger: scroll 0→`+=160vh`, section pinned. Changes: 9 blades rotate from 0° (closed) to 38° (open) while translating outward; `ProductArt` scales 0.82→1, y +6vh→0; headline block scale 1→0.94 and opacity 1→0 over first 60%; ember bloom opacity 0→1; scroll cue fades in first 5%. Duration: tied to scroll. Easing: `none` + scrub 0.6. UX: user "opens the lens" with their scroll; product materialises. Impl.: one ScrollTrigger timeline; blades are `<g>` with CSS transforms via GSAP (`rotation`, `svgOrigin`), no filters.

**M-03 Generic reveal** — Trigger: element ≥ 20% in viewport (IntersectionObserver `rootMargin: 0px 0px -10% 0px`). Changes: opacity 0→1, `translateY(24px)`→0. Duration: 700 ms; stagger 80 ms max 6 children. Easing: `expo.out`. Once only. Impl.: `Reveal` component; CSS transition driven by `data-inview`, no GSAP needed.

**M-04 Masked headline reveal** — Trigger: heading 30% in view. Changes: each text line (pre-split by `MaskedHeading` using measured line wrapping) translateY(105%)→0 inside `overflow:hidden`. Duration: 900 ms; stagger 70 ms. Easing: `expo.out`. Once. Impl.: split lines on mount + on resize (debounced 150 ms, only if width changed); server renders unsplit text; reduced motion → no split.

**M-05 Rail behaviour** — Trigger: user scroll/drag/buttons. Changes: native horizontal overflow; button advances by one card width + gap; progress thumb `scaleX` = scrollLeft/scrollWidth; card hover lifts `translateY(-4px)`, art scales 1.03. Duration: button movement is native/instant; hover 320 ms. UX: tactile, standard. Impl.: `scrollTo({behavior:'auto'})`; progress via `scroll` listener in rAF. No CSS `scroll-snap-type` and no programmatic smooth scrolling.

**M-06 ProductViewer scrub** — Trigger: pinned `+=500vh`; five stages each 100vh. Changes: `ProductArt` pose params (`rotateY`, translate, scale, view crossfade between `view` layers) interpolated between stage keyframes; caption swaps at stage midpoints: outgoing fades+rises 16 px/220 ms, incoming 320 ms; progress dots fill; stage counter updates. Easing: `none` + scrub 0.6; caption swaps time-based `power2.out`. UX: orbit around the camera as you scroll; text lands as the pose settles (±8% hold at each stage). Impl.: master timeline, labels per stage, `onUpdate` sets active stage index in a ref (not React state) and toggles `data-active` attributes.

**M-07 SensorStory scrub** — Trigger: pinned `+=400vh`. Phase A (0–33%): photosite grid scales 1.6→1, opacity 0→1; caption 1 in. Phase B (33–66%): four layers translateY to −120/−40/+40/+120 px equivalents using `perspective(1400px) rotateX(58deg) rotateZ(-32deg)` on the container; labels fade in. Phase C (66–100%): ember scan line travels top→bottom (`scaleY`/`translateY`), photosites behind it flip to amber; `ReadoutMeter` counts 0→model readout (ms). Easing: `none` + scrub 0.6. UX: the user *sees* the stack and the speed. Impl.: CSS 3D transforms on ≤ 4 layers (grid drawn once as SVG pattern, **not** thousands of nodes).

**M-08 Counter** — Trigger: enters viewport / model changes. Changes: numeric tween with `Intl` formatting and `tabular-nums`. Duration: 1200 ms entry, 600 ms on change. Easing: `expo.out`. Reduced motion: final value immediately. Impl.: `useCountTo` (rAF; aria-live **off** during tween, final value announced via visually hidden text).

**M-09 Model tab change** — Trigger: tab select/arrow-key. Changes: indicator slides (`translateX`+`scaleX`); panel crossfade; bars `scaleX` from old→new; chips swap with 120 ms crossfade. Duration: 320 / 240 / 700 ms. Easing: `power3.inOut` / `linear` / `expo.out`. UX: feels like one object morphing, not three pages.

**M-10 Autofocus follow** — Trigger: pointer/touch move inside stage while in view. Changes: reticle position lerps toward subject by model factor each frame; readout updates at 10 Hz. Pauses when out of view (IO). Reduced motion: replaced by step buttons (static poses). Impl.: single rAF loop, transforms only.

**M-11 Ring gauge** — Trigger: in view / model change. Changes: `stroke-dashoffset` to value; numeral counts. Duration: 1400 ms entry, 600 ms change. Easing: `expo.out`.

**M-12 Viewfinder slider** — Trigger: pointer drag/keyboard. Changes: scene overlay opacity + panel legibility bar update immediately (rAF-batched, no easing). Rationale: direct manipulation must feel 1:1.

**M-13 Lens horizontal travel** — Trigger: pinned scene; scroll distance = (track width − viewport width) + 100vh. Changes: track `translateX` linearly; each card scales 0.92→1 and opacity 0.55→1 as it approaches viewport centre (computed from track position; ≤ 6 cards). Easing: `none` + scrub 0.6. Fallback: native rail (D-12).

**M-14 Hotspot** — Trigger: hover/focus/click. Changes: pulse ring (2 cycles, 1.6 s, then still), popover fade+scale 0.96→1 in 180 ms, connector line draws via `stroke-dashoffset` 240 ms. Easing: `expo.out`. Esc/blur closes; only one open.

**M-15 Configurator change** — Trigger: option select. Changes: `ProductArt` colourway crossfades 320 ms; lens swaps with 240 ms fade+scale; price tween 400 ms (`expo.out`); disabled-reason text slides in 180 ms.

**M-16 Navigation** — GlobalNav background/blur transition 240 ms `ease-standard` at scrollY > 8. ProductBar: translateY(−100%)→0, 320 ms `expo.out` when Hero exits (via IO on hero sentinel), reverses on return. MobileMenu: sheet slides from top 420 ms `power3.inOut`; links stagger 40 ms.

**M-17 Buttons** — Primary: hover bg → `--c-ember-hi`, `translateY(-1px)`, glow opacity 0→1 in 180 ms; press `scale(.98)` in 100 ms; focus-visible: 2 px ivory ring + 3 px offset + 2 px ember outer ring. Ghost: border brightens 180 ms; arrow glyph shifts 4 px. Touch: no hover transforms (`@media (hover:hover)` guard).

**M-18 Parallax (limited)** — Trigger: scroll. Applied only to Values photosite backdrop (±40 px) and Hero bloom (±8vh). Linear, scrub true (no smoothing, to avoid float), transform-only; disabled <SCENE_MQ.

**M-19 Footnote jump** — Trigger: clicking a footnote ref. Changes: target row background flashes Amber 16% → 0 over 1200 ms; focus moves to target (`tabindex=-1`). `scroll-margin-top` accounts for bars.

**M-20 Loading behaviour** — No spinners or skeleton screens. Above-the-fold is SSR HTML + inline SVG art (zero image requests for LCP). Fonts: `display: swap` with metric-matched fallbacks. Below-fold islands load via `next/dynamic` when within 1.5 viewports (IO).

### 5.3 Reduced-motion and static-fallback behaviour
Trigger: `prefers-reduced-motion: reduce` **or** failing `SCENE_MQ` (small screens, short viewports).
- No pinning, no scrub, no parallax, no autoplay loops, no counters tweening (show final values), no line splitting.
- Reveals become instant (opacity only 120 ms allowed for focus continuity).
- Scenes render as **stacked static layouts** with identical copy, order and information.
- Programmatic rail movement via buttons is native and instant.
- Hero idle animations are limited to **≤ 5 s** in any case (WCAG 2.2.2), then stop.

---

## 6. Responsive design

### 6.1 Breakpoints
D-04. Mobile landscape handled by the `short` query, not width.

### 6.2 Matrix

| Context | Range | Layout | Type | Media | Nav | Motion | Touch/Input |
|---|---|---|---|---|---|---|---|
| **Large desktop** | ≥ 1920 | Container max 1680; 12-col; art max-width 1100px centred in hero; bg full-bleed | Fluid scale capped (xxl = 8.5rem) | `ProductArt` crisp at any DPR; raster (if any) 2× | Full GlobalNav + ProductBar | All 4 pins, parallax | Pointer |
| **Standard desktop** | 1280–1919 | Container 1440 (wide) / 1200 (content); 12-col | Fluid | Same | Full | All | Pointer |
| **Laptop** | 1024–1279 | Container 1200 → fluid; 12-col; sections tighten padding to `clamp(96px,10vw,160px)`; ProductBar shows section label only | `display-xl` min bound used | Same | Full | All 4 pins (iPad landscape qualifies) | Pointer + touch; hover effects guarded |
| **Tablet** | 768–1023 | 8-col; display statements span 6 cols; media stacks under copy for Models, Config; Rail cards 56vw | Fluid mid | Art slightly cropped; hotspots enlarge to 44 px tap | GlobalNav collapses to wordmark + MenuToggle | **No pins** (below `lg`); reveals + rails; counters keep | Touch: swipe rails, 44 px targets |
| **Mobile portrait** | < 768 (design for 360–430) | 4-col; single column; sticky Config art shrinks to 40vh top-sticky; Compare = horizontal scroll with sticky first col | `display-xxl` ≈ 3.5rem; headlines 1.75rem | Art simplified (fewer sheen stops, no ember bloom blur) | Menu sheet; Reserve in nav | No pins, no parallax; reveals only; viewer = stacked blocks | Swipe, 44×44 targets, no hover |
| **Mobile landscape** | `short` (≤ 500 h) | Two-column where possible; hero copy left, art right; no `min-height:100vh` sections (use auto) | Reduced by 12% via clamp floor | Art height ≤ 80vh | GlobalNav 48 px, no ProductBar | **No pins** (fails `SCENE_MQ` height) | Safe-area insets honoured (`env(safe-area-inset-*)`) |

### 6.3 Rules
- Use `dvh` for full-height hero fallback; `svh` for mobile hero min-height.
- Horizontal overflow: none on `<body>`; wide content scrolls inside its own container with visible scrollbar styling and `tabindex=0`.
- Touch targets ≥ 44×44 CSS px; interactive spacing ≥ 8 px.
- Heavy decorative effects (bloom blur, backdrop-filter) are removed on `(max-width: 767px)` and when `prefers-reduced-transparency` is set.
- Performance fallback: if `navigator.connection.saveData` or `deviceMemory ≤ 2`, disable parallax and counters (final values shown).

---

## 7. Component architecture

```
App (app/layout.tsx)
├── Providers → ProductStateProvider
├── SkipLink
├── GlobalNav
│   ├── Wordmark (IrisGlyph)
│   ├── NavLinks
│   ├── Button (Reserve)
│   └── MenuToggle → MobileMenu
├── ProductBar                          [P1; ModelSwitcher P2]
├── main#main
│   ├── Hero                            #overview
│   │   ├── HeroArt (IrisAperture + ProductArt + Bloom)
│   │   ├── HeroCopy (Eyebrow, MaskedHeading, Lead)
│   │   ├── HeroCTA (Button ×2)
│   │   └── ScrollCue
│   ├── HighlightsRail                  #highlights
│   │   ├── RailTrack → HighlightCard ×5
│   │   └── RailControls, RailProgress
│   ├── ProductViewer                   #explore
│   │   ├── ViewerStage (ProductArt)
│   │   ├── ViewerCaption ×5
│   │   ├── ViewerProgress
│   │   └── SwatchPicker                [P1]
│   ├── SensorStory                     #sensor   [P1]
│   │   ├── PhotositeGrid, SensorStack
│   │   ├── ReadoutMeter
│   │   └── SensorCaption ×3
│   ├── ModelSelector                   #models
│   │   ├── Tabs → ModelPanel (PersonaCard, SpecChip ×4, ProductArt, BenchBar ×3)
│   ├── IntelligenceSection             #intelligence [P1]
│   │   ├── AutofocusScene
│   │   └── FeatureList
│   ├── EnduranceSection                #endurance [P1]
│   │   ├── RingGauge
│   │   └── StatTile ×3
│   ├── ViewfinderSection               #viewfinder [P1]
│   │   ├── LightSlider
│   │   ├── SceneArt
│   │   └── ViewfinderPanel
│   ├── LensEcosystem                   #lenses
│   │   └── LensTrack → LensCard ×6 (LensArt)
│   ├── ConnectivitySection             #connectivity
│   │   ├── PortDiagram
│   │   └── Hotspot ×6 → Popover
│   ├── Configurator                    #build
│   │   ├── ConfigPreview (ProductArt)
│   │   ├── OptionGroup ×4 → OptionCard
│   │   ├── PriceSummary
│   │   └── Button (Reserve) / CopyLink [P2]
│   ├── CompareSection                  #compare
│   │   └── CompareTable (StickyHeader, GroupRow, Cell)
│   ├── OwnershipGrid                   #why-halden → OwnershipCard ×6
│   └── ValuesSection                   #values → ValueBlock ×3
├── Footer
│   ├── FooterNav
│   ├── Footnotes (Footnote ×n)
│   └── ConceptNotice
└── ReserveModal → ReserveForm          [P1]
```

**UI primitives (`components/ui`):** `Button`, `Tabs`, `SegmentedControl`, `Slider`, `Modal`, `Popover`, `Counter`, `Reveal`, `MaskedHeading`, `Eyebrow`, `FootnoteRef`, `Icon` (≤ 12 inline SVG icons). **Layout:** `Container`, `Section`, `SkipLink`. **Art:** `ProductArt`, `LensArt`, `IrisAperture`, `PhotositeGrid`, `SensorStack`, `PortDiagram`, `AutofocusScene`, `SceneArt`.

**Component rules:** (1) one responsibility; (2) server components by default, `"use client"` only for state/effects/motion; (3) all copy and numbers come from `content/*` (no literals in JSX); (4) every interactive component exposes keyboard behaviour in §9; (5) styling via CSS Modules + tokens only (no inline colours; no magic numbers outside tokens); (6) props typed, no `any`.

---

## 8. Content architecture

### 8.1 Content classes
| Class | Examples | Source |
|---|---|---|
| **Static, server-rendered** | Headlines, body, Ownership, Values, Footer, Footnotes | `content/copy.ts`, `footnotes.ts` |
| **Data-driven** | Models, specs, prices, lenses, hotspots, compare rows, bars | `content/models.ts`, `lenses.ts`, `hotspots.ts` |
| **Interactive** | Tabs, Configurator, Hotspots, Sliders, AF scene | client islands |
| **Visual** | ProductArt, LensArt, IrisAperture, SensorStack | `components/art` |
| **Reusable** | Section, Reveal, Button, Tabs, Counter, BenchBar, SpecChip, Footnote | `components/ui` |

### 8.2 Copy deck (original, canonical)
- **Hero:** "Light, answered." · "A full-frame camera system with a sensor that reads faster than motion and autofocus that decides before you do."
- **Highlights cards:** `01 Three bodies. One standard.` · `02 Autofocus that leads the subject.` · `03 A full shoot day, and the walk home.` · `04 A viewfinder that outshines noon.` · `05 Glass cut to match the sensor.`
- **Viewer stages:** *Body* "Machined from one block of magnesium alloy." · *Grip* "Shaped by hands, then by data." · *Top deck* "Three dials. No menus required." · *Rear* "A screen that tilts out of your way." · *Mount* "Where light meets the sensor." (each + ≤ 20 words detail in data file)
- **Sensor:** "A sensor that reads faster than motion." · captions: "Every photosite wired for speed." / "Four layers. One pass." / "Read in milliseconds."
- **Models:** "Three bodies. One standard." · personas: **S** "For storytellers and weekend editors." **Pro** "For working photographers and hybrid shooters." **Cine** "For film crews and broadcast."
- **Intelligence:** "Autofocus that leads, not follows." · **Subject memory** "Remembers who you chose, even when they leave the frame." · **Predictive lock** "Aims where the subject will be." · **Eye priority** "Finds the eye first, then the face."
- **Endurance:** "A full shoot day. Then the walk home."
- **Viewfinder:** "Bright where it counts."
- **Lenses:** "Glass, matched to silicon."
- **Connectivity:** "Everything within reach."
- **Build:** "Build yours." · CTA "Reserve yours" · helper "No payment today."
- **Compare:** "Side by side." · **Ownership:** "Buying it should feel as good as using it." · **Values:** "Built to be kept."

### 8.3 Canonical model data (illustrative; single source `content/models.ts`)

| Attribute | Iris S | Iris Pro | Iris Cine |
|---|---|---|---|
| Sensor | 33 MP stacked full-frame | 45 MP stacked full-frame | 45 MP stacked full-frame |
| Readout (full frame) | 8.3 ms | 4.1 ms | 2.0 ms |
| Burst (electronic) | 20 fps | 40 fps | 60 fps |
| Subject lock vs Gen 1 (=1.0×) | 1.8× | 2.6× | 3.1× |
| Readout speed vs S (=1.0×) | 1.0× | 2.0× | 4.1× |
| Max usable ISO | 51,200 | 102,400 | 204,800 |
| Stabilisation | 6.5 stops | 8 stops | 9 stops |
| Video | 4K 60p 10-bit | 6K 60p 12-bit | 8K 60p RAW (internal) |
| Viewfinder (peak) | 3.7M-dot OLED · 1,000 nits | 5.76M-dot OLED · 2,000 nits | 9.4M-dot OLED · 3,000 nits |
| Battery (shots/charge) | 720 | 640 | 560 |
| Charge to 60% | 30 min | 25 min | 20 min |
| Weight (with battery) | 598 g | 652 g | 745 g |
| Cards | 2× SD UHS-II | SD UHS-II + CFexpress B | 2× CFexpress B |
| Data port | USB-C 10 Gbps | USB-C 20 Gbps | USB-C 40 Gbps |
| Video out | Micro HDMI | Full HDMI | Full HDMI |
| Wireless | Wi-Fi 6 · BT 5.3 | Wi-Fi 6E · BT 5.4 | Wi-Fi 6E · BT 5.4 |
| Finishes | Graphite, Bone | Graphite, Bone, Forge | Graphite, Bone, Forge |
| Price (₹) | 1,49,900 | 2,19,900 | 3,49,900 |

**Configurator add-ons (₹):** Finish Forge +5,000 (Pro/Cine) · Kit: Body only 0 · Zoom 24–70 f/2.8 +74,900 · Prime Trio (35/50/85) +1,89,900 (Pro/Cine) · Card: 128 GB 0 · 512 GB +8,900 · 1 TB +16,900.

### 8.4 Lenses (`content/lenses.ts`)
Prime 24 f/1.4 · 520 g · "Interiors, landscapes, street" — Prime 35 f/1.4 · 480 g · "Documentary, travel" — Prime 50 f/1.2 · 690 g · "Portraits, low light" — Prime 85 f/1.4 · 640 g · "Portraits, events" — Zoom 24–70 f/2.8 · 810 g · "One-lens days" — Tele 70–200 f/2.8 · 1,320 g · "Sport, wildlife".

### 8.5 Hotspots (`content/hotspots.ts`)
1 **Data port** (USB-C; speed by model) · 2 **Video out** (HDMI type by model) · 3 **Card bay** (card types by model) · 4 **Mic in** (3.5 mm) · 5 **Headphone out** (3.5 mm) · 6 **Battery door** (hot-swappable cell; shots per charge by model).

### 8.6 Footnote format
Superscript number linked to `#fn-n` (`<sup><a href="#fn-n" aria-label="Footnote n">n</a></sup>`). Footnotes list: ordered list in Footer; each states method + "Illustrative figure for a concept product." Minimum footnotes: bars (3), readout, burst, ISO, stabilisation, battery, charge time, viewfinder nits, weight.

---

## 9. Interaction architecture

| Area | Behaviour |
|---|---|
| **Navigation** | Fixed GlobalNav; anchor links use native instant navigation with `scroll-margin-top: 112px` (nav 64 + bar 48). No global `scroll-behavior: smooth`. Active section via IO scroll-spy (threshold 0.5). `/specs` is a normal route. |
| **Scroll** | Native only. Pins add length; no wheel interception, no snap. Resize/orientation change calls `ScrollTrigger.refresh()` (debounced 200 ms) and after fonts load. |
| **Section transitions** | Hard seam with stacked-sheet radius (§2), no cross-fade between sections. |
| **Tabs (Models)** | WAI-ARIA tabs: `role=tablist/tab/tabpanel`, roving tabindex, Left/Right/Home/End; activation on focus *and* Enter/Space (automatic activation). Updates `ProductState.model` and URL. |
| **Rail** | Region `role="region" aria-label="Highlights" tabindex="0"`; arrow keys scroll one card; buttons `aria-controls`; no snap points; drag on pointer devices via native overflow (no custom drag lib). |
| **Hotspots** | Buttons with `aria-expanded`, `aria-controls`; Enter/Space toggles `Popover` (`role="dialog"` non-modal, `aria-labelledby`); Esc closes and returns focus; arrow keys move between hotspots (Roving). |
| **Sliders** | Native `<input type="range">` styled; `aria-valuetext` gives readable text ("Midday, 90,000 lux"). |
| **Configurator** | Radio groups (`role=radiogroup`) of cards; disabled options `aria-disabled` + reason in `aria-describedby`; total in `aria-live="polite"` (debounced 400 ms). |
| **Modal (Reserve)** | `role=dialog aria-modal`, focus trap, Esc, return focus to trigger, inert background. |
| **Tooltips** | Only for icon-only buttons; shown on hover *and* focus, 400 ms delay, dismiss on Esc; never carry essential info. |
| **CTAs** | `Reserve` anywhere opens ReserveModal pre-filled with current build summary. `Explore Iris` scrolls to `#explore`. `Choose` (Compare) sets model + scrolls `#build`. |
| **Keyboard** | Full tab order follows DOM = visual order. Pinned scenes expose all text in DOM so Tab/screen readers never depend on scroll position. Visible focus always. |
| **Touch** | 44 px targets; swipe on rails; no hover-only information; long-press not required anywhere. |
| **URL state** | `?model=&finish=&kit=&card=` via `history.replaceState` (no history spam); invalid values fall back to defaults. |

---

## 10. Accessibility

- **Standard:** WCAG 2.2 AA minimum.
- **Semantics:** landmarks (`header`, `nav`, `main`, `footer`), one `h1` (Hero title), sequential `h2` per section, `h3` for cards. Sections use `aria-labelledby`. Lists for lists; tables for compare (real `<table>` with `<th scope>`, caption); no div-buttons.
- **Skip link** first in DOM → `#main`.
- **Focus:** visible 2 px ivory/ink ring + 2 px ember outer ring, offset 3 px; contrast ≥ 3:1 against adjacent colours on all themes; no focus traps except modals/menu; focus not obscured by sticky bars (`scroll-padding-top: 112px`).
- **Reduced motion:** §5.3. Also respects `prefers-reduced-transparency` (disable blur) and `prefers-contrast: more` (line tokens to 40%, tertiary text → secondary).
- **Screen readers:** decorative art `aria-hidden="true"` + `focusable="false"`; meaningful art gets `role="img"` with concise `aria-label` (e.g., "Halden Iris, three-quarter view, Graphite finish"); pinned-scene text remains in DOM in reading order; inactive stage text is visually de-emphasised (opacity) but **not** `display:none`/`aria-hidden`; stage counter has `aria-live="off"`; counters expose final value in visually-hidden text.
- **Motion alternatives:** every scrubbed scene has an equivalent static layout; any hero idle loop stops ≤ 5 s; P2 adds "Pause animations" toggle in footer.
- **Forms:** labels, inline errors with `aria-describedby`, `autocomplete` attributes, no placeholder-only labels.
- **Colour:** never conveyed by colour alone (bars have text values, disabled has text reason).
- **Language/Direction:** `<html lang="en-IN">`; text resizable to 200% with no loss; reflow at 320 CSS px.

---

## 11. Performance (design-level; implementation in trd.md)
Zero raster images needed for LCP (inline SVG hero). One display font weight range loaded with `preload`; others lazily. Below-fold interactive islands loaded on proximity. Animate transforms/opacity only. Pins ≤ 4. SVG complexity budget: ≤ 400 nodes per scene art, ≤ 1,200 for `SensorStack` with pattern fills. All budgets in D-15.

---

## 12. Design tokens (copy verbatim into `src/styles/tokens.css` and `themes.css`)

```css
:root {
  /* Colour — primitives */
  --c-void:#0B0B0D; --c-graphite:#141417; --c-carbon:#1C1C21; --c-carbon-2:#24242A;
  --c-paper:#F3F0EA; --c-paper-2:#E9E5DD; --c-paper-card:#FBFAF7;
  --c-ink:#121214; --c-ivory:#F4F1EC;
  --c-ember:#FF5A2C; --c-ember-hi:#FF7348; --c-ember-lo:#D93F14; --c-amber:#FFC857;
  --c-ivory-2:#A9A6A0; --c-ivory-3:#86837E; --c-ink-2:#5B5851; --c-ink-3:#7A776F;

  /* Typography */
  --font-display: var(--font-bricolage), system-ui, "Segoe UI", Roboto, sans-serif;
  --font-text: var(--font-hanken), system-ui, "Segoe UI", Roboto, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, "SF Mono", Menlo, monospace;
  --fw-regular:400; --fw-medium:500; --fw-semibold:600;
  --fs-display-xxl:clamp(3.5rem,2rem + 7.5vw,8.5rem);
  --fs-display-xl:clamp(2.75rem,1.6rem + 5vw,6rem);
  --fs-display-l:clamp(2.25rem,1.5rem + 3.2vw,4rem);
  --fs-headline:clamp(1.75rem,1.3rem + 1.8vw,2.75rem);
  --fs-title:clamp(1.25rem,1.1rem + 0.6vw,1.625rem);
  --fs-body-l:clamp(1.125rem,1.05rem + 0.3vw,1.375rem);
  --fs-body:1rem; --fs-caption:.8125rem; --fs-eyebrow:.75rem; --fs-footnote:.75rem;
  --fs-numeral:clamp(4rem,2rem + 10vw,11rem);
  --lh-xxl:.95; --lh-xl:.98; --lh-l:1.02; --lh-headline:1.1; --lh-title:1.25; --lh-body-l:1.45; --lh-body:1.55; --lh-caption:1.45;
  --ls-xxl:-.04em; --ls-xl:-.035em; --ls-l:-.03em; --ls-headline:-.02em; --ls-title:-.01em; --ls-eyebrow:.12em;
  --measure-body:62ch; --measure-caption:46ch;

  /* Spacing (4px base) */
  --sp-0:0; --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-5:24px; --sp-6:32px; --sp-7:48px; --sp-8:64px; --sp-9:96px; --sp-10:128px; --sp-11:192px;
  --section-pad: clamp(96px, 12vw, 192px);

  /* Radius */
  --r-xs:6px; --r-sm:12px; --r-md:20px; --r-lg:32px; --r-sheet:32px; --r-pill:999px;

  /* Layout */
  --container-narrow:720px; --container-content:1200px; --container-wide:1440px; --container-max:1680px;
  --gutter:20px; --grid-gap:16px; --nav-h:56px; --bar-h:48px; --scroll-offset:112px;

  /* Shadows & glow */
  --shadow-1:inset 0 1px 0 rgba(255,255,255,.06);
  --shadow-2:0 12px 40px -12px rgba(0,0,0,.6);
  --shadow-1l:0 1px 0 rgba(18,18,20,.06);
  --shadow-2l:0 16px 40px -20px rgba(18,18,20,.25);
  --glow-ember:0 0 0 1px rgba(255,90,44,.4), 0 8px 32px -8px rgba(255,90,44,.45);

  /* Z-index */
  --z-base:0; --z-content:1; --z-bar:40; --z-nav:50; --z-overlay:60; --z-modal:70; --z-toast:80; --z-skip:100;

  /* Motion */
  --dur-instant:100ms; --dur-fast:180ms; --dur-base:320ms; --dur-slow:560ms; --dur-cine:900ms; --dur-epic:1400ms;
  --ease-out-expo:cubic-bezier(.16,1,.3,1);
  --ease-in-out-quart:cubic-bezier(.76,0,.24,1);
  --ease-standard:cubic-bezier(.4,0,.2,1);
  --ease-out-back:cubic-bezier(.34,1.56,.64,1); /* small toggles only */
  --scrub:.6;
}
@media (min-width:768px){:root{--gutter:32px;--grid-gap:20px;--nav-h:64px}}
@media (min-width:1024px){:root{--gutter:48px;--grid-gap:24px}}
@media (min-width:1536px){:root{--gutter:64px}}

/* Breakpoints (documented; CSS Modules use literal values): sm 480, md 768, lg 1024, xl 1280, 2xl 1536, 3xl 1920 */

/* Themes */
[data-theme="dark"]   {--bg:var(--c-void);     --surface:var(--c-carbon);  --surface-2:var(--c-carbon-2); --text:var(--c-ivory); --text-2:var(--c-ivory-2); --text-3:var(--c-ivory-3); --line:rgba(255,255,255,.10); --accent:var(--c-ember); --accent-text:var(--c-ember-hi); --on-accent:var(--c-void); --shadow:var(--shadow-2)}
[data-theme="dark-2"] {--bg:var(--c-graphite); --surface:var(--c-carbon);  --surface-2:var(--c-carbon-2); --text:var(--c-ivory); --text-2:var(--c-ivory-2); --text-3:var(--c-ivory-3); --line:rgba(255,255,255,.10); --accent:var(--c-ember); --accent-text:var(--c-ember-hi); --on-accent:var(--c-void); --shadow:var(--shadow-2)}
[data-theme="light"]  {--bg:var(--c-paper);    --surface:var(--c-paper-card); --surface-2:#FFFFFF;        --text:var(--c-ink);   --text-2:var(--c-ink-2);   --text-3:var(--c-ink-3);   --line:rgba(18,18,20,.12);   --accent:var(--c-ember); --accent-text:var(--c-ember-lo); --on-accent:var(--c-void); --shadow:var(--shadow-2l)}
[data-theme="light-2"]{--bg:var(--c-paper-2);  --surface:var(--c-paper-card); --surface-2:#FFFFFF;        --text:var(--c-ink);   --text-2:var(--c-ink-2);   --text-3:var(--c-ink-3);   --line:rgba(18,18,20,.12);   --accent:var(--c-ember); --accent-text:var(--c-ember-lo); --on-accent:var(--c-void); --shadow:var(--shadow-2l)}
```

---

## 13. Design QA checklist (visual — for a reviewing agent)

Run at 1920×1080, 1440×900, 1280×720, 1024×768, 820×1180, 390×844, 844×390, plus reduced-motion variants of each.

**Global**
- [ ] Only the three specified font families render; no FOUT jump > 0.01 CLS; weights match §3.2.
- [ ] Every colour in computed styles resolves to a token in §12 (no stray hex).
- [ ] Section order and IDs exactly match D-09; themes match D-10; seams show the stacked-sheet radius and 1 px top highlight.
- [ ] No horizontal page scroll at any viewport; no clipped text; no overlapping elements.
- [ ] Display headlines are left-anchored on the grid (cols 1–7 desktop) except Hero tagline & Configurator total (centred allowed).
- [ ] Ember is used only for CTAs, active states, data fills, iris/bloom; never for body text on light.
- [ ] Contrast pairs pass (script-verified) AA: 4.5:1 text, 3:1 UI/large.

**Hero**
- [ ] First paint (no JS) shows title, copy, CTAs and closed iris; LCP element is text or inline SVG.
- [ ] Scroll 0→160vh at 1440×900: iris blades visibly open, product scales in, headline recedes; no jank; headline fully gone before unpin; no blank frame.
- [ ] After unpin the next section arrives without a gap or jump.

**Pinned scenes (Viewer, Sensor, Lenses)**
- [ ] Each stage lands with ≈ 8% hold; captions match pose; stage counter correct.
- [ ] Scrolling backwards reverses precisely; resizing mid-scene recovers (no stuck pin / extra scroll space).
- [ ] <1024 or reduced-motion: stacked static layout with identical copy and information.

**Interactions**
- [ ] Model tab change updates: panel, bars (animated), Compare highlight, Endurance/Viewfinder/Sensor values, Configurator, and URL.
- [ ] Configurator: constraints enforced (Forge, Prime Trio), price correct (verify three sample builds against §8.3), URL reload restores state.
- [ ] Hotspots open/close with mouse, keyboard, touch; one open at a time; Esc works; focus returns.
- [ ] Compare sticky header sticks; mobile sticky first column works; Choose sets model + scrolls to Build.
- [ ] Footnote refs jump and flash; every claim with a number has a ref.

**Craft**
- [ ] No placeholder text ("lorem", "TODO", "image here"), no grey boxes, no broken icons, no console errors/warnings.
- [ ] Art quality: ProductArt has sheen, edge highlights and contact shadow; no flat clip-art look.
- [ ] Motion feels like §5: expo-out entries, linear scrubs, no overshoot except toggles.
- [ ] Originality scan passes (D-22); no Apple-derived copy, names or structure labels.

---

## 14. Implementation priority

| P | Features |
|---|---|
| **P0** | Tokens/base/themes · Container/Section/Button/Tabs/Reveal/MaskedHeading/Counter · ProductArt/LensArt/IrisAperture · GlobalNav + MobileMenu · Hero (+ M-01, M-02) · HighlightsRail · ProductViewer (pinned + static fallback) · ModelSelector · LensEcosystem (native horizontal rail) · ConnectivitySection · Configurator · CompareSection · OwnershipGrid · ValuesSection · Footer + Footnotes · ProductStateProvider + URL state · reduced-motion path · a11y baseline · responsive · perf budgets · tests |
| **P1** | ProductBar · SensorStory · IntelligenceSection · EnduranceSection · ViewfinderSection · LensEcosystem pinned horizontal (M-13) · SwatchPicker · ReserveModal + endpoint/mailto · `/specs` + FAQ · not-found · OG image script · originality script · Lighthouse CI |
| **P2** | ModelSwitcher in ProductBar · Copy-build-link · Pause-animations toggle · View Transitions for route change · raster/video asset override pipeline polish |
| **P3** | Three.js 3D viewer · WebGL sensor shader · CSS scroll-driven animations migration · sound design · AR quick-look |

---

## 15. Originality rule

Do not copy Apple's source, text, logos, imagery, video, product assets, page copy or visual identity. Learn mechanics; ship Halden. Concretely: no Apple/Mac naming, no SF-style type, no copy cadences from the reference (e.g. "Pick your…", "Built for…", "Fast runs in…"), no identical section titles, no chip-tier nomenclature. Distinct identity: aperture iris, photosite grid, ember-on-graphite, stacked sheets, left-anchored typography, mono registration marks.

---

## Appendix A — Consistency log
Filled at the end of authoring by the consistency review (see end of `master-prompt.md` §17).
