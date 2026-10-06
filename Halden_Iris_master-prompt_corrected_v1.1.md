# HALDEN IRIS — v1.1 DESIGN + PRD RE-VALIDATION

You are performing a **final re-validation** of the corrected Halden Iris project documents.

The previous validation identified several issues. Those issues have now been corrected in **design.md v1.1** and **prd.md v1.1**.

Your job is to determine whether the corrections are actually complete, internally consistent, and sufficient to make the project ready for TRD generation.

---

# 1. DOCUMENTS TO REVIEW

Inspect BOTH documents completely:

1. `Halden_Iris_design_v1.1_corrected.md`
2. `Halden_Iris_prd_v1.1_corrected.md`

Do not rely only on excerpts or the summaries in this prompt.

Read the complete documents and validate the actual contents.

---

# 2. AUTHORITY HIERARCHY

Use this authority order:

**design.md Canonical Decisions Register (CDR) → PRD → inferred/recommended resolution**

The design CDR is authoritative.

The PRD must not contradict the design CDR.

Do not introduce new product decisions unless absolutely necessary.

---

# 3. PURPOSE OF THIS RE-VALIDATION

This is NOT a request to redesign the product.

Do NOT:

- change the visual direction
- change the product concept
- change the technology stack
- invent new features
- replace existing architecture decisions
- generate the TRD
- generate production code
- rewrite the documents unnecessarily

Instead, determine whether v1.1 successfully resolves the previous validation findings and whether the two documents are now ready to proceed to TRD.

---

# 4. PREVIOUS FINDINGS — MUST VERIFY

Explicitly verify each of the following.

## Finding A — OPD-09

Previous issue:

> Viewfinder scene lux values and per-model verdict copy were not authored.

Verify that v1.1 now contains:

- Noon = **90,000 lux**
- Studio = **500 lux**
- Overcast = **10,000 lux**
- clear per-model Viewfinder verdicts
- consistency with the model viewfinder brightness:
  - Iris S = 1,000 nits
  - Iris Pro = 2,000 nits
  - Iris Cine = 3,000 nits

Confirm that:

- the values are used consistently wherever referenced
- no contradictory lux values exist elsewhere
- the verdict wording is clearly authored content
- the decision is no longer incorrectly marked OPEN

---

# 5. PREVIOUS FINDING — OPD-11

Verify that v1.1 now contains authored content for all previously missing OPD-11 material.

Specifically verify:

### Compare / Specs group labels

There must be a deterministic set of attribute groups covering the canonical model data.

### Ownership

There must be authored body copy for all six cards:

1. Pay your way
2. Guided setup
3. Trade-in
4. Two-year cover
5. Free delivery
6. Student pricing

Verify that the copy:

- is illustrative
- does not imply a real commercial offer
- does not create actual transactional promises
- is consistent with the concept/demo status

### FAQ

There must be exactly six FAQ questions and answers.

Verify:

- exactly six exist
- they are authored
- they are consistent with the product concept
- they do not introduce unsupported technical or commercial claims
- they are consistent between `/specs`, PRD and design documentation

Confirm that OPD-11 is no longer OPEN.

---

# 6. PREVIOUS FINDING — SCROLL BEHAVIOUR

Audit the entire design and PRD for scroll-language contradictions.

The canonical rule is:

- native page scrolling
- no scroll-jacking
- no smooth-scroll library
- no global CSS smooth scrolling
- no CSS scroll snapping
- exactly four pinned scenes
- pinned scenes only operate within `SCENE_MQ`
- horizontal rails may use their own native overflow behavior
- reduced-motion/fallback layouts must remain usable without pinned scenes

Check for contradictory wording such as:

- `scroll-behavior: smooth`
- CSS `scroll-snap`
- "smooth scrolling" as a global interaction rule
- a smooth-scroll library
- custom wheel interception
- snap scrolling
- any other wording that could cause implementation to violate D-11

IMPORTANT:

Do not incorrectly flag legitimate component-local behavior such as:

- native horizontal overflow
- keyboard/button movement inside a rail
- GSAP scrub smoothing (`scrub: 0.6`)
- time-based animation easing

Distinguish these from actual page-level smooth scrolling.

---

# 7. CDR INTEGRITY CHECK

Verify that all canonical decisions D-01 through D-22 remain intact.

Pay particular attention to:

