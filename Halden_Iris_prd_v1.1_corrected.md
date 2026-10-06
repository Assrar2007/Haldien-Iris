# prd.md — Halden Iris: Product Requirements Document

> Status: v1.1 · Derived from: `design.md` v1.1 (canonical) · Companion docs: `design.md`, `trd.md`, `master-prompt.md`
> Authority order if documents disagree: **design.md §0 Canonical Decisions Register (CDR) → trd.md → prd.md → master-prompt.md.** This PRD never overrides the CDR.

**Conventions.** "SHALL" = mandatory. IDs are stable: `G-` goals · `NG-` non-goals · `J-` jobs · `F-` features · `FR-` functional requirements · `AC-` acceptance criteria · `OPD-` open product decisions · `D-` CDR decisions from `design.md`. Priorities P0–P3 per §19. "Scene gate" = `SCENE_MQ` (D-12): `(min-width:1024px) and (min-height:600px) and (prefers-reduced-motion:no-preference)`. All product data is illustrative (D-01).

---

# 1. Executive Summary

**Halden Iris** is an original, fictional full-frame mirrorless camera system by the fictional brand **Halden**, offered in three models: **Iris S**, **Iris Pro**, **Iris Cine**. The product, its specifications and its prices are illustrative.

**The website** is a premium, cinematic, single-page product showcase at `/`, with a full specification page at `/specs` and a not-found page. It is a concept/demo and carries a visible concept notice.

**Intended experience.** One idea per viewport, told in a fixed section order (D-09), alternating dark "cinema" sections and light "reading/decision" sections (D-10). The visitor opens an aperture by scrolling, orbits the camera, sees a sensor stack and its readout speed, switches between three models, tries autofocus, drags a light slider, inspects ports, builds a configuration with a live price, compares models side by side, and reserves a build — with no payment.

**Primary storytelling objective.** Make three claims understood and believable: the sensor reads faster than motion, autofocus leads the subject, and the system lasts a full shoot day — and let the visitor see how each differs by model.

**What makes it distinctive.**
- A single selected model drives every model-dependent value on the page (D-14).
- Exactly four scroll-scrubbed scenes (D-11), each with a static equivalent carrying 100% of its information (D-12).
- Original identity: aperture iris, photosite grid, registration marks, stacked-sheet section seams, ember accent on warm graphite, left-anchored typography.
- Every numeric claim is footnoted.
- Procedural SVG/CSS art by default; no video, WebGL or backend required (D-02, D-03, D-17).

---

# 2. Product Vision

The desired journey is a model, not a rigid page order. Note the fixed page order places `#build` before `#compare` (D-09); the **Choose** button in Compare bridges the two.

| Stage | Where it lives | User should feel | User should understand (observable outcome) |
|---|---|---|---|
| **Arrival** | Nav, Hero `#overview` | Calm confidence; "this is precise." | Without scrolling, can state: product name (Halden Iris), tagline, that there are 3 models, and see a primary action (Reserve yours) and a secondary action (Explore Iris). |
| **Discovery** | `#highlights`, `#explore` | Curiosity; things are worth a closer look. | Can name the five headline themes (Models, Intelligence, Endurance, Viewfinder, Lenses) and has seen five distinct physical views of the camera. |
| **Understanding** | `#sensor`, `#models` | "I get why it is fast." | Can state that readout is faster on higher models (8.3 / 4.1 / 2.0 ms) and which model targets which persona. |
| **Exploration** | `#intelligence`, `#endurance`, `#viewfinder`, `#lenses`, `#connectivity` | Hands-on control. | Has manipulated at least one control (autofocus, light slider, hotspot, lens rail); sees values change when the model changes. |
| **Comparison** | `#models`, `#compare`, `/specs` | Clarity and fairness. | Can read every spec for all three models side by side, with the selected model highlighted, and trace any figure to a footnote. |
| **Configuration** | `#build` | Ownership; "this one is mine." | Has chosen model, finish, kit, card; sees an itemised ₹ total; has seen why any unavailable option is unavailable. |
| **Decision** | Reserve modal, `#why-halden`, `#values` | Trust, low-risk commitment. | Understands that reserving takes no payment, can submit or fall back to e-mail, and has read ownership and sustainability claims marked illustrative. |

---

# 3. Product Goals

| ID | Goal | Category | Observable measure | Source |
|---|---|---|---|---|
| G-01 | Communicate product differentiation (sensor speed, autofocus, endurance, viewfinder, lenses) | Primary | Each theme has a dedicated section with model-specific figures (FR-036–FR-065) | D-09, §4 |
| G-02 | Allow model comparison | Primary | Models tabs + Compare table show all §8.3 attributes for 3 models (FR-042–FR-048, FR-093–FR-100) | D-14, §4.5, §4.12 |
| G-03 | Allow product exploration | Primary | Five-view viewer, hotspots, lens rail, interactive scenes | §4.3, §4.9, §4.10 |
| G-04 | Allow configuration with correct pricing | Primary | Three sample builds price correctly (AC-21) | §4.11, §8.3 |
| G-05 | Communicate technical specifications | Primary | `/specs` + Compare + footnotes (FR-107–FR-114, FR-125–FR-131) | §4.16 |
| G-06 | Let users express purchase intent without commerce | Secondary | Reserve modal opens pre-filled and completes via endpoint or `mailto:` (AC-32–AC-34) | D-03, D-20 |
| G-07 | Build ownership and values trust | Secondary | Six ownership cards and three values blocks present | §4.13, §4.14 |
| G-08 | Premium cinematic storytelling that stays honest | Experience | Four pinned scenes only; every scene has an equivalent static layout | D-11, D-12, §5.1 |
| G-09 | One coherent product state | Experience | Changing the model anywhere updates all dependents and the URL (AC-14) | D-14 |
| G-10 | Original identity | Experience | Originality scan passes; no banned terms (AC-47) | D-22, §15 |
| G-11 | Accessible to everyone | Quality | WCAG 2.2 AA; Lighthouse A11y 100; reduced-motion parity | D-15, §10 |
| G-12 | Fast | Quality | D-15 budgets met (§16) | D-15 |
| G-13 | Works across devices | Quality | Six responsive contexts pass (§14) | D-04, §6 |
| G-14 | Demonstrate a premium product experience as a concept | Business/demo | Site is complete, placeholder-free, and flagged as concept | D-01 |
| G-15 | Zero operational footprint | Business/demo | No backend or accounts; static delivery | D-03 |

---

# 4. Non-Goals

| ID | The project is NOT |
|---|---|
| NG-01 | Real commerce: no cart, checkout, order management or real prices commitment. |
| NG-02 | Real payment processing. Reserve takes **no payment** ("No payment today."). |
| NG-03 | Real inventory, stock levels, delivery estimates or availability. |
| NG-04 | Real camera hardware or a real product launch; specs and prices are illustrative. |
| NG-05 | A backend, user accounts, login, saved profiles or server-side persistence (D-03). |
| NG-06 | A 3D/WebGL viewer, WebGL shader, AR quick-look, sound design, or video-dependent experience (D-02, D-17; these are P3). |
| NG-07 | A copy of the reference site: no reference copy, names, logos, imagery, structure labels or copy cadences (D-22, §15). |
| NG-08 | An OS-theme-switching site; the page is intentionally cinematic (§3.5). |
| NG-09 | A smooth-scroll, page-level snap-scroll or scroll-hijacking experience (D-11). Component-local horizontal rails remain native overflow interactions and do not use CSS scroll snapping. |
| NG-10 | A site with additional models, lenses, finishes, kits, cards, sections or routes beyond `design.md`. |
| NG-11 | A localisation project; only `en-IN` / ₹ (D-18). |
| NG-12 | A commercial analytics or A/B-testing platform (§22). |
| NG-13 | A browser-support project beyond D-16. |

---

# 5. Target Users / Personas

All personas are fictional and illustrate UX decisions. Accessibility needs are cross-cutting; Persona 5 makes them concrete.

### Persona 1 — Aarav Menon
- **User type:** Working photographer, hybrid stills/video shooter.
- **Motivation:** Needs a body that keeps up with moving subjects and long days.
- **Primary needs:** Autofocus behaviour, burst rate, battery per charge, card slots, lens options.
- **Likely entry point:** Hero → Models (`#models`) or direct link with `?model=pro`.
- **Important sections:** `#models`, `#intelligence`, `#endurance`, `#lenses`, `#compare`, `#build`.
- **Decision criteria:** Subject lock, 40 fps burst, 640 shots/charge, SD + CFexpress card mix, total ₹ with zoom kit.
- **Friction points:** Unclear differences between S and Pro; unverifiable claims; a configurator that hides why an option is unavailable.
- **Desired outcome:** Confident Pro choice and a reserved build with a known total.

### Persona 2 — Meera Iyer
- **User type:** Enthusiast storyteller and weekend editor, price-aware.
- **Motivation:** A first full-frame body that she will not outgrow.
- **Primary needs:** Plain-language benefits, lowest entry price, ownership terms.
- **Likely entry point:** Hero → Highlights rail.
- **Important sections:** `#highlights`, `#models`, `#build`, `#why-halden`.
- **Decision criteria:** Iris S price (₹1,49,900), weight (598 g), included value, trade-in/student pricing.
- **Friction points:** Jargon; feeling that S is a "lesser" model; finding that Forge/Prime Trio are unavailable on S without explanation.
- **Desired outcome:** Understands what S offers and what she would give up; reserves an S build.

### Persona 3 — Dev Kulkarni
- **User type:** Technical lead for film/broadcast crews.
- **Motivation:** Validate the Cine model against production requirements.
- **Primary needs:** Video formats, readout, ports, card types, wireless, weight.
- **Likely entry point:** Nav → Specs (`/specs`), or `#connectivity`.
- **Important sections:** `/specs`, `#connectivity`, `#compare`, `#sensor`, footnotes.
- **Decision criteria:** 8K 60p RAW internal, 2.0 ms readout, 2× CFexpress B, USB-C 40 Gbps, Full HDMI, footnoted method.
- **Friction points:** Specs spread over animated scenes only; unsourced numbers; a pinned scene hiding information.
- **Desired outcome:** Finds every Cine value in tabular form with footnotes, and sees them consistent across the site.

### Persona 4 — Nisha Rao
- **User type:** Mobile-first browser and design/dev reviewer evaluating the demo.
- **Motivation:** Judge craft, originality and responsiveness on a phone.
- **Primary needs:** Fast load, readable layout at 360–430 px, working touch interactions, no horizontal page scroll.
- **Likely entry point:** Shared link on mobile; `/` hero.
- **Important sections:** Hero, `#highlights`, `#explore` (stacked), `#compare` (scroll table), `#build`.
- **Decision criteria:** LCP/CLS, 44 px targets, no hover-only content, concept clearly labelled.
- **Friction points:** Heavy desktop animation on mobile; tiny targets; overflow; broken sticky elements.
- **Desired outcome:** Experiences the full story and content on mobile without feeling it is a reduced version.

### Persona 5 — Karan Bose
- **User type:** Keyboard and screen-reader user who also enables reduced motion.
- **Motivation:** Evaluate and reserve a camera independently.
- **Primary needs:** Skip link, logical focus order, announced state changes, all information available without scroll-scrubbing.
- **Likely entry point:** Skip link → `main`; direct `#build` link.
- **Important sections:** All; especially tabs, rails, hotspots, configurator, compare table, reserve modal.
- **Decision criteria:** Complete parity of information, visible focus, no keyboard traps outside modal/menu.
- **Friction points:** Text tied to scroll position; unannounced price changes; focus lost after modal close; motion that cannot be avoided.
- **Desired outcome:** Completes a build and reserve with keyboard only and reduced motion, with no blockers.

---

# 6. User Jobs To Be Done

| ID | Job |
|---|---|
| J-01 | When I **land on the site**, I want to understand what Halden Iris is within seconds, so that I can decide whether to keep exploring. |
| J-02 | When I **see three models**, I want to understand how they differ and who each is for, so that I can narrow to one. |
| J-03 | When I **want to know what the camera is like physically**, I want to look at it from several angles and in each finish, so that I can judge its design and handling. |
| J-04 | When I **evaluate technical capability** (sensor, autofocus, battery, viewfinder), I want to see figures for my model and understand what they mean, so that I can trust the claims. |
| J-05 | When I **think about lenses**, I want to browse every lens with focal length, aperture, weight and best use, so that I can pick a kit. |
| J-06 | When I **plan my setup**, I want to inspect ports and slots for my model, so that I know it fits my workflow. |
| J-07 | When I **configure a model**, I want to choose finish, kit and card and see an itemised total, so that I know exactly what I am reserving. |
| J-08 | When I **compare models**, I want a side-by-side table with my selection highlighted, so that I can decide with confidence and act on it. |
| J-09 | When I **consider buying**, I want to understand support, cover, trade-in and sustainability, so that I trust the brand beyond the specs. |
| J-10 | When I **am ready**, I want to reserve my configuration without paying, so that I can express intent safely. |
| J-11 | When I **need less motion or use assistive technology**, I want the same information and actions without scroll-scrubbed scenes, so that I am not excluded. |

---

# 7. Primary User Journeys

### Journey A — First-time visitor
- **Entry:** `/` (no params; model = Pro by default).
- **Actions:** Reads hero → clicks Explore Iris or scrolls (iris opens) → Highlights rail → Viewer → Sensor → Models.
- **Decisions:** Continue scrolling or jump via nav (`Lenses`, `Compare`, `Specs`) or Highlight card links.
- **Sections:** `#overview`, `#highlights`, `#explore`, `#sensor`, `#models`.
- **Interaction points:** Hero scrub, rail buttons/swipe, viewer stages, model tabs.
- **Success:** Has seen five views, can say what is distinctive, has selected a model at least once or intentionally kept Pro.

### Journey B — Technical evaluator
- **Entry:** `/specs` via nav, or `#connectivity` / `#compare` via deep link.
- **Actions:** Opens `/specs`, uses sticky model switcher, reads grouped tables, follows footnote refs, reads FAQ, opens hotspots on `/`.
- **Decisions:** Which model meets requirements; whether method/footnote is acceptable.
- **Sections:** `/specs`, `#faq`, `#connectivity`, `#compare`, Footer footnotes.
- **Interaction points:** Model switcher, `<details>` FAQ, hotspot popovers, footnote jump.
- **Success:** Finds every §8.3 value for the chosen model in one place; each numeric claim resolves to a footnote.

### Journey C — Model comparison
- **Entry:** `#models` or `#compare`.
- **Actions:** Switches tabs (S/Pro/Cine) and watches bars and chips update → scrolls to Compare → reads columns → clicks **Choose** on a column.
- **Decisions:** Which model; whether a spec difference justifies price difference.
- **Sections:** `#models`, `#sensor`/`#endurance`/`#viewfinder` (values follow model), `#compare`, `#build`.
- **Interaction points:** Tabs, bars, sticky Compare header, Choose.
- **Success:** Choose sets the model everywhere, scrolls to `#build`, and Configurator shows the same model.

### Journey D — Product configuration
- **Entry:** `#build` (nav-less direct link or after Choose), optionally with URL params.
- **Actions:** Picks model → finish → kit → card; encounters a disabled option (e.g. Forge on S) and reads the reason; reviews itemised total; clicks Reserve; reviews pre-filled summary; submits.
- **Decisions:** Which add-ons are worth their price; whether to change model to unlock options.
- **Sections:** `#build`, ReserveModal.
- **Interaction points:** Radio-card groups, price summary, Reserve, modal.
- **Success:** Total equals §8.3 sum; URL reflects build; reload restores it; reservation completes via endpoint or `mailto:`.

