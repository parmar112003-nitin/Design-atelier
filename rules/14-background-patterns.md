# 14 · Background patterns: one faint corner motif

A pattern is texture, not content. The agreed approach, for every card that has one (Path cards; the older hero, which Today no longer uses):

## The recipe
- **One corner motif, never a fill.** A single design-themed outline drawing tucked into one corner and cropped by it: about a third of a Path card, more on the wide hero. Never a full-bleed repeat, grid or strip behind the text.
- **Very low strength, ink only.** The text colour at about 3% (`--wc-pat: .03` on Path cards; `--hero-pat` 1.6% light / 2% dark on the hero, defined in all three theme blocks of `proto-a.css`). Never an accent colour, never a gradient or glow.
- **Design-themed, thin outlines:** pen-tool curve, selection box with handles, colour circles, golden spiral, wireframe, logo-construction grid. No nature or city shapes.
- **Where:**
  - Path cards: bottom-right, a different motif per week (`.wp0` to `.wp4` on `.wcard::before`).
  - Lesson card deck: the cards carry colour, not patterns (vivid mid-tones in dark mode so they stand out on the near-black page). The page behind them has one overall pattern: a flat design-canvas dot grid (24px, ink at `--bg-pat`, 5% light / 6% dark, barely there). No gradient glows.
  - Today: no pattern. The news slides and phone story tiles carry deep colour and pictures, and the journey box stays plain.
  - Hero (kept in the design system and in `?proto=0`): a small, quiet drawing: a golden-ratio spiral with construction circles anchored bottom-left, about 38% of the card width (it was 64% and 3-4%, and read as too much) (`.hero.hv::before`); the art covers the right.
  - Logo screen and onboarding: not a pattern but a scene. The logo's arch, nested four times, in solid deep `--panel-*` tones (`.ob-bg`): centred behind the logo, then moved aside with a new hue per step. Cards on it are solid so no edge shows through.
- **How:** an SVG used as a CSS mask, so the colour comes from the token and flips with the theme.

## Checkable
- From arm's length it should barely register, but it must be there. Look in both themes on a real screen.
- Text and the main button stay the first thing read, on all three devices (rule 01).
- Mirrored in `design-system/inkblue/` (`--ib-pattern`, `.ib-hero::before`) (rule 12).

## Why
Every full-bleed attempt on the hero was rejected as overwhelming or off-brief: dots with a glow, diagonal lines, a ruler/canvas strip, a layout grid. So was a 10%+ fill on the Path cards. The corner motif at very low opacity is what was decided. Patterns were also once switched off silently by a parallel change; check they are still on after big edits.
