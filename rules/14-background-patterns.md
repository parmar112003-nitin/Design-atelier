# 14 · Background patterns: one faint corner motif

A pattern is texture, not content. The agreed approach, for every card that has one (Path cards and the Today hero):

## The recipe
- **One corner motif, never a fill.** A single design-themed outline drawing tucked into one corner and cropped by it: about a third of a Path card, more on the wide hero. Never a full-bleed repeat, grid or strip behind the text.
- **Very low strength, ink only.** The text colour at about 3% (`--wc-pat: .03` on Path cards; `--hero-pat` 3% light / 4% dark on the hero, defined in all three theme blocks of `proto-a.css`). Never an accent colour, never a gradient or glow.
- **Design-themed, thin outlines:** pen-tool curve, selection box with handles, colour circles, golden spiral, wireframe, logo-construction grid. No nature or city shapes.
- **Where:**
  - Path cards: bottom-right, a different motif per week (`.wp0` to `.wp4` on `.wcard::before`).
  - Today hero: a bigger drawing that uses more of the card, because the hero has room. A golden-ratio spiral with construction circles is anchored bottom-left and spans most of the text side (`.hero.hv::before`); the art covers the right.
- **How:** an SVG used as a CSS mask, so the colour comes from the token and flips with the theme.

## Checkable
- From arm's length it should barely register, but it must be there. Look in both themes on a real screen.
- Text and the main button stay the first thing read, on all three devices (rule 01).
- Mirrored in `design-system/inkblue/` (`--ib-pattern`, `.ib-hero::before`) (rule 12).

## Why
Every full-bleed attempt on the hero was rejected as overwhelming or off-brief: dots with a glow, diagonal lines, a ruler/canvas strip, a layout grid. So was a 10%+ fill on the Path cards. The corner motif at very low opacity is what was decided. Patterns were also once switched off silently by a parallel change; check they are still on after big edits.