### Journey E — Lens exploration
- **Entry:** Nav → Lenses, or Highlights card 05.
- **Actions:** Within the scene gate, scrolls vertically while the lens track travels horizontally; otherwise swipes/uses buttons on the native horizontal rail; reads each of six lenses.
- **Decisions:** Which kit (Body only / Zoom / Prime Trio) to configure.
- **Sections:** `#lenses`, `#build`.
- **Interaction points:** Pinned horizontal travel (P1) or rail (P0); lens cards.
- **Success:** All six lenses reached with focal length, aperture, weight and best-for visible; no lens inaccessible by keyboard or touch.

### Journey F — Mobile visitor
- **Entry:** `/` on a 360–430 px portrait phone, or landscape phone (`short`).
- **Actions:** Reads hero (iris open, no pin) → swipes Highlights → scrolls stacked viewer blocks → taps model tabs → scrolls Compare horizontally → builds → reserves via modal.
- **Decisions:** Open menu vs. scroll; which model.
- **Sections:** All; no ProductBar (<768); Reserve reachable from nav/menu.
- **Interaction points:** Menu sheet, swipe rails, 44 px targets, sticky Configurator art (40vh).
- **Success:** Every section's information is reachable; no horizontal page scroll; no hover-only info; no pins.

### Journey G — Accessibility / reduced-motion user
- **Entry:** Skip link → `main`, or any anchor.
- **Actions:** Tabs through nav; uses tabs with arrow keys; operates rails with arrow keys; opens hotspots with Enter/Space; operates sliders; builds; opens modal and closes with Esc.
- **Decisions:** Which model/build; whether to pause animations (P2).
- **Sections:** All; reduced-motion shows stacked static scenes.
- **Interaction points:** All interactive components per design §9.
- **Success:** Entire journey completes with keyboard and/or screen reader; no scene depends on scroll position to expose text; focus is never lost or hidden behind sticky bars.

---

# 8. Information Architecture

### 8.1 Global navigation (P0)
Fixed bar. ≥1024: wordmark (with iris glyph) · `Iris` · `Lenses` · `Specs` · `Compare` · **Reserve** (primary). <1024: wordmark + MenuToggle → MobileMenu. Link targets: `Lenses` → `#lenses`; `Compare` → `#compare`; `Specs` → `/specs`; `Iris` → **OPD-03**; `Reserve` → opens ReserveModal. First focusable element on every page is the Skip link → `#main`.

### 8.2 Product navigation (P1)
ProductBar (48 px) under GlobalNav: "Iris" + scroll-spy label of the current section + Reserve. Appears after Hero exits; hidden <768. P2 adds ModelSwitcher.

### 8.3 Homepage sections — route `/` (D-09, D-10)

| # | ID | Component | Theme | Priority |
|---|---|---|---|---|
| 1 | `#overview` | Hero | dark | P0 |
| 2 | `#highlights` | HighlightsRail | dark | P0 |
| 3 | `#explore` | ProductViewer | dark-2 | P0 (swatches P1) |
| 4 | `#sensor` | SensorStory | dark | P1 |
| 5 | `#models` | ModelSelector | light | P0 |
| 6 | `#intelligence` | IntelligenceSection | dark-2 | P1 |
| 7 | `#endurance` | EnduranceSection | dark | P1 |
| 8 | `#viewfinder` | ViewfinderSection | dark-2 | P1 |
| 9 | `#lenses` | LensEcosystem | dark | P0 as native horizontal rail · P1 pinned travel |
| 10 | `#connectivity` | ConnectivitySection | light-2 | P0 |
| 11 | `#build` | Configurator | light | P0 |
| 12 | `#compare` | CompareSection | light-2 | P0 |
| 13 | `#why-halden` | OwnershipGrid | light | P0 |
| 14 | `#values` | ValuesSection | dark | P0 |
| 15 | — | Footer (incl. Footnotes, Concept notice) | light-2 | P0 |

Section order, IDs and themes SHALL NOT be changed.

### 8.4 Specs route (P1)
`/specs`: full spec sheet — grouped definition tables per model, sticky model switcher, FAQ (`#faq`, 6 Q&As). Same navigation and footer as `/`.

### 8.5 Reserve flow (P1)
In-page modal, not a route (D-20). Opened by any Reserve CTA; pre-filled with the current build summary; submits to the optional endpoint or falls back to `mailto:` (D-03).

### 8.6 Footer (P0)
Columns: **Product** (Overview, Specs, Compare, Build) · **Explore** (Lenses, Connectivity) · **Support** (`mailto:` and FAQ → `/specs#faq`). Then ordered Footnotes (`fn-1…`), concept notice, copyright.

### 8.7 404 / not-found (P1)
Any unknown route SHALL render a not-found page that offers a clear path back to `/`. Content and chrome: **OPD-12**.

---

# 9. Feature Requirements

Format per feature: **Purpose / User value · Trigger · Expected behavior · States · Dependencies · Accessibility · Responsive · Acceptance**. Detailed shall-statements are in §10 (FR) and criteria in §20 (AC).

### F-01 Global Navigation — P0
- **Purpose / value:** Orient and move anywhere; keep Reserve always reachable.
- **Trigger:** Page load; scroll > 8 px; link activation.
- **Behavior:** Fixed, never hides on scroll; transparent at top, translucent blurred bar after 8 px; anchor links scroll to sections with header offset; `/specs` is a normal route. FR-001–FR-006, FR-011.
- **States:** top / scrolled / blur-unsupported or reduced-transparency (solid).
- **Dependencies:** Section IDs (D-09), ReserveModal.
- **Accessibility:** Landmark `nav`; Skip link first; visible focus; anchor targets not obscured by bars.
- **Responsive:** ≥1024 full links; <1024 wordmark + MenuToggle; height 64 (≥768) / 56 (<768) / 48 (mobile landscape).
- **Acceptance:** AC-01, AC-48.

### F-02 Mobile Menu — P0
- **Purpose / value:** Full navigation on small screens.
- **Trigger:** MenuToggle.
- **Behavior:** Full-height sheet with large links; focus trapped; Esc closes; page scroll locked while open; links staggered in. FR-007–FR-008.
- **States:** closed / open.
- **Dependencies:** GlobalNav.
- **Accessibility:** Toggle exposes expanded state; focus returns to toggle on close.
- **Responsive:** <1024 only.
- **Acceptance:** AC-02.

### F-03 ProductBar — P1
- **Purpose / value:** Persistent context (where am I) and Reserve after Hero.
- **Trigger:** Hero leaves viewport / returns; section scroll-spy.
- **Behavior:** FR-009–FR-010.
- **States:** hidden / shown; label = current section.
- **Dependencies:** Hero, section IDs, ReserveModal.
- **Accessibility:** Label change not announced aggressively (no live region requirement); focus not obscured.
- **Responsive:** Hidden <768; label-only at 1024–1279 (no extra controls); hidden in mobile landscape.
- **Acceptance:** AC-03.

### F-04 Hero — P0
- **Purpose / value:** Emotional hook; product understood in 3 seconds.
- **Trigger:** First paint; scroll 0→160vh (scene gate).
- **Behavior:** FR-013–FR-020. Eyebrow, h1 "Light, answered.", lead, two CTAs, mono strip, iris + camera art, ember bloom, scroll cue.
- **States:** intro / scrubbing / unpinned; static (fallback).
- **Dependencies:** IrisAperture + ProductArt, ReserveModal, `#explore`.
- **Accessibility:** Only `h1` on the page; text visible without JS and without scrolling; decorative art hidden from AT; idle motion ≤ 5 s.
- **Responsive:** Pinned only within scene gate; otherwise iris open, no pin; mobile landscape two-column.
- **Acceptance:** AC-04, AC-05, AC-06.

### F-05 Highlights Rail — P0
- **Purpose / value:** The short version; jump to any theme.
- **Trigger:** Scroll/swipe/drag, buttons, arrow keys, card activation.
- **Behavior:** FR-021–FR-025.
- **States:** scroll position; hover/focus lift (pointer devices only).
- **Dependencies:** Section IDs.
- **Accessibility:** Focusable labelled region; arrow keys scroll one card; buttons controlled-region labelled.
- **Responsive:** Prev/next buttons ≥768; cards 3:4 on mobile, 4:5 desktop; 56vw cards on tablet.
- **Acceptance:** AC-07.

### F-06 Product Viewer — P0
- **Purpose / value:** Inspect the camera from five angles.
- **Trigger:** Scroll through pinned scene (scene gate); otherwise normal scroll.
- **Behavior:** FR-026–FR-033.
- **States:** active stage 1–5; static stacked fallback.
- **Dependencies:** ProductArt views `three-quarter`, `side`, `top`, `rear`, `front/lens-off`; global finish.
- **Accessibility:** All five texts always in DOM and reading order; inactive stages de-emphasised, never hidden from AT; counter not live.
- **Responsive:** Pinned ≥1024 within gate; stacked blocks otherwise.
- **Acceptance:** AC-08, AC-09.

### F-07 Swatch Picker — P1
- **Purpose / value:** See the camera in each finish.
- **Trigger:** Selecting a swatch (Graphite, Bone, Forge).
- **Behavior:** FR-034–FR-035; live recolour. See OPD-13.
- **States:** selected finish; unavailable (if applicable).
- **Dependencies:** Global `finish`, ProductArt.
- **Accessibility:** Radio-group semantics; colour name as text, not colour alone.
- **Responsive:** Shown with the Mount stage (stacked on fallback).
- **Acceptance:** AC-10.

### F-08 Sensor Story — P1
- **Purpose / value:** See the sensor stack and feel readout speed.
- **Trigger:** Scroll through pinned 3-phase scene (scene gate).
- **Behavior:** FR-036–FR-041.
- **States:** phase A / B / C; static fallback with final value.
- **Dependencies:** Global model (readout ms, MP).
- **Accessibility:** Captions and final values in DOM text; counter final value in visually hidden text.
- **Responsive:** Pinned only in gate; static exploded diagram + three captions otherwise.
- **Acceptance:** AC-11, AC-12.

### F-09 Model Selector — P0
- **Purpose / value:** Understand and choose between S, Pro, Cine.
- **Trigger:** Tab click/tap/arrow key.
- **Behavior:** FR-042–FR-048. Selecting a tab sets the global model.
- **States:** selected tab (default Pro); panel content per model.
- **Dependencies:** ProductState (F-24), footnotes.
- **Accessibility:** ARIA tabs, roving tabindex, Left/Right/Home/End, automatic activation.
- **Responsive:** Media stacks under copy on tablet; single column on mobile.
- **Acceptance:** AC-13, AC-14.

### F-10 Intelligence — P1
- **Purpose / value:** Feel the difference in autofocus tracking per model.
- **Trigger:** Pointer/touch move within the stage while in view; step buttons.
- **Behavior:** FR-049–FR-054.
- **States:** tracking / idle / out of view (paused); static pose steps.
- **Dependencies:** Global model.
- **Accessibility:** Step buttons provide a non-pointer equivalent; features listed as text.
- **Responsive:** Touch drives the reticle; static poses when reduced-motion or gate fails (see FR-052).
- **Acceptance:** AC-15.

### F-11 Endurance — P1
- **Purpose / value:** Understand a shoot day's worth of battery and charging.
- **Trigger:** Enters view; model change.
- **Behavior:** FR-055–FR-059.
- **States:** counting / final value.
- **Dependencies:** Global model; footnotes.
- **Accessibility:** Final value as visually hidden text; no live announcement during tween.
- **Responsive:** Same content all sizes; counters show final value in reduced-motion/save-data.
- **Acceptance:** AC-16.

### F-12 Viewfinder — P1
- **Purpose / value:** Understand how the finder stays readable in bright light.
- **Trigger:** Slider drag/keys.
- **Behavior:** FR-060–FR-065.
- **States:** Studio / Overcast / Noon.
- **Dependencies:** Global model (1,000 / 2,000 / 3,000 nits).
- **Accessibility:** Native range input with readable `aria-valuetext`; legibility conveyed by text, not colour alone.
- **Responsive:** Touch-draggable; targets ≥44 px.
- **Acceptance:** AC-17.

### F-13 Lens Ecosystem — P0 (rail) / P1 (pinned travel)
- **Purpose / value:** Browse all six lenses.
- **Trigger:** Scroll (pinned) or swipe/buttons/arrow keys (rail).
- **Behavior:** FR-066–FR-071.
- **States:** rail position; pinned progress.
- **Dependencies:** Lens data (§13); Highlights rail behavior.
- **Accessibility:** All lens text in DOM; rail keyboard-operable.
- **Responsive:** Pinned only within gate; rail otherwise.
- **Acceptance:** AC-18.

### F-14 Connectivity Hotspots — P0
- **Purpose / value:** Inspect ports and slots, with model-specific values.
- **Trigger:** Hover/focus/click/tap on a hotspot.
- **Behavior:** FR-072–FR-078.
- **States:** closed / one open; pulse (two cycles then still).
- **Dependencies:** Global model; hotspot data.
- **Accessibility:** Buttons with `aria-expanded`/`aria-controls`; non-modal popover dialog; Esc closes and returns focus; arrow keys move between hotspots.
- **Responsive:** Hotspots ≥44 px on touch/tablet; no hover-only access.
- **Acceptance:** AC-19.

### F-15 Configurator — P0
- **Purpose / value:** Build a configuration and see an itemised total.
- **Trigger:** Option selection; Reserve; (P2) Copy build link.
- **Behavior:** FR-079–FR-092.
- **States:** per option: available / selected / disabled-with-reason; total.
- **Dependencies:** ProductState, pricing data (§13), ReserveModal.
- **Accessibility:** Radio groups; disabled options `aria-disabled` + reason via `aria-describedby`; total in polite live region (debounced 400 ms).
- **Responsive:** Sticky art left (desktop); art 40vh top-sticky on mobile; stacked on tablet.
- **Acceptance:** AC-20–AC-22.

### F-16 Compare — P0
- **Purpose / value:** Decide using a side-by-side table; act via Choose.
- **Trigger:** Scroll; Choose.
- **Behavior:** FR-093–FR-100.
- **States:** selected model column highlighted; sticky header.
- **Dependencies:** Global model; §8.3 data.
- **Accessibility:** Real `<table>` with caption, `th scope`; scroll container focusable.
- **Responsive:** Mobile: horizontal scroll with sticky first column (decided in design).
- **Acceptance:** AC-26, AC-27.

### F-17 Ownership Grid — P0
- **Purpose / value:** Build trust in ownership terms.
- **Trigger:** Scroll.
- **Behavior:** FR-101–FR-103.
- **States:** static.
- **Dependencies:** Content data with `policyIsIllustrative: true`.
- **Accessibility:** `h2` + `h3` hierarchy.
- **Responsive:** Grid collapses by breakpoint.
- **Acceptance:** AC-28.

### F-18 Values — P0
- **Purpose / value:** Communicate sustainability/repair stance.
- **Trigger:** Scroll.
- **Behavior:** FR-104–FR-106.
- **States:** static; parallax backdrop only in gate.
- **Dependencies:** Content data.
- **Accessibility:** Backdrop decorative.
- **Responsive:** Parallax disabled <1024 / reduced-motion / save-data.
- **Acceptance:** AC-29.

