# Brief: visuals + revision notes for each lesson
The lessons already exist in data/days-*.js (read the files for your days: each has `body` markdown with `## ` sections). You add, per day, (a) 2 diagrams that make the lesson visual and (b) a 1-2 page "notebook" revision sheet. Write ONLY your own output file (given in your task) with the Write tool, JSON-style (double quotes, no template literals, no trailing commas). Do NOT create scratch files anywhere else and do not touch other files (other writers are working in parallel).

Format of your output file:
window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, { "1": { "visuals":[...], "notes":{...} }, "2": {...} });

## visuals (exactly 2 per day, both must faithfully depict ideas in THAT lesson; no invented facts)
Each: {"type":..., "title":"short", "caption":"1 sentence what to notice", "after": N, ...data}
`after` = zero-based index of the `## ` section of the lesson body after which the visual is placed (first `## ` heading = 0). Use two different indexes, spread through the lesson, both < number of `##` headings. Prefer two different types per day. Types and data:
- flow:   "steps":[{"t":"≤4 words","d":"≤12 words"}]  (3-6 steps; a process/sequence)
- cycle:  "steps":[same]  (3-6; an iterative loop)
- compare:"left":{"title":"..","items":["≤8 words",...]}, "right":{...}  (2-5 items each; do vs dont, A vs B)
- matrix: "x":["low label","high label"], "y":["low label","high label"], "cells":[{"t":"..","d":"≤12 words"}x4]  order: top-left, top-right, bottom-left, bottom-right
- layers: "levels":[{"t":"..","d":"≤12 words"}]  (3-6; hierarchy/pyramid, most important first)
- spectrum:"left":"..","right":"..","marks":[{"t":"..","pos":0-100}] (2-5 marks)
- hub:    "center":"..","spokes":[{"t":"..","d":"≤10 words"}] (4-7)
- stats:  "items":[{"v":"big value e.g. 7±2 or 100ms","l":"≤8 words label"}] (2-4; only numbers the lesson itself states)
- ui:     "variant":"button"|"form"|"card"|"nav", "good":"≤10 words", "bad":"≤10 words"  (renders a mock UI good-vs-bad pair; use only where a concrete interface contrast fits the lesson, max once per 10 days)
Keep all text short: labels must fit small boxes.

## notes (what the learner reads to REMEMBER the whole lesson, like handwritten notebook notes; 350-480 words total)
"notes":{
 "oneLiner":"The lesson in one memorable sentence",
 "sections":[{"h":"short heading","items":["terse bullet ≤18 words", ...]}],   // 3-4 sections, 3-5 bullets each; use arrows (→), '=' and short formulas freely; bullets are fragments, not paragraphs
 "mnemonic":{"phrase":"memorable acronym/phrase/analogy","expands":"what it encodes"},  // always include; invent a good one
 "mistakes":["common mistake ≤16 words", ...],   // 3 items
 "recall":[{"q":"cover-and-recall question","a":"short answer"}]   // 4-5 items
}
Notes must be accurate to the lesson, self-contained, and sequenced in the lesson's order so reading them re-triggers the whole article. No mention of PhD/doctorate.

## validate before finishing
node /Users/nitin/design-workspace/data/validate-extras.js <your output file> <first day> <last day>
Fix every reported problem. Final reply: one line.
