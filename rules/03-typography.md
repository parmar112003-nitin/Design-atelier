# 03 · Typography

- **One scale, kept to it:** 12, 13, 14, 16, 18, 20, 24, 32, 40, 56. Headings use `clamp()` so they shrink on phones.
- **Phone heading sizes:** page title 28 to 34px, section title 20 to 24px. A heading must fit in at most three lines at 390px wide.
- **Body text:** 16px minimum on phone (15px only for secondary, 12px only for captions and labels). Never below 12px.
- **Line length:** 45 to 75 characters. Use `max-width: 65ch` on paragraphs.
- **Line height:** 1.5 to 1.6 for body, 1.05 to 1.2 for large headings.
- **Weight and size make hierarchy.** At most 3 sizes and 2 weights on one screen.
- **Headings:** `text-wrap: balance`. Never let a heading be clipped, overlap an image, or hide behind a bar.
- **No all-caps for sentences.** All-caps with letter spacing is for short labels only (a few words).
- **Numbers that line up** use `font-variant-numeric: tabular-nums`.
- **Fallback fonts** are always declared. The page must be readable before a web font loads.
- **Left-align** body text. Do not justify.

**Check:** read the phone screenshot at actual size. Can you read every line without zooming?