### F-19 Footer, Footnotes, Concept Notice — P0
- **Purpose / value:** Navigation, accountability for every claim, honesty about the concept.
- **Trigger:** Footnote ref activation; footer links.
- **Behavior:** FR-107–FR-114.
- **States:** footnote target highlighted on arrival.
- **Dependencies:** Footnote data; every claim with a number.
- **Accessibility:** Ordered list; target receives focus; ref has `aria-label="Footnote n"`.
- **Responsive:** Columns stack on small screens.
- **Acceptance:** AC-30, AC-31.

### F-20 Reserve Modal — P1
- **Purpose / value:** Express intent with no payment.
- **Trigger:** Any Reserve CTA.
- **Behavior:** FR-115–FR-124.
- **States:** closed / open / submitting / success / error (OPD-05, OPD-06).
- **Dependencies:** ProductState (summary), optional endpoint, `mailto:`.
- **Accessibility:** `role=dialog aria-modal`, focus trap, Esc, focus return, inert background; labelled fields, inline errors.
- **Responsive:** Usable at 320 CSS px reflow; safe-area insets honoured.
- **Acceptance:** AC-32–AC-34.

### F-21 Specs Page — P1
- **Purpose / value:** Complete spec reference and FAQ.
- **Trigger:** Nav `Specs`, footer, `/specs`.
- **Behavior:** FR-125–FR-131.
- **States:** selected model in switcher; FAQ items open/closed.
- **Dependencies:** §8.3 data; footer footnotes.
- **Accessibility:** Definition/data tables with headers; `<details>` for FAQ.
- **Responsive:** Tables remain readable at 320 px (scroll within container if needed).
- **Acceptance:** AC-35, AC-36.

### F-22 Not-Found — P1
- **Purpose / value:** Recover from bad links.
- **Trigger:** Unknown route.
- **Behavior:** FR-132–FR-133 (OPD-12).
- **Acceptance:** AC-37.

### F-23 Reduced-motion & Static Fallback — P0
- **Purpose / value:** Parity of information without motion; works on small/short screens.
- **Trigger:** `prefers-reduced-motion: reduce` or scene gate failure; save-data/low-memory.
- **Behavior:** FR-159–FR-166.
- **Acceptance:** AC-38, AC-40.

### F-24 Product State & URL Sync — P0
- **Purpose / value:** One consistent, shareable, reload-safe selection.
- **Trigger:** Any model/finish/kit/card change; page load with params.
- **Behavior:** FR-134–FR-141. See §11.
- **Acceptance:** AC-14, AC-23–AC-25.

### F-25 Section Framework, Themes & Seams — P0
- **Purpose / value:** Pacing (dark cinema / light reading) and consistent anchors.
- **Behavior:** FR-167–FR-171.
- **Acceptance:** AC-48.

### F-26 Metadata & Sharing (OG) — P1
- **Purpose / value:** Discoverable and presentable when shared.
- **Behavior:** §17; FR-179 area (see §17).
- **Acceptance:** AC-51.

### F-27 P2 Enhancements (not in required scope)
ModelSwitcher in ProductBar · Copy build link (Configurator) · "Pause animations" toggle in footer · View Transitions for route change · asset-override pipeline polish. Implemented only after P0/P1 QA passes (§19).

---

# 10. Functional Requirements

Priority tag follows each ID. Unless stated, a requirement applies on all breakpoints.

### 10.1 Navigation
- **FR-001 (P0):** The site SHALL present a GlobalNav fixed at the top of the viewport on `/`, `/specs` and the not-found page (chrome on not-found: see OPD-12), with a height of 64 px at ≥768 px and 56 px below 768 px (48 px in mobile landscape), and it SHALL NOT hide on scroll.
- **FR-002 (P0):** At ≥1024 px the GlobalNav SHALL show the Halden wordmark with iris glyph, links `Iris`, `Lenses`, `Specs`, `Compare`, and a primary **Reserve** button.
- **FR-003 (P0):** Below 1024 px the GlobalNav SHALL show the wordmark and a MenuToggle; the centre links SHALL be available inside the MobileMenu. **Reserve** SHALL be reachable within one interaction at every breakpoint (visible in the bar or inside the menu — OPD-15).
- **FR-004 (P0):** `Lenses` SHALL navigate to `#lenses`, `Compare` to `#compare`, `Specs` to `/specs`; `Iris` per OPD-03. Anchor navigation from `/specs` SHALL land on `/` at the target section.
- **FR-005 (P0):** At scroll position ≤ 8 px the GlobalNav background SHALL be transparent; beyond 8 px it SHALL be translucent near-black (`rgba(11,11,13,.72)`) with backdrop blur, and SHALL fall back to solid `#0B0B0D` where backdrop blur is unsupported or `prefers-reduced-transparency` is set.
- **FR-006 (P0):** Anchor navigation SHALL move to the target so the target heading is not obscured by the fixed bars (offset 112 px). Navigation SHALL use native instant scrolling; it SHALL NOT enable global smooth scrolling. Reduced motion therefore requires no special scroll animation handling.
- **FR-007 (P0):** The MobileMenu SHALL open as a full-height sheet with large links; while open it SHALL trap keyboard focus, lock background scroll and close on Esc; on close, focus SHALL return to the MenuToggle.
- **FR-008 (P0):** Activating any MobileMenu link SHALL close the menu and navigate to the target; the menu SHALL include **Reserve**.
- **FR-009 (P1):** The ProductBar (48 px) SHALL slide in under the GlobalNav once the Hero has exited the viewport and slide out when the Hero returns; it SHALL show "Iris", the current-section label and **Reserve**; it SHALL NOT render below 768 px or in mobile landscape.
- **FR-010 (P1):** The ProductBar section label SHALL reflect the section occupying at least 50% of the viewport and SHALL use the section names from D-09.
- **FR-011 (P0):** A Skip link SHALL be the first focusable element on every route and SHALL move focus to `#main`.
- **FR-012 (P0):** Every **Reserve** control (GlobalNav, MobileMenu, ProductBar, Hero primary CTA, Configurator) SHALL open the same ReserveModal.

### 10.2 Hero
- **FR-013 (P0):** On first render, before any scroll, the Hero SHALL show: eyebrow `HALDEN IRIS · FULL-FRAME`; h1 "Light, answered."; lead "A full-frame camera system with a sensor that reads faster than motion and autofocus that decides before you do."; primary CTA **Reserve yours**; ghost CTA **Explore Iris**; mono strip `3 MODELS · 33–45 MP · UP TO 60 FPS`; aperture artwork with camera art.
- **FR-014 (P0):** The Hero title SHALL be the only `h1` on `/`.
- **FR-015 (P0):** **Explore Iris** SHALL scroll to `#explore`; **Reserve yours** SHALL open the ReserveModal.
- **FR-016 (P0):** On first paint the aperture SHALL be closed, and a one-time intro (title ≈900 ms, remaining content ≈600 ms, no spinner) SHALL play; with JavaScript unavailable, all Hero content SHALL remain visible and usable.
- **FR-017 (P0):** Within the scene gate the Hero SHALL be pinned for 160vh of scroll during which the aperture visibly opens (nine blades), the camera art scales in, the headline recedes fully (gone before unpin), the ember bloom intensifies and the scroll cue fades after first scroll; scrolling back SHALL reverse the sequence.
- **FR-018 (P0):** Outside the scene gate the Hero SHALL show the aperture open and the camera visible, SHALL NOT pin, and SHALL play only the intro once (≈900 ms), or no animation under reduced-motion.
- **FR-019 (P0):** Any Hero idle animation SHALL stop within 5 seconds.
- **FR-020 (P0):** The first-paint (LCP) content of `/` SHALL NOT depend on a raster image or video.

### 10.3 Highlights (`#highlights`)
- **FR-021 (P0):** The section SHALL show heading "The short version." and five cards in this order: 01 "Three bodies. One standard.", 02 "Autofocus that leads the subject.", 03 "A full shoot day, and the walk home.", 04 "A viewfinder that outshines noon.", 05 "Glass cut to match the sensor." — each with index, one sentence and artwork.
- **FR-022 (P0):** Each card SHALL link to its section: `#models`, `#intelligence`, `#endurance`, `#viewfinder`, `#lenses` respectively.
- **FR-023 (P0):** The rail SHALL scroll horizontally by touch, drag/trackpad and keyboard, with a progress indicator; at ≥768 px prev/next buttons SHALL scroll by one card.
- **FR-024 (P0):** The rail SHALL be a focusable region labelled "Highlights"; Left/Right arrow keys SHALL scroll one card.
- **FR-025 (P0):** Card hover lift SHALL apply only on devices with hover capability; no information SHALL be hover-only.

### 10.4 Product Viewer (`#explore`)
- **FR-026 (P0):** The section SHALL show heading "Look closer." and five stages in order: Body (three-quarter view), Grip (side), Top deck (top), Rear (rear: screen + joystick), Mount (front, lens off, sensor visible).
- **FR-027 (P0):** Each stage SHALL show: headline ("Machined from one block of magnesium alloy." / "Shaped by hands, then by data." / "Three dials. No menus required." / "A screen that tilts out of your way." / "Where light meets the sensor."), supporting text of ≤ 20 words, and the stage counter `0n / 05`.
- **FR-028 (P0):** Within the scene gate the viewer SHALL pin for 500vh (one 100vh span per stage); the camera pose SHALL move continuously between stage views, captions SHALL swap at stage midpoints and each stage SHALL hold at its pose (≈8%) so text and pose agree when settled; progress dots and counter SHALL update.
- **FR-029 (P0):** Scrolling backwards SHALL reverse pose, captions, dots and counter.
- **FR-030 (P0):** Outside the scene gate the viewer SHALL render five stacked blocks, each with its own static view and the same copy, counter and order.
- **FR-031 (P0):** The text of all five stages SHALL be present in DOM and reading order regardless of active stage; inactive stages MAY be visually de-emphasised but SHALL NOT be removed from the accessibility tree.
- **FR-032 (P0):** The stage counter SHALL NOT be announced as a live region.
- **FR-033 (P0):** The camera art in the viewer SHALL use the currently selected finish.
- **FR-034 (P1):** The last stage (Mount) SHALL reveal a SwatchPicker offering Graphite, Bone and Forge that recolours the camera live (and is shown with the Mount block in the static layout).
- **FR-035 (P1):** Selecting a swatch SHALL update the global `finish` (OPD-13 covers Forge availability when model = S).

### 10.5 Sensor Story (`#sensor`)
- **FR-036 (P1):** The section SHALL show heading "A sensor that reads faster than motion." and captions "Every photosite wired for speed." / "Four layers. One pass." / "Read in milliseconds."
- **FR-037 (P1):** Within the scene gate the scene SHALL pin for 400vh through three phases: (A) photosite grid appears; (B) the sensor separates into four labelled layers — microlens, colour filter, photodiode, logic; (C) a scan line sweeps and photosites change colour behind it while a ReadoutMeter counts to the selected model's readout.
- **FR-038 (P1):** The ReadoutMeter SHALL end at 8.3 ms (S), 4.1 ms (Pro), 2.0 ms (Cine), and the photosite count SHALL show 33 MP (S) or 45 MP (Pro, Cine).
- **FR-039 (P1):** Changing the model SHALL update the ReadoutMeter and photosite count.
- **FR-040 (P1):** Outside the scene gate the section SHALL show a static exploded diagram, the three captions and the final readout value.
- **FR-041 (P1):** Final values SHALL exist as text readable by assistive technology independent of animation state.

### 10.6 Models (`#models`)
- **FR-042 (P0):** The section SHALL show heading "Three bodies. One standard." and tabs **Iris S**, **Iris Pro**, **Iris Cine** in that order.
- **FR-043 (P0):** The initially selected tab SHALL reflect the global model (default Pro).
- **FR-044 (P0):** The panel SHALL show: persona line ("For storytellers and weekend editors." / "For working photographers and hybrid shooters." / "For film crews and broadcast."), front-view art in the current finish, four spec chips (Sensor, Burst, Stabilisation, Video), price, and three BenchBars.
- **FR-045 (P0):** The BenchBars SHALL be: **Subject lock** 1.8× / 2.6× / 3.1× vs Gen 1 (=1.0×); **Sensor readout** 1.0× / 2.0× / 4.1× vs S (=1.0×); **Low-light ceiling** ISO 51,200 / 102,400 / 204,800. Each bar SHALL show its value as text and carry a footnote reference; bars with a 1.0× baseline SHALL show an amber baseline tick (Low-light baseline/scale: OPD-08).
- **FR-046 (P0):** Selecting a tab (click, tap, Enter/Space, or arrow-key focus) SHALL set the global model and update URL state.
- **FR-047 (P0):** On tab change the panel SHALL crossfade and bars SHALL animate from old to new values; under reduced-motion the change SHALL be instant.
- **FR-048 (P0):** Tabs SHALL implement ARIA tabs semantics with roving tabindex, Left/Right/Home/End and automatic activation.

### 10.7 Intelligence (`#intelligence`)
- **FR-049 (P1):** The section SHALL show heading "Autofocus that leads, not follows." and three features: **Subject memory** ("Remembers who you chose, even when they leave the frame."), **Predictive lock** ("Aims where the subject will be."), **Eye priority** ("Finds the eye first, then the face.").
- **FR-050 (P1):** The AutofocusScene SHALL show a subject dot and a tracking reticle that follows the user's pointer/touch input, with a mono lock readout (value rule: OPD-10).
- **FR-051 (P1):** The reticle's follow responsiveness SHALL be model-specific: factor 0.14 (S), 0.22 (Pro), 0.34 (Cine) per frame at 60 fps; the readout SHALL update at ≈10 Hz and tracking SHALL pause when the scene is out of view.
- **FR-052 (P1):** Under reduced-motion the scene SHALL be replaced by three static poses navigable with step buttons; the same replacement MAY be used when the scene gate fails (design specifies the replacement for reduced-motion; for gate failure by size alone, pointer/touch tracking remains available).
- **FR-053 (P1):** Changing the model SHALL change the reticle behaviour immediately.
- **FR-054 (P1):** Feature descriptions SHALL be visible text alongside the scene at all sizes.

### 10.8 Endurance (`#endurance`)
- **FR-055 (P1):** The section SHALL show heading "A full shoot day. Then the walk home." and a RingGauge showing shots per charge: 720 (S), 640 (Pro), 560 (Cine), in the large-numeral style.
- **FR-056 (P1):** Three tiles SHALL show: **Charge to 60% in** 30 / 25 / 20 min (S / Pro / Cine); **USB-C power delivery**; **Hot-swappable cell**.
- **FR-057 (P1):** Values SHALL count up on entry and on model change; under reduced-motion or save-data/low-memory they SHALL appear at final value immediately.
- **FR-058 (P1):** The numeric claims SHALL carry footnote references.
- **FR-059 (P1):** The final value SHALL be available to assistive technology as visually hidden text without per-frame announcements.

### 10.9 Viewfinder (`#viewfinder`)
- **FR-060 (P1):** The section SHALL show heading "Bright where it counts." and a LightSlider with three stops: Studio → Overcast → Noon.
- **FR-061 (P1):** Moving the slider SHALL update the scene brightness overlay and the legibility bar immediately, without easing delay.
- **FR-062 (P1):** The ViewfinderPanel SHALL show peak brightness per model — 1,000 / 2,000 / 3,000 nits — and a one-line verdict (copy: OPD-09).
- **FR-063 (P1):** The slider SHALL be operable by pointer, touch and keyboard.
- **FR-064 (P1):** The slider SHALL expose a human-readable value (e.g. "Midday, 90,000 lux"); lux for other stops: OPD-09.
- **FR-065 (P1):** Legibility SHALL be conveyed by text (verdict/value) and not by colour alone.

