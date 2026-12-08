window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
"1": {
"visuals": [
{"type":"hub","title":"Levers of visual weight","caption":"Seven levers pull the eye; good hierarchy combines two or three.","after":1,"center":"Visual weight","spokes":[{"t":"Size","d":"Larger reads as more important"},{"t":"Contrast","d":"Differs strongly from its surroundings"},{"t":"Colour","d":"Saturated or unusual hues stand out"},{"t":"Weight and style","d":"Bold and filled beat light and outlined"},{"t":"Position","d":"Top-left is met first"},{"t":"Space","d":"Whitespace isolates and raises importance"},{"t":"Depth","d":"Shadows and layering feel more prominent"}]},
{"type":"compare","title":"Pricing page: flat vs ranked","caption":"Same content, but the ranked version answers where to look first.","after":3,"left":{"title":"Flat","items":["Identical cards","Identical buttons","Nothing recommended","Compare every row"]},"right":{"title":"With hierarchy","items":["Recommended plan slightly larger","Filled primary button, others outline","Small label above it","Secondary details dimmed to grey"]}}
],
"notes": {
"oneLiner":"Hierarchy is the order the eye travels, set by visual weight: turn the important up and the rest down.",
"sections":[
{"h":"What and why","items":["Every screen promises: what matters most, next, and ignorable","Hierarchy = structure of the interface made visible, not end decoration","Can't name the most important element → polish won't save it","Works → person knows where to look within a second or two"]},
{"h":"Levers of weight","items":["Size, contrast, colour, weight/style, position, space, depth","Size = most reliable lever","One orange item on a grey page = hard to miss","Combine two or three, restrained; keep the rest quiet"]},
{"h":"Scanning and example","items":["NN/g eye tracking: F-shaped pattern on text-heavy pages","People sample, not read: headings, first words, chunks win","Pricing page: bigger recommended card + filled button + label","Dim the others: turning things down counts as much as up"]},
{"h":"Check and apply","items":["Squint test: blur, squint or thumbnail; what survives is your hierarchy","Write the 1st, 2nd, 3rd thing a person must do before Figma","Weight descends in that order; limited type sizes and weights","Ask a colleague what the screen is for in five seconds"]}
],
"mnemonic":{"phrase":"SCC WPSD: Squint to See Contrast","expands":"Size, Contrast, Colour, Weight, Position, Space, Depth; then squint test to verify."},
"mistakes":["Everything emphasised, so nothing is heard","Too many levels; three or four are enough, ten sizes is noise","Weight contradicting meaning, such as a banner outweighing the task or destructive primary button"],
"recall":[
{"q":"Name the seven levers of visual weight.","a":"Size, contrast, colour, weight/style, position, space, depth."},
{"q":"What is the most reliable lever?","a":"Size."},
{"q":"How does the squint test work?","a":"Blur or shrink the design; the elements still standing out should be the intended ones."},
{"q":"How many hierarchy levels do most screens need?","a":"Three or four: primary, secondary, tertiary, supporting."},
{"q":"Why not rely on colour alone?","a":"It vanishes for colour-blind users and greyscale; pair with size or weight."}
]
}
},
"2": {
"visuals": [
{"type":"hub","title":"Anatomy of a letter","caption":"Named parts let you diagnose type precisely.","after":1,"center":"Letterform","spokes":[{"t":"Baseline","d":"The invisible line letters sit on"},{"t":"x-height","d":"Height of lowercase letters like x"},{"t":"Ascender / descender","d":"Rise above x-height or fall below baseline"},{"t":"Cap height","d":"Capitals measured from the baseline"},{"t":"Counter","d":"Enclosed space in o, e, a"},{"t":"Serif","d":"Small finishing strokes on stems"}]},
{"type":"stats","title":"Readable body text","caption":"Four numbers cover most body-text decisions.","after":3,"items":[{"v":"16px","l":"Widely used minimum body size"},{"v":"45-75","l":"Comfortable characters per line"},{"v":"1.4-1.6","l":"Body line height multiple"},{"v":"1.5","l":"Spacing WCAG 1.4.12 must still work at"}]}
],
"notes": {
"oneLiner":"Readable type = right size, short lines, roomy leading, left alignment.",
"sections":[
{"h":"Anatomy and terms","items":["Baseline, x-height, ascender/descender, cap height, counter, serif/sans","Large x-height → looks bigger, legible small","Legibility = telling characters apart (typeface)","Readability = comfort over a run: size, spacing, measure, contrast"]},
{"h":"Size and line length","items":["Body ≥ 16px (1rem); long reading 17-18","Use relative units → honours user text-size settings","Measure ≈ 45-75 characters; ~66 ideal (Bringhurst)","Cap width with max-width in ch; no 160-character lines"]},
{"h":"Leading and spacing","items":["Body line height ≈ 1.4-1.6 × font size","WCAG 1.4.12: must survive 1.5 line spacing","Headings tighter: 1.1-1.3","Paragraph gap > line gap; leave body tracking near default"]},
{"h":"Alignment and apply","items":["Left-aligned = consistent edge, easiest scanning","Centre only short pieces (two or three lines)","Justified → rivers in narrow columns","Start with body: 16px, 1.5, ~65 characters; test real text and zoom"]}
],
"mnemonic":{"phrase":"16-1.5-65","expands":"Body size 16px, line height 1.5, line length about 65 characters."},
"mistakes":["Light grey text on white that fails contrast","All caps for long strings; word shapes vanish","Forgetting longer languages such as German and Finnish expand labels"],
"recall":[
{"q":"What is x-height?","a":"Height of lowercase letters without ascenders or descenders."},
{"q":"Legibility vs readability?","a":"Legibility: telling characters apart; readability: comfort reading text runs."},
{"q":"Comfortable line length?","a":"About 45-75 characters, ~66 ideal."},
{"q":"Body line-height range?","a":"1.4 to 1.6 times the font size."},
{"q":"Why use rem rather than fixed px?","a":"Honours users' browser or system text-size settings."}
]
}
},
"3": {
"visuals": [
{"type":"spectrum","title":"Choosing a scale ratio","caption":"Small ratios give subtle steps; large ratios give drama.","after":1,"left":"Subtle, dense UI","right":"Dramatic, editorial","marks":[{"t":"1.125 major second","pos":10},{"t":"1.25 major third","pos":40},{"t":"1.333 perfect fourth","pos":70},{"t":"1.5 perfect fifth","pos":92}]},
{"type":"hub","title":"Pairing principles","caption":"Five principles keep a two-font pairing deliberate.","after":4,"center":"Font pairing","spokes":[{"t":"Few families","d":"One is often enough; two is typical"},{"t":"Clear contrast","d":"Serif with sans, not near-twins"},{"t":"Shared qualities","d":"Similar x-heights and proportions"},{"t":"Assign roles","d":"One for headings, one for body"},{"t":"Superfamily","d":"Siblings designed to coexist"}]}
],
"notes": {
"oneLiner":"A type scale is a few related, role-named sizes; pair fonts with deliberate contrast or just use one.",
"sections":[
{"h":"Why and how to build","items":["Sizes by feel → drift: 13, 14, 15, 17, 19","Modular scale: previous × constant ratio, from 16px base","1.125 dense, 1.25 balanced, 1.333/1.5 dramatic","16 × 1.25 → ~20, 25, 31, 39, 49; round to 20, 24, 32, 40, 48","Most products need six to nine styles"]},
{"h":"Roles and responsive","items":["Name by role: display, headline, title, body, label, caption","Style bundles size + weight + line height (+ spacing)","Material 3 and Apple HIG both use role names","Small screens: lower ratio or fluid type with clamp; body barely changes"]},
{"h":"Pairing","items":["Few families; contrast must look deliberate","Serif + sans, or geometric + humanist","Share x-height and proportions; assign roles","Single family with weight and size is excellent too"]},
{"h":"Practicalities","items":["Each weight is a download; variable fonts pack many into one file","Check language coverage and licensing","Tabular figures align digits in tables and prices","Test on real devices; retina vs low-res looks differ"]}
],
"mnemonic":{"phrase":"Base × Ratio = Scale, then Name the Role","expands":"Pick base and ratio, generate and round steps, name by role with line height."},
"mistakes":["Sizes too close to read as levels, like 15 and 16","Too many weights: medium, semibold and bold on one screen","Pairing two decorative faces or two near-identical ones"],
"recall":[
{"q":"How is a modular scale built?","a":"Each size is the previous one multiplied by a constant ratio."},
{"q":"Which ratio suits dense dashboards?","a":"1.125 (major second)."},
{"q":"Why name styles by role?","a":"Sizes can change later without renaming; devs pick the right style."},
{"q":"What does a type style bundle?","a":"Size, weight, line height and sometimes letter spacing."},
{"q":"Benefit of a variable font?","a":"Many weights in one file, fewer downloads."}
]
}
},
"4": {
"visuals": [
{"type":"layers","title":"Layers of a UI palette","caption":"Neutrals dominate; brand and semantic colours sit on top.","after":3,"levels":[{"t":"Neutrals","d":"Greys for text, borders, surfaces; most of any screen"},{"t":"Primary","d":"Main actions, links, selected states"},{"t":"Secondary / accent","d":"Optional highlights and data visualisation"},{"t":"Semantic","d":"Success, warning, error, information"}]},
{"type":"stats","title":"The 60-30-10 heuristic","caption":"An accent works because it is rare.","after":4,"items":[{"v":"60%","l":"Dominant neutral"},{"v":"30%","l":"Secondary colour"},{"v":"10%","l":"Accent"}]}
],
"notes": {
"oneLiner":"UI colour is a structured system of neutrals, brand, accent and meaning, not a taste-based palette.",
"sections":[
{"h":"Wheel and models","items":["Complementary = opposite, strong contrast; analogous = neighbours, calm","Triadic = three spaced hues; monochromatic = one hue varied","Hue = family, saturation = vividness, lightness = light/dark","HSL not perceptually uniform: yellow looks lighter than blue","OKLCH is closer to perception; still judge by eye and contrast"]},
{"h":"Palette anatomy","items":["Neutrals (tinted greys) → primary → accent → semantic","Semantic: green success, amber warning, red error, blue info","Ramp of 9-11 steps per hue, e.g. primary-100 to 900","Map roles on top: color-action-default"]},
{"h":"Use and meaning","items":["60-30-10: neutral, secondary, accent; accent works by being rare","Meaning varies by culture; red ≠ danger everywhere","Never colour alone: error needs icon and message","Colour-vision deficiency affects a notable share of men"]},
{"h":"Dark mode and apply","items":["Not inversion: dark greys, desaturated accents, lighter surfaces for elevation","Use semantic tokens: surface, on-surface","Brand hue → ramp; tinted neutrals; semantic colours matched in tone","Greyscale check: hierarchy survives → colour supports"]}
],
"mnemonic":{"phrase":"Never Pick Any Style: Neutral, Primary, Accent, Semantic","expands":"The four palette layers, from most to least screen coverage."},
"mistakes":["Too many hues or saturated colour everywhere","Using brand colour for error or success states","Choosing colours without testing in context and ignoring neutrals"],
"recall":[
{"q":"Analogous vs complementary?","a":"Analogous: neighbours, calm. Complementary: opposite, strong contrast."},
{"q":"Why is HSL imperfect?","a":"Not perceptually uniform; equal lightness can look different across hues."},
{"q":"Four palette layers?","a":"Neutrals, primary, secondary/accent, semantic."},
{"q":"Why does 60-30-10 work?","a":"An accent signals importance because it is rare."},
{"q":"Quick test for over-reliance on colour?","a":"View in greyscale."}
]
}
},
"5": {
"visuals": [
{"type":"stats","title":"WCAG contrast thresholds","caption":"Know four numbers; AA is the minimum, not the ceiling.","after":1,"items":[{"v":"4.5:1","l":"AA normal text"},{"v":"3:1","l":"AA large text"},{"v":"3:1","l":"AA UI components and graphics (1.4.11)"},{"v":"7:1","l":"AAA normal text"}]},
{"type":"hub","title":"Contrast often missed","caption":"Quiet elements get checked last, so check them first.","after":2,"center":"Easy to miss","spokes":[{"t":"Placeholders","d":"Often pale grey"},{"t":"Input borders","d":"Need 3:1 against background"},{"t":"Unlabelled icons","d":"Carry meaning on their own"},{"t":"Text on images","d":"Add scrim or solid panel"},{"t":"Focus indicators","d":"Keyboard users must see them"},{"t":"Chart series","d":"Adjacent lines too similar"},{"t":"Hover/selected","d":"Colour change can reduce contrast"}]}
],
"notes": {
"oneLiner":"Contrast is measurable: 4.5:1 text, 3:1 large text and UI parts, checked everywhere including the quiet bits.",
"sections":[
{"h":"Why and thresholds","items":["Low contrast affects ageing eyes, glare, cheap screens, tired readers","Ratio from 1:1 to 21:1 (black on white)","AA normal text 4.5:1; large text 3:1 (24px, or ~18.66px bold)","1.4.11 non-text 3:1: input borders, icons, chart elements","AAA: 7:1 normal, 4.5:1 large"]},
{"h":"Often missed","items":["Placeholders, input borders, unlabelled icons","Text over images → scrim or solid panel","Focus indicators, chart lines and legends","Hover and selected states"]},
{"h":"Beyond the ratio","items":["WCAG 2 ratio is symmetric; ignores weight and size beyond large text","APCA and WCAG 3 explore perceptual alternatives, still in development","Today's standard = WCAG 2.x; use eyes and real devices","Same luminance ≠ distinguishable: 1.4.1 colour not sole signal; underline links"]},
{"h":"Build and test","items":["Tonal ramps with guaranteed pairs, e.g. 700 on 50 = 4.5:1","Document approved pairings; test light and dark themes","Tools: Figma plugins, DevTools, WebAIM checker; manual review still needed","Fix: darken foreground first, then tokenise"]}
],
"mnemonic":{"phrase":"Four-and-a-half, Three, Seven","expands":"4.5:1 normal text, 3:1 large text and UI parts, 7:1 for AAA."},
"mistakes":["Trusting the brand colour without checking it as text","Treating AA as a ceiling and forgetting states","Using opacity for lighter text, silently reducing contrast"],
"recall":[
{"q":"AA ratio for normal text?","a":"4.5:1."},
{"q":"AA ratio for large text?","a":"3:1."},
{"q":"Which criterion covers input borders and icons?","a":"1.4.11 Non-text Contrast, 3:1."},
{"q":"Fix for text over a photo?","a":"Add a scrim or solid panel behind it."},
{"q":"Why does 1.4.1 exist?","a":"Same-luminance hues can look identical to colour-deficient users; colour must not be the only cue."}
]
}
},
"6": {
"visuals": [
{"type":"hub","title":"Anatomy of a column grid","caption":"Columns, gutters and margins; content spans whole columns.","after":1,"center":"Column grid","spokes":[{"t":"Columns","d":"12 on desktop, often 8 tablet, 4 mobile"},{"t":"Gutters","d":"Gaps between columns, 16 to 32px"},{"t":"Margins","d":"Space from outer columns to edge"},{"t":"Spans","d":"Card 4 of 12, sidebar 3, main 9"}]},
{"type":"stats","title":"Numbers behind the system","caption":"Few fixed values create rhythm and speed decisions.","after":3,"items":[{"v":"12","l":"Columns, divides into halves to sixths"},{"v":"8px","l":"Common spacing base unit"},{"v":"4px","l":"Used for fine adjustments"}]}
],
"notes": {
"oneLiner":"A grid decides where things go and a spacing scale decides how far apart: together they make layouts calm.",
"sections":[
{"h":"Grid anatomy","items":["Columns + gutters + margins","12 columns: halves, thirds, quarters, sixths; tablet 8, mobile 4","Gutters ~16-32px; content spans whole columns","Müller-Brockmann: grids bring order and objectivity"]},
{"h":"Responsive","items":["Breakpoints where content breaks, not device fashions","Fluid columns as percentages","Max width then centre → no overlong lines (day 2)","Reflow side-by-side → stacked, sensible order; CSS Grid/Flexbox match"]},
{"h":"Spacing system","items":["Short fixed scale: 4, 8, 16, 24, 32, 48, 64","Benefits: consistency, speed, scalability via tokens (space-2)","8-point is convention; constraint is the benefit","Define by relationship: tight, medium, loose"]},
{"h":"Grouping and apply","items":["Less space inside a group than between groups","Label closer to its own field; heading closer to its content","White space aids scanning; too much pushes actions down","Use auto layout, variables; overlay grid; squint for groups"]}
],
"mnemonic":{"phrase":"Grid says WHERE, Scale says HOW FAR","expands":"Grid places elements; the 4/8 spacing scale sets gaps."},
"mistakes":["Arbitrary gaps like 13, 17 and 22 pixels","Equal spacing everywhere, erasing grouping","Near-miss edges off the grid and designing at only one width"],
"recall":[
{"q":"Three parts of a column grid?","a":"Columns, gutters, margins."},
{"q":"Why 12 columns?","a":"Divides evenly into halves, thirds, quarters and sixths."},
{"q":"Why a spacing scale?","a":"Consistency, speed, and tokens that change globally."},
{"q":"Label placement in a form?","a":"Closer to its own field than to the previous one."},
{"q":"Where to set breakpoints?","a":"Where the content starts to break."}
]
}
},
"7": {
"visuals": [
{"type":"hub","title":"Gestalt grouping principles","caption":"Each principle is a cue the eye uses to group things.","after":1,"center":"Gestalt","spokes":[{"t":"Proximity","d":"Close together reads as a group"},{"t":"Similarity","d":"Shared colour, shape or style relates"},{"t":"Common region","d":"Shared boundary, such as a card"},{"t":"Continuity","d":"Eye follows smooth paths and alignment"},{"t":"Closure","d":"Mind completes incomplete shapes"},{"t":"Figure and ground","d":"Focus object versus background"},{"t":"Uniform connectedness","d":"Joined by lines reads as related"}]},
{"type":"compare","title":"Cues in agreement vs conflict","caption":"Stack cues that agree; conflicting cues make people hesitate.","after":3,"left":{"title":"Reinforcing","items":["Stats placed close together","Same typographic style","Sitting on one common card"]},"right":{"title":"Conflicting","items":["Near each other but styled differently","Equal gaps between everything","Label styled like a button"]}}
],
"notes": {
"oneLiner":"The eye groups automatically, so use proximity, similarity and region to show structure before adding ink.",
"sections":[
{"h":"Origin","items":["Wertheimer, Köhler, Koffka: we see organised wholes","Gestalt = form or configuration","Grouping is fast and effortless → structure almost free"]},
{"h":"Core principles","items":["Proximity = strongest; near means related","Similarity = shared look; can mislead if unrelated items look alike","Common region = shared boundary; can override proximity","Continuity: carousel peek hints more; closure: gapped ring still a circle"]},
{"h":"More principles","items":["Figure-ground: modal dims page so dialog stands out","Common fate: items moving together relate; stagger = sequence","Uniform connectedness: timeline and stepper lines, often stronger than proximity"]},
{"h":"In real UI","items":["Settings: subheadings + extra gap between groups + surface","Tables: row tints or rules; icon sets need matching weights and radii","Isolation (von Restorff): one odd item highlights the recommended option","Test: strip borders, rebuild with space and alignment"]}
],
"mnemonic":{"phrase":"Pretty Sights Create Charming Clear Forms","expands":"Proximity, Similarity, Common region, Continuity, Closure, Figure-ground."},
"mistakes":["Equal spacing between every element erases grouping","Borders everywhere; space or tint often groups more gently","Accidental similarity, such as an info label styled like a button"],
"recall":[
{"q":"Strongest layout principle?","a":"Proximity."},
{"q":"What does common region use?","a":"A shared boundary such as a card or tint."},
{"q":"A modal dims the page: which principle?","a":"Figure and ground."},
{"q":"Risk of similarity?","a":"Unrelated look-alikes are assumed related or clickable."},
{"q":"What is the isolation effect?","a":"One differing item in a uniform set stands out."}
]
}
},
"8": {
"visuals": [
{"type":"compare","title":"Hick vs Fitts","caption":"Hick governs choosing; Fitts governs reaching.","after":2,"left":{"title":"Hick's Law (choice)","items":["Time grows with log of options","Chunk and categorise","Defaults and progressive disclosure","Break long tasks into steps"]},"right":{"title":"Fitts's Law (reach)","items":["Time grows with distance","Shrinks as target widens","Big, near key targets","Use screen edges; space out risky actions"]}},
{"type":"flow","title":"Checkout using both laws","caption":"Fewer choices plus a big reachable target form one clear call to action.","after":3,"steps":[{"t":"Minimise choices","d":"Hick: fewer simultaneous options"},{"t":"Highlight main path","d":"One prominent primary action"},{"t":"Make it large","d":"Fitts: big primary button"},{"t":"Place predictably","d":"Near the end of the reading path"},{"t":"Separate Cancel","d":"Keep secondary actions apart"}]}
],
"notes": {
"oneLiner":"Hick: more options, slower choice (logarithmically). Fitts: farther and smaller targets, slower reach.",
"sections":[
{"h":"Hick's Law","items":["Hick 1952, Hyman 1953; T = b log2(n + 1)","Doubling options adds a fixed increment","People narrow by categories, not one by one","Applies to unfamiliar, equally likely options; not mortgage-style deliberation"]},
{"h":"Hick in UI","items":["One primary, a few secondary actions","Chunk 30 options into five sections","Progressive disclosure, defaults, stepped forms","Misuse: deleting features or hiding them costs clicks; experts are fast"]},
{"h":"Fitts's Law","items":["Fitts 1954; MT = a + b log2(D/W + 1)","Time up with distance, down with width","Touch minimum ~44 points Apple, 48dp Material; WCAG 2.2 target size","Edges and corners = effectively infinite depth for a mouse"]},
{"h":"Fitts in UI and combo","items":["Context menus at cursor; space between targets","Phones: primary actions at the bottom for thumb reach","Models aimed movement only; ignores decision time and keyboards","Checkout: one big primary, apart from Cancel"]}
],
"mnemonic":{"phrase":"Hick Picks, Fitts Hits","expands":"Hick = picking among choices; Fitts = hitting the target."},
"mistakes":["Treating Hick's Law as an order to delete features","Hiding common actions in overflow menus: adds distance and a choice","Destructive action next to constructive one, or tiny packed icon targets"],
"recall":[
{"q":"Shape of Hick's relationship?","a":"Logarithmic in number of options."},
{"q":"Two factors in Fitts's Law?","a":"Distance to target and target width."},
{"q":"Why are screen-edge targets fast?","a":"Pointer stops at the edge, so depth is effectively unlimited."},
{"q":"Minimum touch sizes?","a":"About 44 points Apple; 48dp Material."},
{"q":"A misapplication of Hick?","a":"Hiding useful functions behind extra clicks."}
]
}
},
"9": {
"visuals": [
{"type":"stats","title":"How much can we hold?","caption":"Miller's 7 is about chunks, and later work suggests fewer.","after":1,"items":[{"v":"7±2","l":"Miller 1956: chunks in short-term memory"},{"v":"~4","l":"Cowan 2001: chunk limit of working memory"}]},
{"type":"hub","title":"Ways to lower load","caption":"Most techniques cut extraneous load or offload memory to the screen.","after":3,"center":"Lower the load","spokes":[{"t":"Chunking","d":"Group digits and strings"},{"t":"Progressive disclosure","d":"Show only what this step needs"},{"t":"Recognition over recall","d":"Visible options, not typed memory"},{"t":"Consistent patterns","d":"Familiar layouts cost less"},{"t":"Remove the unnecessary","d":"Cut decorative and duplicate content"},{"t":"Offload memory","d":"Summaries, visible filters, carry answers"},{"t":"Plain language","d":"Short, familiar words"}]}
],
"notes": {
"oneLiner":"Working memory is tiny, so make the interface hold things for the person.",
"sections":[
{"h":"Working memory and Miller","items":["Working memory = short-term hold and manipulate; limited, fades","Cognitive load = demand a task puts on it","Miller 1956: 7±2 chunks, not menu items","Chunk: FBI CIA IRS beats nine letters","Cowan 2001: closer to four; long visible menus are fine"]},
{"h":"Sweller's three loads","items":["Intrinsic = inherent difficulty of the task","Extraneous = waste from presentation: layout, jargon, animation","Germane = productive learning effort","Designers mostly cut extraneous load"]},
{"h":"Techniques","items":["Chunking, progressive disclosure, recognition over recall","Consistency, remove clutter, plain language","Offload: checkout summary, visible filters, carry earlier answers","Break tasks into steps; reduce interruptions"]},
{"h":"Examples and expertise","items":["Verification code: show in notification, autofill","Comparison table avoids holding product A in mind","Dashboard: highlight three metrics","Experts have larger chunks, so test with novices too"]}
],
"mnemonic":{"phrase":"Chunk, Show, Cut","expands":"Chunk information, show instead of ask to remember, cut the unnecessary."},
"mistakes":["Citing seven plus or minus two as a menu-length rule","Splitting tasks into so many steps people lose the thread","Making people remember info from a previous screen"],
"recall":[
{"q":"What is a chunk?","a":"A meaningful unit of information."},
{"q":"Cowan's estimate of the limit?","a":"About four chunks."},
{"q":"Which load do designers mainly reduce?","a":"Extraneous load."},
{"q":"Why group card numbers in fours?","a":"Chunking lowers memory demand."},
{"q":"Why can one UI be light for experts?","a":"Experts have larger chunks from familiar patterns."}
]
}
},
"10": {
"visuals": [
{"type":"flow","title":"Norman's three models","caption":"The system image is the only channel from designer to user.","after":1,"steps":[{"t":"Design model","d":"How designer understands the system"},{"t":"System image","d":"Interface, documentation, feedback, behaviour"},{"t":"User's model","d":"What the user believes; may not match"},{"t":"Gap = problem","d":"Mismatch is root of many usability problems"}]},
{"type":"hub","title":"Where mental models come from","caption":"Users arrive with expectations from many sources.","after":2,"center":"Mental model","spokes":[{"t":"Prior products","d":"Jakob's Law: expect your site to work alike"},{"t":"Real-world analogies","d":"Cart, trash can, desktop"},{"t":"Direct experience","d":"Including product feedback"},{"t":"Culture and domain","d":"Nurse and billing clerk read 'record' differently"}]}
],
"notes": {
"oneLiner":"People act on how they think a system works, so align the system image with their model or teach a new one.",
"sections":[
{"h":"What it is","items":["Mental model = simplified, personal, often wrong explanation","Craik 1943; Norman popularised; Johnson-Laird formal theory","People act on belief, not actual workings","Kempton 1986: valve model of thermostats"]},
{"h":"Three models","items":["Design (conceptual) model = designer's view","User's model = belief from experience and interface","System image = all they see and touch; only channel","Gap between them → usability problems"]},
{"h":"Sources and mismatches","items":["Prior products (Jakob's Law), analogies, direct use, culture","Metaphors break: disk icon to trash means eject","Save: explicit vs auto; folders vs tags; cart vs reserved"]},
{"h":"Align or teach","items":["Research: interviews, card sorts, ask for sketches","Use their language; show state, previews, undo; stay consistent","Match known patterns; else onboarding, honest metaphors, templates","Avoid skeuomorphic look without behaviour"]}
],
"mnemonic":{"phrase":"Designer to User through a Window","expands":"Design model reaches user's model only through the system image window."},
"mistakes":["Designing from the engineer's model, mirroring database tables","Treating wrong user models as stupidity not poor communication","Researching only with experienced users"],
"recall":[
{"q":"Three models Norman distinguishes?","a":"Design model, user's model, system image."},
{"q":"Only designer-to-user channel?","a":"The system image."},
{"q":"Jakob's Law?","a":"Users expect your product to work like others they use."},
{"q":"What did Kempton's work show?","a":"People held a mistaken valve model of thermostats and acted on it."},
{"q":"First research step?","a":"Ask people to sketch or explain how they think it works."}
]
}
},
"11": {
"visuals": [
{"type":"compare","title":"Affordance vs signifier","caption":"Affordances are what is possible; signifiers are what you perceive.","after":2,"left":{"title":"Affordance","items":["Relationship of actor and object","Exists whether perceived or not","From James J. Gibson, 1979","A chair affords sitting"]},"right":{"title":"Signifier","items":["Perceivable cue for action","Shows where and how","Underline, chevron, drag handle","Flat plate says push"]}},
{"type":"hub","title":"Kinds of constraint","caption":"Constraints guide people toward correct actions.","after":3,"center":"Constraints","spokes":[{"t":"Physical","d":"Slider stops at track end"},{"t":"Cultural","d":"Red means stop; cart means basket"},{"t":"Semantic","d":"Birthday picker offers no future dates"},{"t":"Logical","d":"Reasoning narrows the options"}]}
],
"notes": {
"oneLiner":"Signifiers show what you can do and where; constraints steer you right; false cues mislead.",
"sections":[
{"h":"Affordances","items":["Norman, Design of Everyday Things (1988; revised 2013)","Gibson 1979: actor-object relationship, exists unperceived","Norman's loose usage caused confusion: not any visual hint","Door failures are design failures"]},
{"h":"Signifiers","items":["Perceivable cues: handle, button shape, link underline, chevron, grip dots","Affordance = what's possible; signifier = where to act","Good design needs signifiers more than affordances","Flat design stripped cues; NN/g eye tracking: more effort finding clickables"]},
{"h":"Constraints","items":["Physical, cultural, semantic, logical","UI forms: disabled buttons, input masks, pickers, wizards","Prevent errors without feeling restrictive (day 16)"]},
{"h":"Companions and apply","items":["Mapping: controls match effects, stove knobs to burners","Feedback confirms receipt; discoverability = finding possible actions","Card: add chevron, hover change, pointer cursor, consistency","Fix false signifiers first, then add cues to hidden actions"]}
],
"mnemonic":{"phrase":"Signs Say Go, Constraints Keep You Right","expands":"Signifiers reveal action; constraints (physical, cultural, semantic, logical) limit wrong ones."},
"mistakes":["Using 'affordance' for any visual cue; the word is signifier","Relying on hover or hidden gestures, absent on touch","False signifiers and constraints with no explanation, like a mute greyed-out option"],
"recall":[
{"q":"Who coined affordance?","a":"James J. Gibson."},
{"q":"Define signifier.","a":"A perceivable cue showing where and how an action can happen."},
{"q":"Name four constraint types.","a":"Physical, cultural, semantic, logical."},
{"q":"Why avoid hover-only cues?","a":"Touch devices have no hover."},
{"q":"What is a false signifier?","a":"Looks interactive but is not, like underlined emphasis text."}
]
}
},
"12": {
"visuals": [
{"type":"hub","title":"Pre-attentive features","caption":"A single differing feature pops out without serial search.","after":1,"center":"Pops out","spokes":[{"t":"Colour","d":"Hue and intensity"},{"t":"Orientation","d":"Tilt differs from the rest"},{"t":"Size","d":"Bigger or smaller than neighbours"},{"t":"Shape","d":"Distinct shape among distractors"},{"t":"Motion","d":"Movement in the periphery"},{"t":"Enclosure","d":"Boxed among unboxed"}]},
{"type":"compare","title":"Designing with attention","caption":"Work with limited attention rather than against it.","after":6,"left":{"title":"Do","items":["One focal point per view","Feedback near the point of attention","Sparing motion, reduced-motion respected","Error next to the field"]},"right":{"title":"Avoid","items":["Ad-styled important content","Split attention: video and captions","Mid-task pop-ups and interruptions","Constant motion beside text"]}}
],
"notes": {
"oneLiner":"Attention is limited and selective: pop-out features grab it, but on-screen does not mean seen.",
"sections":[
{"h":"Pre-attentive","items":["Attention selects some input, filters the rest","Treisman 1980s, feature integration theory","Single feature pops out: colour, orientation, size, shape, motion, enclosure (Ware)","Feature combinations need slow serial search","One red badge among greys; use pop-out sparingly"]},
{"h":"Missing things","items":["Inattentional blindness: Simons and Chabris 1999 gorilla, about half missed it","Change blindness: change masked by transition or flicker","Small edge confirmation easily missed","Banner blindness: skip ad-like content"]},
{"h":"Search and strong stimuli","items":["Scan, not read: F-pattern, layer-cake","Bottom-up salience + top-down goal; relevance beats salience","Faces and gaze direction guide attention","Motion and sudden onsets capture it"]},
{"h":"Design rules","items":["One focal point; feedback near focus","Motion sparing and optional","Don't style key content like ads; avoid interruptions","Test: five-second recall; attention shrinks under stress"]}
],
"mnemonic":{"phrase":"POP: Pre-attentive, Overlooked, Placed near focus","expands":"Pop-out features grab eyes, unexpected things are overlooked, so place feedback near focus."},
"mistakes":["Putting critical information where people ignore it, like ad slots","Overusing pop-out so everything flashes","Assuming that if it is on screen, it has been seen"],
"recall":[
{"q":"Define pre-attentive processing.","a":"Rapid detection of simple features before focused attention."},
{"q":"What did the gorilla experiment show?","a":"Inattentional blindness: about half missed it."},
{"q":"Banner blindness?","a":"Ignoring content that looks like advertising."},
{"q":"Besides salience, what drives looking?","a":"Task goal (top-down)."},
{"q":"Where put field errors?","a":"Next to the field."}
]
}
},
"13": {
"visuals": [
{"type":"compare","title":"Replace recall with recognition","caption":"Show it on screen instead of asking people to remember.","after":3,"left":{"title":"Demands recall","items":["Icon-only navigation","Placeholder as only label","Retyping known information","Free-text with exact terms"]},"right":{"title":"Enables recognition","items":["Icons with labels","Persistent labels","Pre-fill and previous answers","Dropdowns and autocomplete"]}},
{"type":"spectrum","title":"Recall to recognition","caption":"Command palettes blend both; menus lean on recognition.","after":4,"left":"Recall","right":"Recognition","marks":[{"t":"Command line","pos":8},{"t":"Command palette","pos":50},{"t":"Graphical menu","pos":90}]}
],
"notes": {
"oneLiner":"Recognising is easier than recalling, so show options and state instead of asking people to remember.",
"sections":[
{"h":"Core idea","items":["Recall = retrieve with no cues (fill the blank)","Recognition = spot as familiar (pick from list)","Presented item cues memory → recognition easier","Capital of Australia: Canberra among options"]},
{"h":"Why it wins","items":["Nielsen heuristic 6 (day 15): minimise memory load","Retrieval offloaded to the world: visible cue does the work","Retrieval from nothing fails more often than we expect","Occasional users lack durable memories","Ebbinghaus forgetting curve: decay without reinforcement"]},
{"h":"In practice","items":["Menus over command lines; autocomplete; recent and favourites","Visible state; icons with labels; dropdowns","Format examples, previews, pre-fill with consent, breadcrumbs","Keep guidance from step one visible on step three","Autocomplete: recognise the exact name instead of recalling and spelling it","Surfacing recent items lets people recognise what they want","Search with suggestions tolerates typos and unknown exact terms"]},
{"h":"Where recall stays","items":["Passwords, though managers shift to recognition","Expert shortcuts and command palettes: type letters, see matches","Testing effect: effortful retrieval strengthens learning","Test with a returning user after a month","Question to ask: does recall serve the goal? Banking no, language learning yes","Audit a flow: mark every code, term, choice or icon that relies on memory"]}
],
"mnemonic":{"phrase":"Show, Don't Quiz","expands":"Display options and state rather than quizzing people from memory."},
"mistakes":["Icon-only navigation with obscure icons","Placeholder text as only label; it disappears on typing","Asking again for information already provided"],
"recall":[
{"q":"Recall vs recognition?","a":"Recall: no cues. Recognition: identify when presented."},
{"q":"Who described the forgetting curve?","a":"Ebbinghaus, 1880s."},
{"q":"Fix for unclear icons?","a":"Add labels."},
{"q":"Why is recall used in language-learning apps?","a":"Effortful retrieval strengthens memory (testing effect)."},
{"q":"Which users need recognition most?","a":"Occasional and returning users."}
]
}
},
"14": {
"visuals": [
{"type":"flow","title":"Norman's three levels","caption":"Great products align all three levels.","after":2,"steps":[{"t":"Visceral","d":"Immediate reaction to appearance"},{"t":"Behavioural","d":"How it works in use"},{"t":"Reflective","d":"Meaning, self-image and memory afterwards"}]},
{"type":"layers","title":"Walter's hierarchy of needs","caption":"Delight on a broken foundation does not help.","after":3,"levels":[{"t":"Pleasurable","d":"Delight, only once the base holds"},{"t":"Usable","d":"People can accomplish tasks"},{"t":"Reliable","d":"It works consistently"},{"t":"Functional","d":"It does the job"}]}
],
"notes": {
"oneLiner":"Feelings shape judgement: attractive design seems easier to use, but beauty can hide real problems.",
"sections":[
{"h":"Aesthetic-usability effect","items":["Kurosu and Kashimura 1995, Hitachi, ATM interfaces: beauty correlated with apparent usability","Tractinsky 1997 Israel replicated","Attractive → seen as more usable, more forgiving","Benefit: goodwill, trust, credibility (Fogg, Stanford)","Risk: masks problems; measure performance separately"]},
{"h":"Norman's three levels","items":["Emotional Design 2004: visceral, behavioural, reflective","Visceral = first impression; behavioural = use; reflective = meaning","Fail one level, fail the product; align all","Positive affect broadens thinking (Isen): hypothesis, not guarantee","Gorgeous but frustrating: delights visceral, fails behavioural","Bland but efficient: satisfies behavioural, leaves no emotional trace"]},
{"h":"Delight order","items":["Walter 2011: functional → reliable → usable → pleasurable","Heuristic, not proven law","Animation can't fix failed payment","Get the basics right first: prioritisation, not a proven law","Charming touches on a broken base do not help users"]},
{"h":"In interfaces","items":["Microinteractions (Saffer), empty states","Tone fits context; removing frustration is the biggest gain","Peak-end rule (Kahneman): care about the finish","Compare ratings to completion rates","Rounded shapes feel friendly; sharp edges feel precise, context matters","Playful copy in serious moments, like payment failure, feels dismissive","Evaluate each level: first impression, performance, what using it says about you"]}
],
"mnemonic":{"phrase":"Visceral, Behavioural, Reflective: Look, Use, Remember","expands":"Norman's levels: first look, doing the task, meaning afterwards."},
"mistakes":["Using attractiveness to excuse poor usability","Over-delighting: constant animation and jokes slow experts","Mismatched tone, like humour in a lost-data error"],
"recall":[
{"q":"State the aesthetic-usability effect.","a":"Attractive designs are perceived as more usable and forgiven more."},
{"q":"Which study used ATM interfaces?","a":"Kurosu and Kashimura, 1995."},
{"q":"Norman's three levels?","a":"Visceral, behavioural, reflective."},
{"q":"Peak-end rule?","a":"People judge by the most intense point and the end."},
{"q":"What precedes pleasurable in Walter's order?","a":"Functional, reliable, usable."}
]
}
},
"15": {
"visuals": [
{"type":"stats","title":"Heuristics at a glance","caption":"A short list refined from many real problem reports.","after":0,"items":[{"v":"10","l":"Nielsen's usability heuristics"},{"v":"1990","l":"Nielsen and Molich publish the method"},{"v":"1994","l":"List refined by factor analysis"}]},
{"type":"hub","title":"Heuristics in a bank transfer","caption":"Each small design choice maps to a named heuristic.","after":2,"center":"Bank transfer","spokes":[{"t":"Status visibility","d":"Spinner, then confirmation with reference"},{"t":"Real-world match","d":"Payee name, not Beneficiary identifier"},{"t":"User control","d":"Cancel link on every step"},{"t":"Error prevention","d":"Review step before submission"},{"t":"Error recovery","d":"Must have 8 digits, you entered 7"},{"t":"Flexibility","d":"Saved payees list"}]}
],
"notes": {
"oneLiner":"Ten rules of thumb give evaluators a shared language for naming usability problems.",
"sections":[
{"h":"Background","items":["Heuristic = rule of thumb, not specification","Nielsen and Molich 1990: inspect interface against principles","Refined 1994 via factor analysis → the ten"]},
{"h":"Heuristics 1-5","items":["1 Visibility of system status: feedback in reasonable time","2 Match with real world: users' language","3 User control and freedom: undo, cancel, back","4 Consistency and standards","5 Error prevention beats good messages"]},
{"h":"Heuristics 6-10","items":["6 Recognition rather than recall","7 Flexibility and efficiency: shortcuts, templates, saved filters","8 Aesthetic and minimalist: drop irrelevant info","9 Help recognise, diagnose, recover from errors: plain, precise, constructive","10 Help and documentation: searchable, task-focused, concise"]},
{"h":"Limits and use","items":["Broad; can conflict; don't replace testing","Several evaluators find far more than one","Rate severity: blocked purchase ≠ cosmetic","Walk a task; tag each problem with heuristic and severity"]}
],
"mnemonic":{"phrase":"Status, Match, Control, Consistent, Prevent, Recognise, Flex, Minimal, Recover, Help","expands":"The ten heuristics in order, one keyword each."},
"mistakes":["Memorising names without applying them to evidence","Treating every violation as equally severe","Evaluating alone and trusting a single pass"],
"recall":[
{"q":"When were the ten heuristics refined?","a":"1994, building on 1990 work with Molich."},
{"q":"Which heuristic does Undo support?","a":"User control and freedom."},
{"q":"A review step before submit is which heuristic?","a":"Error prevention."},
{"q":"What makes a good error message?","a":"Plain language, precise problem, constructive solution."},
{"q":"Why use multiple evaluators?","a":"Together they find far more issues than any single one."}
]
}
}
});
