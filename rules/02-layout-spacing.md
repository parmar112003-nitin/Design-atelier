# 02 · Layout and spacing

- **Mobile first, then enhance.** Design the phone layout, then add columns and size as space allows.
- **Use a spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64. Do not invent one-off values. Tighter on phone, looser on laptop, using `clamp()`.
- **Group by proximity.** Related things sit closer together than unrelated things. Space between groups is at least twice the space inside a group.
- **Align to a grid.** Left edges line up. Do not centre long text. Centre only short, standalone content such as a hero or an empty state.
- **Side gutters:** at least 16px on phone, 24px on tablet, 32px or more on laptop. Keep text and controls away from the screen edge.
- **Safe areas:** add `env(safe-area-inset-top/bottom/left/right)` padding to anything fixed or full-screen.
- **Max widths:** reading text at most about 65 characters (`max-width: 65ch`). Page content at most about 1240px.
- **Use flex and grid with `gap`**, not margins on every child. Add `min-width: 0` to children that must shrink.
- **Cards:** same padding, radius and border on every card in a set. One elevation style per role.
- **Container or card:** a container is a big box that holds a section (Today's journey box, progress box, week card, settings, sidebar). A card is one item in a set (lesson tile, list row, answer).

  | | Light | Dark |
  |---|---|---|
  | Container | shadow, no border | border |
  | Card | border, no shadow | border |

  Containers use `--box-line` and `--box-shadow`; cards use `--line`. Broken if a light-mode box has both, or neither.
- **Card hover:** only the border changes, to 2px in the primary colour (`--card-hov-line`), drawn inside the edge so nothing moves. On a coloured lesson slide it uses the slide's own text colour, because blue clashes there. No shadow, no lift, no fill change. Never shows on touch.
- **Fixed bars** (tab bar, headers) must not cover content. Reserve their height with padding on the scroll area.
- **Hierarchy through layout:** one primary action per screen, visually the strongest. Secondary actions are quieter.

**Check:** squint at the screenshot. Can you see the groups and the one main action?