### 10.10 Lenses (`#lenses`)
- **FR-066 (P0):** The section SHALL show heading "Glass, matched to silicon." and six LensCards (data in §13.5), each with lens art, focal length as the large numeral, aperture, weight and "best for".
- **FR-067 (P0):** As baseline, lenses SHALL be presented as a native horizontal rail with the same behaviours as FR-023–FR-025 (labelled region, arrow-key scrolling, buttons ≥768 px, progress). The rail SHALL NOT use CSS scroll snapping or alter page-level scroll behavior.
- **FR-068 (P1):** Within the scene gate the lenses SHALL instead be presented as a pinned scene in which vertical scroll drives horizontal travel of the track over a distance of (track overflow + 100vh); cards scale and brighten as they approach centre; scrolling back reverses. The pinned scene still uses native page scrolling with no wheel interception or snap behavior.
- **FR-069 (P1):** The pinned travel SHALL NOT make any lens unreachable by keyboard, touch or assistive technology; all lens text SHALL be in DOM.
- **FR-070 (P0):** Outside the scene gate (including reduced-motion) the rail SHALL be used.
- **FR-071 (P0):** Lens cards SHALL not vary by selected model.

### 10.11 Connectivity (`#connectivity`)
- **FR-072 (P0):** The section SHALL show heading "Everything within reach." and a side-view PortDiagram with six hotspots in order: Data port, Video out, Card bay, Mic in, Headphone out, Battery door.
- **FR-073 (P0):** Activating a hotspot (hover/focus-click, click or tap) SHALL open a popover with detail; only one popover SHALL be open at a time.
- **FR-074 (P0):** Model-specific popover values SHALL be: Data port — USB-C 10 / 20 / 40 Gbps; Video out — Micro HDMI / Full HDMI / Full HDMI; Card bay — 2× SD UHS-II / SD UHS-II + CFexpress B / 2× CFexpress B; Battery door — hot-swappable cell with 720 / 640 / 560 shots per charge; Mic in and Headphone out — 3.5 mm.
- **FR-075 (P0):** Esc or moving focus away SHALL close the popover and Esc SHALL return focus to its hotspot; Left/Right arrow keys SHALL move focus between hotspots.
- **FR-076 (P0):** Hotspots SHALL pulse for two cycles (≈1.6 s each) and then remain still; no pulsing under reduced-motion.
- **FR-077 (P0):** Hotspot hit areas SHALL be ≥44×44 CSS px on touch and tablet contexts, and no value SHALL be reachable only by hover.
- **FR-078 (P0):** Changing the model while a popover is open SHALL update its model-specific values.

### 10.12 Configurator (`#build`)
- **FR-079 (P0):** The section SHALL show heading "Build yours.", a product preview, four option groups (Model, Finish, Kit, Card) as radio cards, an itemised PriceSummary, a **Reserve yours** primary action and the helper "No payment today."
- **FR-080 (P0):** Options SHALL be exactly: Model — Iris S, Iris Pro, Iris Cine; Finish — Graphite, Bone, Forge; Kit — Body only, Zoom 24–70 f/2.8, Prime Trio (35/50/85); Card — 128 GB, 512 GB, 1 TB.
- **FR-081 (P0):** **Forge** SHALL be unavailable when model = Iris S; **Prime Trio** SHALL be unavailable when model = Iris S. Unavailable options SHALL be visibly and programmatically disabled and SHALL display reason text.
- **FR-082 (P0):** The total SHALL equal model price + finish add-on + kit add-on + card add-on, using §13.2 values, formatted in ₹ with `en-IN` grouping (e.g. ₹3,08,700).
- **FR-083 (P0):** The PriceSummary SHALL itemise each of the four lines and the total; the total SHALL be visually prominent (centred allowed).
- **FR-084 (P0):** The Configurator model selection SHALL set the same global model as the Models tabs.
- **FR-085 (P0):** Selecting a finish SHALL recolour the preview; selecting a kit SHALL change the lens shown on the preview.
- **FR-086 (P0):** Any option change SHALL update the URL and total; the total change SHALL be announced politely (debounced ≈400 ms).
- **FR-087 (P0):** Option groups SHALL be operable by keyboard as radio groups (arrow keys within a group).
- **FR-088 (P0):** On load with valid URL params, the Configurator SHALL show the corresponding selections and total.
- **FR-089 (P0):** When a model change makes the current finish or kit unavailable, the system SHALL NOT end in an invalid combination (resolution rule: OPD-04).
- **FR-090 (P0):** Tablet layout SHALL stack preview above/below options; mobile SHALL show the preview top-sticky at 40vh; desktop SHALL show a sticky preview at left.
- **FR-091 (P0):** **Reserve yours** SHALL open the ReserveModal pre-filled with the current build summary.
- **FR-092 (P2):** A **Copy build link** control SHALL copy a URL reproducing the current build.

### 10.13 Compare (`#compare`)
- **FR-093 (P0):** The section SHALL show heading "Side by side." and a three-column table (Iris S, Iris Pro, Iris Cine) containing every attribute in §13.1 in grouped rows (group labels: OPD-11).
- **FR-094 (P0):** The sticky table header SHALL show model name, price and a **Choose** button per column.
- **FR-095 (P0):** **Choose** SHALL set the global model and scroll to `#build`.
- **FR-096 (P0):** The column of the currently selected model SHALL be highlighted with an accent underline and SHALL update when the model changes.
- **FR-097 (P0):** The table SHALL be a semantic table with caption and header cells scoped to rows/columns.
- **FR-098 (P0):** On mobile the table SHALL scroll horizontally within its own container with the first column sticky; the page body SHALL NOT scroll horizontally; the scroll container SHALL be keyboard focusable.
- **FR-099 (P0):** All values SHALL equal §13.1 and match the same facts shown elsewhere (Models, Sensor, Endurance, Viewfinder, Connectivity, `/specs`).
- **FR-100 (P0):** Claims with numeric performance values SHALL carry footnote references.

### 10.14 Ownership (`#why-halden`)
- **FR-101 (P0):** The section SHALL show heading "Buying it should feel as good as using it." and six cards in order: Pay your way · Guided setup · Trade-in · Two-year cover · Free delivery · Student pricing.
- **FR-102 (P0):** Ownership content SHALL be flagged illustrative in the data and SHALL NOT imply a real commercial offer (card body copy: OPD-11).
- **FR-103 (P0):** Cards SHALL be informational and SHALL NOT include transactional controls.

### 10.15 Values (`#values`)
- **FR-104 (P0):** The section SHALL show heading "Built to be kept." and three blocks: **Recycled magnesium alloy body (≥ 60%)**, **Repair-first design (published parts guide)**, **Plastic-free packaging**.
- **FR-105 (P0):** A photosite-grid backdrop SHALL be present; its subtle parallax SHALL occur only within the scene gate and not under save-data/low-memory.
- **FR-106 (P0):** Values claims SHALL be treated as illustrative (see FR-114).

### 10.16 Footer, Footnotes, Concept notice
- **FR-107 (P0):** The Footer SHALL contain sitemap columns: Product (Overview, Specs, Compare, Build), Explore (Lenses, Connectivity), Support (`mailto:` link and FAQ → `/specs#faq`).
- **FR-108 (P0):** The Footer SHALL contain an ordered Footnotes list with ids `fn-1…fn-n`.
- **FR-109 (P0):** At least these claims SHALL have footnotes: the three BenchBars, readout, burst, max ISO, stabilisation, battery, charge time, viewfinder nits, weight (≥ 11 footnotes).
- **FR-110 (P0):** Each footnote SHALL state its method and "Illustrative figure for a concept product."
- **FR-111 (P0):** Every on-page claim containing a performance number SHALL carry a superscript reference linking to `#fn-n` with accessible label "Footnote n".
- **FR-112 (P0):** Activating a reference SHALL scroll to the footnote (not obscured by bars), move focus to it and visibly highlight it (amber flash ≈1.2 s; no animation under reduced-motion).
- **FR-113 (P0):** The Footer SHALL display the concept notice verbatim: "Halden Iris is a concept product created for design demonstration. All specifications and prices are illustrative." and a copyright line.
- **FR-114 (P0):** Illustrative status SHALL be stated for specs, prices, ownership policies and values claims (via notice and footnotes).

### 10.17 Reserve
- **FR-115 (P1):** The ReserveModal SHALL open from any Reserve control and SHALL show a summary of the current build (model, finish, kit, card, total) and the helper "No payment today."
- **FR-116 (P1):** The modal SHALL be a modal dialog: initial focus inside, focus trapped, Esc closes, focus returns to the trigger, background inert and non-scrollable.
- **FR-117 (P1):** The form SHALL use visible labels (no placeholder-only labels), `autocomplete` attributes and inline errors associated with their fields (field set: OPD-06).
- **FR-118 (P1):** If a reservation endpoint is configured, submission SHALL post to it; if none is configured, submission SHALL open a `mailto:` message with the build summary.
- **FR-119 (P1):** The system SHALL NOT collect payment details or imply a charge.
- **FR-120 (P1):** If the optional endpoint request fails, the user SHALL receive an error message and a way to complete the reservation (behaviour: OPD-05).
- **FR-121 (P1):** A success state SHALL be shown after a successful endpoint submission (content: OPD-06).
- **FR-122 (P1):** Resize or orientation change while the modal is open SHALL NOT close the modal or clear entered data.
- **FR-123 (P1):** The modal SHALL reflow without loss at 320 CSS px and honour safe-area insets.
- **FR-124 (P1):** Closing the modal SHALL NOT alter the build selection.

### 10.18 Specs, Not-found
- **FR-125 (P1):** `/specs` SHALL exist as a route with the same GlobalNav and Footer as `/`.
- **FR-126 (P1):** `/specs` SHALL present grouped definition tables for each model covering every attribute in §13.1.
- **FR-127 (P1):** `/specs` SHALL provide a sticky model switcher (state sync: OPD-14).
- **FR-128 (P1):** `/specs` SHALL contain an FAQ at `#faq` with exactly six questions in expandable `<details>` elements (content: OPD-11).
- **FR-129 (P1):** `/specs#faq` SHALL open the page scrolled to the FAQ.
- **FR-130 (P1):** `/specs` values SHALL equal Compare values (FR-099).
- **FR-131 (P1):** Footnote references used on `/specs` SHALL resolve to the shared footer footnotes.
- **FR-132 (P1):** Any unknown route SHALL render the not-found page, which SHALL provide a visible link to `/`.
- **FR-133 (P1):** The not-found page SHALL contain no placeholder text (content: OPD-12).

### 10.19 URL & product state
- **FR-134 (P0):** The site SHALL maintain one global selection `{model, finish, kit, card}` shared by every section.
- **FR-135 (P0):** The default model SHALL be Pro (`model=pro`).
- **FR-136 (P0):** Selection changes SHALL write `?model=&finish=&kit=&card=` to the URL without creating browser-history entries.
- **FR-137 (P0):** On load, valid URL values SHALL restore the selection; reloading SHALL reproduce the same selection and view state.
- **FR-138 (P0):** Invalid or unknown values SHALL fall back to that parameter's default without error or visible failure; combinations violating FR-081 SHALL be corrected per OPD-04.
- **FR-139 (P0):** A model change from any control SHALL update, consistently: Models tabs/panel, Compare highlight, Sensor readout and MP, Intelligence behaviour, Endurance values, Viewfinder nits, Connectivity values, Configurator, all camera art, and the URL.
- **FR-140 (P0):** Hash anchors (`#section`) SHALL continue to work together with query parameters.
- **FR-141 (P0):** Accepted URL token values and defaults other than `model` SHALL be defined before release (OPD-01, OPD-02).

### 10.20 Responsive behavior
- **FR-142 (P0):** Layout SHALL follow breakpoints sm 480 / md 768 / lg 1024 / xl 1280 / 2xl 1536 / 3xl 1920 (min-width) and a `short` condition for mobile landscape `(orientation: landscape) and (max-height: 500px)`.
- **FR-143 (P0):** Layout SHALL use 4 / 8 / 12 columns at <768 / 768–1023 / ≥1024, with gutters 20 / 32 / 48 (64 at ≥1536) px; containers narrow 720 / content 1200 / wide 1440 / max 1680.
- **FR-144 (P0):** The page body SHALL NOT scroll horizontally at any viewport width ≥ 320 CSS px; wide content SHALL scroll inside its own container.
- **FR-145 (P0):** Pinned scenes SHALL activate only within the scene gate; tablet (<1024), mobile and mobile landscape SHALL never pin.
- **FR-146 (P0):** Interactive targets SHALL be ≥44×44 CSS px on touch contexts with ≥8 px spacing between them.
- **FR-147 (P0):** Heavy decorative effects (bloom blur, backdrop blur) SHALL be removed below 768 px and when reduced-transparency is set.
- **FR-148 (P0):** Mobile landscape SHALL use auto-height sections (no forced full-height), two-column hero (copy left, art right), art height ≤ 80vh, 48 px GlobalNav, no ProductBar, and honour safe-area insets.
- **FR-149 (P0):** Text SHALL remain legible and unclipped at 200% zoom and reflow at 320 CSS px.
- **FR-150 (P0):** Viewport resize or orientation change SHALL leave scenes and layout in a correct state (no stuck pin, no extra scroll space, no lost selection).

### 10.21 Accessibility
- **FR-151 (P0):** The site SHALL meet WCAG 2.2 AA; contrast SHALL be ≥4.5:1 for text and ≥3:1 for UI components and large text, verified by script across all four themes.
- **FR-152 (P0):** Pages SHALL use landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, sequential `h2` per section and `h3` for cards.
- **FR-153 (P0):** Every interactive element SHALL be keyboard operable with visible focus (≥3:1 against neighbours) never obscured by sticky bars.
- **FR-154 (P0):** Meaningful art SHALL have a concise accessible name; decorative art SHALL be hidden from assistive technology.
- **FR-155 (P0):** Information in pinned scenes SHALL be present in DOM reading order irrespective of scroll position.
- **FR-156 (P0):** Information SHALL NOT be conveyed by colour alone.
- **FR-157 (P0):** The document language SHALL be `en-IN`.
- **FR-158 (P0):** Forms, tables, modal and tabs SHALL meet §15 requirements.

### 10.22 Reduced motion & static fallback
- **FR-159 (P0):** When `prefers-reduced-motion: reduce` is set, or the scene gate fails, the site SHALL use no pinning, no scroll-scrubbing, no parallax, no autoplaying loops, no counter tweens and no headline line-splitting.
- **FR-160 (P0):** Under that condition reveals SHALL be instant (at most a 120 ms opacity change). All navigation and rail movement remain native and instant; no smooth-scrolling behavior is introduced.
- **FR-161 (P0):** Each pinned scene SHALL render as a stacked static layout carrying identical copy, order and information (§5.3 of design).
- **FR-162 (P0):** Counters SHALL show final values immediately.
- **FR-163 (P0):** On devices reporting save-data or ≤2 GB device memory, parallax and counters SHALL be disabled and final values shown.
- **FR-164 (P0):** The page SHALL NOT require motion to complete any task.
- **FR-165 (P0):** Model changes SHALL update content without animated transitions under reduced-motion.
- **FR-166 (P0):** Reduced-motion and gate-failure layouts SHALL pass the same functional acceptance criteria as the animated layouts.

