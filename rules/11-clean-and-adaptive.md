# 11 · Clean, uncluttered, adaptive content

**Main intent: every screen looks clean and modern at first glance. Nothing cluttered, nothing sitting on top of anything else.**

- **No overlaps.** Decorative art never sits behind text or controls. If it touches text, move it or remove it.
- **Show less on smaller screens.** The laptop can show the full title. The phone shows a one-word name (`data/short-titles.js`, `DW_SHORT`, max 10 characters per word so it never breaks mid-word). Provide both in markup, hide one with CSS, and keep the full text for screen readers.
- **Cards hug their content.** On phone a card is a compact, boxy shape. Do not stretch it to the screen height. Use a two-column grid of short tiles instead of a long list.
- **Use the width you have.** On laptop, cards fill the available width (up to about 1180px) with a small peek of the next one.
- **One look per card set**, and every card should make someone think "that is clean and clear" before they read a word.

**Why:** the path cards were long and tall on phone, the title text was full length, and art dots ran across the lesson rows.

**Check:** phone screenshot: is the card boxy, with no mid-word breaks and no clipped tiles? Laptop screenshot: is anything overlapping?
