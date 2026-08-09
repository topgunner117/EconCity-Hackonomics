# EconCity Design System

## Direction

Bright civic daylight meets high-resolution pixel storytelling. The city is expressive and layered, while controls are clean, solid, and immediately understandable.

## Color strategy

Full palette with strict semantic roles. Surfaces stay white or cool gray so the city artwork carries atmosphere.

```css
--color-bg: oklch(1 0 0);
--color-surface: oklch(0.965 0.006 230);
--color-surface-strong: oklch(0.925 0.012 230);
--color-ink: oklch(0.215 0.028 240);
--color-muted: oklch(0.45 0.025 235);
--color-primary: oklch(0.45 0.086 230);
--color-primary-strong: oklch(0.34 0.095 230);
--color-river: oklch(0.71 0.13 220);
--color-amber: oklch(0.78 0.15 82);
--color-brick: oklch(0.62 0.16 32);
--color-park: oklch(0.62 0.13 145);
--color-danger: oklch(0.55 0.2 28);
--color-focus: oklch(0.68 0.15 235);
```

## Typography

- Wordmark and location signs: Press Start 2P, used at display sizes only.
- Interface and learning copy: Atkinson Hyperlegible.
- Financial values: Atkinson Hyperlegible with tabular figures.
- Minimum body size: 16px.

## Pixel rendering

- Base canvas uses integer coordinates and nearest-neighbor scaling.
- Environments use deliberate geometric pixel clusters rather than noisy filters.
- No perspective depth beyond modest parallax between sky, skyline, street, and foreground.
- Sprites communicate state through silhouette, motion, labels, and color.

## Components

- Solid civic top rail
- District tab strip
- Evidence ledger
- Department budget rows
- Policy choice sheets
- Prediction journal
- Newspaper reveal
- Cause-chain lesson
- Toast and autosave status
- Accessible settings sheet

## Motion

- Interface feedback: 120 to 220ms.
- District travel: 350ms horizontal continuity.
- Year transition: up to 1200ms, always skippable.
- Consequences use staged city changes, not decorative entrance animation.
- Reduced motion replaces travel and staging with crossfades and immediate state changes.

## Shape and spacing

- Four-pixel visual rhythm inside the canvas and eight-pixel rhythm in interface layout.
- Panel radii: 8 to 12px.
- Solid seams or short crisp shadows, never wide ghost shadows.
- One primary action per workbench state.