### 10.23 Global constraints
- **FR-167 (P0):** Homepage sections SHALL appear in the exact order and with the IDs of D-09, with themes per D-10.
- **FR-168 (P0):** Theme changes SHALL appear as rounded-top stacked sheets (32 px radius desktop / 20 px mobile) with a 1 px top highlight and no gradient across the seam.
- **FR-169 (P0):** Exactly four scenes SHALL pin (Hero, ProductViewer, SensorStory, LensEcosystem horizontal); nothing else SHALL pin.
- **FR-170 (P0):** Scrolling SHALL be native: no scroll hijacking, no wheel interception, no snap-scrolling of the page, no smooth-scroll library.
- **FR-171 (P0):** Colour SHALL use the D-08 palette with Ember as the single accent; Ember SHALL NOT be used as body-size text on light themes (use deep ember).
- **FR-172 (P0):** The type system SHALL use Bricolage Grotesque (display), Hanken Grotesk (text) and JetBrains Mono (data/labels) only.
- **FR-173 (P0):** The site SHALL operate with no backend, accounts, or server persistence.
- **FR-174 (P0):** The default art SHALL be procedural SVG/CSS; no video, WebGL or raster file SHALL be required; optional supplied assets SHALL always have an SVG fallback.
- **FR-175 (P0):** Prices SHALL be shown in ₹ via `en-IN` formatting.
- **FR-176 (P0):** All copy and numeric values SHALL come from a single source so each fact is identical wherever it appears.
- **FR-177 (P0):** The site SHALL NOT contain any term on the originality ban list (D-22) in source or public assets, nor Apple-derived copy, names or structure labels.
- **FR-178 (P0):** The released site SHALL contain no placeholder content (lorem ipsum, TODO, grey boxes, "image here") and no console errors or warnings.

### 10.24 SEO, performance, browsers
- **FR-179 (P1):** Each route SHALL have a unique document title and meta description (strings: OPD-07).
- **FR-180 (P1):** Each route SHALL expose crawlable, server-rendered content and a canonical URL; section headings SHALL form a valid heading outline.
- **FR-181 (P1):** Sharing metadata (Open Graph) with an image SHALL be provided (design lists an OG image script as P1).
- **FR-182 (P0):** Route `/` SHALL meet the D-15 budgets (§16).
- **FR-183 (P0):** The site SHALL function on the D-16 browser set (§18).

---

# 11. Product State & URL Model

**Authority.** This section restates FR-134–FR-141 as product rules. Where a value below is marked *Proposed*, it is the smallest resolution of the cited OPD and is recorded in §27.

### 11.1 The selection
One global selection `{model, finish, kit, card}` is shared by every section, the Compare highlight, the Specs switcher, all camera art and the ReserveModal summary (FR-134, FR-139).

| Parameter | Accepted URL tokens (OPD-01, *Proposed*) | Default (OPD-02, *Proposed*) |
|---|---|---|
| `model` | `s` · `pro` · `cine` | `pro` (FR-135) |
| `finish` | `graphite` · `bone` · `forge` | `graphite` |
| `kit` | `body` · `zoom` · `primes` | `body` |
| `card` | `128gb` · `512gb` · `1tb` | `128gb` |

### 11.2 Availability rules
| Rule | Source |
|---|---|
| `finish=forge` is invalid when `model=s`. | FR-081 |
| `kit=primes` is invalid when `model=s`. | FR-081 |
| All other combinations of the four parameters are valid. | FR-080, FR-081 |

### 11.3 Conflict resolution (OPD-04, *Proposed*)
When a model change (or a URL on load) makes the current `finish` or `kit` unavailable, the model change is honoured and only the conflicting parameter(s) revert to their defaults (`graphite`, `body`). The user SHALL be told in visible text and in the polite live region (e.g. "Forge is not offered on Iris S. Finish reset to Graphite."). The selection SHALL never be in an invalid state at any rendered moment (FR-089, FR-138).

### 11.4 URL behaviour
- Every change writes `?model=&finish=&kit=&card=` using replace semantics (no history entries) (FR-136).
- Hash anchors and query parameters coexist (FR-140). Example: `/?model=cine&finish=bone&kit=zoom&card=512gb#build`.
- Unknown or malformed values fall back per parameter to the default, silently, with no error UI (FR-138).
- On load, valid values restore the selection; reload reproduces it (FR-137).
- Navigating between `/` and `/specs` via in-site links SHALL preserve the query string (OPD-14, *Proposed*).

### 11.5 Propagation list
A model change SHALL update, in the same frame sequence: Models tabs and panel · Compare column highlight · Sensor readout and MP · Intelligence reticle behaviour · Endurance values · Viewfinder nits · Connectivity popover values · Configurator (selection, availability, total) · all camera art · `/specs` switcher · ReserveModal summary · URL (FR-139).

---

# 12. Content & Copy Requirements

- **Single source (FR-176).** Every fact, number and string used in more than one place SHALL originate from one content source, so it is identical wherever it appears.
- **Fixed copy.** All headings, taglines, captions, stage headlines, persona lines, feature names and notices quoted verbatim in §9 and §10 SHALL be used exactly as written.
- **Voice.** Plain, precise, confident; no superlatives without a footnote; no jargon without a benefit in the same sentence.
- **Illustrative status.** The concept notice (FR-113), footnotes (FR-110), and `policyIsIllustrative: true` on ownership and values content (FR-102, FR-106) carry the concept status. No copy SHALL imply a real offer, stock, delivery date or legal commitment.
- **Numbers.** Prices in ₹ with `en-IN` grouping (FR-175); units spaced consistently (`4.1 ms`, `45 MP`, `40 Gbps`); multipliers with `×`.
- **Locale.** Language `en-IN` only (D-18, FR-157).
- **No placeholders (FR-178).** No lorem ipsum, TODO, "image here" or grey boxes in any shipped state, including empty, error and not-found states.
- **Originality (D-22).** No Apple-derived copy, names or structure labels; the ban list is applied per AC-47.
- **Authored copy source.** Resolved copy for OPD-09 and OPD-11 SHALL be authored once in the single content source and reused across the Viewfinder, Ownership, Compare and `/specs` surfaces.

---

# 13. Data Requirements

### 13.0 Source rule
`design.md` (§8.3 data, per the CDR) is canonical for every value. This PRD lists the data that SHALL exist and the values it has already established. A value shown as **design.md §8.3** is not restated here, to prevent divergence, and SHALL be loaded verbatim into the single content source. Wherever this PRD's own text states a value (§§9–10), that value is binding and identical to design.md. *(References to "§8.3 data" in features, goals and personas denote design.md §8.3, not §8.3 of this PRD, which is the homepage section table.)*

### 13.1 Model attributes
All attributes below SHALL appear for all three models in Compare and `/specs` (FR-093, FR-126), grouped per OPD-11.

| Attribute | Iris S | Iris Pro | Iris Cine |
|---|---|---|---|
| Persona line | For storytellers and weekend editors. | For working photographers and hybrid shooters. | For film crews and broadcast. |
| Sensor resolution | 33 MP | 45 MP | 45 MP |
| Sensor readout | 8.3 ms | 4.1 ms | 2.0 ms |
| Readout vs S (BenchBar) | 1.0× | 2.0× | 4.1× |
| Subject lock vs Gen 1 (BenchBar) | 1.8× | 2.6× | 3.1× |
| Max ISO (BenchBar) | 51,200 | 102,400 | 204,800 |
| Autofocus follow factor (per frame at 60 fps) | 0.14 | 0.22 | 0.34 |
| Shots per charge | 720 | 640 | 560 |
| Charge to 60% | 30 min | 25 min | 20 min |
| Viewfinder peak brightness | 1,000 nits | 2,000 nits | 3,000 nits |
| Data port | USB-C 10 Gbps | USB-C 20 Gbps | USB-C 40 Gbps |
| Video out | Micro HDMI | Full HDMI | Full HDMI |
| Card bay | 2× SD UHS-II | SD UHS-II + CFexpress B | 2× CFexpress B |
| Mic in / Headphone out | 3.5 mm / 3.5 mm | 3.5 mm / 3.5 mm | 3.5 mm / 3.5 mm |
| Battery | Hot-swappable cell | Hot-swappable cell | Hot-swappable cell |
| Burst rate | design.md §8.3 | 40 fps (Persona 1); full value per design.md §8.3 | design.md §8.3 |
| Stabilisation | design.md §8.3 | design.md §8.3 | design.md §8.3 |
| Video capability | design.md §8.3 | design.md §8.3 | 8K 60p RAW internal; full value per design.md §8.3 |
| Weight | 598 g | design.md §8.3 | design.md §8.3 |
| Price (₹) | 1,49,900 | design.md §8.3 | design.md §8.3 |

The hero strip figures (`33–45 MP · UP TO 60 FPS`) SHALL be consistent with the maxima in this table.

### 13.2 Pricing and options
- **Formula (FR-082):** total = model price + finish add-on + kit add-on + card add-on, in ₹, `en-IN` grouping (format example: ₹3,08,700).
- **Option sets (FR-080):** Model — Iris S, Iris Pro, Iris Cine · Finish — Graphite, Bone, Forge · Kit — Body only, Zoom 24–70 f/2.8, Prime Trio (35/50/85) · Card — 128 GB, 512 GB, 1 TB.
- **Prices and add-ons:** the price of each model and the add-on of each finish, kit and card are as in design.md §8.3. Add-ons SHALL be displayed as separate itemised lines (FR-083) even when an add-on is ₹0.
- **Unavailable options (FR-081):** Forge and Prime Trio on Iris S. Each shows visible reason text (e.g. "Not offered on Iris S.") exposed through `aria-describedby`.

### 13.3 Reference builds (for AC-21)
| Build | Model | Finish | Kit | Card |
|---|---|---|---|---|
| RB-1 | Iris S | Graphite | Body only | 128 GB |
| RB-2 | Iris Pro | Bone | Zoom 24–70 f/2.8 | 512 GB |
| RB-3 | Iris Cine | Forge | Prime Trio (35/50/85) | 1 TB |

Expected totals SHALL be computed independently by the test from the design.md §8.3 price table and compared with the rendered total.

### 13.4 Lens data (six records; FR-066, FR-071)
Each lens record SHALL have: name, focal length (displayed as the large numeral), aperture, weight, best-for line, art. Values are per design.md §8.3. Lens data SHALL NOT vary by model. The Zoom kit maps to the 24–70 f/2.8 preview lens; the Prime Trio kit maps to a 35/50/85 preview (FR-085).

### 13.5 Connectivity hotspots (FR-072–FR-074)
Six, in order: Data port · Video out · Card bay · Mic in · Headphone out · Battery door. Model-specific values are those in §13.1. The Battery door popover SHALL show the shots-per-charge value of the selected model.

### 13.6 Footnotes (FR-108–FR-111)
At least 11 footnotes, ids `fn-1…fn-n`, each with method text and the sentence "Illustrative figure for a concept product." Required coverage: BenchBar Subject lock · BenchBar Sensor readout · BenchBar Low-light ceiling · sensor readout · burst · max ISO · stabilisation · battery (shots per charge) · charge time · viewfinder nits · weight. Numbering and method text per design.md §8.3.

### 13.7 Content collections
| Collection | Required records | Source rule |
|---|---|---|
| Highlights | 5 cards (FR-021) with links `#models`, `#intelligence`, `#endurance`, `#viewfinder`, `#lenses` | Fixed copy §10.3 |
| Viewer stages | 5 (Body, Grip, Top deck, Rear, Mount) with headline, ≤ 20-word text, counter | Fixed copy §10.4 |
| Sensor captions | 3 (FR-036) and 4 layers (microlens, colour filter, photodiode, logic) | §10.5 |
| Intelligence features | 3 (Subject memory, Predictive lock, Eye priority) | §10.7 |
| Endurance tiles | 3 (Charge to 60% in, USB-C power delivery, Hot-swappable cell) | §10.8 |
| Viewfinder stops | 3 (Studio, Overcast, Noon) | §10.9, OPD-09 |
| Ownership | 6 cards: Pay your way · Guided setup · Trade-in · Two-year cover · Free delivery · Student pricing; `policyIsIllustrative: true`; body copy per OPD-11 | FR-101, FR-102 |
| Values | 3 blocks (FR-104), flagged illustrative | FR-106 |
| FAQ | exactly 6 Q&As on `/specs#faq`; content per OPD-11 | FR-128 |
| Concept notice | verbatim string (FR-113) | FR-113 |

### 13.8 Illustrative flags
The concept status SHALL be present as data (`illustrative` flag on specs, prices, ownership, values and footnotes) and as visible text (notice + footnotes), so no consumer of the data can present it as real (FR-114).

---

# 14. Responsive Requirements

Breakpoints, columns, gutters, containers and the `short` condition are as defined in FR-142 and FR-143; the scene gate is `SCENE_MQ` (D-12). No other breakpoints are introduced.

### 14.1 Six responsive contexts (QA reference)
| # | Context | Range | Reference viewport | Pins? |
|---|---|---|---|---|
| 1 | Mobile portrait | <768 (design target 360–430) | 360×800, 430×932 | No |
| 2 | Mobile landscape (`short`) | landscape, height ≤ 500 | 844×390 | No |
| 3 | Tablet | 768–1023 | 820×1180 and landscape 1180×820 where height/width fail the gate | No (<1024 never pins) |
| 4 | Laptop | 1024–1279 | 1280×720 | Yes, if height ≥ 600 and motion allowed |
| 5 | Desktop | 1280–1919 | 1440×900 | Yes |
| 6 | Large desktop | ≥1920 | 1920×1080 | Yes |

If D-04 in design.md defines the six contexts differently, D-04 prevails and §20 test viewports follow it.

### 14.2 Per-section responsive rules
| Area | Rules |
|---|---|
| GlobalNav | 64 px ≥768, 56 px <768, 48 px mobile landscape; links ≥1024, MenuToggle <1024 (FR-001–003) |
| ProductBar | Not rendered <768 or in mobile landscape; label only at 1024–1279; shown ≥768 otherwise (F-03, FR-009) |
| Hero | Pinned only within gate; otherwise open iris, no pin; mobile landscape two-column, art ≤ 80vh (FR-017, FR-018, FR-148) |
| Highlights | Cards 3:4 mobile, 56vw tablet, 4:5 desktop; prev/next ≥768 (F-05, FR-023) |
| Viewer | Pinned 500vh in gate; five stacked blocks otherwise (FR-028, FR-030) |
| Sensor | Pinned 400vh in gate; static exploded diagram otherwise (FR-037, FR-040) |
| Models | Media stacks under copy on tablet; single column on mobile (F-09) |
| Intelligence | Touch drives reticle; text always visible beside the scene (FR-054) |
| Lenses | Pinned horizontal travel in gate; native horizontal rail otherwise (FR-068, FR-070) |
| Connectivity | Hotspots ≥44 px on touch and tablet; no hover-only access (FR-077) |
| Configurator | Desktop sticky art left; tablet stacked; mobile art sticky top at 40vh (FR-090) |
| Compare | Mobile: horizontal scroll inside own container, sticky first column, focusable (FR-098) |
| Footer | Columns stack on small screens (F-19) |
| ReserveModal | Reflows at 320 px; safe-area insets; survives resize/orientation (FR-122, FR-123) |
| Effects | Bloom and backdrop blur removed <768 and under reduced-transparency (FR-147) |

