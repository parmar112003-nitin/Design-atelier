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
