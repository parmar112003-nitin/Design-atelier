# Brief: write card lessons (data/cards-*.js)

You are writing the **card version** of existing lessons for Atelier, a 90-day design course app. Each lesson gets 6 to 9 short cards plus one real-life example. The long article already exists in `data/days-XX-YY.js`; the cards are a fast, friendly, visual retelling of the same lesson, not a copy of it.

## Read first
1. `rules/06-content-copy.md` and `rules/10-lesson-content.md` (less text, real-life example, hook first).
2. `data/cards.js` (Days 1 and 2): the exact format and the tone to match.
3. The lesson you are writing, in `data/days-*.js` (its `body`, `takeaways`, `terms`, `reflect`), and its title/track in `data/curriculum.js`.
4. `data/SCHEMA.md`, section "Cards".

## Output
One file per range you are given, for example `data/cards-03-15.js`, in exactly this shape:

```js
// Card lessons, Days X to Y. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
3: { mins: 3, real: {...}, cards: [ ... ] },
4: { ... },
});
```
Key = the lesson's `day` number. Plain JS, double-quoted strings, no trailing commas problems, no template literals needed. Write every day in your range. Do not edit any other file.

## One lesson = this structure (6 to 9 cards)
1. `hook` first: `{ k:'hook', h, p, gain:[3 lines] }`
2. 3 to 4 `idea` cards: `{ k:'idea', h, p, v:{...} }` (every idea card needs a visual `v`)
3. 1 `guess` card (a 2nd is fine): `{ k:'guess', h, right, opts:[...], why }`
4. `{ k:'real' }` (its content comes from the top-level `real`)
5. `{ k:'try', h, p }`
6. `done` last: `{ k:'done', takeaways:[3 lines] }`

Order is up to you but start with hook, end with done, put `real` after the ideas and `try` just before `done`. Typical: hook, idea, idea, guess, idea, real, try, done.

## Word budgets (checked by the validator)
- Card heading `h`: **at most 8 words**. Card sentence `p`: **one short sentence under 20 words** (two very short ones are fine if the total is under 20).
- `gain`: exactly 3 lines, at most 9 words each, starting with a verb ("Spot…", "Choose…", "Avoid…").
- `done.takeaways`: exactly 3 lines, at most 14 words each.
- Guess option `text`: at most 12 words. `why`: at most 26 words.
- `real.h` at most 8 words, `real.p` under 20 words, `real.also` (optional) at most 16 words.
- Plain words, active voice, second person ("you"), no jargon without a quick meaning. No em dashes. Numbers over adjectives.

## Hook
A concrete situation or a question the learner has felt, not a definition. Example: "Why can't you find the button?" Then `gain`: three things they will be able to do.

## Visuals for `idea` cards (`v`), vary them across a lesson
- `{ type:'rank', rows:[{t:'First',w:100},{t:'Next',w:64},{t:'Last',w:34}] }` (2 to 4 rows, w = bar width %, descending)
- `{ type:'chips', items:['Size','Contrast',...] }` (3 to 8 short words, the first three are highlighted)
- `{ type:'tiles', items:[{k:'Size',v:'16px+'},...] }` (2 to 4 tiles: small label k, big value v up to 14 chars; add `on:1` to highlight one)
- `{ type:'steps', items:['Define','Sketch','Test'] }` (3 to 5 short steps, each at most 7 words)
- `{ type:'compare', a:{l:'Avoid',items:['..','..']}, b:{l:'Do this',items:['..','..']} }` (2 to 3 items each, at most 7 words each; `b` is highlighted as the good side)
- `{ type:'stat', big:'4.5:1', label:'Minimum contrast for body text' }` or `{ type:'stat', items:[{big,label},{big,label}] }` (big at most 8 characters; only use numbers that are true and in the lesson)
- `{ type:'pair', a:{l:'All loud',bars:[{h:70},...]}, b:{l:'One loud',bars:[{h:92,on:1},{h:30},...]} }` (5 bars each, h = height %; for before/after contrast)
Pick the visual that **shows** the idea (steps for a process, compare for do/don't, stat for a rule with a number, tiles for 2 to 4 parameters). Do not use the same visual type on every card.

## Guess card (the learner answers before seeing why)
A quick decision they can make from what they just read. 2 or 3 options. Each option is `{ t:'A', text:'short option' }` (text-only, preferred) or uses a built-in mock `{ t:'A', mock:'plansFlat' }` (mocks: plansFlat, plansLead, textTight, textRoomy; use only if it truly fits). `right` is the index of the correct option (vary it: do not always 0 or always 1). `why` explains the answer in one or two short sentences and starts with the letter ("B. ...").
Good guess prompts: "Which button label is clearer?", "Which error message helps?", "Which chart fits this data?", "What do you test first?". Make the wrong options plausible, not silly.

## Real-life example (required, top-level `real`) — the most important part
`real: { h, p, also, v }` where `v` is one of the visuals above (or omit `also`). It must be something the learner **already knows from life**: a well-known product, an everyday object, a place, a routine. It shows the lesson's idea happening for real. Examples: a stop sign (hierarchy), newspaper columns (line length), a restaurant menu, airport signs, a kettle's design (affordances), a lift button panel, a supermarket aisle, a bus timetable, WhatsApp read ticks, a bank's confirmation screen.
**Accuracy rules (strict):**
- Only state things you are sure are true and widely known. No invented statistics, quotes, dates, studies, or company claims. If a number is not in the lesson text and you are not certain, do not use it.
- Do not claim what a named company "intended" or "found". Describe what the learner can observe ("Look at…", "Notice that…").
- Prefer everyday analogies over brand names when unsure. Brand names are fine for plain, observable things (for example "Google's home page", "a boarding pass").
- Do not copy trademarks or logos; visuals are abstract text/number/step visuals.
`real.h` names the example, `real.p` says what to notice and how it shows the idea, `real.also` is an optional second example or a "next time you see one, notice…" nudge.

## Try card
`{ k:'try', h:'Your 10-minute try', p:'...' }` where `p` is the lesson's `reflect` exercise rewritten as one or two very short sentences (under 20 words total), concrete and doable.

## Quality bar
- Every card teaches **one** idea. If a card needs "and" in the heading, split or cut.
- Same facts as the lesson. Do not contradict the article. Keep numbers and rules identical to the article (for example 4.5:1 contrast, 44px targets) only if the article states them.
- Interesting, warm, specific. Avoid textbook phrasing ("It is important to note…").
- Each lesson stands alone: do not assume the previous day's cards.
- Cover the lesson's main takeaways across the idea cards.

## Check before you finish
Run `node data/validate-cards.js` (it loads every `data/cards*.js`). Fix everything it reports for your days. Optionally run it with a range: `node data/validate-cards.js 3-15`. Then reread your real-life examples once more and remove any claim you are not certain is true.