### 14.3 Universal rules
No horizontal page scroll at ≥320 px (FR-144) · targets ≥44×44 px with ≥8 px spacing on touch (FR-146) · legible at 200% zoom (FR-149) · resize/orientation leaves no stuck pin or extra scroll space (FR-150) · section seams 32 px radius desktop / 20 px mobile (FR-168).

---

# 15. Accessibility, Inclusion & Originality Requirements

*(§15 is the target of the references "§15 requirements" in FR-158 and "D-22, §15" in G-10 and NG-07; accessibility is 15.1–15.8 and originality is 15.9.)*

### 15.1 Standard
WCAG 2.2 AA; Lighthouse Accessibility 100; automated axe-class scan with zero violations on `/`, `/specs`, not-found, plus manual keyboard and screen-reader pass (G-11, FR-151).

### 15.2 Keyboard and focus
- Skip link is first focusable on every route and moves focus to `#main` (FR-011).
- Visible focus ≥3:1 against neighbours, never hidden under the fixed GlobalNav/ProductBar (FR-153); anchors and footnote jumps use the 112 px offset (FR-006, FR-112).
- No keyboard traps except the MobileMenu and ReserveModal, both closable with Esc and returning focus to their trigger (FR-007, FR-116).
- Focus order follows DOM order, which equals visual reading order (FR-155).

### 15.3 Semantics
Landmarks `header`, `nav`, `main`, `footer`; one `h1` per page; sequential `h2` per section, `h3` for cards (FR-152); language `en-IN` (FR-157).

### 15.4 Component patterns
| Component | Requirement |
|---|---|
| Model tabs | ARIA tabs, roving tabindex, Left/Right/Home/End, automatic activation (FR-048) |
| Rails (Highlights, Lenses) | Focusable labelled region; Left/Right scroll one card; buttons labelled and controlling the region (FR-024, FR-067) |
| Hotspots | Buttons with `aria-expanded`/`aria-controls`; non-modal popover; Esc closes and returns focus; arrows move between hotspots (FR-075) |
| Light slider | Native range input; readable `aria-valuetext` (FR-064) |
| Configurator | Radio groups with arrow keys; disabled options `aria-disabled` plus reason via `aria-describedby`; total in polite live region debounced ≈400 ms (FR-086, FR-087) |
| Swatches | Radio-group semantics; colour name as text (F-07) |
| Compare / Specs tables | Real tables, caption, scoped `th`; scroll container focusable (FR-097, FR-098) |
| FAQ | `<details>` elements (FR-128) |
| ReserveModal | `role=dialog aria-modal`, labelled, focus trap, inert background, labelled fields, inline errors tied to fields (FR-116, FR-117) |
| Footnote refs | Superscript link, `aria-label="Footnote n"`; target receives focus (FR-111, FR-112) |

### 15.5 Motion
Reduced-motion parity per FR-159–FR-166: no pin, scrub, parallax, loops or tweens; static layouts carry identical information; the task is completable without motion (FR-164). Pulse and idle motion are bounded (FR-019, FR-076). A user-facing "Pause animations" control is P2 (F-27) and is not required for conformance because all motion is already bounded or reduced-motion-gated.

### 15.6 Colour and contrast
≥4.5:1 text and ≥3:1 UI components and large text, verified by script across all four themes (dark, dark-2, light, light-2) (FR-151). Ember is not body-size text on light themes (FR-171). Information never by colour alone (FR-156, FR-065).

### 15.7 Screen-reader parity
Final values of counters, readouts and gauges exist as visually hidden text (FR-041, FR-059); per-frame values are never announced; stage counters are not live regions (FR-032); all five viewer stages, all lens text and all three sensor captions are in the accessibility tree at all times (FR-031, FR-069, FR-155). Meaningful art has a concise accessible name; decorative art is hidden (FR-154).

### 15.8 Touch and zoom
Targets ≥44×44 px (FR-146); no hover-only information (FR-025, FR-077); text unclipped at 200% zoom and reflows at 320 px (FR-149).

### 15.9 Originality and reference separation (D-22)
- No term from the D-22 ban list in source or public assets; no reference-site names, logos, imagery, structure labels or copy cadences (FR-177, NG-07).
- Identity uses the original motifs: aperture iris, photosite grid, registration marks, stacked-sheet seams, ember accent on warm graphite, left-anchored typography.
- Verified by the originality scan in AC-47 before release.

---

# 16. Performance Requirements

Route `/` SHALL meet the D-15 budgets (FR-182). The numeric budgets are canonical in design.md D-15 and SHALL be transcribed unchanged into the release checklist; this PRD does not loosen them. The PRD-level floor, which no D-15 value may be weaker than, is:

| Metric | Requirement |
|---|---|
| LCP | "Good" Core Web Vitals band (≤ 2.5 s at p75) or the stricter D-15 value |
| CLS | ≤ 0.1 or the stricter D-15 value; scene pin/unpin, font load and modal open SHALL cause no layout shift |
| INP | ≤ 200 ms or the stricter D-15 value |
| TBT, JS size, total page size | Per D-15 |
| Lighthouse | Performance per D-15; Accessibility 100 (G-11); Best Practices and SEO per D-15 |

Behavioural performance requirements:
- LCP content SHALL NOT depend on a raster image or video (FR-020); default art is procedural SVG/CSS (FR-174).
- Scrolling stays native and unsmoothed; pinned scenes SHALL NOT block scrolling or cause visible jank on the reference desktop context (AC-45).
- Off-screen scenes SHALL be paused (FR-051 for tracking); idle animation stops within 5 s (FR-019).
- Save-data or ≤2 GB device memory disables parallax and counters (FR-163); heavy effects removed <768 px (FR-147).
- Optional supplied assets SHALL always have an SVG fallback (FR-174).
- No console errors or warnings (FR-178).

---

# 17. SEO, Metadata & Sharing

| Requirement | Detail |
|---|---|
| Titles / descriptions | Unique per route (`/`, `/specs`, not-found) (FR-179); strings per OPD-07 |
| Rendering | Crawlable, server-rendered content on every route (FR-180) |
| Canonical | One canonical URL per route (FR-180); query parameters do not create separate canonical URLs |
| Heading outline | Valid outline: one `h1`, sequential `h2`/`h3` (FR-152, FR-180) |
| Open Graph | OG title, description, URL and image for sharing (FR-181, F-26) |
| Language | `en-IN` (FR-157) |
| Concept status | Descriptions SHALL not present specs or prices as real offers (FR-114) |

---

# 18. Browser & Device Requirements

The supported set is the D-16 decision in design.md; this PRD adds none. The release SHALL be verified on every browser and device class listed in D-16 (FR-183). Capability fallbacks required regardless of browser:
- Backdrop blur unsupported or `prefers-reduced-transparency` → solid `#0B0B0D` nav (FR-005).
- No hover capability → no hover-dependent information or lift effects (FR-025).
- No JavaScript → Hero content visible and usable (FR-016); server-rendered content present (FR-180).
- Scene gate not met → static stacked layouts (FR-145, FR-161).
- Safe-area insets honoured on notched devices (FR-123, FR-148).

---

# 19. Priority Framework & Release Scope

### 19.1 Definitions
| Priority | Meaning | In launch scope? |
|---|---|---|
| **P0** | Required; release blocker | Yes |
| **P1** | Required for the defined release; built after P0 is complete | Yes |
| **P2** | Enhancement; only after P0/P1 QA passes | No |
| **P3** | Explicitly excluded | No |

### 19.2 Launch scope (P0 + P1)
- **P0:** F-01, F-02, F-04, F-05, F-06 (viewer, five views), F-09, F-13 (native horizontal rail), F-14, F-15, F-16, F-17, F-18, F-19, F-23, F-24, F-25; routes `/`; all P0 FRs.
- **P1:** F-03 ProductBar, F-07 Swatch Picker, F-08 Sensor Story, F-10 Intelligence, F-11 Endurance, F-12 Viewfinder, F-13 pinned horizontal travel, F-20 Reserve Modal, F-21 Specs page, F-22 Not-found, F-26 Metadata & OG; all P1 FRs (FR-009, FR-010, FR-034–FR-041, FR-049–FR-054 … FR-115–FR-133, FR-179–FR-181).

### 19.3 P2 — post-launch (F-27, not required)
ModelSwitcher in ProductBar · Copy build link (FR-092) · "Pause animations" footer toggle · View Transitions for route change · asset-override pipeline polish.

### 19.4 P3 — excluded
3D/WebGL viewer, WebGL shader, AR quick-look, sound design, video-dependent experience (NG-06, D-02, D-17).

### 19.5 Release rule
Release requires 100% of P0 and P1 acceptance criteria in §20 to pass. P2 and P3 items SHALL NOT be promoted into scope, and absence of P2 items SHALL NOT block release.

---

# 20. Acceptance Criteria

**Notation.** Tests are suitable for Playwright plus axe. "In gate" = a viewport satisfying `SCENE_MQ` (reference 1440×900). "Reduced" = `prefers-reduced-motion: reduce`. "Model change" = any control that sets the global model. Expected totals and canonical values come from §13.

