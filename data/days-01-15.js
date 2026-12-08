window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  day: 1,
  minutes: 11,
  summary: "Hierarchy is the order in which the eye travels through a screen, and you control it with a small set of visual weights.",
  body: `## Why hierarchy comes first

Every screen makes a silent promise: here is what matters most, here is what matters next, and here is what you can ignore. Visual hierarchy is how a design keeps that promise. When it works, a person lands on a page and within a second or two knows where to look and what to do. When it fails, everything competes, and the person has to read the whole page like a legal document to find the one button they need.

Hierarchy is not decoration added at the end. It is the structure of the interface made visible. If you cannot say which element is most important on a screen, no amount of polish will rescue it.

## The levers of visual weight

Visual weight is how strongly an element pulls attention. Designers have a small toolkit for adjusting it, and almost every hierarchy decision comes down to these levers:

- **Size.** Larger elements read as more important. This is the most reliable lever, which is why page titles are bigger than body text.
- **Contrast.** Elements that differ strongly from their surroundings, whether in lightness, colour or saturation, attract the eye. A dark button on a pale page wins over a pale button on a pale page.
- **Colour.** Saturated, warm or unusual hues draw attention, especially when most of the screen is neutral. A single orange element on a grey page is hard to miss.
- **Weight and style.** Bold type, thick strokes and filled shapes weigh more than light type, hairlines and outlines.
- **Position.** Items near the top-left (in left-to-right languages) are usually met first, and centred items on an otherwise aligned layout stand out.
- **Space.** Generous whitespace around an element isolates it and raises its importance. Crowding lowers it.
- **Depth.** Shadows and layering suggest that an element sits above the rest, which makes it feel more prominent.

No single lever is magic. Good hierarchy usually combines two or three in a restrained way, and leaves the rest of the screen quiet.

## How people actually scan

Eye-tracking studies published by the Nielsen Norman Group describe recurring scanning patterns on web pages, most famously the F-shaped pattern on text-heavy pages: readers move across the top, then down the left side with progressively shorter horizontal sweeps. The lesson is not that you must design to an F. It is that people do not read pages thoroughly. They sample, and they sample the places your hierarchy points them to. Headings, the first words of lines and clearly separated chunks get the most attention.

## A worked example

Imagine a pricing page with three plans. The tempting layout gives each plan identical cards with identical buttons. The result is a flat screen: nothing is recommended, so the person must compare every row of every card.

Now apply hierarchy. Make the recommended plan slightly larger, give it a filled primary button while the others get outline buttons, and add a small label above it. Dim the secondary details to a mid-grey and keep the price in large, bold type. Nothing about the content changed, but the screen now answers a question: which plan should I look at first?

Notice what was done. Size, fill, contrast and a label all pointed in the same direction. And crucially, the other plans were quietened. Hierarchy is as much about turning things down as turning things up.

## The squint test

A simple check borrowed from print designers: blur your design, squint at it, or shrink it to thumbnail size. What still stands out? If the elements that survive are the ones you intended, the hierarchy is working. If a decorative illustration or a bright badge dominates while the headline disappears, you have a mismatch between importance and weight.

## Common mistakes

1. **Everything is emphasised.** Five bold elements, three bright colours and two shadows cancel each other out. If everything shouts, nothing is heard.
2. **Too many levels.** Most screens need three or four distinct levels: primary, secondary, tertiary and supporting. Ten sizes of type is not hierarchy, it is noise.
3. **Weight contradicting meaning.** A promotional banner outweighing the task the person came to do, or a destructive action styled as the primary button.
4. **Relying on one lever.** If hierarchy depends entirely on colour, it disappears for colour-blind users and in greyscale printouts. Pair colour with size or weight.
5. **Ignoring the reading order.** Visual order and the DOM or accessibility order should agree, or keyboard and screen reader users get a different story from everyone else.

## How to apply it

Before opening Figma, write down the one thing a person must do or understand on this screen, then the second thing, then the third. Build the layout so that visual weight descends in that same order. Use a limited set of type sizes and weights, defined once and reused. Then run the squint test and ask a colleague to describe, in five seconds, what the screen is for.`,

  takeaways: [
    "Hierarchy is the visible ranking of importance on a screen.",
    "Size, contrast, colour, weight, position, space and depth are the main levers of visual weight.",
    "Quieting low-priority elements matters as much as boosting high-priority ones.",
    "Use the squint test to check what really stands out.",
    "Never rely on colour alone to create hierarchy."
  ],
  terms: [
    ["Visual weight", "How strongly an element attracts the eye relative to its surroundings."],
    ["Visual hierarchy", "The arrangement of elements so their order of importance is obvious."],
    ["Squint test", "Blurring or shrinking a design to see which elements still dominate."]
  ],
  reflect: "Pick one screen from a product you work on. Write the top three things a person should notice, in order. Blur it or zoom out and list what you actually notice first. Fix one mismatch by reducing emphasis somewhere, not by adding it.",
  links: [
    {label: "Nielsen Norman Group - Visual hierarchy in UX", url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/"},
    {label: "Nielsen Norman Group - F-shaped pattern of reading", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},
    {label: "Interaction Design Foundation - Visual hierarchy", url: "https://www.interaction-design.org/literature/topics/visual-hierarchy"}
  ],
  video: {label: "Search: visual hierarchy UI design", url: "https://www.youtube.com/results?search_query=visual+hierarchy+ui+design"},
  quiz: [
    {q: "What is visual hierarchy?", options: ["The file structure of a design project","A list of brand colours","The visible ranking of what matters most to least on a screen","The order layers appear in Figma"], answer: 2, why: "Visual hierarchy is how a design communicates relative importance so people know where to look first."},
    {q: "Which of these is NOT one of the main levers of visual weight discussed?", options: ["The file format of the asset","Size","Contrast","Whitespace around an element"], answer: 0, why: "Size, contrast and space all change weight; file format has no effect on visual prominence."},
    {q: "A pricing page has three identical cards. What is the best first step to recommend one plan?", options: ["Make every card bolder","Add a different bright colour to every card","Remove all prices","Make the recommended card larger with a filled button and quiet the others"], answer: 3, why: "Combining a few levers on one option while quieting the rest creates a clear focal point."},
    {q: "What does the squint test reveal?", options: ["Whether the code is accessible","Which elements still dominate when detail is blurred","How fast the page loads","Whether fonts are licensed"], answer: 1, why: "Blurring removes detail so only the strongest weight differences remain visible."},
    {q: "Eye-tracking research on text-heavy pages is associated with which scanning pattern?", options: ["Z-shaped spiral","Circular pattern","F-shaped pattern","Random fixation"], answer: 2, why: "Nielsen Norman Group described an F-shaped pattern of attention on text-heavy pages."},
    {q: "Why is relying only on colour to create hierarchy risky?", options: ["Colour is expensive to print","Colour always lowers contrast","Browsers ignore colour for hierarchy","It can disappear for colour-blind users or in greyscale"], answer: 3, why: "Pairing colour with size or weight keeps the hierarchy intact when colour cannot be perceived."},
    {q: "A screen has five bold headings, three bright buttons and heavy shadows. What is the most likely problem?", options: ["Everything is emphasised, so nothing stands out","Too much whitespace","The grid is too wide","The type is too small"], answer: 0, why: "When all elements shout, emphasis cancels out and hierarchy collapses."},
    {q: "Roughly how many distinct hierarchy levels do most screens need?", options: ["One","Ten or more","As many as there are elements","Three or four"], answer: 3, why: "Primary, secondary, tertiary and supporting levels are usually enough; more becomes noise."}
  ]
}
,
{
  day: 2,
  minutes: 12,
  summary: "Readable type is a matter of anatomy, size, spacing and line length, and each can be tuned with a few reliable rules.",
  body: `## Interfaces are mostly text

A great deal of what people do in software is read: labels, menus, error messages, articles, tables. Typography is therefore not a finishing touch but the main material of interface design. If the text is hard to read, the product is hard to use, however attractive the visuals.

This lesson covers the vocabulary of letterforms, then the four decisions that most affect readability: size, line length, line height and alignment.

## Anatomy you should know

Having names for the parts of a letter lets you discuss and diagnose type precisely.

- **Baseline.** The invisible line letters sit on.
- **x-height.** The height of a lowercase x, that is, of most lowercase letters without ascenders or descenders. Fonts with a large x-height tend to look bigger and stay legible at small sizes.
- **Ascender and descender.** Parts of letters that rise above the x-height (as in b, d) or fall below the baseline (as in g, p).
- **Cap height.** The height of capital letters from the baseline.
- **Counter.** The enclosed or partly enclosed space inside letters such as o, e and a. Open counters help legibility.
- **Serif and sans serif.** Serifs are small finishing strokes at the ends of letter stems. Sans serif faces omit them.
- **Weight and width.** How thick the strokes are and how wide the letters run.

Two words are often confused. **Legibility** is how easily individual characters can be told apart, a property of the typeface design. **Readability** is how comfortably a run of text can be read, which depends on size, spacing, line length and contrast as well as the typeface.

## Size

For body text on screens, 16 pixels (or 1rem) is the widely used minimum, and many products go to 17 or 18 for long reading. Apple and Google platform guidelines set their own default sizes and support dynamic type, so respect what the platform gives users. Smaller text is acceptable for captions and legal notes, but it should be the exception, and very small sizes quickly become a barrier for older readers and anyone on a glaring screen.

Always define type in relative units where possible so that people who change their browser or system text size are honoured. Locking text to fixed pixel sizes quietly overrides a setting that some users rely on.

## Line length

Long lines make it hard for the eye to find the start of the next line; very short lines break reading rhythm. A commonly cited comfortable range for body text is roughly 45 to 75 characters per line, with about 66 often treated as ideal in print typography literature. Robert Bringhurst's book The Elements of Typographic Style is a classic source for this guideline.

On the web you can control this with a maximum width on the text container, often expressed in the ch unit. A wide monitor should not produce a 160-character line just because the layout can stretch.

## Line height and spacing

Line height, or leading, is the distance between baselines. Body text generally works best between about 1.4 and 1.6 times the font size. Accessibility guidance in WCAG 1.4.12 specifies that content should still work when users set line spacing to at least 1.5 times the font size, so building with that in mind avoids clipping later.

Headings can use tighter line height, often 1.1 to 1.3, because the lines are short and large. Paragraph spacing should be visibly larger than line spacing so paragraphs read as distinct units.

Letter spacing, or tracking, is best left near default for body text. Slightly loosening tracking on small uppercase labels often helps, while tightening large display headings can look refined. Never track out lowercase body copy to fill space.

## Alignment

Left-aligned text (in left-to-right languages) creates a consistent starting edge, which makes scanning easier. Centred text works for short, symmetrical pieces such as a hero headline but becomes tiring over more than two or three lines. Fully justified text can create uneven gaps, called rivers, unless the browser hyphenates carefully, so it is rarely the right choice in narrow columns.

## Common mistakes

1. **Light grey text on white** because it looks elegant. It often fails contrast requirements, which we examine on day 5.
2. **Using all caps for long strings.** Capitals remove the distinctive word shapes that help us read quickly.
3. **Cramped line height** on body copy, especially with fonts that have a large x-height.
4. **Too many weights and sizes** with no system behind them.
5. **Choosing a decorative typeface for functional text.** Display faces are for headings and brand moments.
6. **Forgetting longer languages.** German, Finnish and others expand text. Labels sized to fit English may break.

## How to apply it

Start with the body text, because it is the largest portion of most products. Set a size of at least 16px, a line height near 1.5, and a maximum width around 65 characters. Then build headings relative to it. Check the result with a real paragraph, not placeholder text, since lorem ipsum hides real word lengths and awkward breaks.

Finally, test at different zoom levels and with larger system text. A typographic system that survives those conditions is one you can trust.`,
  takeaways: [
    "Legibility concerns letterforms; readability concerns the whole text setting.",
    "Body text on screens should be about 16px or larger, in relative units.",
    "Aim for roughly 45 to 75 characters per line.",
    "Line height around 1.4 to 1.6 suits body copy.",
    "Left alignment is the safest default for reading."
  ],
  terms: [
    ["x-height", "The height of lowercase letters without ascenders or descenders; larger x-heights tend to read bigger."],
    ["Leading (line height)", "The vertical distance between consecutive baselines of text."],
    ["Counter", "The enclosed or partly enclosed space inside a letter such as o or e."],
    ["Measure", "The length of a line of text, usually counted in characters."]
  ],
  reflect: "Take a long paragraph from a real product and set it three ways in Figma: 14px with 1.3 line height and a wide column, 16px with 1.5 and 65ch, and 18px with 1.6 and 60ch. Read each for one minute and note which tires you first.",
  links: [
    {label: "Nielsen Norman Group - Legibility, readability and comprehension", url: "https://www.nngroup.com/articles/legibility-readability-comprehension/"},
    {label: "W3C WAI - Understanding Text Spacing (WCAG 1.4.12)", url: "https://www.w3.org/WAI/WCAG21/Understanding/text-spacing.html"},
    {label: "Interaction Design Foundation - Typography", url: "https://www.interaction-design.org/literature/topics/typography"}
  ],
  video: {label: "Search: typography basics for UI designers", url: "https://www.youtube.com/results?search_query=typography+basics+for+ui+designers"},
  quiz: [
    {q: "What does x-height measure?", options: ["The height of capital letters","The height of lowercase letters lacking ascenders or descenders","The width of the widest letter","The space between lines"], answer: 1, why: "x-height is the height of a lowercase x, representing most lowercase letters."},
    {q: "Which statement correctly distinguishes legibility from readability?", options: ["They are synonyms","Readability applies only to print","Legibility is about telling characters apart; readability is about comfort reading text runs","Legibility depends only on line length"], answer: 2, why: "Legibility is a typeface-level property; readability includes size, spacing, measure and contrast."},
    {q: "What is a commonly cited comfortable line length for body text?", options: ["20 to 30 characters","100 to 120 characters","As wide as the screen allows","45 to 75 characters"], answer: 3, why: "Typographic literature, including Bringhurst, cites about 45 to 75 characters, with roughly 66 as an ideal."},
    {q: "A paragraph on a wide monitor runs 150 characters per line. What is the best fix?", options: ["Set a maximum width, for example around 65ch","Increase letter spacing","Switch to all caps","Justify the text"], answer: 0, why: "Constraining the container width keeps the measure comfortable regardless of screen size."},
    {q: "Which line height range generally suits body text?", options: ["0.8 to 1.0","1.4 to 1.6","1.0 to 1.1","2.5 to 3.0"], answer: 1, why: "Roughly 1.4 to 1.6 times the font size gives comfortable body text spacing."},
    {q: "Why define type in relative units such as rem?", options: ["They render faster","They remove the need for line height","They honour users who change their browser or system text size","They are required for serif fonts"], answer: 2, why: "Relative units scale with user preferences; fixed pixels can override them."},
    {q: "A designer sets a long help article in all caps for emphasis. What is the problem?", options: ["Capitals remove distinctive word shapes and slow reading","Capitals are not available in sans serif","It breaks line height","It increases x-height"], answer: 0, why: "Long strings of capitals are harder to read because word shapes become uniform."},
    {q: "WCAG 1.4.12 relates to which of these?", options: ["Colour contrast ratios","Alt text for images","Keyboard focus order","Content continuing to work when users adjust text spacing"], answer: 3, why: "WCAG 1.4.12 Text Spacing requires content to remain usable when line, paragraph, letter and word spacing are increased."}
  ]
}
,
{
  day: 3,
  minutes: 11,
  summary: "A type scale gives you a small set of related sizes, and pairing is about contrast and harmony between just a couple of typefaces.",
  body: `## Why scales exist

If every heading and label gets a size chosen by feel, a product drifts into dozens of slightly different values: 13, 14, 15, 17, 19. The result looks unsettled even when no one can say why. A type scale replaces that with a short, deliberate list of sizes whose steps relate to each other, so that every piece of text has an obvious place.

This idea is old. Printers worked with a traditional set of sizes, and musicians will recognise the logic: a scale is a series of notes chosen to sound good together.

## Building a scale

The most common method is a **modular scale**, where each size is the previous one multiplied by a constant ratio. Start with a base size, usually your body text at 16px, and pick a ratio.

- **1.125 (major second)** gives subtle steps, suited to dense interfaces such as dashboards.
- **1.25 (major third)** is a popular balanced choice for general products.
- **1.333 (perfect fourth)** and **1.5 (perfect fifth)** produce dramatic differences, suited to editorial or marketing pages.

With a base of 16 and a ratio of 1.25, the steps upward are roughly 20, 25, 31, 39 and 49. You then round to sensible values, perhaps 20, 24, 32, 40 and 48. Rounding is fine. The point is consistency, not mathematical purity. Many teams instead use a hand-tuned scale based on a 4px or 8px rhythm, and that works equally well provided the steps are clearly distinguishable.

Tools such as type scale calculators can generate the numbers, but your judgement decides how many steps you actually need. Most products use six to nine styles in total.

## Naming and roles

Name styles by role, not by size: display, headline, title, body, label, caption. Material Design 3 does this with its type scale tokens (display, headline, title, body, label, each with large, medium and small variants), and Apple's Human Interface Guidelines use text styles such as Large Title, Headline and Body. Role-based names let you change the underlying size later without renaming everything, and they help developers choose the right style without guessing.

Each style bundles size, weight, line height and sometimes letter spacing. Defining all four together prevents the common slip of reusing a size with the wrong line height.

## Responsive scales

A scale tuned for desktop may overwhelm a phone. Headings at 48px can consume half a small screen. Common approaches are to reduce the ratio on small viewports, or to use fluid type with CSS functions such as clamp so that sizes interpolate smoothly between a minimum and a maximum. Body text should change little, since it is already near its comfortable range.

## Pairing typefaces

Font pairing is the practice of combining two typefaces, usually one for headings and one for body. The goal is a combination that feels intentional. A few principles make it manageable:

1. **Use few families.** One is often enough. Two is typical. Three is rare and needs a reason.
2. **Create clear contrast.** Pairing two similar but not identical typefaces looks like a mistake. Pair a serif with a sans serif, or a geometric sans with a humanist one, so the difference looks deliberate.
3. **Share underlying qualities.** Similar x-heights, stroke contrast or proportions help two faces sit together comfortably.
4. **Assign roles.** One family leads headings, the other carries body text. Do not swap them randomly.
5. **Use a superfamily.** Many families come with sans and serif siblings or multiple widths designed to coexist, which removes the guesswork.

Single-family designs using only weight and size for contrast are also excellent, and are the default in many design systems because they are simple and perform well.

## Practical considerations

- **Performance.** Every weight and style is a file to download. Limiting weights to the ones you actually use speeds up pages. Variable fonts can pack many weights into one file.
- **Language coverage.** Check that the font supports the scripts and diacritics your audience needs.
- **Licensing.** Confirm you may use the font on the web and in apps before it is baked into a design system.
- **Numerals.** For tables and prices, look for tabular figures so digits align in columns.
- **Rendering.** Test on real devices. A typeface that is crisp on a retina display can look thin on a low-resolution screen.

## Common mistakes

- Choosing sizes that are too close together to read as different levels, such as 15 and 16.
- Using too many weights, so that medium, semibold and bold all appear on one screen.
- Pairing two decorative faces.
- Relying on font choice to create personality while neglecting spacing and hierarchy, which do far more work.
- Mixing scale systems when components from different libraries are combined.

## How to apply it

Choose a base size and a ratio that fits the density of your product. Generate the steps, round them, and give each a role name with its line height. Apply them to three real screens and look for places where you reached for a size outside the scale. Each such moment tells you either that the scale is missing a step or that the design needs simplifying.

When pairing, begin with one family and only add a second when you can state what job it does. Restraint is the surest way to look professional.`,
  takeaways: [
    "A type scale is a small set of related sizes, often built from a ratio.",
    "Name styles by role and bundle size, weight and line height together.",
    "Adjust the scale for small screens, using fluid sizing if helpful.",
    "Pair fonts with clear, deliberate contrast, or use a single family.",
    "Limit weights and families for performance and coherence."
  ],
  terms: [
    ["Modular scale", "A set of sizes where each step is the previous size multiplied by a constant ratio."],
    ["Type style (token)", "A named bundle of size, weight, line height and spacing for a text role."],
    ["Variable font", "A single font file that contains a continuous range of weights, widths or other axes."]
  ],
  reflect: "Audit one product screen and list every distinct font size you find. Then design a scale of no more than eight styles with role names, and map each existing size to its closest step.",
  links: [
    {label: "Material Design 3 - Typography", url: "https://m3.material.io/styles/typography/overview"},
    {label: "Apple HIG - Typography", url: "https://developer.apple.com/design/human-interface-guidelines/typography"},
    {label: "Smashing Magazine", url: "https://www.smashingmagazine.com/"}
  ],
  video: {label: "Search: type scale and font pairing UI", url: "https://www.youtube.com/results?search_query=type+scale+and+font+pairing+ui"},
  quiz: [
    {q: "How is a modular type scale built?", options: ["Each size is the previous multiplied by a constant ratio","By picking sizes at random","By using only even numbers","By copying competitors"], answer: 0, why: "A modular scale multiplies a base size by a fixed ratio to produce related steps."},
    {q: "A dense analytics dashboard most likely suits which ratio?", options: ["1.5","1.125","2.0","3.0"], answer: 1, why: "Small ratios give subtle steps that fit dense interfaces; large ratios suit editorial pages."},
    {q: "Why name type styles by role rather than size?", options: ["Roles are shorter to type","Roles are required by CSS","Sizes can change later without renaming and developers choose the right style","Sizes are not allowed in design tokens"], answer: 2, why: "Role names such as headline or body stay meaningful when underlying values change."},
    {q: "What should a type style bundle together?", options: ["Size, weight, line height and sometimes spacing","Size only","Colour and shadow","Font licence and price"], answer: 0, why: "Bundling prevents mismatches like reusing a size with the wrong line height."},
    {q: "Which pairing is most likely to look like an accident?", options: ["A serif with a sans serif","One family in two weights","A geometric sans with a humanist sans","Two similar but not identical sans serifs"], answer: 3, why: "Near-identical faces create muddy, unintentional-looking contrast."},
    {q: "What does a variable font help with?", options: ["Removing all licensing","Packing many weights into one file","Increasing x-height automatically","Making text translate itself"], answer: 1, why: "Variable fonts contain a range of styles in one file, which can reduce downloads."},
    {q: "Your 48px desktop headline fills half a phone screen. What is a sensible response?", options: ["Keep it and shrink body text","Switch to all caps","Reduce the scale ratio or use fluid sizing on small viewports","Add more weights"], answer: 2, why: "Responsive or fluid scales keep headings proportionate on smaller screens."},
    {q: "Which numeral feature helps prices align in table columns?", options: ["Old-style figures","Ligatures","Tabular figures","Small caps"], answer: 2, why: "Tabular figures give every digit the same width so columns line up."}
  ]
}
,
{
  day: 4,
  minutes: 12,
  summary: "Colour in interfaces works best as a small, structured system with meaning, not as a palette picked by taste alone.",
  body: `## Colour is information first

In an interface, colour does jobs: it signals what is clickable, what is selected, what is wrong, what belongs to the brand and what recedes. Treating colour as pure decoration leads to palettes that look nice in a mood board and fail in a real product with forms, tables and error states.

## The colour wheel, briefly

The traditional colour wheel arranges hues in a circle. It gives us vocabulary for relationships:

- **Complementary.** Colours opposite each other, such as blue and orange, create strong contrast.
- **Analogous.** Neighbouring colours, such as blue, teal and green, feel harmonious and calm.
- **Triadic.** Three evenly spaced hues, vibrant but harder to balance.
- **Monochromatic.** One hue in varied lightness and saturation, cohesive and easy to control.

These schemes are starting points, not laws. In practice, most successful products choose one dominant brand hue, a set of neutrals, and a few functional colours.

## Describing colour: hue, saturation, lightness

Designers think in three dimensions. **Hue** is the position on the wheel, the colour family. **Saturation** is intensity, how vivid versus grey. **Lightness** (or brightness, depending on the model) is how light or dark. The HSL and HSB models expose these directly, which makes it easier to build a ramp than hex codes do.

One caution: these models are not perceptually uniform. Two colours with the same HSL lightness can look quite different in brightness, with yellow looking much lighter than blue. Newer colour spaces such as OKLCH are designed to be closer to human perception and are increasingly used to generate consistent palettes. Even without them, always judge by eye and by measured contrast.

## The anatomy of a UI palette

A practical product palette has layers:

1. **Neutrals.** A ramp of greys, often with a slight tint of the brand hue, used for text, borders and surfaces. This is the majority of any screen.
2. **Primary (brand/action).** The colour for main actions, links and selected states.
3. **Secondary or accent.** Optional supporting hue for highlights and data visualisation.
4. **Semantic colours.** Success (usually green), warning (amber), error (red) and information (blue). These carry conventions that users already understand.

For each hue, create a ramp of perhaps nine to eleven steps from very light to very dark, so you can choose backgrounds, borders, text and hover states consistently. Name them in a way that supports tokens, for example primary-100 to primary-900, and then map roles on top, such as color-action-default.

## The 60-30-10 idea

A rule of thumb from interior design suggests about 60 percent dominant neutral, 30 percent secondary and 10 percent accent. It is a heuristic, not a standard, but it captures a real truth: an accent works because it is rare. If the accent colour covers half the screen, it can no longer signal importance. This connects directly to day 1.

## Meaning and culture

Colour associations are partly learned and vary. Red signals danger in many Western contexts but can signify luck or celebration in others. Do not rely on a single association when designing for a global audience, and never use colour as the only carrier of meaning. An error state needs an icon and a message as well as red, because a notable share of men have some form of red-green colour vision deficiency, and the cue would otherwise be lost.

## Light and dark modes

Dark mode is not an inversion. Pure black backgrounds with pure white text can create harsh contrast and halation for some readers. Most systems use dark greys for surfaces, slightly desaturated accent colours and elevation shown through lighter surfaces rather than shadows. Build palettes with both modes in mind from the start by defining semantic tokens, such as surface and on-surface, rather than hard-coded hex values.

## Common mistakes

- **Too many hues.** A rainbow of competing colours has no hierarchy.
- **Saturated colour everywhere.** Vivid colours fatigue the eye; reserve them for emphasis.
- **Using brand colour for error or success states**, which blurs meaning.
- **Picking colours without testing in context**, on real backgrounds and at real sizes.
- **Ignoring neutrals.** The quality of a product palette is largely the quality of its greys.
- **Colour as the only signal**, which excludes colour-blind users.

## How to apply it

Begin with a single brand hue and generate a ramp. Build a neutral ramp with a subtle tint from the same hue. Add semantic colours tuned to match the saturation and lightness of your brand colour, so they feel like they belong together. Then assign roles: which step is the default button, the hover, the border, the disabled state, the text on top of it.

Finally, view your design in greyscale. If the hierarchy and meaning survive, your colour is supporting the interface instead of carrying it. Day 5 takes this further by examining contrast, which is where colour theory meets accessibility.`,
  takeaways: [
    "Colour in UI is functional: action, status, emphasis and brand.",
    "Describe colour by hue, saturation and lightness, and remember these models are not perceptually uniform.",
    "Build palettes in layers: neutrals, primary, accent and semantic colours.",
    "Accents work because they are rare.",
    "Never use colour as the only signal."
  ],
  terms: [
    ["Hue", "The colour family, such as blue or red, as a position on the colour wheel."],
    ["Saturation", "How vivid or grey a colour appears."],
    ["Semantic colour", "A colour tied to a meaning such as success, warning or error."],
    ["OKLCH", "A colour space designed to be closer to human perception of lightness, chroma and hue."]
  ],
  reflect: "Build a ramp of nine steps for one brand colour and one for neutrals. Mock up a simple form with default, hover, error and disabled states using only those steps, then view it in greyscale.",
  links: [
    {label: "Interaction Design Foundation - Color theory", url: "https://www.interaction-design.org/literature/topics/color-theory"},
    {label: "Material Design 3 - Color system", url: "https://m3.material.io/styles/color/overview"},
    {label: "Apple HIG - Color", url: "https://developer.apple.com/design/human-interface-guidelines/color"}
  ],
  video: {label: "Search: color theory for UI design", url: "https://www.youtube.com/results?search_query=color+theory+for+ui+design"},
  quiz: [
    {q: "Which of these describes analogous colours?", options: ["Neighbouring colours on the wheel","Colours opposite on the wheel","Three evenly spaced hues","Only black and white"], answer: 0, why: "Analogous schemes use adjacent hues and feel harmonious."},
    {q: "What does saturation describe?", options: ["How light or dark a colour is","The colour family","Whether it is warm or cool only","How vivid versus grey a colour is"], answer: 3, why: "Saturation is colour intensity."},
    {q: "Why is HSL lightness an imperfect guide to perceived brightness?", options: ["It only works for greys","It is not perceptually uniform, so yellow looks lighter than blue at equal values","It ignores hue entirely","It was invented for print only"], answer: 1, why: "HSL does not match human perception evenly across hues, which is why spaces like OKLCH exist."},
    {q: "Which is NOT one of the layers of a practical UI palette described?", options: ["Neutrals","Primary","Random gradients","Semantic colours"], answer: 2, why: "The layers are neutrals, primary, optional accent and semantic colours."},
    {q: "Why does the 60-30-10 heuristic work?", options: ["It is a legal standard","It guarantees accessibility","Browsers require it","An accent signals importance because it is rare"], answer: 3, why: "If the accent covers much of the screen it loses its signalling power."},
    {q: "A form marks errors only with a red border. What is the main concern?", options: ["Colour-blind users may miss the cue; add an icon and message","Red is too expensive","Red cannot be used for errors","Borders are deprecated"], answer: 0, why: "Colour should never be the only carrier of meaning."},
    {q: "Which describes good dark mode practice?", options: ["Pure black with pure white text always","Dark grey surfaces and slightly desaturated accents defined via semantic tokens","Invert every colour","Remove all accent colours"], answer: 1, why: "Dark mode needs its own considered palette rather than a mechanical inversion."},
    {q: "What is a good quick test of whether colour is carrying too much of your design?", options: ["Print it in 3D","View it in greyscale","Double the saturation","Add more hues"], answer: 1, why: "If hierarchy and meaning survive greyscale, colour is supporting rather than carrying the design."}
  ]
}
,
{
  day: 5,
  minutes: 12,
  summary: "Contrast ratios turn legibility into something you can measure, and WCAG gives concrete thresholds to design against.",
  body: `## Why contrast is a design requirement

Contrast is the difference in luminance between text or graphics and their background. Low contrast is among the most common accessibility failures found on the web, and it harms far more people than those with a diagnosed disability. Ageing eyes, glare on a phone outdoors, a cheap monitor, a tired reader at midnight: all of these behave like mild low vision. Designing for adequate contrast is designing for real conditions.

## What WCAG measures

The Web Content Accessibility Guidelines, published by the W3C, define a contrast ratio between two colours. It is calculated from the relative luminance of each colour, producing a number from 1:1 (identical colours) up to 21:1 (black on white). You do not need to compute it by hand, because tools do it, but you should know the thresholds.

Under WCAG 2.x:

- **Level AA, normal text:** at least 4.5:1.
- **Level AA, large text:** at least 3:1. Large means at least 24px regular, or about 18.66px bold (18pt and 14pt bold in the spec's terms).
- **Level AA, non-text contrast (WCAG 1.4.11):** at least 3:1 for user interface components and graphical objects needed to understand content, such as input borders, icons and chart elements.
- **Level AAA, normal text:** at least 7:1, and 4.5:1 for large text.

Text that is purely decorative, part of a logo, or belongs to an inactive component is exempt, though disabled states are still worth keeping perceivable.

## Where contrast gets missed

Developers and designers often check the headline and body text, then miss the quieter elements:

- **Placeholder text** in inputs, frequently pale grey.
- **Input borders**, which must reach 3:1 against the surrounding background so people can see where to click.
- **Icons without labels**, which carry meaning on their own.
- **Text over images or gradients**, where contrast varies across the area. Add a scrim, overlay or solid panel behind text.
- **Focus indicators**, which need clear contrast so keyboard users can see where they are.
- **Chart lines and legends**, where adjacent series can be too similar.
- **Hover and selected states**, which can change colour in ways that reduce contrast.

## Beyond the ratio

The WCAG 2 formula is simple and widely adopted, but it has known limitations. It is symmetric, though in reality light text on a dark background can look different from dark on light with the same ratio. It also ignores font weight, size and spatial frequency beyond the large-text threshold. A thin 12px grey that technically scores 4.5:1 can still be a struggle to read, while a bold 20px might be comfortable below the threshold.

Research groups, including work associated with the draft WCAG 3 project and the APCA (Accessible Perceptual Contrast Algorithm), have proposed perceptually driven alternatives that take polarity, size and weight into account. WCAG 3 is still in development, so the legal and practical standard today remains the WCAG 2.x ratio. Use it as your baseline, and use your eyes and real-device testing to go further.

## Colour vision differences

Contrast ratio concerns luminance, so it largely helps people with colour vision deficiency too. But two colours can have the same luminance and still be indistinguishable to someone with red-green deficiency. That is why WCAG 1.4.1 requires that colour not be the only visual means of conveying information. Pair colour with text, icon, pattern or underline. Links within a paragraph, for example, should be distinguishable by something other than hue alone, such as an underline.

## Designing palettes that pass

The best time to meet contrast requirements is when you build the palette, not in the final review:

1. Build tonal ramps where lightness steps are deliberate. A common technique is to ensure that certain step pairs, for example step 700 on step 50, always meet 4.5:1.
2. Document the approved text and background pairings in your design system so designers do not need to guess.
3. Choose a brand colour with enough tonal range. Very light yellows and mid-tone oranges often struggle as text colours; they may work as fills with dark text on top.
4. Test both light and dark themes. Contrast that passes in one often fails in the other.

## Tools

Figma plugins and browser dev tools both show contrast ratios. Chrome DevTools highlights the ratio when you inspect a colour. Dedicated checkers such as WebAIM's contrast checker are quick and reliable. Automated tools catch many failures, but they cannot judge text over images or in states you did not test, so manual review remains necessary.

## Common mistakes

- Trusting the brand colour without checking it as text.
- Treating AA as a ceiling instead of a minimum.
- Forgetting states: disabled, hover, focus, error.
- Using opacity to create lighter text, which silently reduces contrast against changing backgrounds.
- Testing only on a bright, calibrated desktop monitor.

## How to apply it

Take a screen you have designed and measure five things: body text, secondary text, placeholder text, an input border and a primary button label. Adjust anything under threshold by darkening the foreground first rather than lightening the background, then check the screen again on a phone in daylight. Make the passing pairs part of your tokens so the fix lasts.`,
  takeaways: [
    "WCAG AA requires 4.5:1 for normal text and 3:1 for large text.",
    "Non-text elements such as input borders and icons need 3:1.",
    "Check placeholders, focus rings, states and text over images, not only body text.",
    "Do not use colour alone to convey meaning.",
    "Bake passing colour pairs into your palette and tokens."
  ],
  terms: [
    ["Contrast ratio", "A number from 1:1 to 21:1 comparing the relative luminance of two colours."],
    ["Large text (WCAG)", "Text of at least 24px regular or about 18.66px bold, which has a lower contrast requirement."],
    ["Non-text contrast", "The 3:1 requirement for UI components and graphics needed to understand content."]
  ],
  reflect: "Pick a real screen and measure five pairs: body, secondary text, placeholder, input border and primary button label. Record the ratios and fix any that miss AA by changing the palette token, not the single instance.",
  links: [
    {label: "W3C WAI - Understanding Contrast (Minimum) 1.4.3", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html"},
    {label: "W3C WAI - Understanding Non-text Contrast 1.4.11", url: "https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html"},
    {label: "WebAIM - Contrast Checker", url: "https://webaim.org/resources/contrastchecker/"}
  ],
  video: {label: "Search: WCAG color contrast explained", url: "https://www.youtube.com/results?search_query=wcag+color+contrast+explained"},
  quiz: [
    {q: "What contrast ratio does WCAG AA require for normal body text?", options: ["2:1","3:1","4.5:1","21:1"], answer: 2, why: "AA requires at least 4.5:1 for normal-size text."},
    {q: "What is the AA minimum for large text?", options: ["4.5:1","7:1","1.5:1","3:1"], answer: 3, why: "Large text has a lower threshold of 3:1."},
    {q: "Which success criterion sets 3:1 for input borders and icons?", options: ["1.4.11 Non-text Contrast","1.4.1 Use of Colour","1.4.12 Text Spacing","2.4.7 Focus Visible"], answer: 0, why: "1.4.11 requires 3:1 for UI components and graphical objects."},
    {q: "What is the maximum possible contrast ratio?", options: ["10:1","21:1","100:1","There is no maximum"], answer: 1, why: "Black on white yields 21:1, the top of the scale."},
    {q: "Text sits on a photo with varying brightness. What is the sound fix?", options: ["Increase font weight only","Use lighter text","Add a scrim or solid panel behind the text","Reduce opacity"], answer: 2, why: "A scrim or panel creates a predictable background so contrast can be guaranteed."},
    {q: "Why are two same-luminance colours still a problem for some users?", options: ["Red-green deficiency can make them indistinguishable despite equal luminance","Luminance is irrelevant to contrast","They always fail 4.5:1","Browsers hide them"], answer: 0, why: "Hue-only differences can vanish for people with colour vision deficiency, hence WCAG 1.4.1."},
    {q: "Which is a known limitation of the WCAG 2 ratio?", options: ["It cannot compute black and white","It applies only to images","It requires 100:1","It ignores font weight and polarity"], answer: 3, why: "The ratio is simple and symmetric; alternatives like APCA try to account for size, weight and polarity."},
    {q: "Light grey placeholder text in an input measures 2.5:1. What should you do?", options: ["Darken it to meet at least 4.5:1","Leave it, since placeholders are exempt","Make it smaller","Remove the input border"], answer: 0, why: "Placeholder text is real text that people read and should meet the text contrast threshold."}
  ]
}
,
{
  day: 6,
  minutes: 11,
  summary: "Grids and spacing systems replace arbitrary placement with a shared structure that makes layouts coherent and fast to build.",
  body: `## Structure behind the surface

Look at any interface that feels calm and orderly and you will find an invisible structure: elements line up, gaps repeat, and related things sit together. That structure comes from two tools used together, a grid that governs where things go, and a spacing system that governs how far apart they sit.

Grids have a long history in print. Swiss-style designers such as Josef Muller-Brockmann, author of Grid Systems in Graphic Design, argued that a grid brings objectivity and order to a page. On screens the idea survives, adapted to flexible, resizable canvases.

## Anatomy of a layout grid

A column grid has three parts:

- **Columns.** The vertical bands where content is placed. Twelve columns is common on desktop because 12 divides evenly into halves, thirds, quarters and sixths. Mobile layouts often use four, and tablets eight.
- **Gutters.** The gaps between columns, commonly 16 to 32 pixels.
- **Margins.** The space between the outer columns and the edge of the screen or container.

Content spans a whole number of columns. A card might take four of twelve columns, a sidebar three, and the main area nine. Because everything snaps to the same structure, edges align and the page feels deliberate.

## Responsive behaviour

Interfaces must work on screens from small phones to ultra-wide monitors, so grids respond. Typical techniques:

1. **Breakpoints.** At defined widths the column count, gutters or margins change. Choose breakpoints where your content breaks, not simply at popular device sizes.
2. **Fluid columns.** Column widths are percentages, so they stretch with the container.
3. **Max width.** Beyond a certain width the container stops growing and is centred, avoiding overly long lines (see day 2).
4. **Reflow.** Items that sat side by side stack in a single column on narrow screens, in an order that still makes sense.

CSS Grid and Flexbox implement these ideas directly, so aligning your design grid with how developers will build it avoids translation problems.

## Spacing systems

A spacing system is a short, fixed scale of values from which all margins, paddings and gaps are drawn. The most common base is 8 pixels, giving values such as 4, 8, 16, 24, 32, 48 and 64, with 4 used for fine adjustments. Both Material Design and many commercial systems build on 4 or 8 pixel increments.

Why a scale rather than free choice? Three reasons:

- **Consistency.** When the same gap is always 16, the interface develops a rhythm people feel even if they cannot name it.
- **Speed.** Designers and developers do not have to deliberate over each number, and review conversations get shorter.
- **Scalability.** Tokens such as space-2 or space-4 can be changed globally, and components inherit the change.

The 8-point approach is a convention, not a law of nature. Its real benefit is constraint. Some teams prefer a base of 4 for tighter products. Whatever you choose, commit to it.

## Proximity and grouping

Spacing is also how you communicate relationships. Things that are close together read as related, a principle we study on day 7. Use less space inside a group than between groups. A form label should sit closer to its own field than to the previous field. A section heading should sit closer to the content below it than to the section above.

A useful practice is to define spacing by relationship: tight (within a component), medium (between related components) and loose (between sections). Naming them this way makes it obvious which to use.

## White space is not wasted space

Generous space improves comprehension and gives elements room to be noticed. Studies of reading and layout, and everyday experience with dense forms, suggest that adequate spacing helps people scan. At the same time, too much space can separate related content and push important actions below the fold. Aim for deliberate density appropriate to the task: a data-heavy admin tool can be tighter than a consumer onboarding flow.

## Common mistakes

- **Arbitrary values.** Spacing of 13, 17 and 22 pixels on the same screen, which produces visual unrest.
- **Equal spacing everywhere**, which erases grouping.
- **Ignoring the grid** for some elements, leaving edges that almost line up, a near miss that looks like an error.
- **Designing only at one width.** Always check how the grid collapses.
- **Padding that varies per component** with no rationale, so buttons, cards and inputs feel unrelated.
- **Optical alignment ignored.** Sometimes an icon or circular shape needs a nudge to look aligned even when the maths says it is aligned.

## How to apply it

Set up your design file with a column grid matching your breakpoints and a defined spacing scale, ideally stored as variables. Use auto layout so spacing is enforced by the component rather than by manual dragging. Then check each screen with the grid overlay on: every edge should land on a column or a margin. Squint at the result and see whether groups are visible by spacing alone, before any borders or backgrounds are added.

If a layout feels off, look first at alignment and spacing before touching colour or type. Those two fix more problems than almost any other change.`,
  takeaways: [
    "Layout grids consist of columns, gutters and margins.",
    "A 12-column grid divides evenly and is common on desktop.",
    "A spacing scale, such as multiples of 4 or 8 pixels, creates rhythm and speeds up decisions.",
    "Less space within a group than between groups communicates relationships.",
    "Choose breakpoints where content breaks, and test the grid collapsing."
  ],
  terms: [
    ["Gutter", "The gap between adjacent columns in a layout grid."],
    ["Baseline grid", "A vertical rhythm of evenly spaced lines to which text is aligned."],
    ["Breakpoint", "A viewport width at which the layout changes."],
    ["Spacing token", "A named value from a fixed scale used for margins, padding and gaps."]
  ],
  reflect: "Take a messy screen and overlay a 12-column grid. Snap every element to it and replace all gaps with values from a 4/8 scale. Compare before and after side by side.",
  links: [
    {label: "Material Design 3 - Layout", url: "https://m3.material.io/foundations/layout/understanding-layout/overview"},
    {label: "Interaction Design Foundation - Grid systems", url: "https://www.interaction-design.org/literature/topics/grid-systems"},
    {label: "Smashing Magazine", url: "https://www.smashingmagazine.com/"}
  ],
  video: {label: "Search: layout grids and 8pt spacing UI", url: "https://www.youtube.com/results?search_query=layout+grids+and+8pt+spacing+ui"},
  quiz: [
    {q: "Which are the three parts of a column grid?", options: ["Rows, tabs and cards","Columns, gutters and margins","Headers, footers and sidebars","Breakpoints, tokens and ramps"], answer: 1, why: "A column grid is defined by columns, the gutters between them and outer margins."},
    {q: "Why is a 12-column grid popular?", options: ["It is required by CSS","It uses fewer pixels","12 divides evenly into halves, thirds, quarters and sixths","It removes the need for gutters"], answer: 2, why: "12 has many divisors, so layouts can split in many proportions."},
    {q: "What is a baseline grid used for?", options: ["Aligning text to a vertical rhythm","Choosing colours","Setting breakpoints","Naming components"], answer: 0, why: "A baseline grid keeps lines of text on a consistent vertical rhythm."},
    {q: "What is the main benefit of a fixed spacing scale?", options: ["It guarantees accessibility","It makes pages load faster","It replaces the need for a grid","Consistency, speed of decisions and global changeability"], answer: 3, why: "A short scale creates rhythm, reduces deliberation and lets tokens be updated centrally."},
    {q: "In a form, where should a label sit?", options: ["Equally far from the previous and next field","Closer to its own field than to the previous field","Far from every field","Inside the previous field"], answer: 1, why: "Proximity signals relationship, so the label must be closer to the field it belongs to."},
    {q: "Where should breakpoints ideally be chosen?", options: ["At popular device widths only","At multiples of 1000 pixels","Where the content starts to break","Never"], answer: 2, why: "Content-driven breakpoints respond to real layout failures rather than device fashions."},
    {q: "A screen uses gaps of 13, 17 and 22 pixels. What is the likely effect?", options: ["A strong rhythm","Better accessibility","Faster rendering","Visual unrest from arbitrary values"], answer: 3, why: "Arbitrary spacing breaks rhythm and makes the layout feel unsettled."},
    {q: "Which grid type suits dashboards and galleries with rows and columns?", options: ["Modular grid","Single-column grid","Manuscript grid only","No grid"], answer: 0, why: "A modular grid divides space into both rows and columns, giving structure for repeated tiles."}
  ]
}
,
{
  day: 7,
  minutes: 12,
  summary: "Gestalt principles describe how the visual system groups elements, and designers can use them to make structure obvious without extra ink.",
  body: `## Seeing wholes, not parts

In the early twentieth century, German psychologists including Max Wertheimer, Wolfgang Kohler and Kurt Koffka asked why we perceive organised wholes rather than a scatter of separate marks. Their answer, known as Gestalt psychology (Gestalt roughly means form or configuration), was that perception actively organises input according to consistent tendencies. These tendencies are often called the Gestalt principles or laws of grouping.

For interface designers they are enormously practical. They explain why a card feels like a unit, why a list reads as a list, and why a badly spaced form feels confusing. Because grouping happens quickly and without effort, a design that exploits these tendencies communicates structure almost for free.

## The core principles

**Proximity.** Elements close together are perceived as a group. This is the strongest and most useful principle in layout. Place a caption near its image and a label near its field. If you want to separate two groups, increase the gap between them.

**Similarity.** Elements that share colour, shape, size or style are seen as related. Consistent link styling, matching icons for a category, and uniform button treatments all use similarity. It also works as a trap: if two unrelated items look alike, people assume a relationship.

**Common region.** Elements enclosed within a shared boundary, such as a card, a panel or a background tint, are seen as grouped. Irvin Rock and Stephen Palmer described this principle in the 1990s. It can override proximity, which makes it a reliable way to group items placed at equal distances.

**Continuity.** The eye follows smooth paths and prefers to see continuous lines over abrupt changes. Aligned items form an implied line the eye follows, which is why a left-aligned column reads as a coherent list and why carousels hint at continuation by showing a partially cut-off next item.

**Closure.** The mind completes incomplete shapes. A logo made of fragments is still read as a whole; a progress ring with a gap still reads as a circle. Closure allows minimal, light-weight iconography.

**Figure and ground.** We separate a scene into the object of focus and its background. Modal dialogs exploit this by dimming the page behind (the ground) so the dialog (the figure) stands out. Ambiguous figure-ground relationships cause confusion.

**Common fate.** Elements that move together are seen as related. In animation, items that slide in together are read as a set. Staggering them slightly can instead signal sequence.

**Uniform connectedness.** Elements joined by lines or a connecting shape are seen as related, and this tends to be even stronger than proximity or similarity. Timeline connectors and stepper lines use it.

Some lists add **symmetry**, **focal point** and **past experience**, but the principles above carry most of the practical weight in UI work.

## Gestalt in real interfaces

- **A settings page.** Group related toggles under a subheading, with extra space between groups (proximity), and place each group on a subtle surface if the page is long (common region).
- **A data table.** Alternating row tints or thin horizontal rules help the eye follow a row across columns (continuity and common region). Zebra striping helps when rows are wide, though it is not always necessary.
- **Navigation.** Active tab styling relies on similarity, with the selected item differing from its siblings, and on figure-ground, with the active item standing forward.
- **Form layouts.** Labels placed too far from inputs, or equal spacing between all fields, break proximity, and people mis-associate labels with the wrong field.
- **Icon sets.** Mixed line weights and corner radii break similarity and make an icon set feel assembled from different sources.

## Using several cues together

Single cues can be ambiguous. Combine them modestly. A group of three related stats, for example, might be placed close together, share the same typographic style and sit on a common card. Each cue reinforces the others. Where cues conflict, such as items that are near each other but styled differently, people hesitate.

Also consider where cues should compete deliberately. A single item that differs from the others in an otherwise uniform set will stand out, which is the von Restorff or isolation effect and works well for highlighting a recommended option.

## Common mistakes

1. **Spacing that contradicts the logic.** Equal gaps between every element erase grouping.
2. **Borders everywhere.** Boxes around every group clutter the interface. Space or tint often groups more gently.
3. **Accidental similarity.** Styling an informational label like a button invites clicks that go nowhere.
4. **Inconsistent alignment** that breaks continuity lines.
5. **Overlooking responsive reflow.** On narrow screens, items that were grouped by position may become separated, so check that groupings survive.

## How to apply it

Take a cluttered screen and remove all borders and dividers. Then restore the grouping using only spacing and alignment. Add a surface or a divider only where grouping is still unclear. This exercise often yields a lighter design and trains you to see which principle is doing the work in each area.

When a layout feels confusing, ask which relationships the screen is currently implying through proximity, similarity and region, and whether they match the relationships that actually exist in the content.`,
  takeaways: [
    "Gestalt principles describe automatic grouping tendencies in perception.",
    "Proximity, similarity, common region, continuity, closure and figure-ground are the most useful in UI.",
    "Use space and alignment before adding borders.",
    "Reinforce a grouping with several cues, and avoid conflicting ones.",
    "Accidental similarity can imply false relationships."
  ],
  terms: [
    ["Proximity", "Elements near each other are perceived as belonging together."],
    ["Common region", "Elements inside a shared boundary are perceived as a group."],
    ["Figure-ground", "The perceptual separation of a focal object from its background."],
    ["Closure", "The tendency to perceive incomplete shapes as complete."]
  ],
  reflect: "Strip all borders and dividers from a settings or form screen. Rebuild the grouping with spacing and alignment only. Add back at most two boundaries, and note which principle each one supports.",
  links: [
    {label: "Laws of UX - Law of Proximity", url: "https://lawsofux.com/law-of-proximity/"},
    {label: "Laws of UX - Law of Common Region", url: "https://lawsofux.com/law-of-common-region/"},
    {label: "Nielsen Norman Group - Gestalt principles", url: "https://www.nngroup.com/articles/gestalt-proximity/"}
  ],
  video: {label: "Search: gestalt principles in UI design", url: "https://www.youtube.com/results?search_query=gestalt+principles+in+ui+design"},
  quiz: [
    {q: "Which psychologists are associated with founding Gestalt psychology?", options: ["Skinner, Pavlov and Watson","Norman, Nielsen and Krug","Fitts, Hick and Miller","Wertheimer, Kohler and Koffka"], answer: 3, why: "Max Wertheimer, Wolfgang Kohler and Kurt Koffka developed Gestalt psychology."},
    {q: "Which principle says elements close together are seen as a group?", options: ["Closure","Proximity","Continuity","Figure-ground"], answer: 1, why: "Proximity groups items by nearness."},
    {q: "A modal dialog dims the page behind it. Which principle is this using?", options: ["Closure","Common fate","Figure and ground","Similarity"], answer: 2, why: "Dimming the background makes the dialog the clear figure against a receding ground."},
    {q: "A card background groups its contents. Which principle is at work?", options: ["Closure","Symmetry only","Common fate","Common region"], answer: 3, why: "Elements enclosed in a shared boundary are perceived as grouped."},
    {q: "A static information label is styled exactly like a button. What is the risk?", options: ["Similarity implies it is clickable","Closure fails","Proximity increases","Continuity breaks"], answer: 0, why: "Elements that look alike are assumed to behave alike."},
    {q: "A carousel shows a partly cut-off next card. Which principle does this lean on?", options: ["Common region","Continuity","Figure-ground reversal","Uniform colour"], answer: 1, why: "The eye expects a path to continue, so a partial item implies more content."},
    {q: "A form has equal spacing between every label and field. What is the problem?", options: ["It improves grouping","It violates closure","It breaks proximity, so labels may be mis-associated","It increases similarity"], answer: 2, why: "Labels must be closer to their own field than to neighbouring ones."},
    {q: "What is a good way to test which grouping cues you rely on?", options: ["Add more colours","Increase font size","Remove borders and rebuild with spacing and alignment only","Duplicate the screen"], answer: 2, why: "Removing borders reveals whether proximity and alignment alone group the content, and what extra cues are truly needed."}
  ]
}
,
{
  day: 8,
  minutes: 12,
  summary: "Hick's Law and Fitts's Law are two measurable relationships that explain how choice count and target geometry shape speed.",
  body: `## Two laws about speed

Many design rules are matters of taste. These two are different: they describe regularities that were measured in laboratories and have been replicated many times. Hick's Law concerns how long it takes to choose among options. Fitts's Law concerns how long it takes to reach a target with a pointer or finger. Together they inform menus, button placement, forms and mobile layouts.

A word of caution first. Both laws describe time to perform simple, well-practised actions. They do not say that fewer options are always better or that bigger buttons always win. They give you a way to reason about trade-offs.

## Hick's Law

In 1952, British psychologist William Edmund Hick published experiments in which participants pressed a key corresponding to one of several lights. He found that choice reaction time rises with the number of alternatives, but not in a straight line. Ray Hyman reached a similar conclusion in 1953. The relationship is logarithmic: the time to choose grows with the logarithm of the number of equally likely options, often written as T = b log2(n + 1).

The intuition is that people do not scan options one by one. They tend to divide the field into categories and narrow down, so doubling the number of options adds a fixed increment rather than doubling the time.

### What it means for UI

- **Reduce the number of simultaneous choices.** A page with one primary action and a few secondary ones is faster to act on than a page with twelve equally prominent buttons.
- **Chunk and categorise.** Grouping 30 options into five labelled sections lets people narrow in stages. Careful grouping respects the logarithmic nature of choice.
- **Progressive disclosure.** Hide advanced options until needed. Show the common case first.
- **Provide defaults and recommendations.** A highlighted default lowers the effective number of options.
- **Break up complex tasks.** A long form divided into steps reduces the choices visible at any moment.

### Where Hick's Law is misapplied

The law applies to choice reaction time with unfamiliar, equally likely options. It does not mean that a menu with fewer items is always better. Experts who know exactly where an item lives can act quickly even in large menus. Hiding useful functions to reduce choice can force extra clicks and cost more time overall. Also, the law does not cover deliberation about complex decisions such as choosing a mortgage, where comprehension rather than reaction time dominates.

## Fitts's Law

In 1954, American psychologist Paul Fitts studied rapid aimed movements, such as tapping between two targets. He found that movement time depends on the distance to the target and its width. In its common form for HCI, popularised by Scott MacKenzie, it is MT = a + b log2(D / W + 1): time grows as the target gets farther away and shrinks as it gets wider.

### What it means for UI

- **Make important targets larger.** Bigger buttons are faster and more accurate to hit. This is also why platform guidelines specify minimum touch sizes, such as about 44 points on Apple platforms and 48 density-independent pixels in Material Design, and why WCAG 2.2 sets a minimum target size criterion.
- **Shorten distances.** Place related controls near where the pointer or thumb already is. Context menus appearing at the cursor take advantage of this.
- **Use screen edges and corners.** With a mouse, the pointer stops at the screen edge, so targets there are effectively infinitely deep. This is why menu bars fixed to the top edge of a desktop screen are fast to reach.
- **Add space between targets.** Tiny gaps cause errors, especially on touch. Dangerous actions such as delete should not sit next to frequent ones.
- **Mind thumb reach on phones.** On large phones the top corners are hard to reach one-handed, so primary actions often sit at the bottom.

### Where Fitts's Law is misapplied

The law models a straight, ballistic movement to a single target. It does not account for decision time, visual search or the cost of mistakes. A giant button is not good design if it overwhelms the hierarchy or invites accidental taps. Moreover, it applies differently to touch, where finger width and occlusion matter, and to keyboard use, where distance is irrelevant.

## Combining the two

A well-designed screen balances both. Consider a checkout page. Hick suggests minimising simultaneous choices and highlighting the main path; Fitts suggests making the primary button large, in a predictable position near the end of the reading path, and separating it from destructive or secondary actions such as Cancel. Together they point to a single prominent, easily reached call to action.

## Common mistakes

1. Treating Hick's Law as an instruction to delete features.
2. Hiding common actions in overflow menus, adding both distance and a choice.
3. Tiny icon-only targets packed together.
4. Placing a destructive action adjacent to a constructive one with no spacing.
5. Misquoting the laws as the "seven items" or "three clicks" rules, which are different and weaker claims.

## How to apply it

Pick a task you support and count the choices shown at each step, and the size and distance of the controls used. Reduce options by grouping and defaults, enlarge and move key targets, and test with someone using a phone one-handed. Measure time on task before and after if you can.`,
  takeaways: [
    "Hick's Law: choice time grows logarithmically with the number of options.",
    "Fitts's Law: pointing time grows with distance and shrinks with target width.",
    "Group, default and disclose progressively to tame choice.",
    "Make key targets big, near and separated from risky actions.",
    "Neither law means simply fewer features or bigger everything."
  ],
  terms: [
    ["Hick's Law", "Decision time increases logarithmically with the number of equally likely options."],
    ["Fitts's Law", "Movement time to a target depends on its distance and width."],
    ["Progressive disclosure", "Revealing advanced or secondary options only when they are needed."]
  ],
  reflect: "Choose one screen with many actions. Count them, then redesign with one primary, a few secondary actions and the rest in a labelled group. Measure the touch targets and make sure the primary is at least 44 points.",
  links: [
    {label: "Laws of UX - Hick's Law", url: "https://lawsofux.com/hicks-law/"},
    {label: "Laws of UX - Fitts's Law", url: "https://lawsofux.com/fittss-law/"},
    {label: "Nielsen Norman Group - Fitts's Law and its applications in UX", url: "https://www.nngroup.com/articles/fitts-law/"}
  ],
  video: {label: "Search: Hick's law and Fitts's law UX", url: "https://www.youtube.com/results?search_query=hicks+law+and+fitts+law+ux"},
  quiz: [
    {q: "What shape is the relationship in Hick's Law?", options: ["Linear","Exponential","Constant","Logarithmic"], answer: 3, why: "Choice time grows with the logarithm of the number of options."},
    {q: "Who published the key choice reaction experiments in 1952?", options: ["William Edmund Hick","Paul Fitts","George Miller","Donald Norman"], answer: 0, why: "W. E. Hick published the work, with Ray Hyman reaching similar results in 1953."},
    {q: "Fitts's Law says movement time depends on which two factors?", options: ["Colour and size","Distance and target width","Speed and weight","Position and font"], answer: 1, why: "Time rises with distance and falls with larger target width."},
    {q: "Why are targets at the screen edge fast to reach with a mouse?", options: ["They are brighter","Edges are more accessible","The pointer stops at the edge so the target is effectively very deep","Mice move faster there"], answer: 2, why: "The pointer cannot overshoot, giving the target effectively unlimited depth."},
    {q: "Which is a misapplication of Hick's Law?", options: ["Removing useful features and hiding them behind extra clicks","Highlighting a default option","Chunking 30 options into five groups","Splitting a long form into steps"], answer: 0, why: "Hiding useful functions can add clicks and cost more time than a larger but well-organised set."},
    {q: "On a checkout page, how do both laws combine?", options: ["Show every option equally with small buttons","Place Cancel next to Pay and make both equal","Hide the primary action in a menu","Highlight one large primary action, away from destructive ones"], answer: 3, why: "Fewer competing choices (Hick) and a large, reachable primary target (Fitts) work together."},
    {q: "Why do large phones often place primary actions at the bottom?", options: ["Designers prefer symmetry","Top corners are hard to reach one-handed","Bottom text is easier to read","It saves battery"], answer: 1, why: "Thumb reach makes the lower area easiest for one-handed use."},
    {q: "Which statement about Fitts's Law is accurate?", options: ["It models decision time","It describes pointing movement to a single target","It applies equally to keyboard shortcuts","It says bigger is always better design"], answer: 1, why: "The law models aimed movement; it ignores decision time, keyboard use and hierarchy concerns."}
  ]
}
,
{
  day: 9,
  minutes: 12,
  summary: "Working memory is small, so good interfaces manage how much a person must hold in mind at once.",
  body: `## The limited workspace of the mind

When you follow a recipe, compare two prices or remember a verification code long enough to type it, you are using working memory: the system that holds and manipulates information over a short period. Its capacity is limited and its contents fade quickly. Cognitive load is the amount of that limited capacity a task demands. Interfaces that overload it cause errors, abandonment and frustration, even when each individual element looks reasonable.

## Miller's Law and what it really says

In 1956, psychologist George A. Miller published a famous paper titled The Magical Number Seven, Plus or Minus Two. He observed that people could hold roughly seven items in short-term memory, give or take a couple, across a range of tasks. The finding became so popular that it is routinely cited to justify rules like "menus must have no more than seven items."

That use stretches the claim. Miller's point concerned how many chunks we can hold, not how many items a menu may contain. A **chunk** is a meaningful unit: the string F-B-I-C-I-A-I-R-S is hard to recall as nine letters but easy as FBI, CIA, IRS. Later research, notably by Nelson Cowan in 2001, argued that the true limit of working memory for chunks is closer to four. So the practical lesson is not a magic number. It is that people cope by grouping information into meaningful units, and that design should help them do so.

A visible list of options does not need to be held in memory at all, so a long menu is not forbidden by Miller. The law bites when information must be remembered across screens or steps.

## Three kinds of cognitive load

John Sweller, an Australian educational psychologist, developed cognitive load theory in the 1980s and 1990s. It distinguishes:

- **Intrinsic load.** The inherent difficulty of the material or task, such as understanding tax rules.
- **Extraneous load.** Effort caused by how the information is presented, which is waste. Confusing layouts, jargon and distracting animation all add it.
- **Germane load.** Effort devoted to learning and forming useful mental structures. This is productive.

The designer's lever is mainly the extraneous portion. You rarely control how hard the task is, but you control whether the interface adds unnecessary effort on top.

## Techniques for lowering load

1. **Chunking.** Break long strings into groups. Phone numbers, card numbers and codes are formatted in groups of three or four digits for this reason.
2. **Progressive disclosure.** Show only what is needed at each step, and reveal detail on demand.
3. **Recognition over recall.** Let people choose from visible options instead of remembering and typing (explored further on day 13).
4. **Consistent patterns.** Familiar layouts cost less to process than novel ones, because people rely on learned patterns.
5. **Remove the unnecessary.** Every extra element competes for attention. Cut decorative content, duplicate links and redundant copy.
6. **Offload memory to the interface.** Show a running summary at checkout, keep selected filters visible, and carry earlier answers forward instead of asking people to remember them.
7. **Break tasks into steps.** Divide a long form into stages with clear progress, as long as each stage has a coherent purpose.
8. **Use plain language.** Short words and familiar terms reduce the processing needed to understand instructions.
9. **Reduce interruptions.** Modal pop-ups and notifications mid-task force people to hold their place in a task while they deal with something else.

## Examples

- **Verification codes.** Display the code in the notification itself or support autofill, so people do not need to switch apps and remember six digits.
- **Comparison pages.** A table that places options side by side avoids requiring people to hold features of product A in mind while reading product B.
- **Dashboards.** Showing twenty metrics with equal weight overloads attention. Highlight the three that matter, and make the rest findable.
- **Multi-step forms.** A summary of earlier answers on the final review step prevents the need to remember them.

## Load is relative to expertise

An expert's chunks are larger. A chess master sees a board position as a few familiar patterns, while a novice sees pieces. This means the same interface can be light for an expert and heavy for a beginner. Onboarding, defaults and contextual help help novices, while shortcuts and density options serve experts. Because your users vary, test with newcomers as well as power users.

## Common mistakes

- Citing seven plus or minus two as a design rule for menu length.
- Assuming that fewer screens always means less load; a single crowded screen may be harder than two clear ones.
- Splitting a task into so many steps that people lose the thread.
- Requiring people to remember information from a previous screen.
- Adding features and content without removing anything.
- Ignoring stress, distraction or fatigue, all of which reduce effective capacity.

## How to apply it

Walk through a key task and note every point where the user must remember something: a number, an earlier choice, a name for a feature, the location of an action. Replace each with something visible, preselected or automatic. Count the elements competing for attention on the busiest screen, and cut or demote a third of them. Then test with someone unfamiliar with the product and watch where they hesitate.`,
  takeaways: [
    "Working memory is limited; cognitive load is the demand a task places on it.",
    "Miller's seven plus or minus two concerns chunks, and later work suggests about four.",
    "Sweller distinguishes intrinsic, extraneous and germane load; design mostly reduces extraneous load.",
    "Chunk, disclose progressively, show rather than require recall, and remove the unnecessary.",
    "Expertise changes how heavy the same interface feels."
  ],
  terms: [
    ["Working memory", "The limited system that temporarily holds and manipulates information during a task."],
    ["Chunk", "A meaningful unit of information that people group items into to remember them."],
    ["Extraneous load", "Mental effort imposed by poor presentation rather than by the task itself."],
    ["Cognitive load", "The amount of working memory a task requires."]
  ],
  reflect: "Trace a multi-step task such as checkout or onboarding. List every thing a person must remember between steps. Redesign two of them so that the information is carried forward or shown on screen.",
  links: [
    {label: "Laws of UX - Miller's Law", url: "https://lawsofux.com/millers-law/"},
    {label: "Nielsen Norman Group - Minimize cognitive load", url: "https://www.nngroup.com/articles/minimize-cognitive-load/"},
    {label: "Interaction Design Foundation - Cognitive load", url: "https://www.interaction-design.org/literature/topics/cognitive-load"}
  ],
  video: {label: "Search: cognitive load and Miller's law UX", url: "https://www.youtube.com/results?search_query=cognitive+load+and+millers+law+ux"},
  quiz: [
    {q: "Who published The Magical Number Seven, Plus or Minus Two?", options: ["John Sweller","Nelson Cowan","George A. Miller","Jakob Nielsen"], answer: 2, why: "George A. Miller published it in 1956."},
    {q: "What does Miller's finding really concern?", options: ["How many chunks people can hold in short-term memory","The maximum number of menu items","Screen sizes","Colour counts"], answer: 0, why: "It concerns memory capacity measured in chunks, not interface list length."},
    {q: "Nelson Cowan later argued the working memory limit for chunks is closer to what?", options: ["Two","Nine","Fifteen","Four"], answer: 3, why: "Cowan proposed about four chunks."},
    {q: "Which type of cognitive load do designers mainly aim to reduce?", options: ["Intrinsic","Extraneous","Germane","None of them"], answer: 1, why: "Extraneous load is caused by presentation and is the main thing a designer can remove."},
    {q: "Why are card numbers shown in groups of four digits?", options: ["It saves space","Banks require it legally everywhere","Chunking makes them easier to hold and check","It improves contrast"], answer: 2, why: "Grouping digits into chunks reduces memory demand."},
    {q: "A user must remember six digits across two apps to log in. Which improvement best lowers load?", options: ["Make the code longer","Add a timer to the screen","Remove the notification","Show the code in the notification and support autofill"], answer: 3, why: "Offloading memory to the system removes the need to hold the digits."},
    {q: "A dashboard displays twenty equally weighted metrics. What is the best approach?", options: ["Highlight the few that matter and make the rest findable","Keep all equal","Hide all of them","Animate every metric"], answer: 0, why: "Prioritising reduces competing elements and the load on attention."},
    {q: "Why might the same interface be light for an expert and heavy for a novice?", options: ["Experts have bigger screens","Novices read slower only","Interfaces change themselves","Experts have larger chunks from familiar patterns"], answer: 3, why: "Expertise lets people group information into larger meaningful units."}
  ]
}
,
{
  day: 10,
  minutes: 12,
  summary: "People act on the mental models they bring, so designers must align the system's conceptual model with them or deliberately teach a new one.",
  body: `## The model in the head

Before you use any product, you have an idea of how it probably works. Perhaps you assume that a folder contains files, that a shopping cart holds items until you pay, or that a thermostat set to 25 degrees heats the room faster than one set to 20. Those internal explanations are **mental models**. They are simplified, personal and often wrong, but they drive behaviour. People do not act on how a system actually works; they act on how they believe it works.

The idea has deep roots. Scottish psychologist Kenneth Craik suggested in 1943 that the mind builds small-scale models of reality to predict events. In HCI, Donald Norman, in The Design of Everyday Things and the 1983 chapter Some Observations on Mental Models, popularised the term for designers. Philip Johnson-Laird later developed formal theories of how people reason with mental models.

## Three models in play

Norman proposed distinguishing three things:

1. **The design model (or conceptual model).** How the designer or engineer understands the system to work.
2. **The user's model.** What the user believes about how it works, formed from experience, analogies and the visible interface.
3. **The system image.** Everything the user actually sees and touches: the interface, documentation, feedback and behaviour.

The designer cannot talk to the user directly. The only channel is the system image. If the system image does not convey the design model clearly, users form their own model, and it may not match. The gap between the two is the root of many usability problems.

## Where mental models come from

- **Prior products.** People carry expectations from other apps. This is Jakob's Law: users spend most of their time on other sites, so they prefer yours to work the same way.
- **Real-world analogies.** The desktop metaphor, the shopping cart, the trash can. Metaphors give a head start but can mislead when they break down, as when dragging a disk icon to the trash means eject.
- **Direct experience of the product**, including its feedback.
- **Culture, language and domain knowledge.** A nurse and a billing clerk have different models of the word record.

## Real examples of mismatch

- **The save problem.** Many people with computing experience from the early period expect to save explicitly, while newer users of cloud tools assume everything saves automatically. Either model can be wrong in the other environment.
- **Thermostats and valves.** Studies of home heating, such as Willett Kempton's 1986 work, found that many people held a mistaken valve model of thermostats, assuming a higher setting makes the heat flow faster. Their behaviour followed the model, not the machine.
- **Folders versus tags.** People with a physical filing model look for a single place for a file, while a tagging system lets one item live in many categories, which can confuse them at first.
- **Cart versus saved items.** Shoppers may think adding to a cart reserves the product, which is not always true.

## Aligning with the user's model

1. **Research it.** Interviews, card sorts and observation reveal the words and categories people use. Ask people to explain or sketch how they think something works, and listen for where it diverges from reality.
2. **Use their language.** Label things with the vocabulary they use rather than internal jargon.
3. **Make the system visible.** Show what is happening and what will happen: previews, progress, state, undo. Feedback teaches the model.
4. **Use consistent behaviour.** Predictable rules let people infer the rest of the system from a few examples.
5. **Match known patterns** unless you have a strong reason not to. When you innovate, teach the new model with onboarding, examples and good defaults.
6. **Test with real tasks.** Watch where people expect something to happen and it does not.

## Teaching a new model

Sometimes the product is genuinely new and no existing model fits. Then the interface must carry the explanation. Good approaches are a clear metaphor that is honest about its limits, progressive onboarding that introduces a few concepts at a time, and examples or templates that demonstrate how things relate. Avoid a metaphor that over-promises. The famous failure case is a skeuomorphic design that copies a physical object's look without its behaviour.

## Common mistakes

- Designing from the engineer's model, so that screens mirror database tables or internal architecture.
- Assuming that users share your expertise and vocabulary.
- Treating users' wrong models as stupidity rather than evidence the interface communicated poorly.
- Changing established behaviour without warning or explanation.
- Using a metaphor inconsistently.
- Researching only with experienced users.

## How to apply it

Choose a core concept in your product, such as a workspace, a project or an order. Ask five people to draw how they think it works and what happens when they click the main action. Compare the drawings to your own conceptual model, list the mismatches, and decide for each whether to change the interface to match them, or add feedback and onboarding to correct them.`,
  takeaways: [
    "A mental model is a person's internal explanation of how a system works.",
    "Norman distinguishes the design model, the user's model and the system image.",
    "Mismatches between models cause errors; the interface is the only channel to close the gap.",
    "Research users' language and expectations, and use familiar patterns where possible.",
    "When introducing something new, teach the model explicitly."
  ],
  terms: [
    ["Mental model", "A person's internal, simplified explanation of how something works."],
    ["Conceptual model", "The designer's intended explanation of how the system works."],
    ["System image", "Everything the user perceives of the system: interface, feedback and documentation."]
  ],
  reflect: "Ask three colleagues or friends to sketch what happens when they press the main action in your product. Compare their sketches to the real flow and list two mismatches with a proposed interface fix for each.",
  links: [
    {label: "Nielsen Norman Group - Mental models", url: "https://www.nngroup.com/articles/mental-models/"},
    {label: "Laws of UX - Jakob's Law", url: "https://lawsofux.com/jakobs-law/"},
    {label: "Interaction Design Foundation - Mental models", url: "https://www.interaction-design.org/literature/topics/mental-models"}
  ],
  video: {label: "Search: mental models in UX design", url: "https://www.youtube.com/results?search_query=mental+models+in+ux+design"},
  quiz: [
    {q: "What is a mental model?", options: ["A diagram in a design tool","A person's internal explanation of how something works","A database schema","A prototype"], answer: 1, why: "Mental models are simplified internal explanations that guide behaviour."},
    {q: "Which three things does Norman distinguish?", options: ["Persona, journey and blueprint","Colour, type and layout","Design model, user's model and system image","Input, process and output"], answer: 2, why: "The designer's model, the user's model and the system image are the three."},
    {q: "Through what channel does the designer communicate the conceptual model to the user?", options: ["Direct conversation","Marketing emails only","The code repository","The system image"], answer: 3, why: "The interface and its behaviour, the system image, are the only channel."},
    {q: "What does Jakob's Law say?", options: ["Users prefer your site to work like the others they use","Seven items is the limit of memory","Targets should be large","Errors should be hidden"], answer: 0, why: "Users spend most of their time on other products and expect similar behaviour."},
    {q: "What did Kempton's thermostat research illustrate?", options: ["Thermostats are accessible","People act on mistaken models, not on actual machine behaviour","Colour affects heating","Users read manuals closely"], answer: 1, why: "Many held a valve model of thermostats and behaved according to it."},
    {q: "A screen layout mirrors the database tables. What is the likely issue?", options: ["It matches the user's model well","It reduces load","It follows the engineer's model, not the user's","It improves recall"], answer: 2, why: "Designing from internal structure rather than user understanding leads to mismatches."},
    {q: "What is the best first research step to uncover users' mental models?", options: ["Ask them to sketch or explain how they think it works","Run an A/B test on button colour","Count page views","Increase font size"], answer: 0, why: "Sketches and explanations show where expectations diverge from the real system."},
    {q: "When your product introduces a genuinely new concept, what should you do?", options: ["Hope users figure it out","Hide it behind a menu","Copy a competitor exactly","Teach the model with honest metaphors, onboarding and examples"], answer: 3, why: "New models must be explained through the interface since no prior model exists to lean on."}
  ]
}
,
{
  day: 11,
  minutes: 12,
  summary: "Norman's vocabulary of affordances, signifiers and constraints explains why some things are obvious to use and others are not.",
  body: `## Why doors get pushed when they should be pulled

Most of us have walked into a glass door that needed a pull, not a push. Donald Norman, in The Design of Everyday Things (first published in 1988 as The Psychology of Everyday Things), argued that such failures are not the user's fault. They are design failures: the object did not communicate how it should be used. His vocabulary gives designers precise tools for discussing and fixing that communication.

## Affordances

The term comes from the perceptual psychologist James J. Gibson, who used it in his ecological approach to perception (1979) to mean what an environment offers an animal: a chair affords sitting, a handle affords grasping. Importantly, for Gibson an affordance is a relationship between an actor and an object. It exists whether or not anyone perceives it.

Norman borrowed the word, and by his own later admission caused confusion, because many designers used it to mean any visual hint on a screen. In the revised 2013 edition of his book he clarified the distinction.

## Signifiers

**Signifiers** are the perceivable cues that tell people where an action is possible and how to perform it. A flat plate on a door signifies push; a handle signifies pull. On screen, a button's raised or filled shape, an underline on a link, a chevron beside a menu, a drag handle with grip dots, a text cursor, and placeholder text in an input are all signifiers.

Affordances determine what actions are possible, while signifiers communicate where the action should take place. Norman's advice is blunt: a good design needs signifiers more than it needs affordances, because the signifier is what a person actually perceives.

### The flat design problem

When interfaces dropped shadows, gradients and borders in the 2010s, many lost their signifiers. A line of text might be a heading, a label or a tappable link, and nothing tells you which. Researchers at the Nielsen Norman Group ran eye-tracking studies of flat designs and found that users spent more time and effort locating clickable elements when signifiers were weak. The point is not that flat is wrong, but that clarity must be restored by other means: colour, underline, position, shape and consistent convention.

## Constraints

Constraints limit the possible actions and guide people toward the right ones. Norman describes several kinds:

- **Physical constraints.** A USB-A plug fits only one way up, to a degree. On screen, a slider cannot move beyond its track.
- **Cultural constraints.** Shared conventions, such as red meaning stop or the shopping cart icon meaning basket.
- **Semantic constraints.** The meaning of the situation limits sensible options. A date picker for a birthday should not offer future dates.
- **Logical constraints.** Reasoning about the situation narrows options, as when only one screw remains and one hole is empty.

In interfaces, constraint appears as disabled buttons, input masks, pickers instead of free text, and wizards that reveal only valid next steps. Good constraints prevent errors (a topic we explore on day 16) without feeling restrictive.

## Mapping, feedback and discoverability

Norman places signifiers and constraints inside a wider set of principles. **Mapping** is the relationship between controls and their effects. A row of stove knobs laid out in the same arrangement as the burners is well mapped, and a slider that moves up for more is natural. **Feedback** confirms that an action was received. **Discoverability** is whether a person can find out what actions are possible and how to perform them.

## Applying the ideas

Consider a card in a list that can be tapped to open details. Without signifiers it looks like static content. Add a chevron, a subtle hover change, a pointer cursor on desktop and consistent behaviour across all cards, and the possibility of action becomes clear.

## Common mistakes

1. **Using affordance to mean any visual cue.** The precise word is signifier.
2. **Removing visual cues for the sake of minimalism.** Clean should not mean ambiguous.
3. **Relying on hover** for discoverability, which does not exist on touch devices.
4. **False signifiers.** Something that looks clickable but is not, such as underlined text that is only emphasis, or a button-styled label.
5. **Hidden gestures** with no alternative.
6. **Constraints without explanation**, such as a greyed-out option with no reason.
7. **Inconsistency**, where the same signifier means different things on different screens.

## How to apply it

Take a screen and, for each interactive element, ask: what tells a person this can be used, and what tells them how? Then, for every element that is not interactive, ask whether anything suggests it is. Fix false signifiers first, since they actively mislead. Next, add signifiers to important actions that are currently hidden or weakly cued.`,

  takeaways: [
    "Affordances are relationships between actor and object; signifiers are the perceivable cues that reveal them.",
    "On screens, the design question is mostly about signifiers.",
    "Constraints guide and limit actions: physical, cultural, semantic and logical.",
    "Hidden gestures and hover-only cues hurt discoverability.",
    "Avoid false signifiers that look interactive but are not."
  ],
  terms: [
    ["Affordance", "A relationship between an actor and an object describing what actions are possible."],
    ["Signifier", "A perceivable cue that indicates where and how an action can be performed."],
    ["Constraint", "A limit that restricts possible actions to guide correct use."],
    ["Discoverability", "How easily people can find out what actions are available."]
  ],
  reflect: "Run a five-second test: show a screen to a colleague for five seconds and ask them to point to everything tappable. Note every false positive and every missed element and fix one of each.",
  links: [
    {label: "Nielsen Norman Group - Natural mapping, affordances and signifiers", url: "https://www.nngroup.com/articles/natural-mapping/"},
    {label: "Nielsen Norman Group - Flat UI elements attract less attention", url: "https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/"},
    {label: "Interaction Design Foundation - Affordances", url: "https://www.interaction-design.org/literature/topics/affordances"}
  ],
  video: {label: "Search: affordances and signifiers Don Norman", url: "https://www.youtube.com/results?search_query=affordances+and+signifiers+don+norman"},
  quiz: [
    {q: "Who originated the term affordance?", options: ["James J. Gibson","Donald Norman","Jakob Nielsen","Ben Shneiderman"], answer: 0, why: "James J. Gibson introduced it in his ecological approach to perception; Norman borrowed it."},
    {q: "What is a signifier?", options: ["A physical limit on action","A perceivable cue showing where and how to act","A type of animation","A database field"], answer: 1, why: "Signifiers are the perceivable indications of possible action."},
    {q: "A line of underlined text is merely emphasised and not a link. What is it?", options: ["A good constraint","A natural mapping","A false signifier","A semantic affordance"], answer: 2, why: "It signals clickability that does not exist, misleading users."},
    {q: "Which is an example of a semantic constraint?", options: ["A birthday picker that disallows future dates","A slider that stops at its track end","A red stop sign","A USB plug shape"], answer: 0, why: "The meaning of the situation limits what choices make sense."},
    {q: "Why is relying on hover for discoverability problematic?", options: ["Hover animations are slow","Hover is banned by WCAG","It increases contrast","Touch devices have no hover state"], answer: 3, why: "Touch users cannot hover, so cues that appear only on hover are invisible to them."},
    {q: "A swipe-to-delete gesture has no visible cue. What improves it?", options: ["Remove all gestures","Provide a visible alternative or a first-time hint","Make the swipe longer","Hide it more deeply"], answer: 1, why: "Hidden gestures need a discoverable path so people can find and learn them."},
    {q: "A disabled Submit button gives no reason why it is disabled. What is the issue?", options: ["It is a perfect signifier","It improves mapping","It is a constraint without explanation","It exceeds contrast"], answer: 2, why: "People need to know what is missing; a silent constraint blocks them without guidance."},
    {q: "What was a finding of Nielsen Norman Group studies on flat design?", options: ["Flat design improves speed always","Users prefer no colour","Weak signifiers made clickable elements harder to find","Flat design reduces errors"], answer: 2, why: "Eye-tracking showed users spent more effort locating clickable elements when signifiers were weak."}
  ]
}
,
{
  day: 12,
  minutes: 12,
  summary: "Attention is selective and limited, and perception is partly pre-attentive, so designers can direct and respect it.",
  body: `## What attention is, and is not

At any moment a screen offers far more information than a person can process. Attention is the mechanism that selects some of it for deeper processing and filters out the rest. It is limited, selective and easily captured by things that change or stand out. Designers work with it every time they decide what is large, bright, moving or quiet.

Understanding how attention and perception work helps you place important content where it will be seen, and avoid design that quietly makes people miss things.

## Pre-attentive processing

Some visual features are detected rapidly, in a fraction of a second, without conscious scanning. Anne Treisman and colleagues showed in the 1980s that a target differing in a single simple feature, such as colour, orientation, size or motion, "pops out" regardless of how many distractors surround it. This is called pre-attentive processing, and it forms part of Treisman's feature integration theory.

Colin Ware, in Information Visualization: Perception for Design, summarises the features that tend to be pre-attentive: colour (hue and intensity), orientation, size, shape differences, motion, and enclosure, among others. By contrast, finding a target defined by a combination of features usually requires slower serial search.

For UI this means a single red badge among grey icons is spotted almost immediately, whereas a red square among red circles and blue squares takes effort. Use pop-out sparingly and for a purpose, such as flagging the one error in a long form.

## Selective attention and inattentional blindness

We do not see everything in our field of view. The famous experiments by Daniel Simons and Christopher Chabris (1999) asked viewers to count basketball passes in a video; around half failed to notice a person in a gorilla suit walking through the scene. This phenomenon is called **inattentional blindness**: unexpected objects are missed when attention is engaged elsewhere.

**Change blindness** is related. People often fail to notice changes in a scene when the change coincides with a disruption such as a page transition or a flicker. In interfaces this explains why a small confirmation message appearing at the edge of the screen may be missed entirely, and why content that updates without an obvious cue can go unnoticed.

## Banner blindness

## Visual search and scanning

People rarely read in an orderly manner. They scan for the thing they want. Typical patterns include the F-shaped pattern on text-heavy pages and layer-cake scanning where users jump from heading to heading. Eye movements are driven by both bottom-up factors (salience, contrast, motion) and top-down factors (the current goal). A person looking for a price will find it even if it is not the most salient item, while a salient but irrelevant promotion may be skipped.

That interplay matters. Salience alone does not control attention; relevance to the task does. Designers should make task-relevant items easy to find and put task-irrelevant items out of the way.

## Faces, direction and motion

Some stimuli attract attention strongly:

- **Faces and eyes.** People orient to faces, and the direction of a face's gaze can guide attention, as eye-tracking studies of landing pages have shown. A face looking toward the headline or button tends to draw eyes there.
- **Motion.** Movement in peripheral vision is hard to ignore. This is useful for a single, brief cue and harmful when it runs constantly, such as an auto-playing carousel next to text a person is trying to read.
- **Sudden onsets.** New elements appearing capture attention more than ones that were there already.

## Designing with attention in mind

1. **Establish one focal point per view** and let hierarchy do the rest (day 1).
2. **Make feedback noticeable but proportional.** Confirmation should appear near the place the person is already looking. For critical errors, put the message next to the field, not only at the top of the page.
3. **Use motion sparingly** and let people turn it off. Reduced-motion preferences exist for a reason.
4. **Avoid mimicking advertising styles** for important content.
5. **Avoid splitting attention.** Two competing sources of information, such as a video with unsynchronised captions below it, force people to choose.
6. **Respect interruption.** Notifications, modal dialogs and pop-ups that appear mid-task steal attention and can cause people to lose their place.
## Common mistakes

- Placing critical information where people have learned to ignore, like the ad slot.
- Overusing pop-out so that everything flashes.
- Letting messages appear far from the user's point of focus.
- Assuming that if something is on the screen, it has been seen.
- Ignoring that attention shrinks under stress, fatigue and time pressure.

## How to apply it

Run an eye-tracking-free version of a scan test: show a screen for five seconds and ask what people noticed and what they missed. Then review each element that must be noticed and ask whether it is near the user's point of focus, distinct in at least one pre-attentive feature, and not styled like noise. Reduce competing motion and reposition any message that sits far from the action that triggered it.`,
  takeaways: [
    "Attention is limited and selective; relevance to the task matters as much as salience.",
    "A single distinct feature such as colour or motion pops out pre-attentively.",
    "Inattentional blindness and change blindness mean on-screen does not equal seen.",
    "Banner blindness teaches people to skip anything that looks like an ad.",
    "Place feedback near the point of attention and use motion sparingly."
  ],
  terms: [
    ["Pre-attentive processing", "Rapid detection of simple visual features before focused attention."],
    ["Inattentional blindness", "Failing to notice an unexpected object while attention is engaged elsewhere."],
    ["Banner blindness", "The tendency to ignore content that resembles advertising."],
    ["Change blindness", "Failing to notice changes in a scene, particularly when masked by a disruption."]
  ],
  reflect: "Show a screen to three people for five seconds each, then ask what they remember. Compare it to what you wanted them to notice and move or restyle one missed element.",
  links: [
    {label: "Nielsen Norman Group - Banner blindness", url: "https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/"},
    {label: "Nielsen Norman Group - Visual attention articles", url: "https://www.nngroup.com/articles/"},
    {label: "Interaction Design Foundation - Attention", url: "https://www.interaction-design.org/literature/topics/attention"}
  ],
  video: {label: "Search: attention and visual perception UX", url: "https://www.youtube.com/results?search_query=attention+and+visual+perception+ux"},
  quiz: [
    {q: "What is pre-attentive processing?", options: ["Rapid detection of simple features before focused attention","Reading text slowly","Memorising a layout","Ignoring colour"], answer: 0, why: "Features like colour, size and motion are detected within moments without serial search."},
    {q: "Which researcher is associated with feature integration theory?", options: ["Don Norman","Jakob Nielsen","Paul Fitts","Anne Treisman"], answer: 3, why: "Anne Treisman and colleagues developed feature integration theory."},
    {q: "What did the Simons and Chabris gorilla experiment demonstrate?", options: ["Banner blindness","Inattentional blindness","Hick's Law","Closure"], answer: 1, why: "Many viewers counting passes missed an unexpected gorilla."},
    {q: "A thin confirmation message appears at a screen edge and users miss it. Which factors explain it?", options: ["Excess contrast","Fitts's Law only","Inattentional and change blindness","Closure"], answer: 2, why: "Unexpected changes outside the focus of attention are commonly missed."},
    {q: "What is banner blindness?", options: ["Colour blindness on banners","Inability to read large text","Failure to see images","Ignoring content that looks like advertising"], answer: 3, why: "Users learn to skip ad-like areas, even if they contain useful content."},
    {q: "Where should an error message for a form field be placed?", options: ["Next to the field","Only at the top of the page","In the footer","In a separate tab"], answer: 0, why: "Feedback should appear where the person is already looking and acting."},
    {q: "Which motion practice is recommended?", options: ["Constant looping animation near body text","Sparing motion and respecting reduced-motion preferences","Auto-playing carousels everywhere","Flashing every new element"], answer: 1, why: "Motion captures attention strongly so it should be limited and user-controllable."},
    {q: "What drives where people look besides salience?", options: ["The monitor brand","The current task goal","Font licence","The browser version"], answer: 1, why: "Top-down goals strongly influence what people find and attend to."}
  ]
}
,
{
  day: 13,
  minutes: 11,
  summary: "Recognising what is on screen is far easier than recalling it from memory, which is why good interfaces show rather than ask.",
  body: `## Two ways of remembering

Imagine being asked to name the capital of Australia from nothing, versus being asked which of these is the capital: Sydney, Canberra, Melbourne. The second is easier, and the reason is the difference between recall and recognition.

- **Recall** means retrieving information from memory without cues. Filling in a blank is recall.
- **Recognition** means identifying information as familiar when it is presented. Picking from a list is recognition.

Decades of memory research show recognition is generally much easier than recall, because the presented item acts as a cue that triggers the memory. For interface designers, the consequence is a guiding principle: minimise the memory load on the user by making elements, actions and options visible.

## The heuristic

Jakob Nielsen's ten usability heuristics, which we study fully on day 15, include recognition rather than recall: users should not have to remember information from one part of the interface to another. Information required to use the design, such as field labels or menu items, should be visible or easily retrievable when needed.

This sits comfortably beside cognitive load (day 9) and the idea that working memory is small and fragile.

## Why recognition wins

Memory researchers distinguish stages of remembering: encoding, storage and retrieval. Retrieval from nothing is demanding, and it fails more often than we expect, particularly when information was only briefly seen. A visible cue offloads the retrieval to the world. This is also why people who use an interface only occasionally, such as a tax form once a year, must be supported more heavily: they have not built durable memories of how it works.

Another reason is the **forgetting curve** described by Hermann Ebbinghaus in the 1880s, showing that memory for newly learned material decays rapidly without reinforcement. Users returning to a product after a few weeks will have forgotten much of what they learned. Interfaces that depend on recall will punish them.

## Recognition in practice

- **Menus over command lines.** Graphical menus let people see commands; command-line interfaces demand recall of exact syntax. Command lines are powerful for experts, but menus are discoverable for everyone.
- **Search with suggestions.** Autocomplete shows candidates so people can recognise rather than recall the exact name.
- **Recently used and favourites.** Surfacing recent files, contacts or items lets people recognise what they want.
- **Visible state.** Show which filters are applied, which option is selected, and which step you are on.
- **Icons with labels.** An icon alone demands that the person remember or infer its meaning. A label turns recall into recognition.
- **Dropdowns and pickers instead of free text.** Choosing a country from a list avoids spelling problems and format guesses.
- **Examples and format hints.** Show a sample date format instead of leaving users to remember how it is expected.
- **Previews.** Thumbnails of documents and visual history of past actions.
- **Pre-filling and remembering.** Retain addresses, preferences and recent searches, with consent.
- **Breadcrumbs and page titles.** Show where you are, so you need not remember the path you took.

## Where recall still has a role

Recall is not always bad. Passwords are deliberately recall-based for security reasons, although password managers shift the burden to recognition. Expert shortcuts, such as keyboard commands or command palettes, rely on recall, and they reward learning with speed. The best interfaces offer both: a visible path for beginners and shortcuts for experts. A command palette, for instance, combines recall (typing a few letters) with recognition (seeing the matching commands).

Learning is also built on retrieval practice. Educational products intentionally require recall because effortful retrieval strengthens memory, a finding from cognitive psychology often called the testing effect. The design question is whether recall serves the person's goal. In a banking app it does not; in a language-learning app it does.

## Common mistakes

1. **Icon-only navigation** with obscure icons.
2. **Placeholder text as the only label.** The label disappears when typing begins, forcing people to remember what the field was for.
3. **Asking for information already provided**, such as repeating an order number or asking people to re-enter their address.
4. **Hiding options in menus** with no hints that they exist.
5. **Requiring knowledge of exact terms** in search without suggesting alternatives or tolerating typos.
6. **Instructions on one screen needed on another.** A person reading guidance on step one but unable to see it on step three has to remember it.
7. **Forgetting returning users**, who have lost earlier learning.

## How to apply it

Audit a flow and mark each moment that depends on memory: a code to retype, a term to know, a previous choice to remember, an icon to decode. For each, replace the demand with something visible. Add labels, show previous answers, add autocomplete, and keep contextual instructions on screen while they are needed.

Then test with a returning user who has not used the product for a month. Their difficulties will reveal which parts of your design rely on memory you assumed they had.`,
  takeaways: [
    "Recognition is generally easier than recall because the presented item cues memory.",
    "Nielsen's heuristic: minimise memory load by making options and information visible.",
    "Show state, use labels, suggest and pre-fill instead of asking people to remember.",
    "Recall has roles: expert shortcuts, security and deliberate learning.",
    "Returning and occasional users depend most on recognition."
  ],
  terms: [
    ["Recall", "Retrieving information from memory without cues."],
    ["Recognition", "Identifying something as familiar when it is presented."],
    ["Forgetting curve", "Ebbinghaus's description of how memory for new material decays quickly without reinforcement."]
  ],
  reflect: "Audit one flow in your product and list every point that relies on memory. Replace two of them with visible cues such as labels, previous answers or suggestions, and sketch the change.",
  links: [
    {label: "Nielsen Norman Group - Ten usability heuristics", url: "https://www.nngroup.com/articles/ten-usability-heuristics/"},
    {label: "Nielsen Norman Group - Placeholders in form fields are harmful", url: "https://www.nngroup.com/articles/form-design-placeholders/"},
    {label: "Interaction Design Foundation - Recognition vs recall", url: "https://www.interaction-design.org/literature/topics/recognition-vs-recall"}
  ],
  video: {label: "Search: recognition vs recall UX", url: "https://www.youtube.com/results?search_query=recognition+vs+recall+ux"},
  quiz: [
    {q: "Which is an example of recall?", options: ["Choosing from a dropdown","Selecting a recent file from a list","Typing a remembered command with no prompts","Tapping a labelled icon"], answer: 2, why: "Recall requires retrieving information without cues."},
    {q: "Why is recognition easier than recall?", options: ["People have better eyesight","It uses less colour","It is faster to type","The presented item cues the memory"], answer: 3, why: "Cues reduce retrieval effort."},
    {q: "What did Ebbinghaus describe?", options: ["The forgetting curve","Banner blindness","Mapping","The F pattern"], answer: 0, why: "His work showed that memory decays rapidly without reinforcement."},
    {q: "An icon-only toolbar uses unfamiliar symbols. Best improvement?", options: ["Make icons smaller","Add text labels","Change colours","Remove tooltips"], answer: 1, why: "Labels turn recall or guesswork into recognition."},
    {q: "Why is placeholder-only labelling problematic?", options: ["It is too colourful","It raises contrast","It disappears once typing starts so people must remember the field's purpose","It breaks grids"], answer: 2, why: "Persistent labels remain visible, preserving recognition."},
    {q: "Where is deliberately requiring recall justified?", options: ["A language-learning flashcard feature","A banking transfer flow","A checkout page","An error message"], answer: 0, why: "Effortful retrieval strengthens learning, so recall serves the goal in educational products."},
    {q: "How does a command palette balance recall and recognition?", options: ["It requires full memorisation of syntax","It hides all commands","It removes keyboard input","Users type a few letters and recognise matching commands"], answer: 3, why: "Typing is recall, but the matching list lets people recognise the right command."},
    {q: "Which user group most depends on recognition-based design?", options: ["Occasional or returning users","Daily power users","Developers only","Nobody"], answer: 0, why: "Infrequent users have weaker memories of the interface and need visible cues."}
  ]
}
,
{
  day: 14,
  minutes: 12,
  summary: "People respond to how things feel as well as how they work, and attractive design can make products seem easier to use.",
  body: `## Feelings are part of usability

It is tempting to treat emotion as a garnish on a usable product. Research suggests otherwise: affect shapes how people judge, learn and persevere. This lesson covers Donald Norman's emotional design framework and the aesthetic-usability effect, along with the cautions that should accompany them.

## The aesthetic-usability effect

In 1995, Masaaki Kurosu and Kaori Kashimura at Hitachi Design Center reported a study of automated teller machine interfaces. They varied the layouts and asked participants to rate both apparent usability and aesthetic appeal. The two correlated strongly: designs that looked more attractive were rated as easier to use, even though the functionality was the same. Noam Tractinsky later repeated the study in Israel in 1997 with similar results, which suggested that the effect was not specific to Japan, and he reported that the correlation between beauty and perceived usability was strong in his data.

This pattern is called the **aesthetic-usability effect**. People tend to perceive attractive products as more usable. They are also more tolerant of minor problems in beautiful designs. The implication is double-edged.

On the benefit side, good visual design earns goodwill, builds trust and can make users more patient. People form judgments of a site's credibility very quickly, and studies of web credibility, such as those by BJ Fogg and colleagues at Stanford, found visual design to be among the most commonly cited factors in judging a site.

On the risk side, attractive design can mask real usability problems. In usability testing, participants may rate a handsome prototype highly while failing to complete tasks. Beauty can also lead teams to overlook problems when feedback is positive. The effect is about perception, and you should measure performance separately from satisfaction.

## Norman's three levels

In Emotional Design (2004), Donald Norman proposed three levels of processing that shape how we respond to products:

1. **Visceral.** The immediate, automatic reaction to appearance. It is about first impressions: shape, colour, texture, sound. This level is quick and largely pre-reflective.
2. **Behavioural.** How the product works in use: its function, performance and usability. Pleasure here comes from effectiveness and control.
3. **Reflective.** Conscious thought afterwards: meaning, self-image, memory and culture. A product may be treasured because it expresses who you are or recalls a moment.

A product can succeed at one level and fail at another. A gorgeous object that is frustrating to operate delights the visceral level and disappoints the behavioural. A bland, efficient tool can satisfy the behavioural level but leave no emotional trace. Norman's argument is that great products align all three.

He also made a well-known claim, supported by research by Alice Isen on positive affect, that positive emotion broadens thinking and helps creative problem solving, while anxiety narrows focus. His conclusion was that attractive things work better, in part because they put people in a more relaxed and flexible state. Treat this as a hypothesis from the research literature, not a guarantee.

## Delight and the hierarchy of needs

Designers often refer to Aarron Walter's Designing for Emotion (2011), which adapts Maslow's hierarchy to interfaces. The idea is that products must first be functional, then reliable, then usable, and only then pleasurable. Delight on top of a broken foundation does not help. A charming animation does not compensate for a failed payment.

This ordering is a useful prioritisation heuristic, not a proven law. But it captures sound practice: get the basics right first.

## Emotional design in interfaces

- **Microinteractions.** A subtle animation on a successful action or a friendly empty state adds warmth. Dan Saffer's book Microinteractions describes how small moments shape perception.
- **Tone of voice.** Copy that sounds human and calm during errors reduces frustration. Playful copy in a serious moment, like a payment failure or medical result, can feel dismissive.
- **Visual character.** Rounded shapes tend to feel friendly and approachable, while sharp edges can feel precise or severe, though cultural context matters.
- **Reducing negative emotions.** Often the biggest emotional gain comes from removing frustration: faster loading, fewer errors, clear recovery paths. The absence of annoyance is itself a source of positive feeling.
- **Moments that matter.** The peak-end rule, from Daniel Kahneman and colleagues, suggests people judge experiences largely by the peak and the end. Care about the finish of a flow, such as a confirmation, as much as the start.

## Common mistakes

1. Treating beauty as decoration applied at the end.
2. Using attractiveness to excuse poor usability, or relying on subjective ratings alone.
3. Over-delighting: constant animation and jokes that slow experts down.
4. Mismatched tone, such as humour in an error about lost data.
5. Ignoring context. A mood for a meditation app is not right for an emergency service.
## How to apply it

Evaluate your product at each of Norman's levels. What is the first impression, how does it perform, and what does using it say about the person? Choose one moment, such as a successful completion, and design it with care. Then test with tasks, not just opinions, and compare ratings to actual completion rates to see whether beauty is helping or hiding.`,
  takeaways: [
    "The aesthetic-usability effect: attractive designs are perceived as more usable and forgiven more.",
    "Kurosu and Kashimura studied it with ATM interfaces in 1995.",
    "Norman's levels: visceral, behavioural and reflective.",
    "Foundations first: functional, reliable, usable, then pleasurable.",
    "Beauty can mask problems, so measure task performance separately."
  ],
  terms: [
    ["Aesthetic-usability effect", "The tendency to perceive attractive designs as more usable."],
    ["Visceral design", "The immediate, automatic emotional response to appearance."],
    ["Reflective design", "Conscious, later evaluation of meaning, identity and memory."],
    ["Peak-end rule", "People judge an experience largely by its most intense point and its end."]
  ],
  reflect: "Rate one key flow at the visceral, behavioural and reflective levels with a sentence for each. Pick the weakest level and sketch one change. Then identify one place where frustration, not lack of delight, is the main emotional problem.",
  links: [
    {label: "Laws of UX - Aesthetic-Usability Effect", url: "https://lawsofux.com/aesthetic-usability-effect/"},
    {label: "Nielsen Norman Group - Aesthetic-usability effect", url: "https://www.nngroup.com/articles/aesthetic-usability-effect/"},
    {label: "Interaction Design Foundation - Emotional design", url: "https://www.interaction-design.org/literature/topics/emotional-design"}
  ],
  video: {label: "Search: Don Norman emotional design three levels", url: "https://www.youtube.com/results?search_query=don+norman+emotional+design+three+levels"},
  quiz: [
    {q: "What does the aesthetic-usability effect state?", options: ["Usable designs are always attractive","Attractive designs are perceived as more usable","Ugly designs are faster","Colour reduces errors"], answer: 1, why: "People tend to rate attractive products as easier to use."},
    {q: "Which study with ATM interfaces is the classic reference?", options: ["Hick and Hyman, 1952","Simons and Chabris, 1999","Kurosu and Kashimura, 1995","Miller, 1956"], answer: 2, why: "Kurosu and Kashimura found a strong correlation between apparent usability and beauty."},
    {q: "Which are Norman's three levels of emotional design?", options: ["Visceral, behavioural and reflective","Functional, reliable and usable","Colour, type and layout","Awareness, interest and desire"], answer: 0, why: "Emotional Design proposes visceral, behavioural and reflective processing."},
    {q: "A beautiful prototype scores high on satisfaction but participants fail tasks. What is the lesson?", options: ["Beauty guarantees usability","Ignore the failures","Remove all visuals","Attractiveness can mask problems, so measure performance separately"], answer: 3, why: "The effect is perceptual, so behavioural data must be checked independently."},
    {q: "What does the peak-end rule suggest for designers?", options: ["Only the beginning matters","Care about the most intense moment and the ending of a flow","Middle steps are most memorable","Endings can be dull"], answer: 1, why: "People weigh the peak and the end heavily when judging experiences."},
    {q: "In Walter's adaptation of Maslow, which comes before pleasurable?", options: ["Viral","Beautiful","Usable","Playful"], answer: 2, why: "Functional, reliable and usable needs come before pleasure."},
    {q: "A playful joke appears in an error about lost data. What is the issue?", options: ["Contrast too low","Poor grid","Over-constraint","Tone mismatched to context"], answer: 3, why: "Humour in a serious moment feels dismissive."},
    {q: "Which is an ethical concern in emotional design?", options: ["Using affection or guilt to manipulate people into staying","Using rounded corners","Choosing a calm palette","Writing friendly copy"], answer: 0, why: "Emotional techniques can be misused to manipulate behaviour against users' interests."}
  ]
}
,
{
  day: 15,
  minutes: 13,
  summary: "Nielsen's ten heuristics are broad rules of thumb that give you a shared vocabulary for spotting usability problems.",
  body: `## What a heuristic is

A heuristic is a rule of thumb: a broad guideline that usually points the right way but is not a precise specification. In 1990, Jakob Nielsen and Rolf Molich published a method for finding usability problems by having evaluators inspect an interface against a short list of principles. Nielsen refined the list in 1994 through a factor analysis of many problem reports, producing the ten heuristics that remain the most cited in the field. Nielsen Norman Group still publishes them with updated explanations.

## The ten heuristics

**1. Visibility of system status.** The system should always keep users informed about what is going on through appropriate feedback within a reasonable time. Progress bars, upload indicators, selected states and confirmation messages all serve this. Day 17 explores timing.

**2. Match between system and the real world.** Speak the users' language with words, phrases and concepts familiar to them, rather than system-oriented terms. Follow real-world conventions so information appears in a natural and logical order. This links to mental models (day 10).

**3. User control and freedom.** People make mistakes and need a clearly marked emergency exit to leave an unwanted state without extended dialogue. Undo, redo, cancel and back buttons support this. Email apps that allow you to unsend a message within a few seconds are a familiar example.

**4. Consistency and standards.** Users should not have to wonder whether different words, situations or actions mean the same thing. Follow platform and industry conventions (day 18).

**5. Error prevention.** Better than good error messages is a careful design that prevents a problem from occurring. Eliminate error-prone conditions or check for them and offer a confirmation option before the action is committed (day 16).

**6. Recognition rather than recall.** Minimise memory load by making elements, actions and options visible. Instructions for use should be visible or easily retrievable (day 13).

**7. Flexibility and efficiency of use.** Shortcuts, hidden from novices, may speed up the interaction for the expert user so the design can cater to both inexperienced and experienced users. Allow people to tailor frequent actions. Keyboard shortcuts, saved filters, templates and gestures belong here.

**8. Aesthetic and minimalist design.** Interfaces should not contain information that is irrelevant or rarely needed. Every extra unit of information competes with the relevant units and diminishes their relative visibility. This is not a call for sparse design for its own sake, but for a focus on what matters.

**9. Help users recognize, diagnose and recover from errors.** Error messages should be expressed in plain language, without codes, precisely indicate the problem and constructively suggest a solution.

**10. Help and documentation.** It is better if the system needs no extra explanation, but it may be necessary to provide help. Such information should be easy to search, focused on the user's task, list concrete steps and not be too large.

## Heuristics in the wild

Consider an online banking transfer:

- Showing a spinner and then a clear confirmation with a reference number satisfies visibility of system status.
- Labelling a field Payee name instead of Beneficiary identifier supports the match with the real world.
- A cancel link on every step supports user control.
- A review step before the final submission is error prevention.
- An error message reading Account number must have 8 digits, you entered 7 supports diagnosis and recovery, unlike a generic Error 4012.
- A saved payees list is flexibility and efficiency.

## Limits and cautions

1. **They are broad.** Nielsen himself described them as rules of thumb, not specific guidelines. They suggest where to look rather than prove a problem.
2. **They can conflict.** Minimalism may oppose visibility of status; consistency may oppose a better new idea. Judgement is needed.
3. **They do not replace testing.** Heuristic evaluation finds many problems cheaply but also reports false alarms and misses problems that only real users encounter. Nielsen's research found that several evaluators together find far more issues than any single one, which is why multiple reviewers are recommended.
5. **Ratings need severity.** A violation that blocks a purchase is not equal to a cosmetic inconsistency.

## Common mistakes

- Memorising names without being able to apply them.
- Using heuristics to argue opinions rather than to find evidence.
- Treating every violation as equally important.
- Evaluating alone and trusting a single pass.
- Citing a heuristic to resist a justified innovation.
- Ignoring the heuristics as old, while repeatedly reintroducing the problems they describe.

## How to apply it

Choose a product you use regularly and walk through one task slowly. At every screen, ask the ten questions. For each problem you notice, write down what happened, which heuristic it violates and how severe it feels. Ten problems, each with a heuristic label, is a very good first evaluation.`,

  takeaways: [
    "Nielsen's ten heuristics are broad rules of thumb refined in 1994.",
    "They give a shared vocabulary for naming usability problems.",
    "They can conflict and cannot replace testing with real users.",
    "Multiple evaluators find more problems than one.",
    "Always pair a finding with the heuristic violated and a severity."
  ],
  terms: [
    ["Heuristic", "A broad rule of thumb that usually, but not always, guides toward good decisions."],
    ["Heuristic evaluation", "An inspection method in which evaluators judge an interface against a set of principles."],
    ["Severity rating", "An estimate of how serious a usability problem is."]
  ],
  reflect: "Walk through one task in a product you use, evaluating each screen against the ten heuristics. List ten problems, each tagged with a heuristic and a severity from 1 to 4.",
  links: [
    {label: "Nielsen Norman Group - 10 Usability Heuristics for User Interface Design", url: "https://www.nngroup.com/articles/ten-usability-heuristics/"},
    {label: "Nielsen Norman Group - How to conduct a heuristic evaluation", url: "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/"},
    {label: "Interaction Design Foundation - Heuristic evaluation", url: "https://www.interaction-design.org/literature/topics/heuristic-evaluation"}
  ],
  video: {label: "Search: Nielsen 10 usability heuristics explained", url: "https://www.youtube.com/results?search_query=nielsen+10+usability+heuristics+explained"},
  quiz: [
    {q: "In what year did Nielsen refine the ten heuristics from a factor analysis?", options: ["1984","2004","2014","1994"], answer: 3, why: "Nielsen refined the list in 1994, building on his 1990 work with Molich."},
    {q: "Which heuristic does an Undo button most directly support?", options: ["Aesthetic and minimalist design","User control and freedom","Help and documentation","Match with the real world"], answer: 1, why: "Undo gives people an emergency exit from unwanted actions."},
    {q: "A review step before final submission is an example of which heuristic?", options: ["Consistency and standards","Visibility of system status","Error prevention","Help and documentation"], answer: 2, why: "Confirming before commitment prevents errors."},
    {q: "What distinguishes error prevention from error messages (heuristic 9)?", options: ["They are identical","Prevention is only for developers","Messages are always better","Prevention stops problems occurring; messages help diagnose and recover after"], answer: 3, why: "Nielsen says careful design preventing a problem beats a good message."},
    {q: "Which message best satisfies heuristic 9?", options: ["Account number must have 8 digits, you entered 7","Error 4012","Something went wrong","Invalid"], answer: 0, why: "It is plain language, precise and suggests a fix."},
    {q: "Why are multiple evaluators recommended?", options: ["Single evaluators find nearly everything","Several evaluators together find far more problems than one","It is legally required","It removes the need for severity ratings"], answer: 1, why: "Nielsen's research showed individual evaluators miss many problems."},
    {q: "Keyboard shortcuts for experts that do not burden novices relate to which heuristic?", options: ["Recognition rather than recall","Visibility of system status","Flexibility and efficiency of use","Error prevention"], answer: 2, why: "Accelerators serve experts without affecting beginners."},
    {q: "Which is a limitation of heuristics?", options: ["They never find problems","They apply only to print","They can conflict and do not replace user testing","They are patented"], answer: 2, why: "They are broad rules of thumb that need judgement and confirmation with real users."}
  ]
}
);
