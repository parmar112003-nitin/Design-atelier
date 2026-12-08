# Brief: 2 inline SVG illustrations per lesson
The learner finds the lessons too text/flowchart heavy. Add ILLUSTRATIONS: concrete pictures of the idea, like a good editorial/textbook figure: annotated mock UI screens, type specimens, colour swatches/contrast pairs, grid overlays, wireframes, journey/persona/sticky-note boards, charts, device frames, before/after pairs, simple diagrams with icons. NOT generic boxes-and-arrows (flowcharts already exist). Each must clearly depict something specific from THAT lesson (read the lesson body in data/days-*.js for your days and the existing diagrams in data/extras-*.js to avoid duplicating them).

Output: ONE file (path given in your task), JSON-style JS:
window.DW_ILLUS = window.DW_ILLUS || {};
Object.assign(window.DW_ILLUS, { "1": [ {"title":"short","caption":"1 sentence: what to notice","after":0,"svg":"<svg ...>...</svg>"}, {second} ], "2": [...] });
Exactly 2 per day. `after` = zero-based index of the lesson's `## ` section after which it appears; the 2 must use different indexes (first one 0 or 1, second later), all < number of `##` headings.

## SVG rules
- One-line string, double quotes inside the SVG must be escaped as \" (or use single quotes inside the SVG: PREFERRED, use single quotes for all SVG attributes).
- Root: <svg viewBox='0 0 640 360' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='...'> (always 640x360; no width/height).
- Max ~7000 characters each. No <script>, <foreignObject>, <image>, <style>, external hrefs, event handlers, filters or gradients with ids (plain shapes, paths, text, <g>, <rect>, <circle>, <line>, <path>, <ellipse>, <polygon>, <polyline>, <tspan>).
- Colours come ONLY from these CSS classes (they follow light/dark theme and the lesson's track colour). Use class='...' on elements:
  fills: k-ink (text colour), k-bg (card surface), k-sunk (subtle gray), k-line (hairline gray), k-acc (orange accent), k-tc (lesson's track colour), k-good (green), k-bad (red), k-white, k-mute (muted gray)
  strokes (fill none): s-ink, s-line, s-acc, s-tc, s-good, s-bad, s-mute   (set stroke-width yourself; use stroke-linecap='round')
  text: t (default), t-m (muted), t-w (white), t-b (bold); set font-size and x/y yourself; text-anchor allowed. Keep text sizes 11-24 (title text up to 30). Short labels only; text must not overflow its shape. Do NOT estimate text widths loosely: keep labels under ~18 characters inside small shapes.
- Exceptions: when the lesson is about colour you may use inline fill='#hex' on swatches only.
- Compose with care: consistent margins (>=24px from the edge), alignment on a 8px grid, rounded corners (rx 8-16), visual hierarchy, 1 focal point, a few annotation callouts (small circle with number or a thin line to a label). Backgrounds: start with <rect width='640' height='360' rx='18' class='k-sunk'/> unless a different base is clearer.
- Be accurate: real proportions for the thing shown (e.g. a 4.5:1 ratio pair must really be a pass, a line length figure with ~65 chars, etc).
- Do NOT mention PhD/doctorate.

## validate before finishing
node /Users/nitin/design-workspace/data/validate-illus.js <your output file> <first day> <last day>
Fix everything reported. Write only your own file; no scratch files. Final reply: one line.