| ID | Criterion | Verifies |
|---|---|---|
| **AC-01** | On `/` at 1440×900: GlobalNav is fixed, height 64 px, shows wordmark with iris glyph, `Iris`, `Lenses`, `Specs`, `Compare`, **Reserve**; remains visible after scrolling; background transparent at ≤8 px scroll and translucent with blur beyond 8 px, solid `#0B0B0D` when blur is unsupported or reduced-transparency set. `Lenses`→`#lenses`, `Compare`→`#compare`, `Specs`→`/specs`. Skip link is first Tab stop and moves focus to `#main` on every route. | FR-001–006, 011 |
| **AC-02** | Below 1024: wordmark + MenuToggle; menu opens as full-height sheet containing all links and **Reserve**; focus is trapped, background scroll locked, Esc closes, focus returns to toggle; activating a link closes the menu and navigates. **Reserve** opens ReserveModal within the menu path (OPD-15). | FR-003, 007, 008, 012 |
| **AC-03** | ProductBar (48 px) slides in once Hero leaves the viewport and out when it returns; shows "Iris", section label per D-09 for the section occupying ≥50% of the viewport, and **Reserve**; not rendered <768 or in mobile landscape; label only at 1024–1279. | FR-009, 010; F-03 |
| **AC-04** | Before any scroll, Hero shows the exact eyebrow, h1 "Light, answered.", lead, **Reserve yours**, **Explore Iris**, mono strip and aperture art. **Explore Iris** scrolls to `#explore`; **Reserve yours** opens ReserveModal. | FR-013–015 |
| **AC-05** | In gate: first paint has a closed aperture; intro plays once (title ≈900 ms, rest ≈600 ms, no spinner); Hero pins for 160vh during which nine blades open, camera scales in, headline is fully gone before unpin, bloom intensifies, scroll cue fades after first scroll; scrolling back reverses; idle motion stops within 5 s. With JS disabled all Hero content is visible. | FR-016, 017, 019 |
| **AC-06** | Out of gate: iris open, camera visible, no pin; only the intro plays (none under Reduced). The only `h1` on `/` is the Hero title. LCP element is not a raster image or video. | FR-014, 018, 020 |
| **AC-07** | Highlights shows heading "The short version." and five cards in the specified order and copy, each linking to `#models`, `#intelligence`, `#endurance`, `#viewfinder`, `#lenses`. Rail scrolls by touch, drag and keyboard with progress; ≥768 prev/next scroll one card; region is focusable and labelled "Highlights"; Left/Right scroll one card; hover lift only on hover-capable devices. | FR-021–025 |
| **AC-08** | In gate: Viewer ("Look closer.") pins for 500vh; five stages in order with specified headlines, ≤20-word text and counter `0n / 05`; pose moves continuously, captions swap at midpoints, each stage holds ≈8%; scrolling backwards reverses pose, captions, dots and counter; art uses the selected finish. | FR-026–029, 033 |
| **AC-09** | Out of gate or Reduced: five stacked blocks with identical copy, counter and order. In all states all five stage texts are in DOM and the accessibility tree; counter has no live region. | FR-030–032 |
| **AC-10** | Mount stage shows Graphite, Bone, Forge swatches; selecting one recolours the camera live and updates global `finish` and URL; with model = S, Forge is disabled with reason (OPD-13). Static layout shows swatches with the Mount block. | FR-034, 035 |
| **AC-11** | In gate: Sensor scene pins 400vh through phases A (grid), B (four labelled layers), C (scan line, colour change, ReadoutMeter). ReadoutMeter ends at 8.3 / 4.1 / 2.0 ms and photosite count shows 33 / 45 / 45 MP for S / Pro / Cine; a model change updates both. Heading and captions match FR-036. | FR-036–039 |
| **AC-12** | Out of gate or Reduced: static exploded diagram, three captions and final readout value shown. Final values exist as assistive-technology-readable text in every state. | FR-040, 041 |
| **AC-13** | Models shows "Three bodies. One standard." with tabs Iris S, Iris Pro, Iris Cine in order; initial tab reflects the global model (default Pro). Panel shows persona line, front art in current finish, four spec chips, price and three BenchBars with values 1.8/2.6/3.1×, 1.0/2.0/4.1×, ISO 51,200/102,400/204,800, each with text value and footnote ref and amber baseline tick where baseline is 1.0×. Click, tap, Enter/Space and arrow focus select the tab; arrows, Home, End and roving tabindex work; panel crossfades and bars animate (instant under Reduced). | FR-042–048 |
| **AC-14** | A model change from any of: Models tab, Configurator, Compare **Choose**, Specs switcher, URL load updates all items in §11.5 consistently and the URL. **Choose** also scrolls to `#build`, where the Configurator shows the same model. | FR-084, 095, 139 |
| **AC-15** | Intelligence shows heading "Autofocus that leads, not follows.", three features with specified copy, subject dot, reticle following pointer/touch with mono lock readout (OPD-10) updating ≈10 Hz. Follow factor is 0.14 / 0.22 / 0.34 for S / Pro / Cine and changes immediately on model change. Tracking pauses off-screen. Under Reduced, three static poses with working step buttons replace the scene. Feature text visible at all sizes. | FR-049–054 |
| **AC-16** | Endurance shows heading, RingGauge 720 / 640 / 560 and tiles 30 / 25 / 20 min, USB-C power delivery, Hot-swappable cell. Values count up on entry and model change; under Reduced or save-data/low-memory they show final values immediately. Numeric claims carry footnote refs. Final value is visually hidden text with no per-frame announcements. | FR-055–059 |
| **AC-17** | Viewfinder shows "Bright where it counts." and a three-stop slider (Studio, Overcast, Noon). Pointer, touch and keyboard move it; overlay and legibility bar update immediately; panel shows 1,000 / 2,000 / 3,000 nits and one-line verdict; slider exposes readable `aria-valuetext` (e.g. "Midday, 90,000 lux"); legibility conveyed by text. | FR-060–065 |
| **AC-18** | Lenses shows "Glass, matched to silicon." with six cards each showing art, focal length numeral, aperture, weight, best-for. Out of gate: native horizontal rail with labelled region, arrow keys, ≥768 buttons, progress. In gate: pinned travel over (track overflow + 100vh), cards scale/brighten near centre, reversible. All six reachable by keyboard and touch; lens data identical for all models. | FR-066–071 |
| **AC-19** | Connectivity shows "Everything within reach." with six hotspots in order. Activation opens one popover at a time with model-specific values per FR-074; Esc closes and returns focus; arrows move between hotspots; pulse is two cycles then still (none under Reduced); hit areas ≥44 px on touch/tablet; changing model with a popover open updates its values. | FR-072–078 |
| **AC-20** | Configurator shows "Build yours.", four radio groups with exactly the §13.2 options, itemised PriceSummary, **Reserve yours**, "No payment today." With model = S, Forge and Prime Trio are visibly and programmatically disabled with reason text. Arrow keys move within a group. Changing model to S with Forge/Prime Trio selected never leaves an invalid state (OPD-04). | FR-079–081, 087, 089 |
| **AC-21** | For RB-1, RB-2 and RB-3 (§13.3) the rendered total equals model + finish + kit + card per design.md §8.3, formatted ₹ with `en-IN` grouping; the four lines and total are itemised; the same totals appear in the ReserveModal summary. | FR-082, 083, 175 |
| **AC-22** | Model choice in the Configurator is the global model. Finish recolours the preview; kit changes the preview lens. Any change updates URL and total; the total change is announced politely, debounced ≈400 ms. Layout: desktop sticky art left, tablet stacked, mobile art sticky top at 40vh. **Reserve yours** opens the modal pre-filled with the build. | FR-084–086, 090, 091 |
| **AC-23** | Default load (`/`) has model Pro, finish Graphite, kit Body only, card 128 GB. Every selection change rewrites `?model=&finish=&kit=&card=` with no new history entries; hash anchors work alongside the query. | FR-134–136, 140 |
| **AC-24** | Loading a URL with valid parameters (e.g. `?model=cine&finish=bone&kit=zoom&card=512gb#build`) shows those selections and the correct total in every section; reload reproduces the same selection and view. | FR-088, 137 |
| **AC-25** | Invalid tokens (e.g. `model=x`) fall back to that parameter's default with no visible error or console error; `?model=s&finish=forge&kit=primes` loads as S, Graphite, Body only with the OPD-04 notice. Token set and defaults match §11.1. | FR-089, 138, 141 |
| **AC-26** | Compare shows "Side by side." and a semantic table (caption, scoped `th`) with three columns and every §13.1 attribute in grouped rows; values equal §13.1; numeric performance claims carry footnote refs; sticky header shows name, price and **Choose** per column. | FR-093, 094, 097, 099, 100 |
| **AC-27** | The selected model's column carries an accent underline and updates on model change. **Choose** sets the model and scrolls to `#build`. On mobile the table scrolls horizontally inside its own focusable container with a sticky first column and the body has no horizontal scroll. | FR-095, 096, 098 |
| **AC-28** | Ownership shows the specified heading and six cards in order as `h3` under an `h2`; content is flagged illustrative in data; cards contain no transactional controls. | FR-101–103 |
| **AC-29** | Values shows "Built to be kept." and three blocks with the specified titles; photosite backdrop present; parallax only in gate and not under save-data/low-memory or Reduced; claims treated as illustrative. | FR-104–106 |
| **AC-30** | Footer has Product, Explore and Support columns with the specified links (Support includes `mailto:` and FAQ → `/specs#faq`), an ordered Footnotes list (`fn-1…`), the verbatim concept notice and a copyright line. | FR-107, 108, 113, 114 |
| **AC-31** | ≥11 footnotes cover the §13.6 claims, each with method and "Illustrative figure for a concept product." Every on-page numeric claim has a superscript ref to `#fn-n` with label "Footnote n". Activating a ref scrolls to the footnote unobscured by bars, moves focus to it and flashes amber ≈1.2 s (no animation under Reduced). | FR-109–112 |
| **AC-32** | ReserveModal opens from every Reserve control with initial focus inside, trapped focus, Esc closing, focus returned to the trigger, inert and non-scrolling background; shows build summary and "No payment today."; resize or orientation change neither closes it nor clears data; reflows at 320 px and honours safe-area insets; closing leaves the build unchanged. | FR-012, 115, 116, 122–124 |
| **AC-33** | Form has visible labels, `autocomplete` attributes and inline errors tied to fields (field set OPD-06). With an endpoint configured, submit posts to it; with none, submit opens a `mailto:` carrying the build summary. No payment fields; no wording implying a charge. | FR-117–119 |
| **AC-34** | On endpoint failure an error message appears, entered data is retained and a way to complete the reservation is offered (OPD-05). On success a success state is shown (OPD-06). Every Reserve control (GlobalNav, MobileMenu, ProductBar, Hero, Configurator) opens the same modal. | FR-012, 120, 121 |
| **AC-35** | `/specs` has the same GlobalNav and Footer, grouped definition tables per model covering every §13.1 attribute, and a sticky model switcher synced to the global model (OPD-14). Values equal Compare. | FR-125–127, 130 |
| **AC-36** | `/specs` contains `#faq` with exactly six `<details>` Q&As; `/specs#faq` opens scrolled to it; footnote refs on `/specs` resolve to the shared footer footnotes. | FR-128, 129, 131 |
| **AC-37** | An unknown route renders the not-found page with GlobalNav and Footer, a visible link to `/`, and no placeholder text (OPD-12). | FR-132, 133 |
| **AC-38** | Under Reduced: no pin, no scroll-scrub, no parallax, no autoplay loops, no counter tweens, no headline line-splitting; reveals are instant (≤120 ms opacity); programmatic scroll is instant; counters show final values; model changes update without animated transitions. | FR-159, 160, 162, 165 |
| **AC-39** | With save-data or ≤2 GB device memory: parallax and counters disabled, final values shown. | FR-163, 057, 105 |
| **AC-40** | Every pinned scene (Hero, Viewer, Sensor, Lenses) has a stacked static layout with identical copy, order and information, and passes the same functional criteria (AC-04…AC-19) in Reduced and out-of-gate states; tablet, mobile and mobile landscape never pin; no task requires motion. | FR-145, 155, 161, 164, 166 |
| **AC-41** | At each §14.1 reference viewport: layout follows FR-142/143 (columns, gutters, containers); mobile landscape uses auto-height sections, two-column hero, art ≤80vh, 48 px nav, no ProductBar; no horizontal page scroll from 320 px upward; pinned scenes activate only within the gate. | FR-142–145, 148 |
| **AC-42** | Touch targets ≥44×44 px with ≥8 px spacing; bloom and backdrop blur absent <768 and under reduced-transparency; text unclipped at 200% zoom and reflowing at 320 px; resize/orientation changes leave no stuck pin, extra scroll space or lost selection. | FR-146, 147, 149, 150 |
| **AC-43** | axe-class scan shows zero violations on `/`, `/specs`, not-found; Lighthouse Accessibility 100; contrast script passes (≥4.5:1 text, ≥3:1 UI/large text) across all four themes; landmarks, one `h1`, sequential headings; `lang="en-IN"`; meaningful art named and decorative art hidden; no information by colour alone. | FR-151, 152, 154, 156, 157 |
| **AC-44** | Complete keyboard-only run of Journey G (§7) succeeds: skip link, nav, tabs, rails, hotspots, slider, Configurator, Compare, ReserveModal, footnotes; focus is always visible and never obscured by sticky bars; no traps outside menu/modal; scene information is in DOM order regardless of scroll. | FR-153, 155, 158 |
| **AC-45** | On `/` the D-15 budgets are met (LCP, CLS, INP, TBT, JS size, page size, Lighthouse) at or stricter than §16; no layout shift from pinning, fonts or modal; LCP element is not raster/video. | FR-182, 020 |
| **AC-46** | The full functional suite passes on every browser/device in D-16, including capability fallbacks listed in §18. | FR-183 |
| **AC-47** | Originality scan of source and public assets finds zero ban-list terms (D-22) and no reference-site names, logos, imagery, structure labels or copy; manual review confirms the original identity motifs. | FR-177; G-10 |
| **AC-48** | Homepage sections appear in the exact order and IDs of D-09 with themes per D-10; theme seams are rounded-top stacked sheets (32/20 px radius, 1 px top highlight, no gradient); exactly four scenes pin; scrolling is native (no wheel interception, page snap or smooth-scroll library); anchors land with 112 px offset; palette per D-08 with Ember as sole accent and not as body text on light; fonts are only Bricolage Grotesque, Hanken Grotesk, JetBrains Mono. | FR-006, 167–172 |
| **AC-49** | Site runs with no backend, accounts or server persistence; default art is procedural SVG/CSS with no required video, WebGL or raster file; all prices are ₹ `en-IN`; each repeated fact is identical everywhere it appears (automated cross-section value check); no placeholder content and no console errors or warnings. | FR-173–176, 178 |
| **AC-50** | Each route has a unique `<title>` and meta description (OPD-07), crawlable server-rendered content and a canonical URL; heading outline is valid. | FR-179, 180 |
| **AC-51** | Open Graph metadata with image is present on each route and validates in a sharing preview check. | FR-181 |

*P2 items (FR-092 and F-27) have no release acceptance criteria; criteria SHALL be added in this section before any P2 item is built.*

---

# 21. Edge Cases

| ID | Situation | Required behaviour | Refs |
|---|---|---|---|
| EC-01 | Unknown/malformed URL token | Default for that parameter; no error | FR-138, AC-25 |
| EC-02 | `model=s` with `finish=forge` and/or `kit=primes` | Model kept; conflicting parameters reset to defaults with notice | FR-081, 089, OPD-04 |
| EC-03 | Model changed to S while Forge/Prime Trio selected | Same as EC-02, announced politely | FR-089 |
| EC-04 | Hash plus query on load | Both honoured; scroll to section with offset | FR-140, 006 |
| EC-05 | `/specs#faq` deep link | Page opens scrolled to FAQ | FR-129 |
| EC-06 | Anchor from `/specs` to `Lenses`/`Compare` | Lands on `/` at target section, query preserved | FR-004, OPD-14 |
| EC-07 | Reduced-motion set | Static layouts, instant reveals, final values | FR-159–166 |
| EC-08 | Reduced-motion toggled mid-session | Layout switches to static without losing selection | FR-150, 166 |
| EC-09 | Backdrop blur unsupported / reduced-transparency | Solid `#0B0B0D` nav; no blur effects | FR-005, 147 |
| EC-10 | Save-data or ≤2 GB memory | No parallax or counters; final values | FR-163 |
| EC-11 | Viewport 320 px wide | Reflow, no horizontal page scroll; wide content scrolls in container | FR-144, 149 |
| EC-12 | Mobile landscape (`short`) | Auto-height sections, two-column hero, no ProductBar | FR-148 |
| EC-13 | Viewport 1024+ wide but <600 high | Gate fails: static layouts, no pins | FR-145, 161 |
| EC-14 | Keyboard-only user in pinned scene | All stage/lens text reachable in DOM order | FR-031, 069, 155 |
| EC-15 | Resize/orientation with ReserveModal open | Modal stays open, data kept | FR-122 |
| EC-16 | Reservation endpoint fails | Error, data retained, way to complete (OPD-05) | FR-120 |
| EC-17 | No endpoint configured | `mailto:` with build summary | FR-118 |
| EC-18 | Popover open when model changes | Values update in place | FR-078 |
| EC-19 | Footnote ref activated | Scroll unobscured, focus moved, amber flash (none under Reduced) | FR-112 |
| EC-20 | JavaScript unavailable | Hero content visible; server-rendered content present | FR-016, 180 |
| EC-21 | Optional supplied asset missing | SVG fallback renders | FR-174 |
| EC-22 | Light slider/tabs on touch | Draggable/tappable, ≥44 px targets | FR-063, 077, 146 |

---

# 22. Success Measurement

Halden Iris is a concept/demo and not a commercial analytics or A/B-testing project (NG-12). The release SHALL include no analytics platform, tracking, profiling, advertising pixels or telemetry beyond what delivery requires. Success is judged by validation, not user tracking:

| Measure | Method | Target |
|---|---|---|
| Functional completeness | §20 acceptance suite | 100% of AC-01–AC-51 pass |
| Performance | Lighthouse and Web Vitals lab runs against D-15 | All budgets met |
| Accessibility | axe-class scan, contrast script, manual keyboard/screen-reader run | Zero violations; Lighthouse A11y 100 |
| Data consistency | Automated cross-section value check | Zero mismatches |
| Persona walkthroughs | Journeys A–G (§7) executed manually by a reviewer | Each journey completes without blockers |
| Originality | AC-47 scan and review | Pass |
| Mobile quality | Persona 4 review at 360–430 px | No overflow, targets ≥44 px, concept clearly labelled |

---

# 23. Risks & Tradeoffs

| ID | Risk / tradeoff | Mitigation (consistent with decisions) |
|---|---|---|
| R-01 | Scroll-scrub complexity causes jank, stuck pins or extra scroll space | Exactly four scenes (D-11); native scroll only; gate restricts pins; FR-150 and AC-42 test resize/orientation |
| R-02 | Information lost to people who cannot or will not scrub scenes | Static equivalent carries 100% of information (D-12); all text in DOM; AC-40 |
| R-03 | Accessibility regressions in rich interactions | WCAG 2.2 AA in §15; automated plus manual runs (AC-43, AC-44) |
| R-04 | Performance budget missed by animated SVG art | Procedural SVG/CSS only, no raster/video in LCP, effects removed <768 and under save-data (§16) |
| R-05 | Procedural SVG art is complex and inconsistent across views/finishes | One art source with five views; finish is a global parameter; review per view in AC-08–AC-10 |
| R-06 | Global state drift between sections | Single selection and single content source (FR-134, FR-176); AC-14, AC-49 cross-checks |
| R-07 | Invalid model/finish/kit combinations | Availability rules and OPD-04 reset; AC-20, AC-25 |
| R-08 | Responsive breakage across the six contexts | Defined contexts (§14.1), no extra breakpoints, AC-41/42 |
| R-09 | Reservation misread as real commerce, or endpoint failure strands the user | "No payment today." (FR-119), concept notice, `mailto:` fallback and error path (OPD-05) |
| R-10 | Unfootnoted or inconsistent numeric claims reduce trust | ≥11 footnotes, every numeric claim referenced (FR-109, FR-111); AC-31 |
| R-11 | Resemblance to the reference site | D-22 ban list, original identity, AC-47 |
| R-12 | Canonical values not transcribed exactly from design.md | §13.0 source rule; automated check; audit finding A-1 |
| R-13 | Tradeoff: page order places `#build` before `#compare` | **Choose** bridges them (D-09, FR-095); order is not changed |
| R-14 | Tradeoff: no accounts or backend limits saved builds | Shareable URL carries the build (FR-136); acceptable for a concept (NG-05) |

---

# 24. Release Scope

**Must ship:** everything in §19.2 (all P0 and P1), routes `/`, `/specs` and not-found, the ReserveModal with endpoint/`mailto:` behaviour, reduced-motion and static-fallback layouts for all four scenes, concept notice, ≥11 footnotes, OG metadata, and passing AC-01–AC-51.

**May follow after release:** P2 items (§19.3), each only after P0/P1 QA passes.

**Never in this product:** P3 items (§19.4) and non-goals NG-01–NG-13.

---

# 25. Definition of Done

The release is done when all of the following are true:

