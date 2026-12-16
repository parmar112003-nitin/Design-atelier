# 01 · Responsive checklist (mandatory)

Every screen is built for three devices, and checked on all three before it is called done. A layout that only looks right on one of them is a bug.

## The three devices

| Device | Viewport (CSS px) | What to expect |
|--------|-------------------|----------------|
| Laptop | 1440 × 900 | Wide, mouse and keyboard. Use the width: two columns, larger type. Never a phone layout stretched across the screen. |
| iPad | 820 × 1180 (also check 1024 × 768 landscape for key screens) | Touch, medium width. One or two columns, generous targets. |
| Phone | 390 × 844 (also check 360 × 640 for small phones) | One column, thumb reach, short screens. Safe areas, no hover. |

## How to check

Run the app (`python3 -m http.server 8080` from the project folder), then:

```
rules/tools/check-devices.sh "/?nosw" my-screen
```

It writes `laptop.png`, `ipad.png`, `phone.png` and `phone-small.png` into a folder and prints the path. Open each image and look at it. Pass a path or query for the screen you changed, for example `"/?nosw#/path"`. Add `MOTION=off` to freeze animations so the screenshot shows the final state.

If a screenshot tool is not available, say so and describe what you could not check. Do not claim a device was checked when it was not.

## Pass criteria (all three devices)

- [ ] **Nothing is cut off.** Headings, buttons, cards and text are fully visible at the top, bottom, left and right. No horizontal scroll on the page.
- [ ] **Nothing is hidden by the browser UI.** Content respects the notch and home bar (`env(safe-area-inset-*)`) and fixed bars do not cover content.
- [ ] **A screen with one job fits without scrolling** on a phone (see rule 07). If a screen must scroll, the main action is still reachable.
- [ ] **Text is readable without zooming:** body at least 16px on phone, line length 45 to 75 characters.
- [ ] **Targets are comfortable:** at least 44 × 44 px on touch, with space between them.
- [ ] **The layout uses the space it has:** laptop is not a stretched phone; phone is not a squeezed laptop.
- [ ] **Long content still works:** long titles, large font settings, 30 lessons or 90, empty states.
- [ ] **Both colour themes** (light and dark) are readable if the screen supports them.
- [ ] **Keyboard works on laptop:** tab order is logical, focus is visible.

## Common causes of clipped or missing content

- Centering a tall block in a scroll container with `align-items:center`. The top becomes unreachable. Use `margin:auto` on the child instead.
- `100vh` on mobile. The address bar changes it. Use `100dvh` or flex, and test with the bar visible.
- Fixed pixel widths and big `min-width`. Use `minmax(0, 1fr)` and `min-width: 0` on flex and grid children.
- Huge headings with no `clamp()`. Heading sizes must scale down for phones.
- Content that assumes a long screen. Phones in landscape and small phones are short.

## Why

A phone check showed the onboarding heading cut off at the top and screens that needed scrolling, because the layout was built and checked at laptop size only.
