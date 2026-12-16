# 10 · Lesson content

- **Every lesson has a real-life example** the learner can relate to: a product they know, or an everyday thing (a road sign, a newspaper). It shows in the card view as an "In real life" card and in the full article as a panel after the first section. Field: `real` in `data/cards.js`.
- **Open with a hook, not a definition.** A situation or question first, the idea second.
- **Card view:** 6 to 9 cards, one idea each. First card is the hook with "what you will be able to do", last is "done". Heading at most 8 words, one sentence under 20 words (rule 06). At least one "your call" card where the learner answers before seeing why.
- **Only claim what is true.** Real examples name real products or facts the lesson can stand behind. Mocks are labelled as simplified sketches, never copies of a brand's artwork.
- **Run `node data/validate-cards.js`** after editing any `data/cards*.js`, then **`node rules/tools/audit-cards.mjs`** (opens every lesson at 4 screen sizes and fails if any card overflows). Both must pass before a card change is done.
- **Vary the correct answer** on guess cards (not always B).
- **Do not reuse the same real-life example** in more than one lesson unless the lesson is about that example.

## Why

Feedback: the daily lesson felt like a long textbook page and did not make people want to read to the end. Cards, a hook and a relatable example fix that.
