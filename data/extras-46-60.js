window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
"46": {
"visuals": [
{"type":"layers","title":"Five atomic levels","caption":"Each level is built from the one below it, from atoms up to pages.","after":1,"levels":[{"t":"Pages","d":"Templates filled with real, representative content"},{"t":"Templates","d":"Organisms placed in a page layout, no real content"},{"t":"Organisms","d":"Distinct sections like a header or product grid"},{"t":"Molecules","d":"Small groups of atoms working as a unit"},{"t":"Atoms","d":"Label, input, button, icon, colour, type style"}]},
{"type":"compare","title":"Configure vs compose","caption":"Configure small things, compose large things with slots.","after":2,"left":{"title":"Configuration","items":["Many props and options","Starts convenient","Ends as tangled conditionals","Brittle over time"]},"right":{"title":"Composition","items":["Frame with slots","Fill with existing parts","Each part stays simple","Allows unpredicted layouts"]}}
],
"notes": {
"oneLiner":"Build interfaces from small reusable parts, change at the lowest level, and test with real content.",
"sections":[
{"h":"Why compose","items":["Every interface = small things assembled into bigger things","Compose on purpose → consistency, speed, cheaper change","Compose by accident → forty cards, button blue in six places","Brad Frost, 2013: atomic design, borrowed from chemistry"]},
{"h":"Five levels","items":["Atoms = label, input, button, icon, colour, type style","Molecules = atoms as a unit, e.g. label + input + hint = form field","Organisms = header, product grid with filters","Templates = organisms in layout, no real content (skeleton)","Pages = template + real content → tests if system survives reality","Mental model, not strict hierarchy; do not argue molecule vs organism"]},
{"h":"Composition vs configuration","items":["Configurable card = many props → tangle of conditionals","Composable card = container with slots (media, header, body, actions)","Rule: configure small (button size, variant); compose large (card contents)"]},
{"h":"Payoff and practice","items":["Change corner radius in atoms → ripples up through everything","Figma: name by function, auto layout, nested instances, slots","Build pages from templates so the system is exercised","Audit a screen: circle repeats, reconcile near-duplicates (two input heights, three greys)"]}
],
"mnemonic":{"phrase":"A Mighty Octopus Takes Pictures","expands":"Atoms, Molecules, Organisms, Templates, Pages, smallest to largest."},
"mistakes":["Over-atomising: extracting components used only once adds cost, no reuse.","Abstracting after seeing a pattern once; wait until about three times.","Polishing atoms but never testing templates and pages with real content."],
"recall":[
{"q":"Order the five atomic levels.","a":"Atoms, molecules, organisms, templates, pages."},
{"q":"What is the difference between a template and a page?","a":"A template has structure only; a page has real content."},
{"q":"Configure or compose a card?","a":"Compose it with slots; configure only small things."},
{"q":"Why change the corner radius in atoms?","a":"One change ripples upward through all components."},
{"q":"Is atomic design a strict taxonomy?","a":"No, it is a mental model for parts and wholes."}
]
}
},
"47": {
"visuals": [
{"type":"hub","title":"What good docs answer","caption":"Seven questions a busy person asks, in order.","after":1,"center":"Component docs","spokes":[{"t":"When to use","d":"Plus when not to, and what instead"},{"t":"Looks","d":"Live variants and states"},{"t":"Use well","d":"Do and do not, content rules"},{"t":"Behaviour","d":"Interaction, keyboard, responsive, motion"},{"t":"Accessibility","d":"Roles, labels, focus, contrast"},{"t":"Implement","d":"Code, props, tokens, library link"},{"t":"Changes","d":"Changelog and versioning"}]},
{"type":"spectrum","title":"Governance models","caption":"Ownership spreads from one person to many teams.","after":3,"left":"Few owners","right":"Shared ownership","marks":[{"t":"Solitary","pos":8},{"t":"Centralised","pos":45},{"t":"Federated","pos":90}]}
],
"notes": {
"oneLiner":"A design system succeeds only when people understand, trust and use it, so docs and governance are product work.",
"sections":[
{"h":"Adoption is the measure","items":["Great library + no discoverability = people route around it","Levers: documentation, governance, relationships","Treat system as product, users as customers","Research pain points, office hours, roadmap, celebrate good adopters"]},
{"h":"Good docs","items":["Seven questions: when to use, looks, use well, behaviour, accessibility, implement, changes","Decision guidance beats pixel description (one primary button per page)","Write for scanning; keep design and code docs together","Owner + last-reviewed date; stale docs worse than none"]},
{"h":"Governance models","items":["Solitary = fast and coherent, fragile","Centralised = consistent, but bottleneck and out of touch","Federated = co-owned by teams, core coordinates; needs clear process","Organisations move through them as they grow"]},
{"h":"Contribution","items":["Flow: propose → check existing → design and a11y review → build and document → release with changelog","Inclusion criterion e.g. needed by two or more teams","Transparent no with reason beats silent delay","Track one-offs so recurring patterns can graduate"]}
],
"mnemonic":{"phrase":"Docs Guide, Teams Adopt","expands":"Documentation and governance (Guide) drive adoption (Adopt) by teams."},
"mistakes":["Launching with a big announcement and no ongoing support.","Documenting what exists but not when to use it.","Mandating adoption instead of making the system the easiest path."],
"recall":[
{"q":"What is the real measure of a design system?","a":"Adoption."},
{"q":"Name the three governance models.","a":"Solitary, centralised, federated."},
{"q":"Why is stale documentation worse than none?","a":"People trust it and act on wrong information."},
{"q":"Sensible inclusion criterion for new components?","a":"Needed by at least two teams."},
{"q":"Example of a vanity adoption metric?","a":"Number of components published."}
]
}
},
"48": {
"visuals": [
{"type":"flow","title":"How a theme resolves","caption":"Components use only semantic names, so swapping the mapping swaps the theme.","after":0,"steps":[{"t":"Primitive tokens","d":"Raw values, such as a blue at 600"},{"t":"Semantic tokens","d":"Purpose names like action-primary-background"},{"t":"Theme mapping","d":"Light or dark points names at primitives"},{"t":"Components","d":"Refer only to semantic names"}]},
{"type":"compare","title":"Dark mode is not inversion","caption":"Each light-theme habit needs a deliberate dark-theme answer.","after":1,"left":{"title":"Naive inversion","items":["Pure black, pure white","Shadows for depth","Same vivid brand colours","Assume contrast still passes"]},"right":{"title":"Designed dark theme","items":["Dark grey, off-white text","Lighter higher surfaces","Lighter, desaturated brand colour","Re-test every pairing"]}}
],
"notes": {
"oneLiner":"Dark mode is a second, carefully designed theme, and role-named tokens make it manageable.",
"sections":[
{"h":"Theming","items":["Theme = values that change look, not what it is","Light, dark, brands, high-contrast, white-label are all themes","Primitive = raw value; semantic = purpose; theme = semantic → primitive map","Switch theme = switch mapping, no component edits","blue-500 locks to a value; action-primary-background is flexible"]},
{"h":"Not just inversion","items":["No pure black or pure white; dark grey + off-white","Elevation: lighter surfaces, since shadows hard to see","Desaturate and lighten vivid brand colours","Re-check contrast: 4.5:1 normal text, 3:1 large text and UI","Logos, photos, transparent diagrams need dark versions"]},
{"h":"Why people use it","items":["Low-light comfort, OLED battery, preference","Eye-strain evidence mixed; astigmatism can make light-on-dark harder","Offer the choice; do not assume dark is better"]},
{"h":"Implementation","items":["Follow system preference, store manual override","Avoid flash of wrong theme on load","Dark states for hover, pressed, focus, disabled, selected, error","Density and reduced motion are modes too"]}
],
"mnemonic":{"phrase":"Name the Role, Not the Colour","expands":"Semantic tokens named by purpose let one component set serve every theme."},
"mistakes":["Naming tokens by colour, locking them into one theme.","Auto-inverting and shipping without checking contrast.","Testing only designed screens, not empty, error and loading ones."],
"recall":[
{"q":"What is a theme in token terms?","a":"A mapping from semantic tokens to primitives."},
{"q":"How is elevation shown in dark mode?","a":"Higher surfaces are lighter."},
{"q":"Contrast needed for normal text?","a":"4.5:1."},
{"q":"Does dark mode always reduce eye strain?","a":"No, evidence is mixed; offer a choice."},
{"q":"Name two non-colour themes.","a":"Density and reduced motion."}
]
}
},
"49": {
"visuals": [
{"type":"hub","title":"Eight things engineers need","caption":"A happy-path frame covers almost none of these.","after":1,"center":"Handoff","spokes":[{"t":"Structure","d":"Components, one-offs, nesting"},{"t":"All states","d":"Hover, focus, empty, error, loading"},{"t":"Behaviour","d":"Click, animation, keyboard, focus"},{"t":"Responsive","d":"Breakpoint changes and reflow"},{"t":"Tokens","d":"Names, not raw values"},{"t":"Content rules","d":"Lengths, truncation, formats"},{"t":"Accessibility","d":"Headings, labels, focus order"}]},
{"type":"flow","title":"Continuous collaboration","caption":"Work together before and after the build, not only at one handoff.","after":3,"steps":[{"t":"Early review","d":"Engineers see rough designs"},{"t":"Definition of ready","d":"States, copy, acceptance criteria"},{"t":"Pair on tricky parts","d":"Animation, data viz, responsive"},{"t":"Build","d":"Implementation against shared tokens"},{"t":"Design QA","d":"Check behaviour and accessibility"}]}
],
"notes": {
"oneLiner":"Handoff is a continuous conversation, not a baton pass, so share language, constraints and ownership early.",
"sections":[
{"h":"The myth","items":["Baton pass fails: design and implementation are entangled","Designs omit states; content, browsers, data change things","Aim: continuous collaboration → small, uneventful handoff"]},
{"h":"What engineers need","items":["Structure, all states, behaviour, responsive rules","Tokens not values, content rules, accessibility intent, rationale","Happy-path only = every other decision delegated to someone with less context"]},
{"h":"Tools and alignment","items":["Dev Mode shows measures, tokens, code hints","Tools cannot infer behaviour, focus order, content rules, intent","Match Figma and coded components by name, variants, tokens","Annotations: short, specific, where the question arises"]},
{"h":"Working together","items":["Involve engineers early: feasibility cheap to fix","Ready = states, copy, acceptance criteria; done = checked incl. accessibility","Design in the medium's grain","Design QA: states, tokens, interaction, a11y; skip single pixels","Tickets: screenshot, expected behaviour, priority","Same words for components, states, tokens"]}
],
"mnemonic":{"phrase":"Hand In Hand, Not Over a Wall","expands":"Handoff works when design and engineering collaborate continuously."},
"mistakes":["Delivering only happy-path screens.","Handing over at the end instead of involving engineers during exploration.","Treating pixel perfection as the quality bar rather than behaviour and accessibility."],
"recall":[
{"q":"Why does baton-pass handoff fail?","a":"Design and implementation are entangled; designs omit cases."},
{"q":"Why tokens rather than values?","a":"Changes flow through code from one source."},
{"q":"What can tools not infer?","a":"Behaviour, focus order, content rules, intent."},
{"q":"Define ready and done.","a":"Ready: states, copy, criteria. Done: build checked incl. accessibility."},
{"q":"How treat engineer pushback?","a":"As information about a possible design flaw."}
]
}
},
"50": {
"visuals": [
{"type":"hub","title":"POUR principles","caption":"Every WCAG success criterion sits under one of four principles.","after":1,"center":"WCAG POUR","spokes":[{"t":"Perceivable","d":"Alt text, captions, contrast, reflow"},{"t":"Operable","d":"Keyboard, time, targets, navigation"},{"t":"Understandable","d":"Language, predictability, error help"},{"t":"Robust","d":"Semantic markup, names, roles, status"}]},
{"type":"layers","title":"Conformance levels","caption":"Most contracts target AA, the middle level.","after":2,"levels":[{"t":"AAA","d":"Highest; not a blanket policy"},{"t":"AA","d":"Usual legal and policy target"},{"t":"A","d":"Minimum; failing blocks some users"}]}
],
"notes": {
"oneLiner":"WCAG turns accessibility into testable criteria organised as POUR, and it is a floor, not a ceiling.",
"sections":[
{"h":"What WCAG is","items":["W3C standard through WAI; basis of many laws and procurement rules","2.0 in 2008, 2.1 in 2018, 2.2 in October 2023","Testable success criteria: met or not","Meeting all does not guarantee a good experience → floor not ceiling"]},
{"h":"POUR","items":["Perceivable = alt text, captions, contrast, reflow, not colour alone","Operable = keyboard, enough time, no flashing over 3 per second, 24 by 24 px targets (2.2)","Understandable = declared language, predictable, errors in text, no re-entry","Robust = semantic markup, names/roles/values, announced status messages"]},
{"h":"Levels","items":["A = minimum","AA = usual target: 4.5:1 text (3:1 large), 3:1 UI, reflow, visible focus","AAA = highest, not blanket policy","Contracts say WCAG 2.2 AA"]},
{"h":"Docs and design","items":["Understanding docs explain intent; Techniques list methods and failures","Quick Reference filters by level and topic","Designers decide contrast, size, labels, focus, errors, heading structure"]}
],
"mnemonic":{"phrase":"Pour Accessibility Into the Cup","expands":"POUR: Perceivable, Operable, Understandable, Robust."},
"mistakes":["Treating accessibility as a late audit rather than a design input.","Relying on automated scanners alone; they detect only part of the issues.","Trusting overlays that promise one-click compliance."],
"recall":[
{"q":"What does POUR stand for?","a":"Perceivable, Operable, Understandable, Robust."},
{"q":"Usual legal target level?","a":"AA."},
{"q":"AA text contrast ratios?","a":"4.5:1 normal, 3:1 large text."},
{"q":"A WCAG 2.2 addition on targets?","a":"Minimum 24 by 24 CSS pixels."},
{"q":"Why is WCAG a floor?","a":"Passing criteria can still be hard to use."}
]
}
},
"51": {
"visuals": [
{"type":"flow","title":"From markup to speech","caption":"Screen readers read the accessibility tree, not the pixels.","after":0,"steps":[{"t":"Page structure","d":"Semantic HTML and design choices"},{"t":"Accessibility tree","d":"Role, name, state, value per element"},{"t":"Screen reader","d":"JAWS, NVDA, VoiceOver, TalkBack"},{"t":"User hears","d":"What it is, called, and its state"}]},
{"type":"compare","title":"Native vs ARIA","caption":"Prefer native elements; ARIA adds semantics but no behaviour.","after":3,"left":{"title":"Native HTML","items":["Role built in","Keyboard behaviour built in","States for free","Reliable"]},"right":{"title":"ARIA on a div","items":["Adds semantics only","No keyboard support added","Easy to misuse","Needs APG patterns"]}}
],
"notes": {
"oneLiner":"Screen readers read semantics, not pixels, so use the right element for the job and name everything.",
"sections":[
{"h":"Accessibility tree","items":["Browser builds tree: role, name, state, value","JAWS, NVDA, VoiceOver, TalkBack read from it","Styled div button = no role, no focus, no Enter/Space → may not exist"]},
{"h":"Native HTML first","items":["Headings = outline; levels by structure not size","Landmarks: header, nav, main, aside, footer","Button = action, link = navigate","Visible labels on form controls; placeholder is not a label","Real table headers; lists announce count"]},
{"h":"Names and alternatives","items":["Icon-only button needs text name (Close, Search)","Informative alt = purpose; decorative alt = empty","Reading order follows code, not visuals","Visible text matches accessible name for voice control"]},
{"h":"ARIA","items":["Adds semantics, not behaviour or keyboard","First rule: native element beats ARIA","aria-label/labelledby name; aria-expanded state; aria-live announces updates","aria-hidden never on focusable elements","APG gives patterns for tabs, menus, dialogs","Dynamic content: plan announcements and focus"]}
],
"mnemonic":{"phrase":"Role, Name, State, Value","expands":"The four things the accessibility tree holds for each element."},
"mistakes":["Using divs and spans for buttons and links.","Placeholder text as the only label.","Adding ARIA to fix what the right element would solve."],
"recall":[
{"q":"What do screen readers read from?","a":"The accessibility tree."},
{"q":"What is the first rule of ARIA?","a":"Use a native element if one gives the semantics."},
{"q":"Does ARIA add keyboard support?","a":"No, only semantics."},
{"q":"Alt text for decorative images?","a":"Empty alt."},
{"q":"How announce an error without moving focus?","a":"An aria-live region."}
]
}
},
"52": {
"visuals": [
{"type":"hub","title":"Basic keyboard model","caption":"Native elements follow these; custom components must reproduce them.","after":1,"center":"Keyboard","spokes":[{"t":"Tab","d":"Forward; Shift+Tab goes back"},{"t":"Enter","d":"Activates links and buttons"},{"t":"Space","d":"Buttons and checkbox toggles"},{"t":"Arrows","d":"Move inside tabs, menus, radios"},{"t":"Escape","d":"Closes dialogs, menus, popovers"}]},
{"type":"flow","title":"Modal focus management","caption":"Focus goes in, stays in, then returns to the trigger.","after":4,"steps":[{"t":"Open dialog","d":"Move focus into the dialog"},{"t":"Trap inside","d":"Tab cycles within while open"},{"t":"Escape or close","d":"Dialog dismisses"},{"t":"Return focus","d":"Back to the opening element"}]}
],
"notes": {
"oneLiner":"If it cannot be used by keyboard alone, it excludes many people, and focus design is where designers slip.",
"sections":[
{"h":"Who and why","items":["Screen reader users, motor impairments, switch, sip-and-puff, voice control","Also injuries, broken trackpads, power users","2.1.1: all functionality by keyboard; no keyboard traps"]},
{"h":"Key model","items":["Tab/Shift+Tab move; Enter activates links and buttons; Space buttons and checkboxes","Arrows within widgets; Escape closes","Custom components must reproduce; follow APG"]},
{"h":"Focus order and visible","items":["Order matches visual and reading order (2.4.3); CSS repositioning breaks it","Focus visible (2.4.7): never remove outline without replacement","2.2 Focus Not Obscured: not hidden by sticky headers or banners","Good ring: solid, about 2px, 3:1 contrast, offset, same everywhere","Skip link first on page jumps to main (2.4.1)"]},
{"h":"Dynamic focus","items":["Modal: in, trap, return to trigger","Menu: first item on open, trigger on Escape","Deleted item: move focus to next item","Route change: focus the new heading; failed submit: first error","tabindex 0 natural, -1 programmatic, positive = trouble","2.2: 24 by 24 px targets, alternative to dragging"]}
],
"mnemonic":{"phrase":"In, Trap, Return","expands":"Modal focus: move into the dialog, trap it inside, return it on close."},
"mistakes":["Removing outlines with no replacement focus indicator.","Clickable divs that cannot receive focus.","Hidden elements that stay focusable, so focus vanishes."],
"recall":[
{"q":"Which key closes dialogs and menus?","a":"Escape."},
{"q":"Where should focus go when a modal closes?","a":"Back to the element that opened it."},
{"q":"What does a skip link do?","a":"Bypasses repeated navigation to main content."},
{"q":"What does Focus Not Obscured cover?","a":"Focus hidden behind sticky headers or banners."},
{"q":"Which tabindex value is harmful?","a":"Positive numbers."}
]
}
},
"53": {
"visuals": [
{"type":"hub","title":"Barriers and responses","caption":"Six barriers each have a design response that reduces effort.","after":1,"center":"Cognitive access","spokes":[{"t":"Overload","d":"Progressive disclosure, one primary action"},{"t":"Memory","d":"Review summary, no re-entry"},{"t":"Language","d":"Plain words, left-aligned, not justified"},{"t":"Attention","d":"Pausable motion, fewer interruptions"},{"t":"Time","d":"Warn, extend, save progress"},{"t":"Anxiety","d":"Prevent errors, undo, calm tone"}]},
{"type":"layers","title":"Five short rules","caption":"Five rules compress most cognitive accessibility guidance.","after":2,"levels":[{"t":"Next step obvious","d":"Make the next action clear"},{"t":"Say it plainly","d":"Once, in plain words"},{"t":"Expected places","d":"Keep things where people expect them"},{"t":"Screen holds memory","d":"Never rely on recall"},{"t":"Time and control","d":"Give people a way back"}]}
],
"notes": {
"oneLiner":"Cognitive accessibility reduces the mental effort an interface demands, helping many people.",
"sections":[
{"h":"Population","items":["Dyslexia, dyscalculia, ADHD, autism, memory, brain injury, anxiety, ageing","Needs differ sharply; no single fix","Neurodiversity (Judy Singer, late 1990s) = natural variation","WCAG weakest here; COGA task force fills the gap"]},
{"h":"Barriers → responses","items":["Overload → progressive disclosure, single primary action, chunk forms","Memory → show info, review summary, password managers; 2.2 redundant entry and accessible authentication","Language → plain words, left-aligned, no justified text","Attention → user control of motion, reduced motion","Time → warn, extend, save progress"]},
{"h":"Sensory and errors","items":["Predictable layouts, show what happens next, reduce sensory intensity","Errors: prevent, explain plainly, confirm and undo, calm tone"]},
{"h":"Five rules and research","items":["Next step obvious; say it plainly once; keep things expected","Never rely on memory when the screen can hold it","Give people time, control and a way back","Research with people, adapt methods, allow extra time, avoid stereotypes"]}
],
"mnemonic":{"phrase":"Next, Plain, Place, Screen, Time","expands":"The five short rules: obvious next step, plain words, expected places, screen holds memory, time and control."},
"mistakes":["Equating accessibility with screen reader support only.","Assuming simple means removing capability instead of clearer structure.","Timers and puzzle CAPTCHAs with no alternative."],
"recall":[
{"q":"Who popularised neurodiversity?","a":"Judy Singer, late 1990s."},
{"q":"What is COGA?","a":"W3C Cognitive and Learning Disabilities Accessibility Task Force."},
{"q":"Why avoid justified text?","a":"Uneven gaps can hinder readers with dyslexia."},
{"q":"Which WCAG 2.2 criteria help memory?","a":"Redundant entry and accessible authentication."},
{"q":"Better design for session timeouts?","a":"Warn, allow extension, save progress."}
]
}
},
"54": {
"visuals": [
{"type":"matrix","title":"Persona spectrum","caption":"One-arm use across permanent, temporary and situational limits shares one need.","after":2,"x":["Short-term","Long-term"],"y":["Context-driven","Body-driven"],"cells":[{"t":"Situational","d":"A parent holding a baby"},{"t":"Permanent","d":"A person with one arm"},{"t":"Temporary","d":"A person with an arm in a cast"},{"t":"Shared need","d":"One-handed design serves all three"}]},
{"type":"compare","title":"Three related ideas","caption":"Accessibility is outcome, universal design is goal, inclusive design is method.","after":0,"left":{"title":"Universal design","items":["Coined by Ronald Mace","Usable by all, without adaptation","Seven principles"]},"right":{"title":"Inclusive design","items":["A methodology","Involves people at the edges","Offers multiple ways","Recognises diversity"]}}
],
"notes": {
"oneLiner":"Disability is a mismatch between person and design, and limits are permanent, temporary or situational, so designing at the edges helps everyone.",
"sections":[
{"h":"Three ideas","items":["Accessibility = outcome, measured against standards","Universal design = Ronald Mace, 1980s-90s; usable by all without adaptation","Inclusive design = methodology; diversity, edges involved early, multiple ways","IDRC / Jutta Treviranus at OCAD University"]},
{"h":"Mismatch","items":["Kat Holmes, Mismatch (2018): disability arises from person-environment interaction","Wheelchair user excluded by stairs, not body","Exclusion happens when designing for the default"]},
{"h":"Persona spectrum","items":["Permanent: one arm; temporary: arm in cast; situational: holding a baby","Same need, same solution: one-handed interaction","Also hearing, sight, speech variants","Nearly everyone has limits at some point"]},
{"h":"Practice","items":["Curb cut → prams, suitcases; captions → noisy places, muted commutes","Recognise exclusion: ability, language, age, income, device, connectivity","Involve edge users in co-design, pay them fairly","Solve for one, extend to many; respect system settings"]}
],
"mnemonic":{"phrase":"Permanent, Temporary, Situational: PTS","expands":"Three kinds of limitation that share one design need."},
"mistakes":["Using a disabled person as an inspiration story, not an expert user.","Disability simulations that create sympathy but not understanding.","Building accessible versions as separate, inferior sites."],
"recall":[
{"q":"Who wrote Mismatch?","a":"Kat Holmes, 2018."},
{"q":"Who coined universal design?","a":"Architect Ronald Mace."},
{"q":"Parent holding a baby is which limitation?","a":"Situational."},
{"q":"Example of the curb-cut effect online?","a":"Captions help people in noisy places."},
{"q":"What does solve for one, extend to many mean?","a":"Start with a constraint; the solution helps everyone."}
]
}
},
"55": {
"visuals": [
{"type":"compare","title":"i18n vs l10n","caption":"Internationalisation prepares; localisation adapts to one locale.","after":0,"left":{"title":"Internationalisation (i18n)","items":["Groundwork for many locales","No redesign per language","Externalise strings"]},"right":{"title":"Localisation (l10n)","items":["Adapts to one locale","Translate text and formats","Imagery, units, legal, tone"]}},
{"type":"hub","title":"What varies by locale","caption":"Do not hard-code assumptions about any of these.","after":3,"center":"Locale formats","spokes":[{"t":"Dates","d":"03/04/2025 reads differently by region"},{"t":"Numbers","d":"Decimal and thousands separators swap"},{"t":"Currency","d":"Symbol position and code"},{"t":"Names","d":"Not everyone has first and last"},{"t":"Addresses","d":"Postcode or state may not exist"},{"t":"Units","d":"Metric or imperial"}]}
],
"notes": {
"oneLiner":"Internationalise first, then localise: working anywhere goes well beyond translating strings.",
"sections":[
{"h":"Definitions","items":["i18n = 18 letters between i and n; groundwork for many languages and regions","l10n = adaptation: text, formats, imagery, units, legal, tone","Locale = language + region (Canadian vs France French)"]},
{"h":"Layout and RTL","items":["Allow 30 percent or more extra space; more for short labels","Auto layout, no text in images, pseudo-localisation, deliberate truncation","RTL (Arabic, Hebrew, Persian, Urdu): mirror flow, navigation, progress, back arrows","Do not mirror media controls, clocks, most logos, photos, real-object icons","Use logical properties start/end; test bidirectional text"]},
{"h":"Formats and language","items":["Dates, numbers, currency, time, units, sorting all vary","Names: single full-name field plus optional preferred name","Do not concatenate strings; use whole sentences with placeholders","Plurals: Russian, Polish several; Arabic up to six; use ICU","Give translators context; avoid idioms"]},
{"h":"Culture and process","items":["Colour meanings vary; Hofstede is coarse, research real users","Plan from the start; retrofitting costs far more","Check fonts support scripts; native speakers, not machine translation alone"]}
],
"mnemonic":{"phrase":"Prepare, Then Personalise","expands":"i18n prepares the product; l10n personalises it for each locale."},
"mistakes":["Pixel-tight English layouts that break when text grows.","Treating RTL as a simple mirror flip.","Using flags to represent languages; a flag is a country."],
"recall":[
{"q":"What does 18 in i18n count?","a":"Letters between the i and the n."},
{"q":"Extra space rule of thumb for translations?","a":"30 percent or more."},
{"q":"What does pseudo-localisation reveal?","a":"Truncation and overflow before real translations."},
{"q":"Which usually does not mirror in RTL?","a":"Media playback controls."},
{"q":"Why not concatenate strings?","a":"Word order and grammar differ between languages."}
]
}
},
"56": {
"visuals": [
{"type":"layers","title":"Inverted pyramid","caption":"Put the main point first, then support it with detail.","after":2,"levels":[{"t":"Main point or action","d":"Lead with what matters most"},{"t":"Key support","d":"Short sentences, concrete detail"},{"t":"Background detail","d":"Lists and headings aid scanning"}]},
{"type":"compare","title":"Interface wording","caption":"Specific verbs and fixable errors beat vague labels.","after":3,"left":{"title":"Vague","items":["Submit","Something went wrong","Click here","Read more, repeated"]},"right":{"title":"Plain","items":["Save changes","Enter a date as DD/MM/YYYY","Links make sense alone","Verb plus object on buttons"]}}
],
"notes": {
"oneLiner":"Plain language lets your actual reader find, understand and act first time; it is not dumbing down.",
"sections":[
{"h":"Why it matters","items":["Interfaces are mostly words; unclear content is an accessibility barrier","Helps cognitive disability, language learners, stressed users, fast experts","US Plain Writing Act 2010; plainlanguage.gov; UK content design (Sarah Winters)","WCAG readability criteria sit at AAA"]},
{"h":"Know the reader","items":["Plain = appropriate for audience, not one fixed level","Research real vocabulary: interviews, search queries, tickets, card sorting","Users say bill, system says invoice → use bill"]},
{"h":"Core techniques","items":["Lead with what matters (inverted pyramid)","Short sentences about 15-20 words; active voice; common words","Define or avoid jargon; one idea per sentence","Be concrete; lists and headings; address reader as you","Say what people can do"]},
{"h":"Interface and tone","items":["Buttons: verb + what happens; errors: what, why, how to fix","Empty states explain and offer next step","Links make sense out of context","Flesch scores only screen; test with real readers, paraphrase","Warm, direct tone; no humour in errors"]}
],
"mnemonic":{"phrase":"Lead, Short, Active, Common","expands":"Lead with the point, short sentences, active voice, common words."},
"mistakes":["Writing for stakeholders and legal teams rather than users.","Passive voice to avoid responsibility.","Treating microcopy as the last coat of paint."],
"recall":[
{"q":"What does plain language mean?","a":"Intended audience understands it the first time."},
{"q":"Best button label style?","a":"Verb plus object, like Save changes."},
{"q":"What makes a good error message?","a":"Says what went wrong and how to fix it."},
{"q":"Why are readability formulas limited?","a":"They cannot judge meaning, familiarity or structure."},
{"q":"Why avoid repeated read more links?","a":"Screen reader users browse link lists out of context."}
]
}
},
"57": {
"visuals": [
{"type":"matrix","title":"Cagan's four risks","caption":"Designers own usability but a product thinker engages with all four.","after":1,"x":["Customer side","Company side"],"y":["Will it work","Should we"],"cells":[{"t":"Usability","d":"Can users figure out how to use it?"},{"t":"Value","d":"Will customers choose to use or buy it?"},{"t":"Feasibility","d":"Can we build it with our time and skills?"},{"t":"Viability","d":"Does it work for revenue, legal, brand, support?"}]},
{"type":"flow","title":"Outcome to experiment","caption":"The opportunity solution tree stops jumping from goal to feature.","after":2,"steps":[{"t":"Desired outcome","d":"A behaviour or business result"},{"t":"Opportunities","d":"Needs, pain points, desires"},{"t":"Solutions","d":"Ideas that address an opportunity"},{"t":"Experiments","d":"Smallest test of riskiest assumption"}]}
],
"notes": {
"oneLiner":"Design the right thing, not only the thing right: aim at outcomes, weigh four risks, test the smallest experiment.",
"sections":[
{"h":"Outputs to outcomes","items":["Outputs = screens, flows, specs; outcomes = behaviour and business results","Beautiful feature nobody needs = failure","Product thinkers get larger problems and a stronger voice"]},
{"h":"Four risks (Marty Cagan)","items":["Value: will they use or buy it?","Usability: can they figure it out?","Feasibility: can we build it?","Business viability: revenue, legal, brand, support, strategy","Prototypes test value and usability before engineering commits"]},
{"h":"Problem first","items":["Frame who, how severe, how they cope, what success looks like","Write a problem statement without a solution; ask why","Jobs To Be Done; Teresa Torres: opportunity solution tree"]},
{"h":"Strategy and trade-offs","items":["Know target customers, money levers, goals (OKRs), metrics","Shipping more is not the goal; changing behaviour is","MVP (Eric Ries) = smallest thing that lets you learn, not low quality","Match quality to risk: money and safety need care","Co-create with PMs and engineers; speak in outcomes"]}
],
"mnemonic":{"phrase":"VUFB: Very Useful, Feasible, Business-wise","expands":"Value, Usability, Feasibility, Viability, the four risks."},
"mistakes":["Solving the requested solution instead of the underlying problem.","Equating shipping with success.","Presenting design as taste rather than evidence and rationale."],
"recall":[
{"q":"Output versus outcome?","a":"Output is a deliverable; outcome is changed behaviour or results."},
{"q":"Name Cagan's four risks.","a":"Value, usability, feasibility, business viability."},
{"q":"Who wrote Continuous Discovery Habits?","a":"Teresa Torres."},
{"q":"What is an MVP?","a":"Smallest thing that lets you learn."},
{"q":"What does OKR mean?","a":"Objectives and key results."}
]
}
},
"58": {
"visuals": [
{"type":"hub","title":"HEART framework","caption":"Pick the categories that fit; you rarely need all five.","after":2,"center":"HEART","spokes":[{"t":"Happiness","d":"Satisfaction, ease, likelihood to recommend"},{"t":"Engagement","d":"Frequency, intensity, depth of use"},{"t":"Adoption","d":"New users of product or feature"},{"t":"Retention","d":"Users who come back over time"},{"t":"Task success","d":"Efficiency, effectiveness, error rate"}]},
{"type":"stats","title":"SUS in numbers","caption":"SUS has ten items and scores 0 to 100, which is not a percentage.","after":4,"items":[{"v":"10","l":"statements, alternating positive and negative"},{"v":"0-100","l":"score range, not a percentage"},{"v":"68","l":"approximate average across many studies"},{"v":"80","l":"score generally considered good"}]}
],
"notes": {
"oneLiner":"Turn experience into trackable signals using HEART, task metrics and SUS, each tied to a decision.",
"sections":[
{"h":"Why and kinds","items":["Metrics give shared evidence to improve, prioritise, justify","Behavioural = what people do; attitudinal = what they say or feel","Strongest measurement combines both"]},
{"h":"HEART (Google, 2010)","items":["Happiness, Engagement, Adoption, Retention, Task success","Rodden, Hutchinson, Fu","Goals → Signals → Metrics; work from goals, not what is easy","Example: share memories → post after photo → % weekly users posting"]},
{"h":"Usability metrics","items":["Task success rate = most basic and revealing","Time on task; errors and recoveries","Single Ease Question: 7-point; clicks or steps","Small samples → confidence intervals, directional"]},
{"h":"SUS","items":["John Brooke, 1986, Digital Equipment Corporation","Ten statements, five-point scale → 0-100","Average about 68; around 80 good","Reliable at small samples; does not say what to fix"]},
{"h":"Use well","items":["Tie each metric to a decision; leading vs lagging","Baseline before and after; counter-metric","Goodhart: target a measure and it stops being good"]}
],
"mnemonic":{"phrase":"HEART Starts With Goals","expands":"Goals first, then signals, then metrics across the five HEART categories."},
"mistakes":["Reporting SUS as a percentage.","Satisfaction surveys alone with no behavioural data.","Measuring everything and acting on nothing."],
"recall":[
{"q":"Name the five HEART categories.","a":"Happiness, Engagement, Adoption, Retention, Task success."},
{"q":"What are signals?","a":"Behaviours or attitudes indicating a goal is met."},
{"q":"SUS range and average?","a":"0 to 100; average about 68."},
{"q":"Who developed SUS in 1986?","a":"John Brooke."},
{"q":"What does Goodhart's law say?","a":"A measure that becomes a target stops being good."}
]
}
},
"59": {
"visuals": [
{"type":"flow","title":"A/B test plan","caption":"Decide everything before looking at results.","after":1,"steps":[{"t":"Hypothesis","d":"We believe X for Y causes Z, because W"},{"t":"Metrics","d":"One primary plus guardrails"},{"t":"Sample size","d":"Baseline, effect, significance, power"},{"t":"Duration","d":"Full weeks, planned sample"},{"t":"Check split","d":"Verify no sample ratio mismatch"}]},
{"type":"compare","title":"Peek vs plan","caption":"Early stopping inflates false positives; fix the sample size.","after":3,"left":{"title":"Peeking","items":["Check daily","Stop at first significance","Inflates false positives"]},"right":{"title":"Disciplined","items":["Fix sample size, wait","Or use sequential methods","Pre-specify primary metric"]}}
],
"notes": {
"oneLiner":"A/B tests are controlled experiments that work only with a clear hypothesis, enough data and discipline.",
"sections":[
{"h":"What it is","items":["Random assignment to control A or variant B; compare chosen metric","Randomisation → establishes causation, unlike observational analytics","Kohavi, Tang, Xu 2020: most ideas fail to improve the metric"]},
{"h":"Design","items":["Hypothesis: X for Y causes Z, because W","Primary metric plus guardrails (speed, refunds, support)","Consistent unit, usually the user","Sample size from baseline, minimum detectable effect, significance, power","Full weeks; check for sample ratio mismatch"]},
{"h":"Reading results","items":["p-value = chance of such a difference if none exists, usually 0.05","Not the probability the variant is better","Confidence interval shows plausible effect range","Statistical is not practical significance; Bayesian is an alternative"]},
{"h":"Traps and limits","items":["Peeking, multiple comparisons, novelty, seasonality, interference, winner's curse","Dark patterns win tests but harm trust","Low traffic or radical redesign → usability tests and interviews","A/B shows what, not why; local maximum","Designers: hypotheses, quality variants, guardrails, follow-up"]}
],
"mnemonic":{"phrase":"Hypothesis, Metric, Sample, Wait","expands":"Plan hypothesis, primary metric and guardrails, sample size, then wait without peeking."},
"mistakes":["Peeking daily and stopping when significance appears.","Reading the p-value as the probability the variant is better.","Optimising a local metric that harms users, like clicks that raise refunds."],
"recall":[
{"q":"Why can A/B tests show causation?","a":"Random assignment isolates the change."},
{"q":"What is a guardrail metric?","a":"A metric that must not worsen."},
{"q":"What does a p-value mean?","a":"Chance of such a difference if no real difference."},
{"q":"What does sample ratio mismatch signal?","a":"A bug in assignment that invalidates results."},
{"q":"Best approach with very low traffic?","a":"Usability testing and interviews."}
]
}
},
"60": {
"visuals": [
{"type":"matrix","title":"Rohrer's two axes","caption":"Every method sits on a map; mixing methods covers more of it.","after":0,"x":["Qualitative","Quantitative"],"y":["Attitudinal","Behavioural"],"cells":[{"t":"Say, small n","d":"What people say, in depth"},{"t":"Say, large n","d":"What people say, measured"},{"t":"Do, small n","d":"What people do, observed"},{"t":"Do, large n","d":"What people do, measured"}]},
{"type":"flow","title":"Checkout drop-off example","caption":"Each method supplied what the others could not.","after":4,"steps":[{"t":"Analytics","d":"40 percent drop-off at shipping step"},{"t":"Recordings, tests","d":"Users cannot find gift address"},{"t":"Design fix","d":"Address the confusion found"},{"t":"A/B test","d":"Checkout completion as primary metric"},{"t":"Survey, tickets","d":"Confirm confusion declined"}]}
],
"notes": {
"oneLiner":"Numbers show what and how much, people show why; combine both on purpose.",
"sections":[
{"h":"Two kinds","items":["Quant = analytics, surveys, A/B, task success → how many, how much","Qual = interviews, observation, diaries → why, how","Rohrer (NN/g): attitudinal vs behavioural; qualitative vs quantitative","Single method creates predictable errors"]},
{"h":"Strengths and limits","items":["Quant: generalises, magnitude, trends; but no why, only what instrumented, hides subgroups","Qual: discovers unknowns, motivation, hypotheses; but small samples, framing, vivid anecdotes"]},
{"h":"Triangulation and mixed","items":["Triangulation = multiple methods or sources on one question (Denzin)","Explanatory sequential: quant then qual","Exploratory sequential: qual then quant","Convergent: both at once, compare (Creswell)","Know nothing → qual; know what not why → qual; know reasons, need size → measure"]},
{"h":"Pitfalls and sharing","items":["Cherry-picking; surveys are not behaviour","Simpson's paradox: trend reverses in subgroups → segment","Mismatched metric definitions","Pair a number with a story; state confidence honestly"]}
],
"mnemonic":{"phrase":"Count It, Then Ask Why","expands":"Quant counts what happens; qual asks why. Use both in sequence."},
"mistakes":["Quant without qual: inventing explanations for metric movements.","Qual without quant: over-generalising from five participants.","Cherry-picking one method to support a decision already made."],
"recall":[
{"q":"Which research kind answers why?","a":"Qualitative."},
{"q":"What are Rohrer's two axes?","a":"Attitudinal vs behavioural; qualitative vs quantitative."},
{"q":"Define triangulation.","a":"Multiple methods or sources on the same question."},
{"q":"Interviews first, then survey to size themes?","a":"Exploratory sequential."},
{"q":"What is Simpson's paradox?","a":"An overall trend reverses within subgroups."}
]
}
}
});
