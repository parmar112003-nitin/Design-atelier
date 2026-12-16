# Content file schema
Each content file is plain JS (so it works from file:// with no server). Format:

window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  day: 1,                      // must match data/curriculum.js
  minutes: 12,                 // honest reading time
  summary: "One-sentence hook.",
  body: `markdown string`,      // 650-900 words. Supported markdown ONLY: ## / ### headings, paragraphs, - bullet lists, 1. numbered lists, **bold**, *italic*, > blockquote, `code`. No tables, no images, no HTML.
  takeaways: ["3-5 short bullets"],
  terms: [["Term","One-line definition"], ...],   // 2-4 glossary terms introduced today
  reflect: "One practical exercise or reflection prompt (5-10 min, doable with pencil/Figma).",
  links: [{label:"Nielsen Norman Group – ...", url:"https://..."}],   // 2-3 further reading
  video: {label:"Search: ...", url:"https://www.youtube.com/results?search_query=..."},
  quiz: [ {q:"...", options:["A","B","C","D"], answer:0, why:"1-2 sentence explanation"} , ... ] // exactly 8 questions
}
,
{ ...next day... }
);

## Cards (data/cards.js)
Optional per-day card version of a lesson. `window.DW_CARDS[day] = { mins, real, cards }`.
- `real`: `{h, p, also?, mock?}` the real-life example (heading, one sentence, optional extra line, optional mock: `search` or `columns`). Required for every card lesson.
- Card files: `cards.js` (Days 1-2) and `cards-03-15.js` … `cards-76-90.js`, loaded by index.html and cached in sw.js. Writers follow `data/CARDS-BRIEF.md`.
- Visuals `v` (idea cards and `real.v`): `rank`, `chips`, `tiles`, `pair`, `steps`, `compare`, `stat`. `guess` options are `{t, text}` (or a built-in `mock`), 2 or 3 of them.
- `cards`: 6 to 9, first `hook` `{h,p,gain:[3]}`, last `done` `{takeaways:[3]}`, between them `idea` `{h,p,v}` (v: `rank`, `chips`, `tiles`, `pair`), `guess` `{h,opts:[2 {mock,t}],right,why}`, `real` (uses `real` above), `try` `{h,p}`.
- Heading at most 8 words, one sentence under 20. Check with `node data/validate-cards.js`.
