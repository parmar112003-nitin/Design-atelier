window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  day: 46,
  minutes: 5,
  summary: "Atomic design gives you a vocabulary for building interfaces from small, reusable parts, and a warning about where the metaphor stops being useful.",
  body: `## Why composition matters

Every interface you have ever shipped is a composition: small things assembled into bigger things. The question is whether you assembled them on purpose. Teams that compose deliberately get consistency, faster delivery and cheaper change. Teams that compose by accident get forty slightly different cards and a button that is blue in six places.

In 2013 Brad Frost, building on conversations with Dan Mall, Ian Frost and others, described a mental model he called **atomic design**. He borrowed the vocabulary of chemistry because it expresses something true: complex things are made of simpler things, and you can reason at each level.

## The five levels

- **Atoms** are the smallest functional UI elements: a label, an input, a button, an icon, a colour, a type style. On their own they do little, but they define the raw material.
- **Molecules** are small groups of atoms that work as a unit. A label plus an input plus a hint line is a form field. A search input plus a submit button is a search box.
- **Organisms** are relatively complex, distinct sections made of molecules and atoms: a site header with logo, navigation and search, or a product grid with filters.
- **Templates** place organisms into a page-level layout and show the content structure without real content. They are skeletons.
- **Pages** are templates filled with real, representative content. This is where you test whether the system survives reality: a name that is 60 characters long, a product with no image, a price with five digits.

Frost was explicit that this is a mental model, not a strict hierarchy you must file components under. People spend unproductive hours arguing whether something is a molecule or an organism. The point is the habit of thinking in parts and wholes, not the taxonomy.

## Composition over configuration

A practical lesson that follows from atomic thinking is the tension between **composition** and **configuration**. A configurable component exposes many options: a card with props for image, badge, subtitle, footer, two buttons and a menu. It starts convenient and ends as a tangle of conditionals. A composable component gives you a frame with slots, and you place smaller components inside. A card becomes a container with optional media, header, body and actions regions that you fill with existing parts.

Composition keeps each part simple and lets teams build layouts nobody predicted. Configuration keeps usage tight and consistent but becomes brittle. A good rule: configure small things (a button's size and variant), compose large things (a card's contents).

## Seeing it in a real interface

Take an e-commerce product tile. Atoms: image, product name text style, price style, rating star icon, a button. Molecule: a rating (stars plus count). Organism: the product tile itself, and above it the product grid with a sort control. Template: the category page with header, filters, grid and footer. Page: the Running Shoes category with real products and a sale banner.

Now imagine the brand changes its corner radius. If the radius lives in the atoms, a single change ripples upward through everything. That is the payoff of the model: change at the lowest sensible level and let composition carry it up.

## Common mistakes

1. **Over-atomising.** Not every div needs to be a component. Extracting something used once creates maintenance cost with no reuse benefit.
2. **Premature abstraction.** Building a general component after seeing a pattern once. Many teams follow a rule of thumb: wait until you have seen it about three times, then abstract.
3. **Ignoring the top levels.** Teams polish atoms and molecules but never test templates and pages, then discover the system fails with real content.
4. **Treating the taxonomy as the goal.** Folder structures named atoms, molecules and organisms can help, but if people cannot find a component because they must guess its level, the structure is hurting.
5. **Components that know too much.** A molecule that fetches its own data or hard-codes copy cannot be reused. Keep content and behaviour injectable.

## Designing for composition in Figma

Name layers and components by function, not appearance. Use auto layout so parts reflow when content changes. Use nested component instances so a change to the button propagates into every molecule that uses it. Use slots or swappable instances for flexible regions. Build your pages from templates, not from scratch, so the system is exercised constantly.

## How to apply it

Audit one screen. Circle every repeated element and ask at what level it belongs. Find the pieces that are nearly the same but different by accident, such as two input heights or three greys, and reconcile them. Then identify one region that would benefit from a slot-based container instead of a configuration-heavy one.

Atomic design will not design your system for you. What it gives you is a shared language, so that when you say "this is an organism built from existing molecules" an engineer, a designer and a product manager picture the same thing. Shared language is most of what a design system is.`,
  takeaways: ["Atomic design is a mental model: atoms, molecules, organisms, templates, pages.","Change at the lowest sensible level and let composition carry it upward.","Configure small components, compose large ones with slots.","Test with templates and pages using real content, not only polished atoms.","Do not abstract after seeing a pattern once, and do not argue endlessly about levels."],
  terms: [["Atomic design","Brad Frost's model for building interfaces from atoms, molecules, organisms, templates and pages."],["Composition","Building larger components by combining smaller ones, often via slots, rather than adding options."],["Slot","A defined region in a component where other components can be placed."]],
  reflect: "Pick one screen of a product you know. List its atoms, molecules and organisms on paper. Mark any near-duplicates that should be one component.",
  links: [{"label":"Atomic Design by Brad Frost (free online book)","url":"https://atomicdesign.bradfrost.com/"},{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: atomic design Brad Frost explained","url":"https://www.youtube.com/results?search_query=atomic+design+brad+frost+explained"},
  quiz: [{"q":"Which list gives the atomic design levels in the correct order, smallest to largest?","options":["Atoms, organisms, molecules, templates, pages","Molecules, atoms, templates, organisms, pages","Atoms, molecules, organisms, templates, pages","Atoms, molecules, templates, organisms, pages"],"answer":2,"why":"The levels are atoms, molecules, organisms, templates and pages."},{"q":"A label, an input and a hint line combined into one unit is best described as a:","options":["Molecule","Atom","Template","Page"],"answer":0,"why":"A group of atoms functioning together is a molecule."},{"q":"What is the main purpose of the pages level?","options":["To test the system with real, representative content","To define colours and type","To group icons","To replace templates"],"answer":0,"why":"Pages fill templates with real content and reveal where the system breaks."},{"q":"Frost describes atomic design as:","options":["A strict hierarchy every component must obey","A coding framework","A mental model for thinking in parts and wholes","A replacement for user research"],"answer":2,"why":"It is a mental model, not a rigid taxonomy."},{"q":"Your card component has ten props and many conditionals. What does the lesson suggest?","options":["Add more props","Delete the card","Move toward a composable container with slots","Duplicate it per team"],"answer":2,"why":"Large components are better composed from smaller parts than configured with many options."},{"q":"You have seen a layout pattern once. What is the sensible move?","options":["Wait until you have seen it a few times before abstracting","Build a fully general component now","Never abstract","Create an atom for it"],"answer":0,"why":"Premature abstraction creates maintenance cost; waiting for repeated use is a common rule of thumb."},{"q":"The brand changes its corner radius. Where does a single change ripple furthest?","options":["In the atoms","In a page","In a template","In one organism only"],"answer":0,"why":"Changes at the lowest level propagate upward through composition."},{"q":"Which is a mistake the lesson names?","options":["Using auto layout","Testing templates with real content","Over-atomising things used only once","Naming components by function"],"answer":2,"why":"Extracting single-use elements adds cost without reuse benefit."}]
}
,
{
  day: 47,
  minutes: 5,
  summary: "A design system is only as good as the people who understand, trust and use it, which means documentation and governance are product work, not afterthoughts.",
  body: `## A system nobody uses is not a system

You can build an excellent component library and still fail. If designers cannot find the right component, if engineers do not know when to use it, or if nobody knows how to request a change, people will route around it. Adoption is the real measure of a design system, and the levers for adoption are documentation, governance and the relationships behind them.

## What good documentation contains

Documentation for a component should answer the questions a busy person has in the order they have them.

1. **What is it and when should I use it?** One or two sentences, with a clear statement of when not to use it and which component to use instead.
2. **What does it look like?** Live examples of each variant and state, not only screenshots.
3. **How do I use it well?** Do and do not examples, content guidance (for instance, button labels start with a verb), and layout and spacing rules.
4. **How does it behave?** Interaction, keyboard support, responsive behaviour and motion.
5. **How is it accessible?** Roles, labels, focus handling and contrast, written so both designers and engineers can act on them.
6. **How do I implement it?** Code snippets, props and tokens, plus the matching design library component.
7. **What has changed?** A changelog and versioning information, so teams can trust upgrades.

Notice that guidance about decisions matters more than description of pixels. Anyone can read that a button has a radius of 8. What people need to know is that a page should have one primary button, and that destructive actions get a different treatment.

## Principles for writing it

- Write for scanning. Short sections, clear headings, consistent structure across components.
- Keep design and code documentation together, or at least linked. Two sources of truth drift apart.
- Show real product examples, because abstract demos hide the awkward cases.
- Name an owner and a last-reviewed date. Stale documentation is worse than none because people trust it.

## Governance: how decisions get made

Governance sounds bureaucratic, but it simply answers: who decides what goes into the system, how do changes happen, and how do we keep quality high without becoming a bottleneck? Nathan Curtis of EightShapes has written about team models for design systems, and a commonly cited framing describes three:

- **Solitary:** one person or small team builds the system for their own needs. Fast and coherent, but fragile and hard to scale.
- **Centralised:** a dedicated team owns the system and serves product teams. Strong consistency, but the team can become a bottleneck and out of touch with product needs.
- **Federated:** representatives from multiple product teams contribute to and co-own the system, with a core team coordinating. Scales better and builds buy-in, but needs clear process.

None is permanently right. Many organisations move through them as they grow.

## A contribution process that works

Whatever the model, make contribution easy and predictable. A typical flow: someone proposes a need, the core team checks whether an existing component covers it, a design and accessibility review happens, the component is built and documented, and it is released with a changelog entry. Define criteria for inclusion, such as being needed by at least two teams, and make the answer visible. A transparent no with a reason builds more trust than a silent delay.

Also decide how to handle one-offs. Teams will need things the system does not provide. A healthy system allows local variations while tracking them, so patterns that keep recurring can graduate into the system.

## Adoption is a design problem

Treat the system as a product and its users as your customers. Research their pain points. Run office hours. Publish a roadmap. Celebrate teams that adopt well. Measure adoption honestly, for example the share of production screens using system components, or how long it takes a team to ship a feature with and without the system. Beware vanity metrics: the number of components says nothing about use.

## Common mistakes

- Launching with a big announcement and no ongoing support.
- Documenting what exists but not when to use it.
- Making contribution so heavy that teams fork instead.
- Making contribution so light that quality collapses.
- Mandating adoption from above without making the system the easiest path.

## How to apply it

Choose one component in your system, or your favourite public one, and test its documentation: can someone who has never seen it choose the right variant in under a minute? Rewrite the opening so it states when to use it and when not to.`,
  takeaways: ["Adoption is the real success measure of a design system.","Good docs answer when to use, how it behaves, accessibility and implementation.","Solitary, centralised and federated are common governance models.","Make contribution predictable and visible, and track one-offs.","Treat the system as a product with customers."],
  terms: [["Governance","The agreed process for deciding what enters a design system and how it changes."],["Federated model","A system co-owned by contributors across product teams, coordinated by a core team."],["Changelog","A record of what changed in each release so teams can upgrade with confidence."]],
  reflect: "Take one component and write the first paragraph of its documentation: what it is, when to use it, when not to, and what to use instead. Time yourself at ten minutes.",
  links: [{"label":"Nielsen Norman Group - Design Systems 101","url":"https://www.nngroup.com/articles/design-systems-101/"},{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: design system governance and adoption","url":"https://www.youtube.com/results?search_query=design+system+governance+and+adoption"},
  quiz: [{"q":"What is the best measure of a design system's success according to the lesson?","options":["Number of components","Adoption in real products","Size of the documentation site","Number of tokens"],"answer":1,"why":"A system nobody uses fails regardless of its size."},{"q":"Which documentation content matters more than describing pixel values?","options":["The release date","The colour hex list","The author's name","Guidance on decisions, such as when to use a component"],"answer":3,"why":"People need to know when and why to use things, not only how they look."},{"q":"In which governance model do representatives from multiple teams co-own the system?","options":["Solitary","Centralised","Autonomous","Federated"],"answer":3,"why":"Federated models spread ownership across product teams with a core team coordinating."},{"q":"A dedicated central team is slow and out of touch with product needs. This is the typical risk of the:","options":["Federated model","Centralised model","Solitary model","Open model"],"answer":1,"why":"Centralised teams can become bottlenecks distant from product work."},{"q":"Why does stale documentation do harm?","options":["It increases file size","People trust it and act on wrong information","It breaks the code","It slows the server"],"answer":1,"why":"Outdated guidance is trusted, so it misleads."},{"q":"A team needs something the system lacks. What does a healthy system do?","options":["Forbid it","Ignore it","Copy it silently into the system","Allow local variation while tracking it so recurring patterns can graduate"],"answer":3,"why":"Tracking one-offs lets recurring needs be promoted."},{"q":"Which is a sensible inclusion criterion for a new component?","options":["The designer likes it","It is visually novel","It is cheap to build","Needed by at least two teams"],"answer":3,"why":"Requiring multiple consumers prevents bloat."},{"q":"Which adoption metric is a vanity metric?","options":["Share of production screens using system components","Total number of components published","Time to ship a feature with the system","Support requests answered"],"answer":1,"why":"Component count says nothing about actual use."}]
}
,
{
  day: 48,
  minutes: 5,
  summary: "Dark mode is not an inverted colour palette; it is a second, carefully designed theme, and tokens are what make it manageable.",
  body: `## What theming really means

A **theme** is a set of values that change how the same interface looks without changing what it is. Light and dark are the most common themes, but brands, high-contrast modes and white-label customer skins are themes too. A well-built system treats the theme as swappable data, and the components as consumers of that data.

The mechanism is the token layer from earlier in the course. Primitive tokens hold raw values, such as a particular blue at 600. **Semantic tokens** describe purpose, such as a primary action background, default text, or a subtle border. A theme is a mapping from semantic tokens to primitives. In light mode, the default surface token points to a near-white; in dark mode, to a near-black. Components only ever refer to the semantic names, so switching themes means switching the mapping, with no component edits.

This is why naming by role rather than by value matters. A token called blue-500 cannot be sensibly reused in dark mode. A token called action-primary-background can point at whatever works.

## Why dark mode is not just inversion

Inverting colours mechanically produces ugly and often inaccessible results. Several principles apply.

- **Avoid pure black and pure white.** A pure black background with pure white text creates extreme contrast that can feel harsh and cause visual vibration for some readers. Most mature systems use a very dark grey for surfaces and an off-white for text. Material Design recommends a dark grey base for this reason.
- **Express depth differently.** In light themes, shadows signal elevation. On dark surfaces, shadows are hard to see, so many systems signal elevation by making higher surfaces slightly lighter. This is the approach documented in Material Design.
- **Adjust saturation.** Vivid, saturated colours that look pleasant on white can glare on dark backgrounds. Brand colours usually need a lighter, slightly desaturated variant in dark mode.
- **Re-check contrast.** Passing contrast in light mode tells you nothing about dark mode. Test every text and UI-component pairing in both. WCAG requires 4.5:1 for normal text and 3:1 for large text and UI components in either theme.
- **Treat images and illustrations deliberately.** A logo with a dark wordmark disappears on a dark surface. Photos may need dimming, and diagrams with transparent backgrounds may need alternate versions.

## Why people use dark mode

People choose dark themes for comfort in low light, battery savings on OLED screens, or preference. Be careful with claims. It is true that dark mode can reduce emission on OLED displays, but evidence that it universally reduces eye strain or improves readability is mixed. Some people with astigmatism find light text on dark backgrounds harder to read, and many users read long text more comfortably in light mode. The right lesson is to offer the choice, not to assume dark is better.

## Implementation basics for designers

- Respect the system preference. Browsers and operating systems expose a preferred colour scheme, and a good default follows it, with a manual override stored for the user.
- Avoid flash of the wrong theme on load. This is an engineering concern, but you should ask for it.
- Plan for states. Hover, pressed, focus, disabled, selected and error all need dark equivalents, and disabled should still be distinguishable.
- Maintain a small semantic palette. Dozens of one-off colours make theming painful. Aim for a manageable set of surface, text, border, action and feedback roles.

## Beyond light and dark

Multi-brand and white-label systems use the same architecture. One component library, several token sets. Density can also be a theme: compact, comfortable and spacious spacing sets. Motion can be: a reduced-motion preference should shorten or remove animation, in line with the user setting. Treating all of these as modes of one token system keeps the work coherent.

## Common mistakes

1. Naming tokens by colour, which locks them into one theme.
2. Auto-inverting and shipping without checking contrast.
3. Using pure black and pure white.
4. Forgetting focus rings, charts, shadows, and third-party embeds.
5. Testing only the screens you designed, not the empty, error and loading ones.

## How to apply it

Choose a simple screen. List the semantic roles it needs: page background, card surface, primary text, secondary text, border, primary action, error. Fill in values for light, then for dark, and check each text pair against 4.5:1. You will find that two or three of your first dark picks fail, which is the point of the exercise.`,
  takeaways: ["A theme is a mapping from semantic tokens to primitive values.","Name tokens by role, not colour, so they can be themed.","Dark mode needs avoided pure black and white, lighter elevated surfaces and desaturated colours.","Re-check contrast in each theme.","Offer the choice; evidence that dark mode is universally easier to read is mixed."],
  terms: [["Semantic token","A design token named for its purpose, such as text-default, rather than its value."],["Theme","A set of token values that changes appearance without changing structure."],["Elevation","The perceived height of a surface, shown by shadow in light themes and lighter fills in dark ones."]],
  reflect: "List the semantic colour roles for one screen. Fill in values for light and dark themes and test every text pair for 4.5:1 contrast.",
  links: [{"label":"Material Design 3","url":"https://m3.material.io/"},{"label":"W3C WAI - Contrast (Minimum) understanding","url":"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"}],
  video: {"label":"Search: designing dark mode design tokens","url":"https://www.youtube.com/results?search_query=designing+dark+mode+design+tokens"},
  quiz: [{"q":"What is a theme in token terms?","options":["A mapping from semantic tokens to primitive values","A set of icons","A new component","A layout grid"],"answer":0,"why":"Themes remap semantic roles to different primitives."},{"q":"Why is blue-500 a poor token name for theming?","options":["It is too long","Blue is inaccessible","It is tied to a value and cannot sensibly change meaning per theme","It cannot be used in code"],"answer":2,"why":"Value-based names lock tokens to one appearance."},{"q":"Why do many systems avoid pure black backgrounds?","options":["Black is expensive","Black cannot be exported","Extreme contrast with white text can feel harsh","Browsers block it"],"answer":2,"why":"Very dark grey with off-white text is gentler than pure black and pure white."},{"q":"How is elevation commonly shown in dark themes?","options":["Lighter fills for higher surfaces","Heavier shadows","Thicker borders only","No elevation at all"],"answer":0,"why":"Shadows are hard to see on dark surfaces, so higher surfaces are made lighter."},{"q":"Your brand blue passes contrast in light mode. In dark mode you should:","options":["Re-test and likely lighten or desaturate it","Assume it passes","Make it pure white","Remove it"],"answer":0,"why":"Contrast must be checked in each theme."},{"q":"What does the lesson say about dark mode and eye strain?","options":["It always reduces eye strain","It always harms reading","Evidence is mixed, so offer a choice","It is required by WCAG"],"answer":2,"why":"Benefits are not universal; some people read light-on-dark worse."},{"q":"Which is NOT described as a theme-like mode?","options":["Density","Reduced motion","A one-off marketing banner image","White-label brand"],"answer":2,"why":"A single banner is content, not a systematic mode."},{"q":"A logo with a dark wordmark disappears on a dark surface. The fix is to:","options":["Provide an alternate logo version","Ignore it","Raise the page brightness","Remove the logo"],"answer":0,"why":"Images and logos often need alternate versions per theme."}]
}
,
{
  day: 49,
  minutes: 5,
  summary: "Handoff is not a moment but a conversation, and the best designers reduce the gap between a mockup and working software by sharing language, constraints and ownership early.",
  body: `## The handoff myth

The word handoff suggests a baton pass: design finishes, throws files over a wall, engineering builds. This model fails because design and implementation are entangled. Designs omit states, content varies, browsers differ, performance and data shape the experience, and engineers notice problems designers cannot see from a canvas. The aim is not a perfect handoff but **continuous collaboration** that makes a formal handoff small and uneventful.

## What engineers actually need

Beyond a pretty frame, an engineer implementing your design needs:

1. **The structure.** Which parts are reusable components, which are one-offs, and how they nest.
2. **All the states.** Default, hover, focus, pressed, disabled, loading, empty, error, success, and long-content cases.
3. **Behaviour.** What happens on click, how things animate, what the keyboard does, how focus moves.
4. **Responsive rules.** How layout changes across breakpoints, which elements grow, wrap, collapse or hide.
5. **Tokens, not values.** Spacing, colour and type by token name so changes flow through code.
6. **Content rules.** Maximum lengths, truncation, how dates and numbers are formatted.
7. **Accessibility intent.** Headings, landmarks, labels, reading order, focus order and alt text.
8. **Rationale.** Why decisions were made, so engineers can make good judgement calls on edge cases.

If you provide only the happy-path screen, you have delegated every other decision to someone who has less context.

## Specifications, annotations and tools

Tools such as Figma's Dev Mode can expose measurements, tokens, and code hints, and component libraries can be linked to code components. These reduce manual redlining but do not remove the need for annotation on things the tool cannot infer: behaviour, order of focus, content rules and intent. Good annotations are short, specific and placed where the question will arise.

Alignment between design and code components matters more than tools. If the Figma button and the coded button share a name, variants and tokens, then a conversation about the primary button is unambiguous. Many teams map design components to code components explicitly, and some use code-connection features so the design file shows the real implementation snippet.

## Working earlier and together

The most effective practices happen before handoff.

- **Involve engineers early.** A short review of rough designs catches feasibility problems when they are cheap to fix. Engineers can also suggest simpler solutions that meet the same goal.
- **Agree a definition of ready and done.** Ready means designs include states, copy and acceptance criteria. Done means the implementation has been checked against the design, including accessibility.
- **Pair on tricky parts.** Complex animation, data visualisation and responsive behaviour benefit from working side by side, sometimes in a prototype or directly in code.
- **Design in the medium's grain.** Know the platform constraints, such as the available CSS layout capabilities, native controls, and performance costs. A design that fights the grain costs time.

## Design QA

After implementation, a design review compares the build to intent. Keep it focused on what matters: states, spacing from tokens, typography, interaction, accessibility and responsive behaviour. Do not chase single-pixel differences that no user would notice, and do not block releases for them. Raise issues as clear, reproducible tickets with a screenshot, expected behaviour and priority. Treat engineers' pushback as information; sometimes the implementation exposes a flaw in the design.

## Shared language

A shared vocabulary is cheap and powerful. Use the same names for components, states and tokens in design files, code and conversation. Agree on terms such as modal versus dialog or toast versus snackbar. Document these in the design system. Ambiguity multiplies at handoff because every unclear word becomes a guess.

## Common mistakes

- Delivering only happy-path screens.
- Handing over at the end rather than involving engineers during exploration.
- Using values rather than tokens.
- Treating pixel perfection as the quality bar rather than behaviour and accessibility.
- Assuming the tool replaces conversation.
- Blaming the other discipline instead of examining the process.

## How to apply it

Take a recent design and write a one-page handoff checklist from the eight needs above. Mark what your last project lacked. Then pick one item, such as states or accessibility intent, and add it to your template.`,
  takeaways: ["Handoff works best as continuous collaboration, not a single event.","Engineers need states, behaviour, responsive rules, tokens, content rules, accessibility intent and rationale.","Match design components and code components by name, variants and tokens.","Involve engineers early and agree definitions of ready and done.","Design QA should focus on behaviour and accessibility over pixel trivia."],
  terms: [["Handoff","The transfer of design intent to engineering, best treated as an ongoing collaboration."],["Design QA","A review of the implemented build against design intent."],["Definition of ready","An agreed checklist a design must meet before implementation starts."]],
  reflect: "Write a handoff checklist from the eight needs in the lesson, then audit your last project against it and pick one gap to close.",
  links: [{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: design to engineering handoff best practices","url":"https://www.youtube.com/results?search_query=design+to+engineering+handoff+best+practices"},
  quiz: [{"q":"Why does the baton-pass model of handoff fail?","options":["Engineers dislike design","Tools are too slow","Designers work too fast","Design and implementation are entangled and designs omit many cases"],"answer":3,"why":"Real implementation raises states, data and constraints that a canvas hides."},{"q":"Which item is most likely missing from a happy-path-only handoff?","options":["The logo","Empty, error and loading states","The brand name","The file title"],"answer":1,"why":"Non-default states are commonly omitted and then guessed at."},{"q":"Why provide tokens rather than raw values?","options":["Values are illegal","Changes flow through code from a single source","Tokens look nicer","Engineers cannot read values"],"answer":1,"why":"Tokens let one change propagate and keep design and code aligned."},{"q":"What can design tools NOT reliably infer for engineers?","options":["Pixel measurements","Colour values","Font sizes","Behaviour, focus order and content rules"],"answer":3,"why":"Intent and behaviour need annotation or conversation."},{"q":"When is the best time to involve engineers?","options":["After design sign-off","Only at QA","Never","Early, during exploration"],"answer":3,"why":"Early feedback catches feasibility problems cheaply."},{"q":"A design QA ticket should be:","options":["A vague complaint","Reproducible with expected behaviour and priority","Only about single pixels","Sent verbally"],"answer":1,"why":"Clear tickets make fixes efficient."},{"q":"What does the definition of done include here?","options":["Only visual match","Checking implementation against design including accessibility","Only passing tests","Launch party"],"answer":1,"why":"Done includes accessibility and behaviour, not only appearance."},{"q":"Engineers push back on a design detail. The lesson suggests you:","options":["Insist","Dismiss it","Escalate immediately","Treat it as information about a possible flaw"],"answer":3,"why":"Pushback often reveals real constraints or design flaws."}]
}
,
{
  day: 50,
  minutes: 5,
  summary: "WCAG turns the vague goal of accessibility into testable criteria, organised by four principles that you can remember as POUR.",
  body: `## What WCAG is

The **Web Content Accessibility Guidelines (WCAG)** are published by the World Wide Web Consortium (W3C) through its Web Accessibility Initiative. They are the most widely referenced standard for accessible digital content and underpin many laws and procurement requirements around the world. WCAG 2.0 appeared in 2008, WCAG 2.1 in 2018 and WCAG 2.2 in October 2023. Each version builds on the last, so content that meets 2.2 also meets earlier versions' criteria, apart from one obsolete item removed in 2.2.

WCAG is not a design philosophy; it is a set of testable **success criteria**. That is its strength: a criterion either is met or is not. It is also a limitation, since meeting every criterion does not guarantee a good experience for disabled people. Think of it as a floor, not a ceiling.

## The four principles: POUR

Every success criterion sits under one of four principles.

### Perceivable

Information and interface components must be presentable in ways users can perceive. If someone cannot see it, it should be available through another sense. Examples: text alternatives for images, captions and transcripts for audio and video, sufficient colour contrast, content that reflows at narrow widths and 400 percent zoom, and not relying on colour alone to convey meaning.

### Operable

Users must be able to operate the interface. Examples: everything usable by keyboard, enough time to complete tasks, no content that flashes more than three times a second, clear navigation and focus order, pointer targets large enough (WCAG 2.2 adds a minimum target size of 24 by 24 CSS pixels), and alternatives to dragging.

### Understandable

Content and operation must be understandable. Examples: language of the page declared, predictable behaviour (nothing surprising happens on focus), clear labels and instructions, input errors identified and described in text, and help available. WCAG 2.2 adds criteria such as not forcing users to re-enter information they already provided in the same process.

### Robust

Content must work with a wide range of user agents, including assistive technologies, now and in future. In practice this means valid, semantic markup, correct names, roles and values for custom components, and status messages that can be announced without moving focus.

## Conformance levels

Each criterion has a level.

- **Level A** is the minimum. Failing it blocks some users entirely.
- **Level AA** is the usual target for legal and policy requirements. It includes the 4.5:1 text contrast ratio (3:1 for large text), 3:1 for UI components and graphical objects, resize and reflow requirements, and visible focus.
- **Level AAA** is the highest. It is not recommended as a blanket policy because some criteria cannot be met for all content, but many are worth adopting where possible.

Most organisations aim for AA. You will often see **WCAG 2.2 AA** written in contracts and accessibility statements.

## How the guidelines are structured

WCAG is organised as principles, guidelines, success criteria, and then supporting documents. The *Understanding* documents explain the intent, benefits and examples of each criterion, and the *Techniques* documents list ways to meet it and common failures. The *Quick Reference* lets you filter by level, technology and topic. As a designer, the Understanding documents are the most useful reading.

## What designers control

A great deal of conformance is decided in design, long before code. Colour choices, contrast, type size, target sizes, error message wording, focus indicators, content order, heading structure, form labels, motion choices and the use of colour alone are all design decisions. Industry experience suggests many accessibility failures are visible in the mockup if you know to look.

## Common mistakes

1. Treating accessibility as a late-stage audit rather than a design input.
2. Relying on automated scanners alone. Automated tools can detect only a portion of issues, so manual keyboard and screen reader testing is essential.
3. Aiming for compliance on paper while ignoring real tasks. A site can pass criteria and still be exhausting to use.
4. Believing accessibility serves only a small group. Permanent, temporary and situational limitations affect many people, and the same features help everyone.
5. Overlays that promise one-click compliance. They do not replace fixing the underlying product.

## How to apply it

Take a single screen and walk it through POUR. Ask four questions. Can everything be perceived without relying on one sense? Can everything be operated by keyboard? Is everything understandable, including errors? Would it work with a screen reader? Note each failure with the likely criterion, and propose a design fix for the three most severe.`,
  takeaways: ["WCAG provides testable success criteria; it is a floor, not a ceiling.","POUR stands for Perceivable, Operable, Understandable, Robust.","Level AA is the usual legal and policy target.","WCAG 2.2 was published in October 2023 and adds criteria such as minimum target size.","Many conformance decisions are made by designers, early."],
  terms: [["POUR","The four WCAG principles: Perceivable, Operable, Understandable, Robust."],["Success criterion","A testable statement in WCAG that content either meets or does not."],["Conformance level","A, AA or AAA, indicating how demanding a set of criteria is."]],
  reflect: "Run one screen through POUR with the four questions in the lesson. List your three most severe failures with a design fix each.",
  links: [{"label":"W3C WAI - WCAG overview","url":"https://www.w3.org/WAI/standards-guidelines/wcag/"},{"label":"W3C WAI - Accessibility principles","url":"https://www.w3.org/WAI/fundamentals/accessibility-principles/"},{"label":"WCAG 2.2 Quick Reference","url":"https://www.w3.org/WAI/WCAG22/quickref/"}],
  video: {"label":"Search: WCAG POUR principles explained","url":"https://www.youtube.com/results?search_query=WCAG+POUR+principles+explained"},
  quiz: [{"q":"What does POUR stand for?","options":["Perceivable, Open, Usable, Reliable","Practical, Operable, Universal, Robust","Perceivable, Operable, Understandable, Robust","Perceivable, Operable, Usable, Responsive"],"answer":2,"why":"POUR is Perceivable, Operable, Understandable, Robust."},{"q":"Which conformance level is the usual legal and policy target?","options":["AA","A","AAA","B"],"answer":0,"why":"Level AA is the most common requirement."},{"q":"Minimum text contrast for normal text at Level AA is:","options":["4.5:1","2:1","3:1","7:1"],"answer":0,"why":"Normal text requires 4.5:1 at AA."},{"q":"Captions for video fall under which principle?","options":["Operable","Understandable","Perceivable","Robust"],"answer":2,"why":"Providing alternatives so content can be perceived is the Perceivable principle."},{"q":"Everything being usable by keyboard belongs to:","options":["Robust","Understandable","Operable","Perceivable"],"answer":2,"why":"Keyboard operability is an Operable criterion."},{"q":"Why is WCAG described as a floor rather than a ceiling?","options":["Meeting criteria does not guarantee a good experience","It is outdated","It is optional","It only covers colour"],"answer":0,"why":"A product can pass criteria and still be hard to use."},{"q":"Which is a limitation of relying only on automated scanners?","options":["They detect only a portion of issues","They are too expensive","They require keyboards","They only test mobile"],"answer":0,"why":"Manual testing is needed to catch the rest."},{"q":"Which WCAG 2.2 addition is mentioned in the lesson?","options":["Mandatory dark mode","Required captions on images","Minimum target size of 24 by 24 CSS pixels","Banning animation"],"answer":2,"why":"WCAG 2.2 adds a minimum pointer target size criterion."}]
}
,
{
  day: 51,
  minutes: 5,
  summary: "Screen readers do not read pixels; they read a structure built from semantics, so the first rule of accessible interfaces is to use the right element for the job.",
  body: `## How screen readers see your design

A sighted user takes in an interface visually: position, size and colour tell them what things are. A screen reader user receives something very different. The browser builds an **accessibility tree** from the page's structure, containing for each element its **role** (what it is), **name** (what it is called), **state** (such as expanded or checked) and **value**. Screen readers such as JAWS, NVDA, VoiceOver and TalkBack read from that tree. If the tree is poor, the experience is poor, no matter how beautiful the pixels are.

That is why semantics matter. A styled div that looks like a button but is not marked up as one has no role, cannot be focused, and will not respond to Enter or Space. To a screen reader it may not exist.

## Native HTML first

The most reliable approach is to use native elements, which come with roles, keyboard behaviour and states built in.

- **Headings** (h1 to h6) create an outline. Screen reader users often navigate by heading, so levels should reflect real structure, not visual size.
- **Landmarks** such as header, nav, main, aside and footer let users jump between page regions.
- **Buttons** perform actions; **links** navigate. Choosing the wrong one confuses expectations.
- **Lists** announce how many items there are.
- **Form controls** with associated **labels** announce what each field is for. A placeholder is not a label.
- **Tables** with proper header cells let users hear which column and row they are in.

As a designer you influence all of this. When you specify a heading style, specify its level. When you design a form, show visible labels. When you design a page, think about its regions.

## Names, alternatives and reading order

Every interactive element needs an accessible **name**. An icon-only button needs a text name such as Close or Search, which a designer should specify. Images that convey information need **alt text** describing their purpose, not their appearance. Decorative images should have empty alt text so they are skipped. Reading order follows the structure of the code, not the visual layout, so reorder visuals with care. Visible text and accessible names should match, so that voice-control users can say what they see.

## What ARIA is, and is not

**WAI-ARIA** (Accessible Rich Internet Applications) is a set of attributes that add semantics where native HTML cannot. It lets developers set roles (such as dialog or tab), properties (such as labelled-by) and states (such as expanded or selected). ARIA changes only what assistive technology is told, not behaviour: it does not add keyboard support or focus handling.

The W3C's guidance includes the **first rule of ARIA**: if you can use a native HTML element with the semantics you need, do so instead of adding ARIA. A famous summary is that no ARIA is better than bad ARIA, and surveys of home pages, such as the WebAIM Million analysis, have repeatedly found that pages using ARIA tend to have more detected errors than those without. The lesson is not that ARIA is bad, but that it is easy to misuse.

Where ARIA is justified, the **ARIA Authoring Practices Guide** from the W3C gives patterns for components such as tabs, menus, comboboxes and dialogs, including expected keyboard interaction.

### Useful ARIA ideas

- **aria-label** and **aria-labelledby** provide names.
- **aria-expanded** conveys whether a disclosure or menu is open.
- **aria-live** regions announce dynamic updates, such as a toast or a form error summary, without moving focus.
- **aria-hidden** removes content from the accessibility tree; never apply it to focusable elements.

## Designing for dynamic content

Modern interfaces update without page loads. Ask: how will a screen reader user know it happened? A saved confirmation, a changed filter result count, a new chat message or an error all need an announcement strategy. Also decide where focus goes after a modal opens, closes or deletes an item. Focus management is a design decision, and specifying it prevents users being dropped at the top of the page.

## Common mistakes

1. Using divs and spans for buttons and links.
2. Skipping heading levels or choosing them for size.
3. Placeholder text as the only label.
4. Alt text such as image or a file name, or alt text that repeats adjacent text.
5. Adding ARIA to fix problems that the right element would solve.
6. Never testing with a real screen reader.

## How to apply it

Turn on VoiceOver on a Mac or iPhone, or NVDA on Windows, and navigate one of your own pages by headings and by form fields only. Note every moment you cannot tell what something is or where you are. Each is a missing semantic.`,
  takeaways: ["Screen readers use the accessibility tree: role, name, state and value.","Native HTML elements give semantics and keyboard behaviour for free.","Every interactive element needs a meaningful accessible name.","The first rule of ARIA is to prefer native elements; ARIA adds semantics, not behaviour.","Dynamic changes need an announcement and focus plan."],
  terms: [["Accessibility tree","The structure exposed by the browser to assistive technology, listing roles, names, states and values."],["ARIA","Attributes that add semantics for assistive technology where native HTML is insufficient."],["Landmark","A page region, such as main or nav, that assistive technology users can jump to."]],
  reflect: "Open a screen reader on one of your pages and navigate only by headings and form fields for five minutes. List every point where you could not tell what something was.",
  links: [{"label":"W3C WAI - ARIA Authoring Practices Guide","url":"https://www.w3.org/WAI/ARIA/apg/"},{"label":"W3C WAI - Accessibility fundamentals","url":"https://www.w3.org/WAI/fundamentals/accessibility-intro/"}],
  video: {"label":"Search: screen reader demo VoiceOver NVDA web accessibility","url":"https://www.youtube.com/results?search_query=screen+reader+demo+VoiceOver+NVDA+web+accessibility"},
  quiz: [{"q":"What do screen readers read from?","options":["The pixels on screen","The accessibility tree","The CSS file","The design file"],"answer":1,"why":"They use the accessibility tree built from page semantics."},{"q":"What is the first rule of ARIA?","options":["Always add aria-label","Use ARIA on every div","Never use ARIA","Prefer a native HTML element if one provides the needed semantics"],"answer":3,"why":"Native elements are more reliable than ARIA recreations."},{"q":"Does ARIA add keyboard behaviour to a custom element?","options":["Yes, automatically","Only for buttons","Only on mobile","No, it only changes semantics"],"answer":3,"why":"ARIA changes what assistive technology is told, not how the element behaves."},{"q":"An icon-only Close button needs:","options":["Nothing","An accessible name such as Close","A placeholder","A heading"],"answer":1,"why":"Interactive elements need a text name."},{"q":"What alt text should a purely decorative image have?","options":["A long description","Empty alt text","Its file name","The word image"],"answer":1,"why":"Empty alt lets screen readers skip decorative images."},{"q":"Why should heading levels reflect structure rather than size?","options":["For SEO only","Larger text is illegal","Browsers require it","Users navigate by heading outline"],"answer":3,"why":"Screen reader users jump by headings, so levels must be meaningful."},{"q":"A form error appears without a page load. Which approach lets it be announced without moving focus?","options":["aria-hidden","A tooltip","A bigger font","An aria-live region"],"answer":3,"why":"Live regions announce dynamic updates."},{"q":"Which is a misuse mentioned in the lesson?","options":["Using a button for an action","Applying aria-hidden to a focusable element","Labelling a field","Using landmarks"],"answer":1,"why":"Hiding a focusable element from the tree creates a confusing trap."}]
}
,
{
  day: 52,
  minutes: 5,
  summary: "If an interface cannot be used with a keyboard alone, it excludes screen reader users, many motor-impaired users and plenty of power users, and focus design is where visual designers most often get it wrong.",
  body: `## Who relies on the keyboard

Keyboard operability sounds niche, yet it underpins much of accessibility. People who are blind and use screen readers navigate with keyboard commands. People with motor impairments may use a keyboard, switch device, sip-and-puff controller or voice control, which often emulate keyboard input. Others have temporary injuries, broken trackpads or simply prefer speed. WCAG criterion 2.1.1 requires that all functionality be operable through a keyboard interface, and the success criterion for no keyboard traps ensures users can always move away.

## The basic keyboard model

- **Tab** moves focus forward through interactive elements; **Shift+Tab** moves backward.
- **Enter** activates links and buttons; **Space** activates buttons and toggles checkboxes.
- **Arrow keys** move within composite widgets such as tabs, radio groups, menus and listboxes.
- **Escape** closes dialogs, menus and popovers.

Native elements follow these conventions automatically. Custom components must reproduce them. The W3C ARIA Authoring Practices Guide documents the expected keys for patterns such as tabs, menus and dialogs, and following it saves you from inventing behaviour users will not expect.

## Focus order and visible focus

**Focus order** should follow a logical sequence that matches the visual and reading order. A mismatch, caused by repositioning elements with CSS while the source order differs, makes keyboard navigation feel random. WCAG 2.4.3 covers this.

**Focus visible** (2.4.7) requires that a keyboard user can see where focus is. Removing the browser outline without a replacement is one of the commonest accessibility failures, often done because designers dislike how it looks. The better solution is to design a focus indicator that fits your brand. WCAG 2.2 adds **Focus Not Obscured** (2.4.11, AA), meaning focus must not be completely hidden behind sticky headers, cookie banners or chat widgets, and describes stronger focus appearance requirements at AAA.

Good focus indicators share traits: a solid outline or ring around the element, a thickness of about two CSS pixels or more, a contrast ratio of at least 3:1 against adjacent colours, and an offset so it does not collide with the element's edge. Use the same indicator across the system so users learn it. Design it for every theme and every background colour, including images.

## Skip links and bypass blocks

If every page begins with a long navigation, keyboard users must tab through it each time. A **skip link**, usually the first focusable element, jumps to the main content (WCAG 2.4.1). It can be visually hidden until focused. Landmarks and headings give a similar shortcut for screen reader users.

## Focus management in dynamic interfaces

This is where design decisions matter most.

- **Modal dialogs:** when opened, move focus into the dialog; trap it within while open so Tab cycles inside; on close, return focus to the element that opened it.
- **Menus and popovers:** focus moves to the first item on open and returns to the trigger on Escape.
- **Deleted items:** when removing an item from a list, move focus somewhere sensible, such as the next item, rather than letting it fall to the top of the page.
- **Single-page navigation:** after a route change, move focus to the new page's heading or container, since there has been no page reload to reset it.
- **Inline errors:** on a failed submit, move focus to the first error or an error summary.

Be careful with the tabindex attribute. A value of zero places an element into the natural tab order; negative one makes it programmatically focusable but not tabbable, useful for headings that receive focus. Positive values override natural order and almost always cause trouble.

## Pointer and target considerations

Keyboard and pointer accessibility overlap. WCAG 2.2 adds a minimum target size of 24 by 24 CSS pixels (2.5.8) and requires an alternative to dragging movements (2.5.7). Hover-only content, such as a menu that appears only on hover, must also be reachable by keyboard and dismissible.

## Common mistakes

1. Removing outlines with no replacement.
2. Clickable divs that cannot receive focus.
3. Focus traps with no way out.
4. Hidden elements that remain focusable, so focus disappears into nothing.
5. Custom dropdowns that ignore arrow keys and Escape.
6. Sticky bars that cover the focused element.

## How to apply it

Unplug your mouse. Complete a core task using only the keyboard on a product you design. Record where focus is invisible, order is wrong, or you are stuck. Then design a focus ring for your system, test it on every surface colour, and annotate focus order on one complex screen.`,
  takeaways: ["All functionality must work by keyboard, and users must never be trapped.","Tab, Enter, Space, arrows and Escape form the expected key model.","Never remove focus outlines without a visible replacement; design a branded one.","Manage focus in modals, menus, deletions and route changes.","Avoid positive tabindex values."],
  terms: [["Focus indicator","The visible mark showing which element currently has keyboard focus."],["Skip link","A link, usually first on the page, that jumps keyboard users past repeated navigation."],["Focus trap","A pattern that confines Tab within a dialog while open; harmful if there is no exit."]],
  reflect: "Unplug your mouse and complete one core task on a product you work on. Note every point where focus is invisible, out of order or stuck.",
  links: [{"label":"W3C WAI - Keyboard compatibility","url":"https://www.w3.org/WAI/perspective-videos/keyboard/"},{"label":"W3C WAI - ARIA Authoring Practices Guide","url":"https://www.w3.org/WAI/ARIA/apg/"}],
  video: {"label":"Search: keyboard accessibility focus management web","url":"https://www.youtube.com/results?search_query=keyboard+accessibility+focus+management+web"},
  quiz: [{"q":"Which key typically closes a dialog or menu?","options":["Escape","Tab","Enter","Space"],"answer":0,"why":"Escape is the standard dismissal key."},{"q":"What is wrong with removing the default focus outline and adding nothing?","options":["Nothing","It slows rendering","Keyboard users cannot see where focus is","It breaks colours"],"answer":2,"why":"Focus must be visible under WCAG 2.4.7."},{"q":"When a modal closes, focus should:","options":["Go to the top of the page","Disappear","Return to the element that opened it","Move to the footer"],"answer":2,"why":"Returning focus preserves the user's place."},{"q":"What does a skip link do?","options":["Lets keyboard users bypass repeated navigation to reach main content","Skips ads","Skips a video","Closes the menu"],"answer":0,"why":"It addresses the bypass blocks requirement."},{"q":"WCAG 2.2 Focus Not Obscured addresses:","options":["Focus hidden behind sticky headers or banners","Colour of focus rings only","Tab key remapping","Screen size"],"answer":0,"why":"Focused elements must not be completely hidden by overlays."},{"q":"Which tabindex value is generally harmful?","options":["0","-1","A positive number","Omitted"],"answer":2,"why":"Positive values override natural order and cause confusion."},{"q":"A visual redesign repositions elements with CSS so visual order differs from source order. Likely problem?","options":["Slower load","Broken images","Keyboard focus order feels random","Lower contrast"],"answer":2,"why":"Focus follows source order, so mismatches confuse keyboard navigation."},{"q":"A good focus indicator is roughly:","options":["Solid, about 2px or more, at least 3:1 contrast against adjacent colours","Thin, low contrast","Invisible until clicked","Only a colour change in text"],"answer":0,"why":"Strong, consistent, high-contrast indicators are easiest to see."}]
}
,
{
  day: 53,
  minutes: 5,
  summary: "Cognitive accessibility is about reducing the mental effort an interface demands, which helps people with a wide range of conditions and benefits almost everyone.",
  body: `## A wide and varied population

Cognitive and learning disabilities include dyslexia, dyscalculia, attention conditions such as ADHD, autism, memory impairments, brain injury, anxiety, and the effects of ageing. They are diverse, and needs differ sharply between people, so there is no single fix. The term **neurodiversity**, popularised in the late 1990s by sociologist Judy Singer, frames neurological variation such as autism and ADHD as natural human difference rather than only as deficit. For design, the practical stance is to reduce barriers and offer flexibility without assuming one correct way of thinking.

Cognitive accessibility is also the area WCAG covers least comprehensively, because needs are hard to turn into binary tests. The W3C's Cognitive and Learning Disabilities Accessibility Task Force (COGA) has published guidance, including design patterns and objectives, to fill the gap.

## Common barriers and their design responses

### Complexity and overload

Dense screens, many simultaneous choices and unclear priorities tax attention and working memory. Connect this to earlier lessons on cognitive load and Hick's Law. Responses: progressive disclosure, a clear single primary action, chunking long forms into steps, and generous whitespace.

### Memory demands

Interfaces that require people to remember information across screens, recall passwords or retype data are hard. Responses: show information where it is needed, let people review a summary before submitting, support password managers and paste, and avoid unnecessary re-entry. WCAG 2.2 includes a criterion on redundant entry for this reason, and another on accessible authentication, which discourages cognitive function tests such as transcribing characters or solving puzzles as the only way to log in.

### Language and reading

Jargon, long sentences and idioms exclude many readers, including people with dyslexia, language learners and anyone stressed or distracted. Responses: plain language (covered on day 56), left-aligned text, comfortable line length and spacing, and not justifying text, which creates uneven gaps that can hinder readers with dyslexia.

### Attention and distraction

Auto-playing media, flashing banners, pop-ups and moving carousels pull attention. Responses: give users control to pause, stop or hide moving content, minimise interruptions, and respect reduced-motion preferences.

### Time pressure

Session timeouts, countdown timers and disappearing messages penalise people who need longer. Responses: warn before timeouts, allow extension, and save progress. WCAG addresses time limits directly.

### Unpredictability and sensory load

Some autistic people find unexpected changes, loud sounds or busy visuals distressing. Responses: consistent layouts, predictable behaviour, clear indication of what happens next, and options to reduce sensory intensity.

### Errors and anxiety

Confusing errors, irreversible actions and blame-laden wording heighten stress. Responses: error prevention, plain explanation of what happened and how to fix it, confirmation and undo, and a calm tone.

## Principles that travel

The COGA work organises its objectives around ideas such as helping users understand what things are and how to use them, helping them find what they need, using clear and understandable content, ensuring processes do not rely on memory, and providing help and support. A few short rules compress most of it:

1. Make the next step obvious.
2. Say it plainly, once.
3. Keep things where people expect them.
4. Never rely on memory when the screen can hold it.
5. Give people time, control and a way back.

## Designing with, not for

Because experiences vary so much, research with people who have cognitive disabilities is especially valuable, and also requires care: adapt methods, allow extra time, offer different ways to respond, make consent materials plain, and recognise that someone may be a collaborator rather than only a test subject. Avoid stereotypes and assumptions; ask about what helps.

## Common mistakes

- Equating accessibility with screen reader support only.
- Assuming a simple interface means removing capability. Often the goal is clearer structure, not fewer features.
- Using timers, CAPTCHAs and puzzle-based verification without alternatives.
- Auto-playing or looping animation with no control.
- Writing in internal jargon.

## How to apply it

Choose a task flow such as signing up or checking out. Audit it against the five short rules above. Count the items the user must remember between steps, the number of decisions per screen, and any timeouts. Redesign one screen to cut those numbers, and note what you removed, reordered or explained.`,
  takeaways: ["Cognitive needs are diverse; flexibility and reduced effort help most.","Neurodiversity frames neurological variation as natural difference.","Address overload, memory demands, language, distraction, time pressure and anxiety.","WCAG 2.2 includes criteria on redundant entry and accessible authentication.","Research with people who have cognitive disabilities, adapting methods respectfully."],
  terms: [["Neurodiversity","The idea that neurological variations such as autism and ADHD are natural forms of human difference."],["COGA","The W3C Cognitive and Learning Disabilities Accessibility Task Force, which publishes design guidance."],["Redundant entry","Asking users to re-enter information they already provided in the same process."]],
  reflect: "Audit one multi-step flow: count what users must remember, how many decisions each screen asks for and any timeouts. Redesign one screen to reduce them.",
  links: [{"label":"W3C WAI - Cognitive Accessibility Task Force (COGA)","url":"https://www.w3.org/WAI/GL/task-forces/coga/"},{"label":"W3C WAI - Accessibility fundamentals","url":"https://www.w3.org/WAI/fundamentals/accessibility-intro/"}],
  video: {"label":"Search: cognitive accessibility design neurodiversity","url":"https://www.youtube.com/results?search_query=cognitive+accessibility+design+neurodiversity"},
  quiz: [{"q":"Who popularised the term neurodiversity in the late 1990s?","options":["Don Norman","Jakob Nielsen","Brad Frost","Judy Singer"],"answer":3,"why":"Sociologist Judy Singer is credited with popularising the term."},{"q":"What does COGA stand for in this context?","options":["Common Operations Guidance Association","Cognitive and Learning Disabilities Accessibility Task Force","Content Governance Alliance","Cognitive Audit Group"],"answer":1,"why":"COGA is the W3C task force on cognitive and learning disabilities."},{"q":"Which design choice helps people who struggle with memory demands?","options":["Asking them to retype data on each step","Showing a review summary and supporting password managers","Short timeouts","Hiding prior inputs"],"answer":1,"why":"Reducing reliance on recall and re-entry helps."},{"q":"Why avoid justified text?","options":["It uses more ink","It is illegal","It prevents zoom","Uneven gaps can hinder readers with dyslexia"],"answer":3,"why":"Justification creates irregular spacing that can reduce readability."},{"q":"A login that requires solving a puzzle with no alternative conflicts with:","options":["Colour contrast","Target size","Captions","Accessible authentication guidance in WCAG 2.2"],"answer":3,"why":"WCAG 2.2 discourages cognitive function tests as the only method."},{"q":"A checkout session expires after two minutes without warning. The better design:","options":["Shortens it","Warns users, allows extension and saves progress","Removes the page","Plays a sound"],"answer":1,"why":"Time limits penalise people who need longer."},{"q":"Which is one of the five short rules?","options":["Use more animation","Never rely on memory when the screen can hold it","Hide the primary action","Use idioms freely"],"answer":1,"why":"Screens should carry information so users need not remember it."},{"q":"When researching with people with cognitive disabilities you should:","options":["Use the same methods without change","Avoid involving them","Assume what helps","Adapt methods, allow extra time and offer different ways to respond"],"answer":3,"why":"Adapted, respectful methods yield better insight."}]
}
,
{
  day: 54,
  minutes: 5,
  summary: "Inclusive design starts from the mismatch between people and products, and the persona spectrum shows that permanent, temporary and situational limits affect nearly everyone.",
  body: `## Three related ideas

People often use accessibility, universal design and inclusive design interchangeably, but they have distinct emphases.

- **Accessibility** is the outcome: people with disabilities can perceive, operate and understand a product. It is usually measured against standards.
- **Universal design** was coined by architect Ronald Mace at North Carolina State University in the 1980s and 1990s. It aims to design environments and products usable by all people, to the greatest extent possible, without adaptation. Its seven principles include equitable use, flexibility in use and simple and intuitive use.
- **Inclusive design** is a methodology. Rather than aiming for one design that works for everyone, it recognises human diversity, involves people at the edges early, and sometimes offers multiple ways to do the same thing. A widely used description comes from the Inclusive Design Research Centre at OCAD University in Toronto, associated with Jutta Treviranus, which stresses recognising diversity and uniqueness, inclusive process and tools, and a broader beneficial impact.

## Disability as mismatch

Kat Holmes, who led inclusive design at Microsoft and wrote the book *Mismatch: How Inclusion Shapes Design* (2018), argues that disability arises from the interaction between a person and their environment, not from the person alone. This echoes the social model of disability: a wheelchair user is excluded by stairs, not by their body. The design problem is therefore a mismatch, and every mismatch is an opportunity to design better. Holmes also notes that exclusion often occurs when designers solve for their own abilities and preferences, which she calls designing for the default.

## The persona spectrum

Microsoft's inclusive design toolkit describes a **persona spectrum** that distinguishes three kinds of limitation, using touch or one-arm use as a classic example.

1. **Permanent:** a person with one arm.
2. **Temporary:** a person with an arm in a cast.
3. **Situational:** a parent holding a baby.

All three share the same design need, and the same solution, such as a one-handed interaction, serves them all. The same applies to hearing (deaf, ear infection, noisy bar), sight (blind, cataract surgery recovery, bright sunlight) and speech (non-verbal, laryngitis, heavy accent in a loud room). The spectrum reframes accessibility from a niche concern to a mainstream one, since at some point nearly everyone will experience a limitation.

## The curb-cut effect

Curb cuts were fought for by disability activists to help wheelchair users, and they benefit people with prams, suitcases, bikes and trolleys. Digital analogues are plentiful: captions help people who are deaf, and also people in noisy places, language learners and viewers watching muted on a commute. Voice assistants began as assistive technology. Good contrast helps in sunlight. Designing at the edges tends to improve the middle.

## Inclusive design in practice

### Recognise exclusion

Ask who your design might exclude and why. Consider ability, language, age, location, income, device quality, connectivity, gender, culture and context. Review your assumptions about the typical user.

### Learn from diversity

Involve people at the edges in research and co-design, and compensate them fairly. People who have adapted to an unfriendly world are often experts in creative workarounds. Do not treat them as a tick-box test group at the end.

### Solve for one, extend to many

Start with a specific constraint and extend the solution. A one-handed design becomes a better design for everyone. Provide multiple modes: text, audio and visual alternatives; mouse, touch, keyboard and voice.

### Offer flexibility

Allow users to adjust text size, contrast, motion, timing and input method. Respect system settings rather than overriding them.

## Common mistakes

- Using a disabled person as an inspiration story rather than a user with expertise.
- Treating accessibility as a separate feature for a minority.
- Using personas that describe the default user and ignoring the margins.
- Over-claiming: an inclusive process does not mean every product works for every person.
- Building accessible versions as a separate, inferior site.
- Disability simulations that create sympathy but not understanding. Such exercises can mislead, and engaging with real users is better.

## How to apply it

Pick a task in your product. Write three persona-spectrum variants for one dimension, such as vision: permanent, temporary, situational. Identify one design change that serves all three. Then ask who is still excluded and why.`,
  takeaways: ["Accessibility is an outcome, universal design is a goal, and inclusive design is a method.","Disability arises from a mismatch between a person and their environment.","The persona spectrum shows limits can be permanent, temporary or situational.","Designing for edges tends to improve the whole, as with the curb-cut effect.","Involve people at the margins early and fairly."],
  terms: [["Persona spectrum","A framing that shows permanent, temporary and situational limitations share the same design needs."],["Mismatch","Kat Holmes's term for the point where a design fails to fit a person's abilities or context."],["Curb-cut effect","When a feature designed for a marginal group ends up benefiting many others."]],
  reflect: "Choose a task and write permanent, temporary and situational versions of one limitation. Sketch one change that serves all three.",
  links: [{"label":"Microsoft Inclusive Design","url":"https://inclusive.microsoft.design/"},{"label":"W3C WAI - Diverse abilities and barriers","url":"https://www.w3.org/WAI/people-use-web/abilities-barriers/"}],
  video: {"label":"Search: inclusive design persona spectrum Kat Holmes","url":"https://www.youtube.com/results?search_query=inclusive+design+persona+spectrum+Kat+Holmes"},
  quiz: [{"q":"Who wrote Mismatch: How Inclusion Shapes Design?","options":["Don Norman","Jutta Treviranus","Kat Holmes","Brad Frost"],"answer":2,"why":"Kat Holmes wrote Mismatch in 2018."},{"q":"In the persona spectrum, a parent holding a baby represents which type of limitation?","options":["Situational","Permanent","Temporary","Cognitive"],"answer":0,"why":"It is a limitation due to circumstance."},{"q":"Which statement best describes inclusive design?","options":["A methodology that recognises diversity and involves people at the edges","A single design that works for all with no variation","A coding standard","A visual style"],"answer":0,"why":"Inclusive design is a process centred on diversity and involvement."},{"q":"Who coined the term universal design?","options":["Jakob Nielsen","Judy Singer","Ronald Mace","Jared Spool"],"answer":2,"why":"Architect Ronald Mace coined it."},{"q":"Disability viewed as mismatch means:","options":["The person is at fault","It is rare","It arises from interaction between a person and their environment","It is only medical"],"answer":2,"why":"The mismatch view locates the problem in the interaction."},{"q":"Captions helping people in noisy places is an example of:","options":["The curb-cut effect","Gestalt proximity","Fitts's Law","Anchoring"],"answer":0,"why":"A feature for a marginal group benefits many."},{"q":"Which is a mistake named in the lesson?","options":["Disability simulations as a substitute for engaging users","Compensating participants fairly","Offering multiple input modes","Respecting system settings"],"answer":0,"why":"Simulations can create sympathy without real understanding."},{"q":"Why start by solving for a specific constraint?","options":["It is cheaper only","It avoids research","The solution often extends to benefit many people","It removes the need for testing"],"answer":2,"why":"Solve for one, extend to many."}]
}
,
{
  day: 55,
  minutes: 5,
  summary: "Internationalisation prepares a product to work anywhere, localisation adapts it for a place, and both go well beyond translating strings.",
  body: `## Definitions

**Internationalisation** (often abbreviated i18n, since there are 18 letters between the i and the n) is the engineering and design groundwork that lets a product support multiple languages and regions without redesign. **Localisation** (l10n) is the adaptation for a specific locale: translating text, and also adjusting formats, imagery, units, legal content and tone. A **locale** combines language and region, so Canadian French and French from France are different locales.

Done well, localisation is invisible. Done badly, it produces broken layouts, jarring phrasing and, worse, offence or confusion.

## Text expansion and layout

Translated text rarely matches the length of the source. German and Finnish often produce long words, while many translations from English are longer overall; a commonly cited rule of thumb is to allow 30 percent or more extra space for short strings, with higher margins for very short labels. Chinese, Japanese and Korean can be shorter horizontally but need adequate line height. Design for flexibility:

- Use auto layout and flexible containers rather than fixed-width buttons.
- Avoid text embedded in images, which cannot be translated easily.
- Test with pseudo-localisation, which replaces text with longer accented strings, to reveal truncation and overflow before real translations exist.
- Allow wrapping where appropriate, and decide truncation rules intentionally.

## Right-to-left languages

Arabic, Hebrew, Persian and Urdu read right to left. Mirroring a layout is more than flipping the screen. The overall flow, navigation order, progress indicators, back arrows and sliders should mirror. Some things do not mirror: media playback controls, clocks, most logos and photographs, and numerals in many contexts. Icons with direction, such as arrows, usually flip, whereas icons depicting real objects, such as a phone handset, usually do not. Mixed content, such as an English brand name inside Arabic text, creates bidirectional text behaviour that must be tested. Use logical properties (start and end) instead of left and right in design specifications and code.

## Formats and conventions

Many things vary by locale.

- **Dates:** 03/04/2025 is March 4 in the United States and 3 April in much of the world. Calendar systems also differ.
- **Numbers:** decimal and thousands separators swap between regions; digit shapes differ in some scripts.
- **Currency:** symbol position, spacing and code.
- **Time:** 12 or 24-hour clocks, and the first day of the week.
- **Names:** not everyone has a first and last name. Fixed first-name and surname fields, or forced ordering, fail many people. Use a single full-name field with an optional preferred name where possible.
- **Addresses and phone numbers:** structures differ. Do not require a postcode or state where they do not exist.
- **Units:** metric versus imperial.
- **Sorting:** alphabetical order differs by language.

Engineers use established internationalisation libraries and the Unicode CLDR data for these, so the designer's task is to avoid hard-coding assumptions and to review output.

## Language mechanics designers can break

- **Concatenated strings:** building a sentence from fragments breaks in languages with different word order or grammatical gender. Provide whole sentences with placeholders.
- **Plurals:** English has two forms, but other languages have more (for example, several in Russian and Polish, and up to six in Arabic). Plural rules are handled by libraries such as ICU message format; avoid writing 1 item(s).
- **Context for translators:** a single word like Post could be a noun or verb. Provide notes, screenshots and character limits.
- **Idioms and humour:** these seldom translate. Prefer plain language.

## Culture beyond language

Colour meanings vary: white is associated with weddings in some cultures and mourning in others; red can signal luck or danger. Be cautious with such generalisations. Hofstede's cultural dimensions are often cited in design, but they are broad national-level generalisations that have been criticised, and should not be used to stereotype users. Better practice is to research real users in each market. Gestures, icons (a mailbox or a thumbs up), imagery representing people, and metaphors may not carry across. Payment preferences, trust signals and regulatory expectations also differ. Reading patterns, density preferences and navigation conventions can vary too.

## Process

Plan internationalisation from the start, since retrofitting is far costlier. Externalise all strings. Choose fonts that support the required scripts, and check fallback fonts. Include localisation in design QA. Work with native speakers and in-market researchers instead of relying on machine translation alone.

## Common mistakes

1. Designing pixel-tight English layouts.
2. Concatenating strings.
3. Treating RTL as a mirror flip.
4. Assuming a Western name and address model.
5. Using flags to represent languages. A flag represents a country, and many languages span several.
6. Translating without context.

## How to apply it

Take a key screen and replace every label with strings 40 percent longer. Then mirror it for RTL. Note every break, and write three flexible-layout rules for your design system.`,
  takeaways: ["Internationalisation prepares the product; localisation adapts it to a locale.","Plan for text expansion of 30 percent or more and test with pseudo-localisation.","RTL requires mirroring flow and directional icons, not everything.","Dates, numbers, names, addresses and plurals vary; avoid hard-coded assumptions and concatenated strings.","Research real users in each market rather than relying on cultural stereotypes."],
  terms: [["Internationalisation (i18n)","Preparing a product to support multiple languages and regions without redesign."],["Localisation (l10n)","Adapting a product for a specific locale, including language, formats and content."],["Pseudo-localisation","A test that replaces text with longer, accented strings to expose layout problems early."]],
  reflect: "Lengthen every label on one screen by 40 percent and mirror it for RTL. List what breaks and write three flexible-layout rules.",
  links: [{"label":"W3C Internationalization (i18n) hub","url":"https://www.w3.org/International/"},{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: internationalization localization UX design RTL","url":"https://www.youtube.com/results?search_query=internationalization+localization+UX+design+RTL"},
  quiz: [{"q":"What is the difference between i18n and l10n?","options":["They are identical","i18n prepares a product for many locales; l10n adapts it to one","l10n is only translation of the logo","i18n is only for developers"],"answer":1,"why":"Internationalisation is groundwork; localisation is adaptation."},{"q":"What does pseudo-localisation reveal?","options":["Translation quality","Legal issues","Server load","Truncation and overflow before real translations exist"],"answer":3,"why":"Longer accented strings stress layouts early."},{"q":"Which usually should NOT be mirrored in RTL layouts?","options":["Navigation order","Back arrows","Progress indicators","Media playback controls"],"answer":3,"why":"Playback controls typically keep their orientation."},{"q":"Why avoid building sentences from concatenated fragments?","options":["It is slower","Word order and grammar differ across languages","It uses more memory","It breaks fonts"],"answer":1,"why":"Fragments cannot adapt to different grammar or order."},{"q":"The date 03/04/2025 is ambiguous because:","options":["Years vary","Formats differ between locales","It is too long","Calendars have no months"],"answer":1,"why":"US and many other regions order day and month differently."},{"q":"Why should you not use flags to represent languages?","options":["Flags are copyrighted","Flags are too small","Flags look old","A flag represents a country, and languages span several"],"answer":3,"why":"Languages and countries do not map one to one."},{"q":"Which form handles a name field best globally?","options":["Required first and last name fields","Initials only","Surname first only","A single full-name field with optional preferred name"],"answer":3,"why":"Not everyone has a first and last name structure."},{"q":"What does the lesson say about Hofstede's dimensions?","options":["Use them to stereotype users","They are broad generalisations and criticised, so research real users","They are legally required","They predict colour preference exactly"],"answer":1,"why":"They are coarse national-level generalisations."}]
}
,
{
  day: 56,
  minutes: 5,
  summary: "Plain language is not dumbing down; it is writing so that your intended reader can find, understand and act on what they need the first time.",
  body: `## Why content is part of design

Interfaces are mostly words. Labels, headings, instructions, errors, help and legal text decide whether people complete tasks, and unclear content is an accessibility barrier as much as low contrast is. Plain language means communication your audience can understand the first time they read or hear it. It serves people with cognitive and learning disabilities, language learners, tired and stressed users, and experts who simply want to move fast.

Plain language has a long policy history. In the United States, the Plain Writing Act of 2010 requires federal agencies to use clear communication, and the federal plainlanguage.gov guidelines are a useful practical resource. The UK Government Digital Service content style guide and the Content Design approach, popularised by Sarah Winters, similarly stress writing for user needs. The International Organization for Standardization has also published plain language standards. WCAG includes readability criteria at the AAA level, suggesting content should not require reading ability beyond lower secondary education level where possible.

## Know the reader first

Plain does not mean one fixed reading level. It means appropriate for your audience. A tool for oncologists can use clinical terms the audience knows; a public benefits form cannot. Research the vocabulary your users actually use, through interviews, search queries, support tickets and card sorting, and use their words rather than internal ones. If users say bill and your system says invoice, use bill.

## Core techniques

1. **Lead with what matters.** Put the main point or the action first. Use the inverted pyramid: the most important information at the top, supporting detail below.
2. **Use short sentences and short paragraphs.** Aim for roughly 15 to 20 words per sentence on average, varying rhythm. Very long sentences load working memory.
3. **Prefer active voice.** The team will review your request is clearer than Your request will be reviewed, and it makes clear who acts.
4. **Choose common words.** Use rather than utilise; help rather than facilitate; start rather than commence.
5. **Define or avoid jargon and acronyms.** If you must use a term, explain it at first use, and spell out acronyms.
6. **One idea per sentence, one purpose per page.**
7. **Be concrete.** Specific dates, amounts and steps beat vague phrases like as soon as possible.
8. **Use lists and headings** to make structure visible, so readers can scan. People rarely read web pages word by word; they scan for the thing they need.
9. **Address the reader directly** with you and we.
10. **Say what people can do, not only what they cannot.** Positive framing reduces friction and blame.

## Interface writing

- **Buttons** should start with a verb and say what happens: Save changes, Send message. Avoid vague labels such as Submit or OK where a specific one fits.
- **Errors** should explain what went wrong, why if useful, and how to fix it, in a calm tone and without blame. Something went wrong gives nothing to act on; Enter a date in the format DD/MM/YYYY does.
- **Empty states** should explain what belongs here and offer a next step.
- **Instructions** should appear where needed, in the order needed.
- **Links** should make sense out of context, since screen reader users often browse a list of links. Avoid click here and read more repeated many times.

## Readability measures, with caution

Formulas such as Flesch Reading Ease and Flesch-Kincaid Grade Level estimate difficulty from sentence length and syllables per word. They are quick and can flag problem passages, but they cannot judge meaning, familiarity or structure. A short sentence of unfamiliar jargon can score as easy while being impenetrable. Use them as a screening tool, then test with real readers, for instance by asking them to paraphrase a paragraph or complete a task using only the text.

## Tone and respect

Plain language is not childish or curt. Aim for the warm, direct tone of a knowledgeable colleague. Avoid humour in error and high-stress contexts, avoid unnecessary exclamation marks and avoid cultural idioms. Be careful with gendered or exclusionary language, and use words that name people respectfully.

## Common mistakes

- Writing for stakeholders and legal teams rather than users.
- Stuffing instructions into long paragraphs.
- Writing in the passive voice to avoid responsibility.
- Using internal product names and terms users do not know.
- Treating microcopy as the last coat of paint rather than part of the design.
- Cutting words so aggressively that meaning is lost.

## How to apply it

Take a paragraph of help or policy text from a real product. Rewrite it by leading with the action, splitting sentences, replacing jargon and adding a heading and list. Compare the word counts and the reading effort, and ask someone unfamiliar with the product to explain it back to you.`,
  takeaways: ["Plain language means your actual audience can understand it first time.","Lead with the main point, use short sentences, active voice and common words.","Use users' own vocabulary, found through research.","Buttons start with verbs; errors say what happened and how to fix it.","Readability scores screen text but real readers must test it."],
  terms: [["Plain language","Writing that the intended audience can find, understand and use the first time."],["Inverted pyramid","A structure that puts the most important information first."],["Content design","An approach that shapes content around user needs and tasks."]],
  reflect: "Rewrite one paragraph of real help or policy text using the techniques above, then ask someone to explain it back to you.",
  links: [{"label":"Plain Language Guidelines (plainlanguage.gov)","url":"https://www.plainlanguage.gov/"},{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: plain language UX writing microcopy","url":"https://www.youtube.com/results?search_query=plain+language+UX+writing+microcopy"},
  quiz: [{"q":"What does plain language mean?","options":["Communication the intended audience can understand the first time","Writing at a fixed low reading level for everyone","Avoiding all technical terms","Writing very short pages only"],"answer":0,"why":"Plain is defined relative to the audience, not a fixed level."},{"q":"Which button label best follows the lesson's guidance?","options":["Submit","OK","Save changes","Click here"],"answer":2,"why":"A verb plus object says what will happen."},{"q":"Where should the most important information go?","options":["At the end","In a footnote","At the start, following the inverted pyramid","In a tooltip"],"answer":2,"why":"Leading with what matters helps scanning readers."},{"q":"Which error message is best?","options":["Enter a date in the format DD/MM/YYYY","Something went wrong","Invalid input","Error 422"],"answer":0,"why":"It tells the user how to fix the problem."},{"q":"Why are readability formulas limited?","options":["They cannot judge meaning, familiarity or structure","They are expensive","They need printing","They only work on headings"],"answer":0,"why":"Short sentences of jargon can score as easy yet be unclear."},{"q":"Users call it a bill while your system says invoice. What should you do?","options":["Keep invoice","Use both randomly","Use bill, the users' word","Use a synonym such as statement"],"answer":2,"why":"Use the words your users actually use."},{"q":"Why avoid link text such as read more repeated many times?","options":["It is too short","It is slow","Screen reader users browse link lists, so links must make sense out of context","Links must be one word"],"answer":2,"why":"Ambiguous link text is meaningless in a list."},{"q":"Which is a recommended technique?","options":["Use one idea per sentence","Prefer passive voice","Use as many acronyms as possible","Hide steps in long paragraphs"],"answer":0,"why":"One idea per sentence reduces load."}]
}
,
{
  day: 57,
  minutes: 5,
  summary: "Product thinking means designing the right thing, not only designing the thing right, which requires understanding value, viability and the business around your craft.",
  body: `## From output to outcome

Many designers start their careers focused on **outputs**: screens, flows, prototypes, specs. Product thinking shifts attention to **outcomes**: changes in user behaviour and business results that make something worth building. A beautiful feature nobody needs is a failure; an average-looking feature that solves a real problem may be a success. Designers who think like product people are trusted with larger problems and earn a stronger voice in decisions.

## The four risks

Marty Cagan, whose books *Inspired* and *Empowered* are widely read in product management, describes four risks every product idea must address.

1. **Value risk:** will customers choose to use or buy it?
2. **Usability risk:** can users figure out how to use it?
3. **Feasibility risk:** can we build it with the time, skills and technology we have?
4. **Business viability risk:** does it work for the business, in terms of revenue, legal, brand, support and strategy?

Designers are traditionally responsible for usability, but a product thinker engages with all four. Prototypes are an efficient way to test value and usability before engineering commits, and designers can partner with engineers on feasibility and with business colleagues on viability.

## Problem before solution

Good product work begins with a clearly framed problem: who has it, how severe it is, how they cope now, and what success would look like. Teams often leap to a solution because it is concrete and satisfying. A useful habit is to write a problem statement that does not contain a solution, and to ask why until you reach something that matters to a person.

The **Jobs To Be Done** lens from day 26 helps here: people hire products to make progress in a situation. Teresa Torres's *Continuous Discovery Habits* (2021) describes a practice of regular customer contact and an **opportunity solution tree** that links a desired outcome to opportunities (customer needs, pain points, desires) and then to solutions and experiments. This keeps teams from jumping straight from goal to feature.

## Strategy, goals and metrics

Products sit within a strategy: a coherent choice about where to play and how to win. Without understanding the strategy, you cannot judge whether a design decision is good. Learn:

- Who the target customers are and why they would choose this product over alternatives.
- How the business makes money, and what the key levers are.
- What the current goals are. Many organisations use **OKRs** (objectives and key results) to express them: an inspiring objective with measurable results.
- Which metrics define success for your area, and how your work might move them.

Be wary of confusing activity with value. Shipping more features is not the goal; changing behaviour in a way that serves users and the business is.

## Trade-offs and constraints

Product work is trade-off work. Time, budget, technical debt, legal limits and competing priorities all constrain what is possible. Designers who respond to constraints by getting creative, for example proposing a smaller version that tests the riskiest assumption, are far more effective than those who defend an ideal. The **minimum viable product**, as described by Eric Ries in *The Lean Startup*, is the smallest thing that lets you learn; it is a learning vehicle, not a low-quality release. Plan for **appropriate** quality: a prototype to learn can be rough, while something that touches money or safety must be careful.

## Working with product managers and engineers

Product thinking is collaborative. Product managers often focus on prioritisation, strategy and stakeholder alignment, engineers on feasibility and quality, and designers on user experience, but the boundaries blur and the best work is shared. Co-create problem definitions, run discovery together, and make decisions in the open with evidence. Understand each partner's concerns, such as deadlines, risk and cost, and describe your design choices in terms of the outcomes they serve.

## Common mistakes

1. Solving the requested solution instead of the underlying problem.
2. Equating shipping with success.
3. Ignoring business constraints and then being surprised when designs are cut.
4. Treating research as a phase before the real work instead of continuous.
5. Presenting design as taste rather than evidence and rationale.
6. Chasing a metric in ways that harm users, a topic revisited in the dark patterns lesson.

## How to apply it

Take a feature you recently designed. Write down the user problem, the outcome you wanted, how you would measure it, and which of the four risks was highest. If you cannot answer one of these, that is the gap to close first. Then write a one-sentence proposal for the smallest experiment that could reduce that risk.`,
  takeaways: ["Shift focus from outputs to outcomes.","Cagan's four risks: value, usability, feasibility, business viability.","Frame the problem before choosing the solution.","Understand strategy, goals and metrics to judge design decisions.","Use the smallest experiment that tests the riskiest assumption."],
  terms: [["Outcome","A change in user behaviour or business result that makes work valuable, as opposed to an output."],["OKR","Objectives and key results: a goal-setting method pairing an objective with measurable results."],["MVP","The smallest thing that lets a team test an assumption and learn."]],
  reflect: "For a recent feature, write the user problem, intended outcome, metric and highest risk of the four. Propose the smallest experiment to reduce that risk.",
  links: [{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: product thinking for designers Marty Cagan four risks","url":"https://www.youtube.com/results?search_query=product+thinking+for+designers+Marty+Cagan+four+risks"},
  quiz: [{"q":"What is the difference between an output and an outcome?","options":["They are the same","An outcome is a screen","An output is a metric","An output is a deliverable; an outcome is a change in behaviour or results"],"answer":3,"why":"Outcomes are the effects that make outputs worthwhile."},{"q":"Which is NOT one of Cagan's four risks?","options":["Value","Aesthetic","Usability","Feasibility"],"answer":1,"why":"The four are value, usability, feasibility and business viability."},{"q":"Which risk asks whether customers will choose to use or buy the product?","options":["Feasibility","Value","Usability","Viability"],"answer":1,"why":"Value risk concerns desirability."},{"q":"Who wrote Continuous Discovery Habits?","options":["Marty Cagan","Eric Ries","Jakob Nielsen","Teresa Torres"],"answer":3,"why":"Teresa Torres wrote it and described the opportunity solution tree."},{"q":"A stakeholder asks for a feature. A product thinker first:","options":["Designs it immediately","Rejects it","Builds an MVP of everything","Explores the underlying problem and desired outcome"],"answer":3,"why":"Problem before solution."},{"q":"What is an MVP according to the lesson?","options":["A low-quality release","The smallest thing that lets you learn","A final product","A mockup for investors only"],"answer":1,"why":"It is a learning vehicle."},{"q":"What does OKR stand for?","options":["Outputs and key requirements","Objectives and key results","Outcome knowledge reports","Operations and key risks"],"answer":1,"why":"OKR means objectives and key results."},{"q":"Which is a common mistake?","options":["Treating research as continuous","Framing problems without solutions","Understanding strategy","Equating shipping with success"],"answer":3,"why":"Shipping does not guarantee value."}]
}
,
{
  day: 58,
  minutes: 5,
  summary: "You cannot improve what you cannot describe, so UX measurement turns user experience into signals you can track, using frameworks like HEART, task-based metrics and the System Usability Scale.",
  body: `## Why measure UX

Opinions about design are cheap and abundant. Metrics give a shared, evidence-based way to know whether an experience is improving, to prioritise work and to justify investment. Yet metrics can mislead, so the skill is choosing a small number of meaningful measures, linked to goals, and interpreting them with care.

## Behavioural and attitudinal measures

Two broad families exist. **Behavioural** metrics record what people do: whether they completed a task, how long it took, where they clicked, whether they came back. **Attitudinal** metrics record what people say or feel: satisfaction, perceived ease, trust. Each has blind spots, and the strongest measurement combines them.

## The HEART framework

Kerry Rodden, Hilary Hutchinson and Xin Fu, researchers at Google, published the HEART framework in 2010. It organises UX metrics into five categories:

- **Happiness:** attitudes such as satisfaction, perceived ease of use and likelihood to recommend.
- **Engagement:** the level of user involvement, such as frequency, intensity or depth of use.
- **Adoption:** new users of a product or feature.
- **Retention:** how many users come back over time.
- **Task success:** efficiency, effectiveness and error rate.

You rarely need all five. The accompanying process is **Goals-Signals-Metrics**. First state the goal of the product or feature. Then identify **signals**: the user behaviours or attitudes that would indicate the goal is being met. Then define the **metrics** that track those signals. For a photo-sharing feature, the goal might be that people share more memorable moments. A signal might be that users post after taking photos. A metric might be the percentage of weekly active users who post at least once. The discipline of working from goals prevents measuring whatever is easy.

## Usability metrics for tasks

In usability studies, three classic measures echo the ISO 9241 definition of usability as effectiveness, efficiency and satisfaction.

1. **Task success rate:** the percentage of participants who complete a task. It is the most basic and revealing measure. Binary success can be refined with partial success levels.
2. **Time on task:** how long successful completion takes. Shorter is usually better for efficiency tasks, though not for exploratory or entertainment contexts.
3. **Errors:** how many mistakes, and how severe, plus recoveries.

Other useful measures include **self-reported ease**, such as the Single Ease Question (a 7-point rating of how easy a task was) and **clicks or steps to completion**. Jeff Sauro and James Lewis have written extensively on the statistics of such measures, and one caution holds: small samples in qualitative tests give rough estimates, so report confidence intervals or treat percentages as directional.

## The System Usability Scale (SUS)

John Brooke developed SUS in 1986 at Digital Equipment Corporation as a quick, low-cost instrument. It has ten statements, alternating positive and negative in tone, such as I thought the system was easy to use and I found the system unnecessarily complex. Respondents rate each from strongly disagree to strongly agree on a five-point scale. Scoring converts responses to a single number from 0 to 100. This is not a percentage and should not be read as one. Research by Sauro and others found that the average SUS score across many studies is around 68, so a score above that is above average. Scores around 80 are generally considered good.

SUS gives a reliable overall impression with small samples and works across technologies, making it excellent for benchmarking and comparing versions. Its limitation is that it does not tell you what to fix. Pair it with task observation.

## Choosing and using metrics well

- **Tie every metric to a decision.** If no result would change what you do, do not track it.
- **Use leading and lagging indicators.** Retention is lagging and slow; task success in a test is leading.
- **Beware vanity metrics.** Page views or downloads can rise while value falls.
- **Measure before and after.** Without a baseline you cannot claim improvement.
- **Avoid single-metric obsession.** Optimising one number, such as time on site, can harm users. Balance with a counter-metric.
- **Remember Goodhart's law.** When a measure becomes a target, it ceases to be a good measure.

## Common mistakes

1. Reporting SUS as a percentage.
2. Using satisfaction surveys alone with no behavioural data.
3. Measuring everything and acting on nothing.
4. Comparing scores across different tasks or populations without care.
5. Treating small-sample percentages as precise.

## How to apply it

Pick a feature. Write one goal, two signals and one metric per signal using Goals-Signals-Metrics. Decide which of the metrics is behavioural and which is attitudinal, then add one task-based measure for a usability test.`,
  takeaways: ["Combine behavioural and attitudinal measures.","HEART covers Happiness, Engagement, Adoption, Retention, Task success, via Goals-Signals-Metrics.","Task success, time on task and errors are core usability measures.","SUS is a ten-item questionnaire scoring 0 to 100, averaging about 68; it is not a percentage.","Tie metrics to decisions and beware vanity metrics."],
  terms: [["HEART","Google's framework: Happiness, Engagement, Adoption, Retention, Task success."],["SUS","System Usability Scale, a ten-item questionnaire producing a 0 to 100 score."],["Task success rate","The percentage of participants who complete a task."]],
  reflect: "For one feature write a goal, two signals and a metric for each. Mark each metric behavioural or attitudinal and add one task-based measure.",
  links: [{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"},{"label":"Laws of UX","url":"https://lawsofux.com/"}],
  video: {"label":"Search: HEART framework Google UX metrics","url":"https://www.youtube.com/results?search_query=HEART+framework+Google+UX+metrics"},
  quiz: [{"q":"What are the five categories of HEART?","options":["Health, Effort, Accuracy, Reach, Time","Happiness, Efficiency, Appeal, Revenue, Trust","Happiness, Engagement, Adoption, Retention, Task success","Help, Ease, Access, Reliability, Trust"],"answer":2,"why":"HEART is Happiness, Engagement, Adoption, Retention, Task success."},{"q":"In Goals-Signals-Metrics, signals are:","options":["User behaviours or attitudes that indicate a goal is met","The final numbers","The company goals","Survey questions only"],"answer":0,"why":"Signals sit between goals and metrics."},{"q":"The SUS score range is:","options":["0 to 100, not a percentage","0 to 10","1 to 5","0 to 1000"],"answer":0,"why":"SUS scores 0 to 100 but are not percentages."},{"q":"Approximate average SUS score across many studies?","options":["38","50","68","92"],"answer":2,"why":"The widely cited benchmark is about 68."},{"q":"Who developed SUS in 1986?","options":["Jeff Sauro","Kerry Rodden","John Brooke","Jakob Nielsen"],"answer":2,"why":"John Brooke created it at Digital Equipment Corporation."},{"q":"A behavioural metric would be:","options":["Percentage of users who return within seven days","Satisfaction rating","Perceived ease","Likelihood to recommend"],"answer":0,"why":"Returning is observed behaviour."},{"q":"Which is a vanity metric risk?","options":["Total downloads rising while value falls","Task success rate","Error rate","Baseline comparison"],"answer":0,"why":"Vanity metrics look good without reflecting value."},{"q":"Goodhart's law states that:","options":["Surveys are unreliable","Averages are best","When a measure becomes a target it ceases to be a good measure","Small samples are precise"],"answer":2,"why":"Targeting a metric invites gaming and distortion."}]
}
,
{
  day: 59,
  minutes: 5,
  summary: "A/B testing turns design decisions into controlled experiments, but its power depends on a clear hypothesis, enough data and the discipline to avoid fooling yourself.",
  body: `## What an A/B test is

In an **A/B test**, also called a randomised controlled experiment, users are randomly assigned to see either version A (the control, usually the current design) or version B (the variant), and a pre-chosen metric is compared between groups. Random assignment is what makes the method powerful: since the groups differ only by chance and the change, differences in outcome can be attributed to the change. This is why A/B testing can establish causation, something observational analytics cannot.

Large technology companies run thousands of such experiments a year. Ron Kohavi, Diane Tang and Ya Xu's book *Trustworthy Online Controlled Experiments* (2020) is the standard reference, and it reports that most ideas fail to improve the target metric, which is a good reminder that intuition about what works is often wrong.

## Designing a good experiment

1. **Start with a hypothesis.** Format it as: we believe that changing X for audience Y will cause Z, because of insight W. The reason matters, since it connects the test to research and lets you learn even from a loss.
2. **Choose a primary metric.** Select one main success metric in advance, tied to the goal, such as completed purchases or successful sign-ups. Add **guardrail metrics** that must not worsen, such as page speed, refunds or support contacts.
3. **Define the unit and population.** Usually the user, assigned consistently so the same person always sees the same version.
4. **Calculate sample size before starting.** Sample size depends on the baseline rate, the smallest effect you care about (the minimum detectable effect), the significance level and the desired power. Small effects on low baseline rates need large samples.
5. **Decide the duration up front.** Run for full weeks to cover weekday and weekend behaviour, and long enough to reach the planned sample.
6. **Randomise properly and check.** Verify the traffic split matches the plan. A mismatch, called a sample ratio mismatch, signals a bug that invalidates results.

## Reading the result

The usual approach is **frequentist hypothesis testing**. The **p-value** is the probability of seeing a difference at least as large as the one observed if there were actually no difference. A conventional threshold is 0.05. It is not the probability that the variant is better, a very common misreading. A **confidence interval** is more informative since it shows a plausible range for the effect size. **Statistical significance** is not **practical significance**: a tiny but significant lift may not be worth the cost.

Some teams use **Bayesian** methods, which express the probability that B beats A, and which handle some stopping questions differently. Either way, plan the analysis before looking.

## Classic traps

- **Peeking and early stopping.** Checking results daily and stopping when significance appears inflates false positives dramatically. Either fix the sample size and wait, or use sequential methods designed for continuous monitoring.
- **Multiple comparisons.** Testing many metrics or many variants raises the chance that something looks significant by luck. Pre-specify the primary metric and correct for many comparisons.
- **Novelty and primacy effects.** Users may click a new design out of curiosity, or struggle with change at first. Short tests can mislead; watch whether the effect persists.
- **Seasonality and external events.** A holiday can distort results. Run control and variant simultaneously.
- **Interference.** In social or marketplace products, one user's experience affects others, violating assumptions of independence.
- **Winner's curse.** The effects of winning tests tend to be overestimated, so replicate important results.
- **Over-optimising the local metric.** A button that boosts clicks but increases refunds is a loss. Dark patterns often win A/B tests while harming trust, which is why guardrails and ethics matter.

## When not to A/B test

Not every question suits an experiment. With low traffic, you cannot reach significance in a reasonable time. For brand-new products or radical redesigns, usability testing and interviews reveal why problems occur and are better suited. A/B tests tell you what happened, not why. They also cannot test things you have not thought of, and optimising small variations may trap you at a local maximum. Use qualitative research to generate bold hypotheses and A/B testing to validate them.

## Design's role

Designers add the most value upstream and downstream: forming hypotheses from research, ensuring variants are well designed and accessible and not hastily built, defining guardrails around user wellbeing, and interpreting results with qualitative follow-up to learn why.

## How to apply it

Write a complete test plan for one change: hypothesis with reasoning, primary metric, two guardrails, population, minimum detectable effect and planned duration. Then list which traps from this lesson are most likely to affect it.`,
  takeaways: ["Random assignment lets A/B tests establish causation.","Write a hypothesis with reasoning, a primary metric and guardrails before starting.","Calculate sample size and duration in advance; do not peek and stop early.","A p-value is not the probability that the variant is better.","A/B tests show what happened, not why; combine with qualitative research."],
  terms: [["Guardrail metric","A metric that must not worsen during an experiment, protecting against harmful wins."],["Statistical power","The probability that a test detects a real effect of a given size."],["Sample ratio mismatch","A deviation between planned and actual traffic split that signals a bug."]],
  reflect: "Write a one-page test plan for a design change: hypothesis, primary metric, two guardrails, population, minimum detectable effect, duration.",
  links: [{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: A/B testing statistics pitfalls peeking","url":"https://www.youtube.com/results?search_query=A%2FB+testing+statistics+pitfalls+peeking"},
  quiz: [{"q":"Why can A/B tests establish causation?","options":["They use large screens","Random assignment makes groups differ only by chance and the change","They are quick","They use surveys"],"answer":1,"why":"Randomisation isolates the effect of the change."},{"q":"Which book is the standard reference on online experiments?","options":["The Design of Everyday Things","Don't Make Me Think","Mismatch","Trustworthy Online Controlled Experiments"],"answer":3,"why":"Kohavi, Tang and Xu wrote it in 2020."},{"q":"What is a p-value?","options":["The probability the variant is better","The effect size","The sample size","The probability of seeing such a difference if there were no real difference"],"answer":3,"why":"It assumes no true difference; it is not the probability B is better."},{"q":"Checking daily and stopping as soon as significance appears causes:","options":["Lower costs","Inflated false positives","Better power","Stronger causation"],"answer":1,"why":"Peeking inflates false positive risk."},{"q":"What is the purpose of a guardrail metric?","options":["To speed up the test","To make sure the change does not harm important outcomes","To pick the winner","To reduce sample size"],"answer":1,"why":"Guardrails protect against wins that cause harm elsewhere."},{"q":"Your site has very low traffic. Which approach is more suitable?","options":["A/B test for small effects","Run for one hour","Peek often","Usability testing and interviews"],"answer":3,"why":"Low traffic cannot reach significance; qualitative methods reveal why."},{"q":"A sample ratio mismatch suggests:","options":["A great result","More power","A novelty effect","A bug in assignment that invalidates results"],"answer":3,"why":"The split deviates from the plan, indicating a problem."},{"q":"Users click a new design out of curiosity at first. This is a:","options":["Winner's curse","Novelty effect","Sample ratio mismatch","Guardrail"],"answer":1,"why":"Initial interest can fade, so short tests may mislead."}]
}
,
{
  day: 60,
  minutes: 5,
  summary: "Numbers tell you what is happening and how much; people tell you why. The strongest design decisions come from deliberately combining both.",
  body: `## Two kinds of evidence, one aim

**Quantitative** research produces numerical data from many people: analytics, surveys, A/B tests, task success rates. It answers questions of how many, how much and how often. **Qualitative** research produces rich descriptive data from fewer people: interviews, observation, diary studies, usability sessions. It answers why, how and what it is like. Neither is superior. Each is strong where the other is weak, and relying on one alone creates predictable errors.

Christian Rohrer's widely used framework from the Nielsen Norman Group, *When to Use Which User-Experience Research Methods*, arranges methods along two axes. One runs from **attitudinal** (what people say) to **behavioural** (what people do). The other runs from **qualitative** to **quantitative**. It also considers the context of use. The point is that every method sits somewhere on this map, so a mix of methods gives coverage that any single one cannot.

## What each does well and badly

Quantitative strengths: generalisability across a population, measuring magnitude, detecting trends and differences, tracking change over time and supporting confident prioritisation. Weaknesses: it shows what, not why; it can only measure what you thought to instrument; and it can hide distinct subgroups inside averages.

Qualitative strengths: discovering unknown problems and needs, understanding motivation and context, generating hypotheses and explaining surprising numbers. Weaknesses: small samples cannot say how common something is; findings can be swayed by researcher framing; and vivid anecdotes may be mistaken for typical cases.

## Triangulation

**Triangulation** means using multiple methods, data sources or researchers to examine the same question, so that agreement increases confidence and disagreement reveals something worth investigating. The term in social science is associated with Norman Denzin, who described several types. If analytics show many users abandon at the address step, interviews explain why, and a follow-up survey sizes how widespread that reason is, you have three angles on one problem.

## Mixed-methods designs

Social scientists, notably John Creswell, describe common mixed-methods sequences that map well to UX work.

1. **Explanatory sequential (quant then qual).** Start with numbers to find a pattern, then use qualitative work to explain it. Example: a drop in retention in week two, followed by interviews with lapsed users.
2. **Exploratory sequential (qual then quant).** Start with interviews to discover themes and vocabulary, then use a survey or experiment to measure their prevalence or test a solution. Example: interviews reveal five reasons for cancelling, then a survey estimates how common each is.
3. **Convergent (parallel).** Collect both at the same time and compare. Example: run a usability test with task metrics while collecting analytics from the live product.

Choose the design by the question. If you do not yet know what is going on, begin qualitatively. If you know what but not why, follow numbers with qualitative work. If you know the reasons but need to size or prioritise them, measure.

## Examples in practice

A product team sees a 40 percent drop-off on a checkout shipping step (quant). Session recordings and five usability tests show users cannot find how to enter a gift address and think the form requires their own (qual). A fix is designed, then A/B tested (quant) with checkout completion as the primary metric. After launch, a short in-product survey and support ticket review check that confusion has declined (both). Each method supplied what the others could not.

## Pitfalls

- **Quant without qual:** optimising what is measurable and missing what matters, or inventing explanations for a metric movement.
- **Qual without quant:** over-generalising from five participants, or prioritising the loudest story.
- **Cherry-picking:** using one method selectively to support a decision already made.
- **Treating survey answers as behaviour.** People are poor at predicting and reporting their own behaviour; compare what they say with what they do.
- **Simpson's paradox and hidden segments:** an overall trend can reverse within subgroups. Segment your numbers and look for who is behind the average.
- **Mismatched definitions:** a metric labelled engagement means different things in different tools.

## Communicating mixed evidence

Pair a number with a story: a chart showing the problem's scale, and a quote or clip showing what it feels like. Stakeholders often trust numbers and remember stories, and together they persuade without overstating certainty. State confidence honestly: say what you know, how you know it and what remains uncertain.

## How to apply it

Choose one product question you currently have. Write it down and decide whether you need what, why, or how many. Plan a two-step sequence, such as quant then qual or the reverse, naming the specific methods and what each will contribute. Note one way each step could mislead you.`,
  takeaways: ["Quant tells you what and how much; qual tells you why.","Rohrer's framework maps methods on attitudinal-behavioural and qualitative-quantitative axes.","Triangulation increases confidence and exposes disagreements worth investigating.","Common sequences: explanatory (quant then qual), exploratory (qual then quant), convergent.","Combine a number with a story when communicating evidence."],
  terms: [["Triangulation","Using multiple methods or sources on the same question to cross-check findings."],["Mixed methods","Research designs that deliberately combine qualitative and quantitative approaches."],["Attitudinal vs behavioural","What people say versus what people do."]],
  reflect: "Pick a live product question and plan a two-step mixed-methods sequence. Name each method, what it contributes and how it could mislead you.",
  links: [{"label":"Nielsen Norman Group - When to Use Which User-Experience Research Methods","url":"https://www.nngroup.com/articles/which-ux-research-methods/"},{"label":"Nielsen Norman Group - Articles hub","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: mixed methods UX research qualitative quantitative","url":"https://www.youtube.com/results?search_query=mixed+methods+UX+research+qualitative+quantitative"},
  quiz: [{"q":"Which question is best answered by qualitative research?","options":["Why do users abandon the address step","How many users churned last month","What is the conversion rate","What is the average session length"],"answer":0,"why":"Qualitative methods explain why and how."},{"q":"Rohrer's framework arranges methods along which axes?","options":["Cost and time","Remote vs in person","Attitudinal vs behavioural and qualitative vs quantitative","Small vs large teams"],"answer":2,"why":"Those are the two main axes."},{"q":"What is triangulation?","options":["Using three designers","Testing three variants","Examining one question with multiple methods or sources","Writing three reports"],"answer":2,"why":"Multiple angles increase confidence."},{"q":"Retention fell in week two. You interview lapsed users to find out why. This is:","options":["Explanatory sequential","Exploratory sequential","Convergent","Purely qualitative"],"answer":0,"why":"Numbers first, then qualitative explanation."},{"q":"Interviews reveal five reasons for cancelling and you survey to size each. This is:","options":["Exploratory sequential","Explanatory sequential","Convergent","Observational"],"answer":0,"why":"Qualitative discovery then quantitative measurement."},{"q":"A key weakness of qualitative research is:","options":["It cannot explain anything","It is always biased","Small samples cannot say how common something is","It requires code"],"answer":2,"why":"Prevalence needs larger samples."},{"q":"Which is a hazard of quantitative data alone?","options":["Too much empathy","Excessive detail","Missing why and inventing explanations","Slow collection only"],"answer":2,"why":"Numbers show what happened, not why."},{"q":"An overall trend reverses within subgroups. This is related to:","options":["Simpson's paradox","The Hawthorne effect","Fitts's Law","Hick's Law"],"answer":0,"why":"Hidden segments can reverse aggregate trends."}]
}
);
