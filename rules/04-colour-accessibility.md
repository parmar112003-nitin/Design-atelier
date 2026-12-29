# 04 · Colour and accessibility

- **Contrast (WCAG AA):** body text at least 4.5:1, large text (24px, or 19px bold) and UI parts at least 3:1. Check text on tinted and image backgrounds too.
- **Do not use colour alone** to carry meaning. Pair it with an icon, a label or a shape (right/wrong, locked/open, severity).
- **A small palette:** 1 neutral family, 1 accent, and separate semantic colours (success, warning, error). The accent is not the error colour.
- **The accent is for the one thing that matters** on a screen (the main action, the current step).
- **Both themes:** define every colour as a token with a light and a dark value. Never hard-code a colour inside a component.
- **Pictures are the exception:** they sit on a deep panel in both themes (rule 13).
- **Coloured cards follow the theme.** Do not use a saturated or near-black fill in both themes. Tint the theme surface with the card's hue (about 10-20%), keep text in the theme ink, and put the full hue only on small parts (number, badge, progress, current ring). Light theme gives a pastel card with white rows; dark theme gives a deep tinted card with lifted rows. Check both with `?theme=light|dark`.
- **Focus is always visible** and at least 2px, with 3:1 contrast against its surroundings. Never remove an outline without a replacement.
- **Keyboard:** everything reachable and usable with Tab, Enter, Space, Esc and arrows where expected. Tab order follows the visual order. Dialogs trap focus and close on Esc.
- **Screen readers:** real buttons and links, labels on icon-only controls, `aria-live` for status changes, `role` and `aria-checked` on custom choices, text alternatives for meaningful images.
- **Respect user settings:** `prefers-reduced-motion`, `prefers-color-scheme`, text zoom up to 200% without losing content.
- **Never convey state by hover only.** Touch has no hover.

**Check:** blur the screenshot or view it in greyscale. Is it still clear what to do and what is selected?