- [ ] **Functional:** every P0 and P1 FR implemented; AC-01–AC-51 pass.
- [ ] **Responsive:** all six contexts (§14.1) pass; no horizontal page scroll from 320 px; mobile landscape correct.
- [ ] **Accessibility:** WCAG 2.2 AA; Lighthouse A11y 100; zero axe violations; contrast verified for four themes; keyboard-only and screen-reader runs complete (AC-43, AC-44).
- [ ] **Reduced motion / fallbacks:** reduced-motion, gate-fail and save-data layouts carry identical information and pass the same criteria (AC-38–AC-40).
- [ ] **Performance:** D-15 budgets met on `/` (AC-45); no console errors or warnings.
- [ ] **Visual/design compliance:** section order, IDs, themes, seams, palette and type system match D-08–D-10 (AC-48).
- [ ] **Data consistency:** every value equals design.md §8.3; the same fact is identical everywhere; prices correct for RB-1–RB-3 (AC-21, AC-49).
- [ ] **URL state:** defaults, restore, invalid fallback and conflict resolution verified (AC-23–AC-25).
- [ ] **Browsers:** D-16 set verified (AC-46).
- [ ] **Originality:** scan passes, no ban-list terms (AC-47).
- [ ] **Concept notice:** verbatim notice in Footer; illustrative status present in specs, prices, ownership, values and footnotes (AC-30).
- [ ] **No placeholders:** no lorem, TODO, grey boxes or "image here" in any state (AC-49).
- [ ] **SEO/sharing:** titles, descriptions, canonical, OG image (AC-50, AC-51).
- [ ] **Open decisions:** every OPD in §27 is resolved or explicitly accepted as *Proposed*; no OPEN PRODUCT DECISION remains.

---

# 26. Traceability Matrix

### 26.1 Goals → Features
| Goal | Features |
|---|---|
| G-01 | F-05, F-08, F-09, F-10, F-11, F-12, F-13 |
| G-02 | F-09, F-16, F-21 |
| G-03 | F-05, F-06, F-07, F-13, F-14 |
| G-04 | F-15 |
| G-05 | F-16, F-19, F-21 |
| G-06 | F-15, F-20 |
| G-07 | F-17, F-18 |
| G-08 | F-04, F-06, F-08, F-13, F-23, F-25 |
| G-09 | F-24 |
| G-10 | F-25 (identity), all |
| G-11 | F-23, all interactive features |
| G-12 | F-04, F-23 |
| G-13 | F-01, F-02, F-23, all |
| G-14 | F-19, F-26 |
| G-15 | F-24 |

### 26.2 Features → FRs → ACs
| Feature | Priority | FRs | ACs |
|---|---|---|---|
| F-01 Global Navigation | P0 | FR-001–006, 011 | AC-01, AC-48 |
| F-02 Mobile Menu | P0 | FR-007, 008 | AC-02 |
| F-03 ProductBar | P1 | FR-009, 010 | AC-03 |
| F-04 Hero | P0 | FR-013–020 | AC-04–AC-06 |
| F-05 Highlights Rail | P0 | FR-021–025 | AC-07 |
| F-06 Product Viewer | P0 | FR-026–033 | AC-08, AC-09 |
| F-07 Swatch Picker | P1 | FR-034, 035 | AC-10 |
| F-08 Sensor Story | P1 | FR-036–041 | AC-11, AC-12 |
| F-09 Model Selector | P0 | FR-042–048 | AC-13, AC-14 |
| F-10 Intelligence | P1 | FR-049–054 | AC-15 |
| F-11 Endurance | P1 | FR-055–059 | AC-16 |
| F-12 Viewfinder | P1 | FR-060–065 | AC-17 |
| F-13 Lens Ecosystem | P0/P1 | FR-066–071 | AC-18 |
| F-14 Connectivity | P0 | FR-072–078 | AC-19 |
| F-15 Configurator | P0 | FR-079–091 | AC-20–AC-22 |
| F-16 Compare | P0 | FR-093–100 | AC-26, AC-27 |
| F-17 Ownership | P0 | FR-101–103 | AC-28 |
| F-18 Values | P0 | FR-104–106 | AC-29 |
| F-19 Footer/Footnotes/Notice | P0 | FR-107–114 | AC-30, AC-31 |
| F-20 Reserve Modal | P1 | FR-012, 115–124 | AC-32–AC-34 |
| F-21 Specs Page | P1 | FR-125–131 | AC-35, AC-36 |
| F-22 Not-Found | P1 | FR-132, 133 | AC-37 |
| F-23 Reduced-motion & Static Fallback | P0 | FR-159–166 | AC-38–AC-40 |
| F-24 Product State & URL | P0 | FR-134–141 | AC-14, AC-23–AC-25 |
| F-25 Section Framework | P0 | FR-167–172 | AC-48 |
| F-26 Metadata & OG | P1 | FR-179–181 | AC-50, AC-51 |
| Cross-cutting: Responsive | P0 | FR-142–150 | AC-41, AC-42 |
| Cross-cutting: Accessibility | P0 | FR-151–158 | AC-43, AC-44 |
| Cross-cutting: Constraints | P0 | FR-173–178 | AC-47, AC-49 |
| Cross-cutting: Performance / Browsers | P0 | FR-182, 183 | AC-45, AC-46 |
| F-27 P2 Enhancements | P2 | FR-092 | none (out of scope) |

---

# 27. Open Product Decisions

Status key: **Proposed** = smallest resolution consistent with design.md, to be confirmed against it (design.md prevails if it differs). **Resolved** = product/content decision is frozen in §27.1. No OPEN PRODUCT DECISION remains in this version.

| ID | Decision needed | Why it matters | Resolution | Status |
|---|---|---|---|---|
| OPD-01 | Accepted URL token values | Shareable, testable URLs | `s`/`pro`/`cine`; `graphite`/`bone`/`forge`; `body`/`zoom`/`primes`; `128gb`/`512gb`/`1tb` (§11.1) | Proposed |
| OPD-02 | Defaults other than `model` | Predictable load state, FR-138 fallbacks | `graphite`, `body`, `128gb` (first option of each group) | Proposed |
| OPD-03 | Target of nav `Iris` link | FR-004 leaves it undefined | `#overview` on `/` (from `/specs`, navigate to `/`) | Proposed |
| OPD-04 | Resolution when a model change invalidates finish/kit | FR-089 forbids invalid states | Keep model; reset only conflicting parameter(s) to defaults; announce visibly and politely | Proposed |
| OPD-05 | Behaviour on endpoint failure | FR-120 needs a way to finish | Inline error, data retained, offer "Send by e-mail instead" using `mailto:`; no auto-retry | Proposed |
| OPD-06 | Reserve form fields and success content | FR-117, FR-121 | Fields: full name (required, `autocomplete=name`), e-mail (required, `autocomplete=email`). Success: confirms the build summary, states no payment was taken and that this is a concept. Exact strings authored once in the content source. | Proposed |
| OPD-07 | Title and description per route | FR-179 | `/`: "Halden Iris — Light, answered." · `/specs`: "Specifications — Halden Iris" · not-found: "Page not found — Halden Iris"; descriptions one sentence each stating a concept full-frame system with illustrative specs and prices | Proposed |
| OPD-08 | Low-light BenchBar baseline/scale | FR-045 baseline tick applies to 1.0× bars | No tick on Low-light (it has no 1.0× baseline); linear scale with Cine (204,800) at full width; values shown as text | Proposed |
| OPD-09 | Lux for stops and verdict copy | FR-062, FR-064 | Studio = "Controlled studio, 500 lux"; Overcast = "Bright overcast, 10,000 lux"; Noon = "Midday, 90,000 lux". Per-model verdicts are authored in §27.1 and remain illustrative. | Resolved |
| OPD-10 | Lock readout value rule | FR-050 | Percentage of lock from reticle-to-subject proximity, 100% within a small tolerance, updated ≈10 Hz | Proposed |
| OPD-11 | Compare/Specs group labels; ownership card body copy; six FAQ Q&As | FR-093, FR-102, FR-128 | Exact group labels, six ownership card body texts and six FAQ Q&As are authored in §27.1. All are illustrative and imply no real commercial offer. | Resolved |
| OPD-12 | Not-found content and chrome | FR-001, FR-133 | GlobalNav and Footer present; heading "Page not found", one sentence, link back to `/` | Proposed |
| OPD-13 | Forge swatch when model = S | FR-035 vs FR-081 | Forge swatch shown disabled with the same reason text; finish can never be Forge on S | Proposed |
| OPD-14 | `/specs` switcher state sync | FR-127 | Bound to global `model` and URL; query string preserved between `/` and `/specs` | Proposed |
| OPD-15 | Where Reserve lives below 1024 | FR-003 | Inside MobileMenu as a prominent primary action; bar holds wordmark and toggle only | Proposed |

---


### 27.1 Resolved authored content

The following content resolves OPD-09 and OPD-11. It is canonical product copy for this PRD, while all numerical product specifications remain sourced from design.md §8.3. All ownership and FAQ language is illustrative and must not imply a real commercial offer.

#### Viewfinder stops — OPD-09

| Stop | Label | Lux | Iris S verdict | Iris Pro verdict | Iris Cine verdict |
|---|---|---:|---|---|---|
| Studio | Controlled studio | 500 | Clear and comfortable. | Clear with extra headroom. | Clear with the most headroom. |
| Overcast | Bright overcast | 10,000 | Clear, with less margin. | Clear and confident. | Clear with strong margin. |
| Noon | Midday | 90,000 | Readable, but the brightest highlights push the limit. | Readable with useful highlight headroom. | Readable with the strongest highlight headroom. |

Human-readable slider values SHALL be rendered as: **"Controlled studio, 500 lux"**, **"Bright overcast, 10,000 lux"**, and **"Midday, 90,000 lux"**.

#### Compare / Specs group labels — OPD-11

The grouped rows SHALL use these labels, in this order:

1. **Imaging** — Sensor, Readout (full frame), Max usable ISO, Stabilisation
2. **Speed & Tracking** — Burst (electronic), Subject lock vs Gen 1, Readout speed vs S
3. **Video & Viewfinder** — Video, Viewfinder (peak)
4. **Endurance & Build** — Battery, Charge to 60%, Weight
5. **Storage & I/O** — Cards, Data port, Video out, Wireless
6. **Finishes & Price** — Finishes, Price

These labels are presentation groupings only; they do not alter the canonical model data in design.md §8.3.

#### Ownership cards — OPD-11

Each card SHALL carry `policyIsIllustrative: true` and the following body copy:

| Card | Body copy |
|---|---|
| Pay your way | A concept-friendly payment path is shown here for the experience only. No payment is collected. |
| Guided setup | A guided first-use setup helps configure the body, kit and card around the build you selected. |
| Trade-in | This concept illustrates a trade-in path; no real valuation, eligibility or offer is provided. |
| Two-year cover | A two-year coverage concept is shown for storytelling only. It is not a real warranty or service commitment. |
| Free delivery | Delivery is presented as part of the concept journey; no real fulfilment or delivery promise is made. |
| Student pricing | A student-pricing concept is included for comparison; no real eligibility or discount exists. |

#### FAQ — OPD-11

The `/specs#faq` section SHALL contain exactly these six questions in this order:

1. **Is Halden Iris a real camera?** — No. Halden Iris is a fictional concept product created for design demonstration. Its specifications, prices and ownership policies are illustrative.
2. **Which Iris model is right for me?** — Iris S is positioned for storytellers and weekend editors, Iris Pro for working photographers and hybrid shooters, and Iris Cine for film crews and broadcast.
3. **Can I change the model after building a configuration?** — Yes. Changing the model updates the shared product state and resets only options that are unavailable on the new model.
4. **Are the specifications and prices real?** — No. They are illustrative figures used to demonstrate the product experience and configuration logic.
5. **Can I reserve an Iris?** — The Reserve flow is a demonstration only. It collects no payment and does not create a real order or inventory reservation.
6. **Why are some ownership benefits shown?** — They demonstrate how an ownership layer could be presented. They are illustrative and do not represent real commercial terms.


# 28. PRD Consistency Audit

### 28.1 Checks
| Check | Result |
|---|---|
| Every FR referenced by a feature exists | Pass — FR-001–FR-183 sequential, no gaps or duplicates; FR-092 is P2 by design |
| Every AC referenced exists | Pass — AC-01–AC-51 defined once each in §20 |
| Every OPD referenced exists | Pass — OPD-01–OPD-15 in §27; no new OPD ids added |
| Section references resolve | Pass — §11–§28 present; "§22" = Success Measurement; "§19" = priorities; "§16/§18" = performance/browsers; "§15" see A-2 |
| Numbering sequential, no duplicate IDs | Pass (EC-, R- ids are new to this section) |
| Model data correct for S/Pro/Cine | Pass — §13.1 matches FR-038, 045, 051, 055, 056, 062, 074 and personas |
| Configurator pricing consistent | Pass — formula FR-082; availability FR-081; AC-21 |
| URL state consistent | Pass — §11 aligns FR-134–141, OPD-01/02/04 |
| Responsive rules consistent | Pass — §14 restates FR-142–150 without new breakpoints |
| Accessibility consistent | Pass — §15 adds no weaker rule |
| Reduced-motion consistent | Pass — see A-5 |
| P0–P3 scope consistent | Pass — §19, F-27 and NG-06 agree |
| Routes consistent | Pass — `/`, `/specs`, not-found; Reserve is a modal (D-20) |
| ACs cover functionality | Pass — every FR maps to at least one AC (see §26.2) |
| No unsupported features added | Pass |

### 28.2 Findings and resolutions
- **A-1 Data not in supplied material.** Model prices (Pro, Cine), finish/kit/card add-ons, burst for S/Cine, stabilisation, video capability for S/Pro, weights for Pro/Cine, lens records, footnote numbering and method text, D-15 numeric budgets beyond the Lighthouse A11y 100 and PRD floor in §16, and the D-16 browser list are canonical in design.md and are not restated or guessed here. Resolution: §13.0 source rule; they SHALL be transcribed verbatim. Authored copy for OPD-09 and OPD-11 is resolved in §27.1; no open authored-content decision remains.
- **A-2 Section 15 used for two purposes.** FR-158 uses "§15" for accessibility requirements; G-10 and NG-07 use "D-22, §15" for originality. Resolution: §15 contains both (15.1–15.8 accessibility, 15.9 originality); earlier text is unchanged.
- **A-3 "§8.3" ambiguity.** Personas, G-04 and features cite "§8.3" for prices and specs, which in this PRD is the section table. Resolution: those references mean design.md §8.3 (§13.0); the PRD's data is in §13.
- **A-4 ProductBar rules.** F-03 states label-only at 1024–1279 and hidden in mobile landscape; FR-009 states hidden <768 and in mobile landscape. Resolution: complementary, not conflicting; both are enforced in AC-03 and §14.2.
- **A-5 FR-052 vs FR-159.** FR-052 retains pointer/touch tracking when only the size gate fails; FR-159 removes autoplay loops and scrubbing under gate failure. Resolution: reticle tracking is user-driven, not an autoplay loop; FR-052 is the more specific rule. Under Reduced the static poses apply in all cases.
- **A-6 Hero strip "UP TO 60 FPS" vs Pro 40 fps.** Not a conflict: the strip states the maximum across models; Persona 1's 40 fps is Pro's burst. Per-model burst values are canonical in design.md.
- **A-7 Order of `#build` and `#compare`.** Fixed by D-09; **Choose** (FR-095) bridges the journey. Retained.
- **A-8 Six responsive contexts.** The supplied text says "six responsive contexts" without listing them; §14.1 supplies a mapping to the stated breakpoints. If D-04 differs, D-04 prevails.

**Authority order applied:** design.md CDR → trd.md → prd.md → master-prompt.md. No earlier PRD content was altered; no contradiction with it was introduced.
