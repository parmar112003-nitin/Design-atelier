// Card-mode lessons (prototype: Days 1 and 2). A lesson with an entry here opens as swipeable cards;
// every other lesson keeps the long article. `real` is the real-life example and also shows in the full article.
// Schema and word budgets: see SCHEMA.md ("Cards") and data/validate-cards.js.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
1: {
  mins: 3,
  real: { h: "Google's home page", p: "One search box and one button carry the weight. Everything else is small and grey.", also: "A stop sign works the same way: big, red, one job.", mock: 'search' },
  cards: [
    { k: 'hook', h: "Why can't you find the button?", p: "Some screens make you hunt. Good ones show you where to look.",
      gain: ["Spot what matters most on a screen", "Turn attention up or down", "Check it with a squint"] },
    { k: 'idea', h: "Every screen ranks its content", p: "Hierarchy shows what matters first, what is next, and what to ignore.",
      v: { type: 'rank', rows: [{ t: 'First', w: 100 }, { t: 'Next', w: 64 }, { t: 'Ignore for now', w: 34 }] } },
    { k: 'idea', h: "Seven levers add visual weight", p: "Use two or three together. Never all at once.",
      v: { type: 'chips', items: ['Size', 'Contrast', 'Colour', 'Weight', 'Position', 'Space', 'Depth'] } },
    { k: 'guess', h: "Which layout tells you where to look?", right: 1,
      opts: [{ mock: 'plansFlat', t: 'A' }, { mock: 'plansLead', t: 'B' }],
      why: "Layout B. Same content, but size, fill and a label all point at one plan." },
    { k: 'idea', h: "Turn things down too", p: "If everything shouts, nothing is heard. Quiet the rest so one thing wins.",
      v: { type: 'pair', a: { l: 'All loud', bars: [{ h: 70 }, { h: 70 }, { h: 70 }, { h: 70 }, { h: 70 }] }, b: { l: 'One loud', bars: [{ h: 92, on: 1 }, { h: 30 }, { h: 30 }, { h: 30 }, { h: 30 }] } } },
    { k: 'real' },
    { k: 'try', h: "Your 10-minute try", p: "Pick one screen. List what you notice first, then quiet one thing." },
    { k: 'done', takeaways: ["Hierarchy ranks what matters first.", "Size, contrast, colour and space add weight.", "Quiet the rest, then squint to test."] }
  ]
},
2: {
  mins: 3,
  real: { h: "Newspapers use narrow columns", p: "Short lines keep your eye close to the start of the next line. Books do the same.", also: "Next time you read a paperback, notice the wide margins.", mock: 'columns' },
  cards: [
    { k: 'hook', h: "Why does this paragraph tire you out?", p: "Small type, long lines and tight spacing make reading hard work.",
      gain: ["Tell legible from readable", "Set size, line length and spacing", "Pick a safe alignment"] },
    { k: 'idea', h: "Legible is not the same as readable", p: "Legible: you can tell letters apart. Readable: you can finish a paragraph comfortably.",
      v: { type: 'tiles', items: [{ k: 'Legibility', v: 'Letters' }, { k: 'Readability', v: 'Paragraphs' }] } },
    { k: 'idea', h: "Four settings do most of the work", p: "Get these right and most text just works.",
      v: { type: 'tiles', items: [{ k: 'Size', v: '16px+' }, { k: 'Line length', v: '45 to 75' }, { k: 'Line height', v: '1.4 to 1.6' }, { k: 'Alignment', v: 'Left' }] } },
    { k: 'guess', h: "Which paragraph is easier to read?", right: 0,
      opts: [{ mock: 'textRoomy', t: 'A' }, { mock: 'textTight', t: 'B' }],
      why: "Paragraph A. Larger type and roomier lines help the eye find the next line." },
    { k: 'idea', h: "Long lines lose the reader", p: "Past about 75 characters, the eye struggles to find the next line.",
      v: { type: 'tiles', items: [{ k: 'Too short', v: 'Under 45' }, { k: 'Comfortable', v: '45 to 75', on: 1 }, { k: 'Too long', v: 'Over 75' }] } },
    { k: 'real' },
    { k: 'try', h: "Your 10-minute try", p: "Set one paragraph three ways. Read each for a minute. Note which tires you first." },
    { k: 'done', takeaways: ["Legibility is letters; readability is the whole text.", "Body text: 16px or more, 45 to 75 characters a line.", "Line height 1.4 to 1.6, left-aligned."] }
  ]
}
});
