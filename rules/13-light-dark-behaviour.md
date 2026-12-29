# 13 · Light and dark behave by one pattern

Every colour is a token (`--bg`, `--surface`, `--raise`, `--sunk`, `--ink`, `--muted`, `--line`, `--acc`, `--acc-ink`, `--deep`, `--deep-ink`, `--line-strong`) defined once for light and once for dark in `css/proto-a.css`. Components use the token and never a hex, so a theme switch needs no per-component code.

## The pattern

| Group | Light | Dark | Behaviour |
|---|---|---|---|
| Page `--bg` | `#f5f5f6` | `#09090c` | lightest becomes darkest |
| Surface / raised | `#fff` | `#15151b` / `#1b1b23` | white becomes tinted near-black, never pure black |
| Sunk `--sunk` | `#e9e9ec` | `#23232d` | inset parts: a step darker than the card in light, a step lighter in dark |
| Text `--ink` / `--muted` | `#0a0a0c` / `#66666f` | `#f4f4f7` / `#a0a0ae` | swap; muted is lifted in dark for contrast |
| Borders `--line` | `#dedee3` | `#32323e` | same weight, colour flips; never a thicker border to fake contrast |
| Accent `--acc` | `#2457f5` | `#6b8cff` | one hue, lighter in dark |
| Text on accent `--acc-ink` | `#fff` | `#05102e` | flips the other way (light button, dark text) |
| Status (success, warning, danger) | shade 500 | shade 400 | same hue, lighter in dark |
| Hero `--deep` | `#e2e8f8` | `#1a1a22` | acts as a container: shadow in light, border in dark |
| Depth | soft dark shadow | heavier shadow + 1px white top highlight | light: containers use a shadow and cards a border; dark: both use a border (rule 02) |

Layering runs opposite: light goes darker as you go inward (bg, card, sunk), dark goes lighter.

## Allowed exceptions (same in both themes)
- The bottom dock (dark, white icons) and the onboarding screens (always dark).
- Week-card scenes (`--wc-*`): their own light/dark sets.
- Notes sheets (always paper) and the deep-blue lesson card use one fixed set of shades: light-mode shades on paper, dark-mode shades on the deep card.

## Hues: every colour is a pair
Ten hues (coral, amber, gold, lime, green, cyan, blue, violet, pink, clay) and six deep panels (indigo, violet, teal, navy, plum, forest), defined once at the top of `css/app.css`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--h-coral` | deep, 4.5:1 on white | lifted and softer | topic text, dots, bars, badges |
| `--on-h` | white | near-black | text on a hue |
| `--art-coral` | vivid | lifted | shapes inside pictures |
| `--panel-indigo` | deep | a little darker | the background behind a picture (Today, its news slides, and Path). Text on it uses `--on-panel` and `--on-panel-2`, the same in both modes |

- `TC` in `js/app.js` and the palettes in `data/week-art.js` hold hue **names**, never hexes.
- Marks drawn straight on a panel carry the `om` class so they stay light.
- Panels are never made by darkening orange or yellow (it turns brown), never pastel and never near-black.

## Checkable
- No hex colour in a component rule. If a value must differ per theme, add a token to **all three** blocks (light, `[data-theme=dark]`, and the `prefers-color-scheme` copy) in `proto-a.css`.
- Look at every changed screen in both themes (`?theme=light` and `?theme=dark`), on all three devices (rule 01).
- Text on any surface keeps WCAG AA contrast in both themes (rule 04).
- Any new token is mirrored in `design-system/inkblue/tokens.css` (rule 12).

## Why
Dark-only hexes (`#2a2a35`, `#3a3a47`, `#d3dcf2`) were scattered through the CSS, so each new component risked looking right in one theme and wrong in the other.
