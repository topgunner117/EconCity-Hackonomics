# EconCity UI Shape Brief

## Feature summary

EconCity is a production-ready desktop browser game for high school and early college students. The player governs a living side-view pixel city, studies evidence across distinct neighborhoods, sets a constrained public budget, and makes policy choices without being shown predicted outcomes. Consequences become visible through residents, buildings, transit, commerce, and public services before the game teaches the economics behind them.

## Primary player action

Understand competing community needs, commit a defensible decision under uncertainty, then connect the resulting consequences to economic principles.

## Design direction

- Full-palette, daylight civic world with pure white and cool-gray UI surfaces.
- High-resolution pixel art in a flat side-view composition. No isometric projection, faux CRT treatment, glassmorphism, dark dashboard shell, or purple-led palette.
- Deep harbor cobalt anchors navigation and primary actions. Municipal amber, brick coral, river cyan, and park green identify departments and districts.
- Pixel typography is reserved for the wordmark, year markers, and location signs. All decisions, evidence, and lessons use a highly readable sans-serif.
- Physical scene: a student uses a school laptop in a bright classroom, focused on a difficult civic choice while the city remains alive and readable behind the interface.
- North-star composition: Probe 3, simplified so the player sees one clear decision at a time and never sees forecasted results.

## Scope

- Fidelity: production-ready.
- Breadth: complete eight-year campaign plus a three-year judge demo.
- Interactivity: shipped-quality mouse and keyboard game.
- Target: desktop Chromium, Firefox, and Safari-class browsers at 1280 by 720 and above.

## Layout strategy

The city occupies the upper two-thirds of the screen as a continuous side-view stage. A compact status rail sits above it. District navigation and the current objective remain close to the city. The lower workbench changes between evidence, budget, decision, prediction, and debrief modes instead of stacking multiple dashboards. Panels use clear seams and solid fills, not floating card grids.

## Key states

- Welcome and campaign selection
- District exploration with resident testimony
- Annual briefing and historical evidence
- Budget allocation with valid, deficit, and surplus states
- Policy decision with two or three choices and no predicted outcomes
- Prediction journal
- Year transition and city consequence animation
- Newspaper summary
- Cause-chain teaching debrief
- Delayed consequence callback
- Final legacy report
- Autosave recovery and reset confirmation
- Reduced-motion and muted-audio settings

## Interaction model

- Click district signs or use number keys to travel.
- Select buildings and residents to gather evidence.
- Adjust department allocations with accessible sliders and step buttons.
- Review facts, stakeholders, cost, and uncertainty before choosing a policy.
- Record one expected consequence, then seal the decision.
- Advance time to watch effects propagate across locations.
- Inspect the revealed cause chain and optional deeper lesson.

## Content requirements

The campaign includes recurring residents, district reports, budget departments, twelve policy scenarios, delayed callbacks, economic concept lessons, annual newspaper headlines, and legacy endings. Copy is direct and classroom-friendly. It presents trade-offs without labeling choices as morally or economically correct.

## Implementation references

Impeccable product, layout, typeset, interaction-design, colorize, animate, delight, harden, adapt, clarify, and polish references guide implementation.

## Locked decisions

- Side-view multi-location pixel city
- Outcomes hidden before commitment
- Complex model behind a simple five-indicator interface
- No multiplayer or accounts
- Bright, clear civic visual system
- Judge-ready complete demo path
