# EconCity
# Made by yuvan bharath :)
EconCity is a living community budget simulator created for Hackonomics 2027. Players lead a side-view pixel city through eight connected years of budgets, policy choices, outside events, and delayed economic consequences.

The game teaches financial literacy by asking players to investigate evidence, make decisions without forecasted scores, and learn from what the city reveals afterward.

## Judge showcase

EconCity includes a purpose-built playable presentation mode for a silent or narrated screen recording.

Open the showcase locally:

```text
http://localhost:5173/?showcase=1
```

The showcase includes:

- Seven manually controlled, interactive feature chapters
- Scroll, arrow-key, restart, fullscreen, and direct chapter controls
- Clickable districts that change the live pixel-art city
- Understanding modes that change language and economic vocabulary
- Adjustable department budgets and selectable bridge policies
- A commit-and-reveal decision flow with immediate effects
- A storm event whose outcome changes based on the earlier policy
- A live, game-aware EconEducation Helper
- Five civic quests with visible completion progress
- A final technology, achievement, and judging-criteria frame

For the cleanest recording, use a 1920 by 1080 browser window, enter fullscreen, and move through the chapters at the pace that matches your recording.

## Two-minute Remotion film

The repository includes an editable 120-second Hackonomics submission film at 1920 by 1080 and 30 frames per second. It combines cinematic motion design, captured gameplay, connected simulation outcomes, adaptive teaching, the EconEducation Helper, and community use cases.

Open the film in Remotion Studio:

```bash
pnpm video:studio
```

Render the final MP4:

```bash
pnpm video:render
```

The finished file is written to `video/out/econcity-hackonomics-demo.mp4`. Each scene is also registered separately in Remotion Studio for timing and visual edits.

## Why EconCity matters

Most financial-literacy tools explain concepts before learners have a reason to care. EconCity reverses that sequence. Players first experience scarcity, opportunity cost, public debt, externalities, incentives, inflation, and time lags through a decision. The explanation arrives after the consequence becomes visible.

The simulation does not provide optimal answers or forecast arrows. Players must weigh evidence, affected groups, uncertainty, short-term pressure, and long-term resilience.

## Features

### Living side-view pixel city

Six districts have distinct architecture, residents, transportation, businesses, public spaces, environmental conditions, and policy-specific construction. Buildings, vehicles, pedestrians, bicycles, buses, weather, markets, and public projects animate on a 1280 by 480 Canvas scene.

### Eight-year connected campaign

Decisions persist across the campaign. A transportation project may soften a later fuel shock. A bridge design may determine storm damage years afterward. Borrowing can protect services now while creating future debt payments.

### Animated game tutorial

A five-step spotlight tour introduces city indicators, district investigation, visible city feedback, the decision workbench, and the EconEducation Helper. Players can start with the tutorial from the landing page or replay it from the game guide and top navigation.

### Three understanding modes

- Guided uses everyday language, additional budget room, and softer event pressure.
- Civic provides the intended balanced simulation.
- Systems introduces advanced indicators, tighter budgets, compound shocks, and council pressure.

### Interactive economic glossary

Important economic terms are underlined throughout the interface. Hovering, focusing, or clicking a term opens an accessible explanation adapted to the selected understanding mode.

### Public budget simulator

Players allocate annual funding across education, health and community, public safety, transportation, housing, and environment. The interface remains simple while the underlying effects interact across multiple city indicators.

### Hidden-outcome decision engine

Policy cards reveal costs, funding, uncertainty, affected groups, and public evidence. Exact outcomes remain hidden until the player records an expectation and commits.

### Unexpected events

Market shocks, supply constraints, extreme heat, storms, automation, grants, inflation, and fiscal review alter the city. Events can interact with current budgets and decisions made several years earlier.

### Memory mode

The Memory slider divides the city into previous and current states, allowing players to visually compare how buildings, transportation, environmental conditions, and public investment changed.

### EconEducation Helper

