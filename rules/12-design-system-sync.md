# 12 · Keep the design system in sync

Any visual change to the app (colour, type, spacing, radius, button or hover style, a component's look, a pattern such as the hero or sidebar) is made in `design-system/` in the same change. The design system must never describe something the app no longer does.

## Checkable
- Touched `css/proto-a.css` or a component in `js/app.js`? Open `design-system/inkblue/components.css` (or `tokens.css`) and `design-system/index.html`: the matching component, its demo and any spec/usage table show the same thing.
- Removed something from the app (e.g. the sidebar edge marker)? Remove it from the design system CSS **and** its docs text.
- New component or variant in the app? Add it to the design system with a demo.
- Hand-off says "Design system: updated <what>" or "Design system: no change needed, because <why>".

## Why
The hero was made shorter and wider, the sidebar blue marker removed and the button hover simplified in the app, while the design system still showed the old versions.