- D-01 product identity
- D-02 stack
- D-03 no backend
- D-04 breakpoints
- D-05 containers
- D-06 grid
- D-07 fonts
- D-08 palette
- D-09 section order
- D-10 section themes
- D-11 exactly four pinned scenes
- D-12 scene gate
- D-13 scrub/reveal timing
- D-14 global ProductState
- D-15 performance budgets
- D-16 browser support
- D-17 procedural SVG/CSS art
- D-18 locale/currency
- D-19 testing stack
- D-20 routes
- D-21 priorities
- D-22 originality ban list

Report any changed or contradicted CDR decision.

---

# 8. PRODUCT DATA CONSISTENCY

Re-check all canonical product data across both documents.

Verify:

- Iris S
- Iris Pro
- Iris Cine
- sensor specifications
- readout
- burst
- subject-lock multiplier
- readout multiplier
- ISO
- stabilisation
- video
- viewfinder
- battery
- charge time
- weight
- cards
- ports
- wireless
- finishes
- prices
- configurator add-ons
- lens specifications

The same fact must not have different values in different sections.

If a value exists only in design.md and the PRD intentionally references design.md as its canonical source, do NOT call that a contradiction.

---

# 9. CONFIGURATOR CONSISTENCY

Verify:

`model + finish + kit + card → valid build → correct total`

Check:

- Forge availability
- Prime Trio availability
- model changes
- invalid combinations
- default values
- URL values
- price calculations
- Reserve summary

Ensure no new unsupported combinations were introduced.

---

# 10. GLOBAL STATE CONSISTENCY

Verify that the single global state remains:

`{ model, finish, kit, card }`

Check that the same state controls:

- Models
- Product Viewer where applicable
- Sensor values
- Intelligence
- Endurance
- Viewfinder
- Connectivity
- Configurator
- Compare
- `/specs`
- URL state

No section should introduce an independent conflicting product selection state.

---

# 11. TRACEABILITY

Verify the chain:

**Design Decision → Feature → Functional Requirement → Acceptance Criterion**

Check that the v1.1 corrections did not break existing traceability.

Pay particular attention to:

- OPD-09
- OPD-11
- Viewfinder FRs
- Compare FRs
- Ownership FRs
- Specs FAQ FRs
- scroll/motion FRs
- reduced-motion FRs

Report any orphaned or unsupported requirement.

---

# 12. OPEN DECISION AUDIT

Inspect every OPD in the PRD.

For each:

- Is it resolved?
- Is it legitimately Proposed?
- Is it truly dependent on a later implementation decision?
- Is it incorrectly marked OPEN?

There must be **no unresolved OPEN PRODUCT DECISION that blocks TRD**.

If something remains open, explain exactly why it blocks or does not block TRD.

---

# 13. DESIGN ↔ PRD BOUNDARY

Confirm that the documents maintain this separation:

### design.md = HOW IT SHOULD LOOK / FEEL / MOVE

Includes:

- visual design
- interaction language
- motion
- layout
- responsive behavior
- component design
- design tokens
- visual QA

### PRD = WHAT THE PRODUCT MUST DO

Includes:

- product requirements
- features
- functional requirements
- acceptance criteria
- user journeys
- data requirements
- product decisions
- release scope

Do not treat implementation architecture as a design or PRD requirement unless already explicitly established.

---

# 14. TECHNICAL READINESS

Do a lightweight technical readiness audit.

Check whether the validated design + PRD provide enough information for the next document:

`TRD`

Verify that the following are sufficiently defined:

- application architecture requirements
- routing
- state requirements
- URL state
- component boundaries
- motion requirements
- responsive requirements
- accessibility requirements
- performance requirements
- testing requirements
- asset strategy
- content architecture
- deployment constraints
- backend boundary
- Reserve endpoint boundary

Do NOT generate the TRD.

Only identify whether the inputs are ready for TRD.

---

# 15. TRD BLOCKER TEST

Identify anything that would prevent a competent architect from producing the TRD without guessing.

Classify each issue as:

### BLOCKER
Must be resolved before TRD.

### NON-BLOCKING
Can safely be resolved inside TRD.

### OPTIONAL
Can be deferred without affecting implementation planning.

Be conservative.

Do not call something a blocker merely because the TRD will need to make an implementation choice.

---

# 16. ORIGINALITY CHECK

Verify:

- no banned reference-brand terminology
- no copied reference-site identity
- no copied proprietary wording
- no dependency on reference-site assets
- Halden Iris remains an original fictional concept

Check against D-22.

---

# 17. FINAL CONSISTENCY CHECK

Perform a final search for contradictions involving:

