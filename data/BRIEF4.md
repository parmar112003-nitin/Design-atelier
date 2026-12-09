# Brief: ~1-minute narrated overview script per lesson
We are adding an in-app "1-minute overview" player. It reads your script aloud with the device's text-to-speech while showing scene visuals (the lesson's own illustrations and diagrams, or short key points). For each of your days write ONE overview.

Read the lesson (data/days-*.js), its diagrams (data/extras-*.js -> visuals, index 0 and 1) and illustrations (data/illus-*.js -> two per day, index 0 and 1) for your days.

Output: ONE file (path given), JSON-style JS:
window.DW_OVERVIEW = window.DW_OVERVIEW || {};
Object.assign(window.DW_OVERVIEW, { "1": { "scenes": [ {"say":"...","show":{...}}, ... ] }, "2": {...} });

## Scenes: 6 or 7 per day, in this order of purpose
1. HOOK (show {"t":"title"}): one or two sentences that make the learner care (a concrete problem). 
2-5. CORE: the key ideas in the lesson's own order. Each scene shows ONE of:
   {"t":"illus","i":0} or {"t":"illus","i":1}   (the lesson's illustrations; refer to what is pictured)
   {"t":"fig","i":0} or {"t":"fig","i":1}        (the lesson's diagrams, same order as extras visuals)
   {"t":"points","h":"short heading","items":["≤7 words","≤7 words","≤7 words"]}   (2-4 items; they appear one by one while the voice speaks)
   {"t":"quote","text":"one memorable line, ≤14 words"}
   Use at least one illus and one fig/points. Do not use the same illus/fig index twice.
6. MISTAKE or MYTH: one common mistake and the fix (show points or quote).
7. RECAP (show {"t":"recap"}): the single sentence to remember plus one thing to try today.

## Narration style ("say")
- 12-32 words per scene; total 110-190 words (about 60-75 seconds spoken).
- Spoken, warm, plain English, second person. Short sentences. It is read by a text-to-speech voice, so:
  write numbers the way you'd say them where ambiguous ("one point two five", "sixteen pixels", "four point five to one"), spell out abbreviations on first use or avoid them (say "versus" not "vs", "for example" not "e.g."), no symbols like → × ≥ ~ / or markdown, no parentheses, no lists, no emoji.
- Accurate to the lesson; no invented studies or statistics. No mention of PhD/doctorate.
- Say what the visual shows when you show it ("Here you can see...").

## validate before finishing
node /Users/nitin/design-workspace/data/validate-overview.js <your output file> <first day> <last day>
Fix everything reported. Write only your own file; no scratch files elsewhere. Final reply: one line.