The expandable assistant understands EconCity mechanics, the current scenario, budgets, modes, districts, previous decisions, and economic concepts. It is designed to coach reasoning without revealing hidden outcomes, source formulas, or a preferred choice.

The API key stays on the server through a protected endpoint and is never shipped to the browser.

## Technology

| Technology | Role |
| --- | --- |
| React 18 | Component architecture and interactive state |
| TypeScript | Game, UI, and server type safety |
| Vite | Development server and production build |
| HTML Canvas 2D | Pixel-art city rendering and animation |
| Lucide React | Accessible interface icon system |
| Atkinson Hyperlegible | Readable learning and interface typography |
| Press Start 2P | Pixel display typography for world labels |
| DeepSeek V4 Flash | EconEducation Helper responses |
| Vercel Functions | Server-side DeepSeek proxy in production |
| Vitest | Simulation and prompt-integrity tests |
| LocalStorage | Private local campaign persistence |

## Architecture

```mermaid
flowchart LR
  Player[Player decisions] --> Engine[Typed simulation engine]
  Engine --> State[City state and delayed effects]
  State --> Canvas[Canvas pixel city]
  State --> Lessons[Economic lessons]
  State --> Context[Safe helper context]
  Context --> API[Vercel server function]
  API --> DeepSeek[DeepSeek V4 Flash]
```

The browser receives only public scenario information and the player's visible game state. Hidden effect values and simulation formulas are not sent to the education helper.

## Local development

Requirements:

- Node.js 20 or newer
- pnpm

Install and start:

```bash
pnpm install
pnpm dev
```

Open the game at `http://localhost:5173/`.

Run validation:

```bash
pnpm test
pnpm run build
```

## DeepSeek configuration

Copy `.env.example` to `.env.local`, then provide a key:

```env
DEEPSEEK_API_KEY=your_key_here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_BASE_URL=https://api.deepseek.com
```

Restart the development server after changing environment variables.

## Vercel deployment

1. Import this GitHub repository into Vercel.
2. Keep the detected Vite build settings.
3. Add `DEEPSEEK_API_KEY` in Project Settings, then Environment Variables.
4. Optionally add `DEEPSEEK_MODEL=deepseek-v4-flash`.
5. Deploy the project.
6. Test both `/` and `/?showcase=1`.

The production helper endpoint is located at `api/econ-helper.ts`.

## Game structure

```text
src/App.tsx                         Main campaign interface
src/components/PixelCity.tsx        Canvas city renderer
src/components/EconomicText.tsx     Accessible economic glossary
src/components/EconEducationHelper.tsx
src/components/ShowcaseDemo.tsx     Manual judge presentation
src/components/GameTutorial.tsx     Animated game tutorial
src/game/data.ts                    Districts, scenarios, and policies
src/game/engine.ts                  Budget and consequence engine
src/game/events.ts                  Connected unexpected events
server/helperPrompt.ts              Safe game-mechanics knowledge
server/econHelper.ts                DeepSeek request validation
api/econ-helper.ts                  Production server function
video/Film.tsx                      Two-minute submission film timeline
video/scenes                        Individually editable Remotion scenes
```

## Hackonomics judging alignment

- Relevancy: economics education is part of every decision and consequence.
- Technical execution: typed simulation logic, Canvas rendering, connected event state, API validation, persistence, and automated tests.
- Presentation: high-resolution side-view pixel art, accessible controls, clear hierarchy, and a dedicated judge showcase.
- Impact: usable in classrooms, workshops, clubs, and independent learning.
- Innovation: hidden-outcome civic decisions, visual city memory, adaptive understanding modes, and an assistant that teaches without solving the game.

## Privacy and safety

- Campaign progress remains in the player's browser.
- The DeepSeek key remains server-side.
- Helper requests are length-limited and sanitized.
- The helper receives no hidden simulation formulas or exact unrevealed outcomes.
- Reduced-motion behavior and keyboard interaction are supported.