- scrolling
- motion
- reduced motion
- scene pinning
- responsive behavior
- model state
- URL state
- prices
- finishes
- kits
- cards
- viewfinder lux
- viewfinder nits
- ownership
- FAQ
- concept status
- commercial language
- routes
- accessibility
- performance

Do not only inspect the sections where the previous fixes were made.

---

# 18. OUTPUT FORMAT

Return the review in exactly this structure.

## 1. EXECUTIVE VERDICT

State:

- Ready
- Ready after Corrections
- Not Ready

Also provide:

- confidence %
- blocker count
- non-blocking issue count
- optional improvement count

---

## 2. PREVIOUS FINDINGS STATUS

| Finding | Status | Evidence | Notes |
|---|---|---|---|
| OPD-09 | | | |
| OPD-11 | | | |
| Scroll contradiction | | | |

Use:

- RESOLVED
- PARTIALLY RESOLVED
- NOT RESOLVED

---

## 3. CDR AUDIT

List D-01 through D-22.

For each:

- PASS
- FAIL

Only explain failures or meaningful risks.

---

## 4. NEW CONTRADICTIONS

List only contradictions introduced or discovered in v1.1.

If none:

**None found.**

---

## 5. PRODUCT DATA AUDIT

Report:

- models
- specifications
- pricing
- finishes
- kits
- cards
- lenses
- configurator
- URL state

State whether the data is consistent.

---

## 6. TRACEABILITY AUDIT

Report:

- Design → Feature
- Feature → FR
- FR → AC
- OPD → affected FR/AC

Identify gaps.

---

## 7. OPEN DECISIONS

List all OPDs and their status.

Clearly identify anything that still blocks TRD.

---

## 8. TECHNICAL READINESS

State whether design.md + prd.md are sufficient inputs for TRD.

List any remaining technical ambiguity.

---

## 9. TRD BLOCKERS

Use this table:

| Issue | Severity | Why it matters | Required action |
|---|---|---|---|

If none:

**No TRD blockers found.**

---

## 10. REQUIRED CORRECTIONS

Only list changes that must happen before TRD.

If none:

**No required corrections.**

---

## 11. OPTIONAL IMPROVEMENTS

Only list genuinely optional improvements.

Do not turn implementation preferences into mandatory corrections.

---

## 12. TRD INPUT CONTRACT

Produce a concise contract containing:

### MUST PRESERVE

Canonical decisions that TRD cannot change.

### MUST IMPLEMENT

Requirements TRD must translate into technical architecture.

### MUST VALIDATE

Things implementation must prove through testing/QA.

### MUST NOT INTRODUCE

Things explicitly forbidden by design.md/PRD.

### OPEN BEFORE TRD

Only genuinely unresolved decisions.

---

# 19. FINAL ANSWER

End with exactly:

**FINAL VERDICT: [Ready / Ready after Corrections / Not Ready]**

Then provide:

**Reason:** one concise paragraph explaining the verdict.

If the result is **Ready**, explicitly state:

> The validated design.md v1.1 and prd.md v1.1 are sufficiently consistent and complete to proceed to TRD generation.

Do not generate the TRD in this response.

## 31. Final implementation contract status

This master prompt is the owner-approved implementation contract after the Senior Software Architect and Technical Implementation Review.

The implementation agent MUST:

- preserve D-01–D-22;
- implement P0 + P1 only for this delivery;
- preserve the approved product content and exact page structure;
- use one canonical product-data source;
- use one `ProductState` owner;
- preserve the URL/hydration sequence;
- preserve the Hero M-01 GSAP exception;
- preserve exactly four ScrollTrigger scene registrations;
- keep Values parallax passive/rAF with no fifth scene;
- preserve native scrolling;
- preserve static/reduced-motion/save-data/low-memory fallbacks;
- preserve WCAG 2.2 AA and manual keyboard/screen-reader verification;
- enforce D-15 budgets with actual measurements;
- preserve static export and the no-backend architecture;
- preserve the Reserve closed-world payload;
- keep RB-1/RB-2/RB-3 test-only;
- stop on any genuinely new product contradiction rather than inventing a decision.

A successful build is not sufficient by itself. Release requires a successful static export, passing automated tests, manual accessibility verification, actual rendered-application evidence, D-15 measurements, D-16 browser evidence, originality checks, and honest reporting of any unavailable environment-dependent verification.

**Do not redesign. Do not simplify approved requirements for implementation convenience. Do not invent missing product decisions.**

