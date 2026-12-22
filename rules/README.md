# Atelier rule book

The rules every change to this app must follow. Read this before building or changing any screen, component or piece of copy. New rules get added as new files or new sections here.

## How to use it

1. Before you start: read the rules that apply (all of `01-responsive-checklist.md` for any UI work).
2. While you build: keep the rules in mind, do not leave them for the end.
3. Before you call it done: run the three-device check (see rule 01) and fix what it shows.
4. In your hand-off: say which devices you checked and what you saw. If you could not check one, say so.

## The rules

| # | File | What it covers |
|---|------|----------------|
| 01 | [Responsive checklist](01-responsive-checklist.md) | The mandatory laptop, iPad and phone check. **Never skipped.** |
| 02 | [Layout and spacing](02-layout-spacing.md) | Grids, spacing scale, alignment, safe areas, no clipped content |
| 03 | [Typography](03-typography.md) | Scale, line length, weights, headings that never get cut |
| 04 | [Colour and accessibility](04-colour-accessibility.md) | Contrast, colour use, WCAG basics, focus, motion preferences |
| 05 | [Interaction and touch](05-interaction-touch.md) | Targets, feedback, states, forms, navigation |
| 06 | [Content and copy](06-content-copy.md) | Less text, plain words, one idea per screen |
| 07 | [Flows and onboarding](07-flows-onboarding.md) | Steps, progress, one screen = one job, fits without scrolling |
| 08 | [UX laws and heuristics](08-ux-laws.md) | Hick, Fitts, Miller, Nielsen's 10 and how to apply them here |
| 09 | [Motion](09-motion.md) | When to animate, how long, reduced motion |
| 10 | [Lesson content](10-lesson-content.md) | Real-life example in every lesson, hook first, card view budgets |
| 11 | [Clean, uncluttered, adaptive](11-clean-and-adaptive.md) | No overlaps, one-word names on phone, cards hug content |
| 12 | [Design system sync](12-design-system-sync.md) | Every visual change in the app is mirrored in `design-system/` |
| 13 | [Light and dark behaviour](13-light-dark-behaviour.md) | How each colour group flips between themes; tokens only, no hex in components |
| 14 | [Background patterns](14-background-patterns.md) | One faint design-themed corner motif per card (Path cards and hero); never full-bleed, never a gradient |

## Adding a rule

Add a short, checkable statement (what to do, and how you would tell if it was broken). If it came from a real problem, add a line under "Why" with what went wrong. Keep this index in step.

## Tools

- `tools/check-devices.sh`: screenshots any page of the running app at laptop, iPad and phone sizes. See rule 01.
