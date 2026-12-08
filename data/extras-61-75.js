window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
"61": {
"visuals": [
{"type":"matrix","title":"Impact versus effort","caption":"Where each item lands decides whether to do, plan or drop it.","after":1,"x":["Low effort","High effort"],"y":["Low impact","High impact"],"cells":[{"t":"Quick wins","d":"High impact, low effort: do these first"},{"t":"Major projects","d":"High impact, high effort: plan carefully"},{"t":"Fill-ins","d":"Low impact, low effort: do when spare"},{"t":"Drop","d":"Low impact, high effort: avoid"}]},
{"type":"flow","title":"Priorities to roadmap","caption":"Evidence feeds scores, scores start a conversation, and the roadmap shows direction.","after":3,"steps":[{"t":"Gather evidence","d":"Severity, frequency and support-ticket workarounds"},{"t":"Score separately","d":"Design, engineering and product each score"},{"t":"Compare gaps","d":"Disagreements are where the information is"},{"t":"Discuss","d":"A surprising score prompts a wrong-assumption hunt"},{"t":"Now, next, later","d":"Share direction without date promises"}]}
],
"notes": {
"oneLiner":"Prioritisation weighs uncertain benefit against cost; frameworks expose assumptions so they can be challenged, and design supplies the evidence.",
"sections":[
{"h":"Why it matters","items":["Roadmap = what we will do and, by omission, what we won't","Benefit and cost are both unknown → rank anyway","Frameworks make assumptions visible, not certain","Designers who skip this polish the wrong features"]},
{"h":"Frameworks","items":["Impact vs effort: quick wins, major projects, fill-ins, drop; loudest voice distorts it","RICE (Intercom) = Reach x Impact x Confidence / Effort","Confidence term penalises opinion, rewards research","MoSCoW (Clegg, DSDM): Must, Should, Could, Won't; weakness = everything is Must","Kano (1980s): basic, performance, delighter; delighters decay into baselines","Cost of delay (Reinertsen): value lost per week; WSJF = cost of delay / duration"]},
{"h":"Roadmaps","items":["Priority list is not a roadmap","Dated feature roadmap = promise → eroded trust, shipping to calendar","Now, next, later (Bastow): understood, shaping, themes","Design works ahead on Next","Write outcomes, not solutions: reduce failed checkouts"]},
{"h":"Design judgment","items":["Scores favour measurable things; supply severity, frequency, workaround cost","Foundations (design system) unblock many items","Reserve room for usability and accessibility debt","Score separately, then compare"]}
],
"mnemonic":{"phrase":"RICE = Rewarding Informed Confident Estimates","expands":"Reach, Impact, Confidence, Effort; confidence rewards evidence over opinion"},
"mistakes":["Treating the score as the decision instead of a conversation starter","Ignoring dependencies that a low-scoring foundation unblocks","Prioritising only new features and starving usability and accessibility debt"],
"recall":[
{"q":"RICE formula?","a":"Reach x Impact x Confidence / Effort"},
{"q":"What does MoSCoW stand for and its weakness?","a":"Must, Should, Could, Won't; stakeholders inflate everything to Must"},
{"q":"Kano's three feature types?","a":"Basic expectations, performance features, delighters"},
{"q":"Why prefer now, next, later over dated roadmaps?","a":"Honest about uncertainty; no date promises that erode trust"},
{"q":"How should roadmap items be framed?","a":"As problems or outcomes, not solutions"}
]
}
},
"62": {
"visuals": [
{"type":"flow","title":"Presentation structure","caption":"Answer and ask bookend the talk, with risks named by you.","after":2,"steps":[{"t":"Context","d":"The goal and the people, in a sentence or two"},{"t":"Problem","d":"One piece of evidence the room will believe"},{"t":"Recommendation","d":"The design, shown as it would be used"},{"t":"Rationale","d":"Why this over alternatives, tied to the goal"},{"t":"Risks","d":"What you are unsure about"},{"t":"Decision requested","d":"The specific ask"}]},
{"type":"compare","title":"Slide titles","caption":"Action titles tell the audience what to conclude.","after":4,"left":{"title":"Topic label","items":["Navigation research","Findings","Usability test results overview"]},"right":{"title":"Action title","items":["Half of testers could not find settings","States the conclusion as a sentence","Body only supports the point"]}}
],
"notes": {
"oneLiner":"A strong design poorly explained loses; lead with the answer, tell the user's story, and ask for a specific decision.",
"sections":[
{"h":"Why and who","items":["Work is judged via decks, docs, forwarded recordings","Busy non-designers, few minutes → presenting is craft","Ask first: who is in the room, what decision, what do they believe","Exec = risk and revenue; engineer = feasibility; peer = craft","Mistake: chronological process dump"]},
{"h":"Structure","items":["Minto Pyramid Principle: answer first, reasons, evidence beneath","SCR = situation, complication, resolution","Context → problem → recommendation → rationale → risks → decision requested","Name risks yourself → credibility"]},
{"h":"Story and slides","items":["Duarte (Resonate): what is vs what could be → call to action","One named user, one goal, one obstacle","Real clips beat claims; add a representative figure","Tufte: bullet fragments fragment reasoning","One point per slide; title = sentence conclusion","Show designs in context, full task flow"]},
{"h":"Delivering","items":["Rehearse opening and ask","Leave room for questions","Separate live deck from read-alone document","Objection 'too complicated' = often cost or blame worry"]}
],
"mnemonic":{"phrase":"Answer first, like a headline","expands":"Pyramid Principle: recommendation on top, reasons beneath, evidence at the base"},
"mistakes":["Opening with process and methodology instead of the problem","Showing several options with no recommendation","Defending screens with taste instead of goals and evidence"],
"recall":[
{"q":"What does the Pyramid Principle say?","a":"State the answer first, then supporting reasons and evidence"},
{"q":"Six-part presentation order?","a":"Context, problem, recommendation, rationale, risks, decision requested"},
{"q":"What is an action title?","a":"A slide title written as a full-sentence conclusion"},
{"q":"Why pair a user clip with a representative figure?","a":"So one anecdote is not mistaken for the whole picture"},
{"q":"Test of a ready structure?","a":"You can state your point in two sentences"}
]
}
},
"63": {
"visuals": [
{"type":"hub","title":"Frame before showing","caption":"Four framing points focus the room on the right questions.","after":1,"center":"Critique frame","spokes":[{"t":"Context","d":"Who it is for and the problem"},{"t":"Goals","d":"Success in user and business terms"},{"t":"Stage","d":"How finished the work is"},{"t":"Feedback wanted","d":"The specific questions you need answered"}]},
{"type":"flow","title":"Giving feedback","caption":"Three moves turn opinion into actionable feedback.","after":2,"steps":[{"t":"Observe","d":"Say what you see or what happened"},{"t":"Connect","d":"Link it to the goal"},{"t":"Question or suggest","d":"Ask what led to the choice"}]}
],
"notes": {
"oneLiner":"Critique tests work against stated goals: frame it, give observe-connect-question feedback, receive it by separating problem from solution, and close with actions.",
"sections":[
{"h":"What critique is","items":["Structured discussion of how well decisions serve goals","Not approval (verdict) and not brainstorming (options)","Confusing them = most bad critiques","Irizarry and Connor: stated objectives, else it collapses into taste"]},
{"h":"Frame it","items":["Context: who for, which problem","Goals: success definition","Stage: direction, layout or copy?","Feedback wanted: e.g. does hierarchy support main task","Explicit frame lets colour comments be parked"]},
{"h":"Give feedback","items":["Observe → connect → question or suggest","Not 'I don't like it' or 'make it bigger' (solution without reasoning)","I like, I wish, what if","Lerman's Critical Response: opinions come last, with permission","Scott: care personally, challenge directly"]},
{"h":"Receive and run","items":["Listen, note, don't defend live","Ask what concern sits behind a suggestion","Problem real, fix may differ; decide afterwards, report back","Small group, mixed viewpoints, facilitator not presenter","Write actions; critique early and often"]}
],
"mnemonic":{"phrase":"OCQ: Observe, Connect, Question","expands":"The three-step shape of useful feedback"},
"mistakes":["Critiquing the designer ('you wrote') instead of the design ('the label is ambiguous')","Treating personal preference as evidence","Letting the most senior person speak first and anchor everyone"],
"recall":[
{"q":"Critique vs approval?","a":"Critique improves work against goals; approval decides whether it proceeds"},
{"q":"Four framing points?","a":"Context, goals, stage, feedback wanted"},
{"q":"Why is 'make the button bigger' weak?","a":"It jumps to a solution without the underlying problem"},
{"q":"Who made the Critical Response Process?","a":"Liz Lerman, choreographer"},
{"q":"What makes critique produce change?","a":"Written actions at the end"}
]
}
},
"64": {
"visuals": [
{"type":"layers","title":"Microsoft's four phases","caption":"The 18 guidelines are grouped by when they matter.","after":1,"levels":[{"t":"Initially","d":"Make clear what it can do and how well"},{"t":"During interaction","d":"Time services by context; match social norms"},{"t":"When wrong","d":"Easy dismissal and correction; scope when in doubt"},{"t":"Over time","d":"Learn, adapt cautiously, notify changes, global controls"}]},
{"type":"flow","title":"Automation by stakes","caption":"Raise automation only as risk falls and reversibility rises.","after":2,"steps":[{"t":"Suggest","d":"Low-confidence or consequential: offer only"},{"t":"Confirm","d":"Ask before acting on higher stakes"},{"t":"Act automatically","d":"Only low-risk, reversible tasks"},{"t":"Offer undo","d":"Preview and history for recovery"}]}
],
"notes": {
"oneLiner":"AI is probabilistic and sometimes wrong, so design for the moment it errs: set expectations, make correction cheap, and keep users in control.",
"sections":[
{"h":"Why AI is different","items":["Deterministic software: same input, same output; errors are bugs","ML: varying confidence, wrong even when working, changes on retraining","Cause-and-effect conventions can mislead"]},
{"h":"Microsoft guidelines","items":["Amershi et al., CHI 2019: 18 guidelines from 100+ recommendations","Initially: what it can do, how well","During: context timing, social norms, mitigate bias","When wrong: dismiss, correct, scope when in doubt, explain why","Over time: learn, adapt cautiously, granular feedback, global controls, notify changes","Also Google PAIR guidebook; Apple HIG"]},
{"h":"Designing for wrong","items":["Cheap correction: autocomplete costs nothing to ignore","Graduated confidence: match automation to stakes","Recoverability: undo, preview, history","Calibrate mental models; avoid anthropomorphic framing","Show the effect of feedback or users stop giving it"]},
{"h":"Control","items":["Horvitz 1999 mixed-initiative: cost of wrong action vs benefit, cost of interrupting, allow refinement","Steer, override, see what is happening","Keep manual path"]}
],
"mnemonic":{"phrase":"IDWO: Initially, During, When wrong, Over time","expands":"The four phases of the Microsoft guidelines"},
"mistakes":["Presenting probabilistic output as certain fact","Silently changing behaviour after model updates","Assuming model accuracy equals product usability"],
"recall":[
{"q":"Who presented the 18 guidelines and where?","a":"Amershi and colleagues, Microsoft Research, CHI 2019"},
{"q":"What does 'scope services when in doubt' mean?","a":"Offer a modest default or ask instead of acting on a weak guess"},
{"q":"Three patterns for being wrong?","a":"Cheap correction, graduated confidence, recoverability"},
{"q":"Why can a thumbs-down button backfire?","a":"No visible effect teaches users feedback is pointless"},
{"q":"Audit question for any AI feature?","a":"What happens when it is wrong: correction steps, limits, manual path?"}
]
}
},
"65": {
"visuals": [
{"type":"hub","title":"Grice's maxims","caption":"Four cooperative rules double as reply-design checks.","after":2,"center":"Cooperate","spokes":[{"t":"Quantity","d":"As much as needed, no more"},{"t":"Quality","d":"Only what you believe true"},{"t":"Relation","d":"Be relevant"},{"t":"Manner","d":"Clear, brief, orderly"}]},
{"type":"layers","title":"Core design elements","caption":"Expectations and unhappy paths come before polish.","after":3,"levels":[{"t":"Set expectations","d":"Say what it can do; offer example prompts"},{"t":"Unhappy paths first","d":"Name the failure, offer alternatives, easy human"},{"t":"Confirm by risk","d":"Act on low stakes; restate consequential ones"},{"t":"Show context","d":"Remember turns and let users correct beliefs"},{"t":"Support recovery","d":"Edit, undo, start over"},{"t":"Use structure","d":"Buttons and cards when faster than text"}]}
],
"notes": {
"oneLiner":"Conversation hides what is possible, so state capabilities, follow Grice's maxims, design repair first, and use structure where it beats typing.",
"sections":[
{"h":"Promise and problem","items":["No menu to learn, but a text box shows nothing","User guesses what system understands; system guesses meaning","1966 ELIZA (Weizenbaum): reflected statements as questions","ELIZA effect: fluency → assumed competence"]},
{"h":"Conversation science","items":["Grice cooperative principle: quantity, quality, relation, manner","Three paragraphs for a simple question = quantity breach","Asserting an unsure policy = quality breach","Hall: conversation is collaboration, not commands","Sacks, Schegloff: turns, repair, sequence; repair is a first-class path"]},
{"h":"Core elements","items":["Set expectations; suggested prompts restore discoverability","Unhappy paths first; no looped 'Sorry, I didn't get that'","Confirm in proportion to risk","Keep context but show it","Edit, undo, start over","Mix buttons, cards, lists with free text"]},
{"h":"Voice and measure","items":["Persona exists whether designed or not; fit brand and context","Disclose it is a bot; no fake feelings","Accessibility: screen reader, keyboard, announce messages","Containment alone misleads: frustrated quitters look like wins"]}
],
"mnemonic":{"phrase":"Q-Q-R-M: Quantity, Quality, Relation, Manner","expands":"Grice's maxims as a reply checklist"},
"mistakes":["Using chat for tasks faster with a form, like picking a date","Dead ends with no route to a human","Handling only one intent per message and walls of text"],
"recall":[
{"q":"What is the ELIZA effect?","a":"Attributing understanding to a system because its language is fluent"},
{"q":"Which maxim does an adjacent-question answer break?","a":"Relation"},
{"q":"Best fallback?","a":"Name what it could not do and offer concrete alternatives"},
{"q":"Why offer suggested prompts?","a":"Restore the discoverability a text box lacks"},
{"q":"Why is containment misleading?","a":"Users who give up still count as contained"}
]
}
},
"66": {
"visuals": [
{"type":"spectrum","title":"Calibrating trust","caption":"Aim for the middle, where reliance matches real reliability.","after":0,"left":"Disuse (too little trust)","right":"Misuse (overreliance)","marks":[{"t":"Ignores helpful system","pos":8},{"t":"Appropriate reliance","pos":50},{"t":"Accepts output uncritically","pos":92}]},
{"type":"compare","title":"Explanation goals","caption":"Pick the explanation that fits what the user is trying to do.","after":2,"left":{"title":"Help the decision","items":["Understanding why: short reason","Deciding whether to rely: confidence, sources","Changing outcome: counterfactual"]},"right":{"title":"Avoid","items":["Raw feature-importance charts for end users","Explanations that persuade without informing","Percentages with no meaning"]}}
],
"notes": {
"oneLiner":"Aim for calibrated trust, not maximal trust: make verification cheap and test that explanations help people catch errors.",
"sections":[
{"h":"Appropriate reliance","items":["Lee and See 2004: trust should match real capability","Too little → disuse; too much → misuse/overreliance","Same product can cause both, by user and task"]},
{"h":"Automation bias","items":["Parasuraman and Manzey 2010: over-reliance on automated cues","Omission errors = missed what system missed","Commission errors = followed a wrong recommendation","Happens to experts; 'be careful' warnings don't fix it","Levers: show meaningful confidence, friction on high stakes, evidence nearby, visible limits"]},
{"h":"Explanation","items":["LIME (Ribeiro, Singh, Guestrin 2016): local simple approximation; for developers","Miller 2019: contrastive, selective, social","Goals: understand why, decide to rely, change outcome (counterfactual), contest","Contest = human route and data correction"]},
{"h":"System transparency and risks","items":["Model cards (Mitchell 2019), datasheets (Gebru)","Plausible explanations can raise trust in wrong output","Transparency overload = cookie banners","Warm confident tone inflates perceived competence","Averages hide unequal group performance"]}
],
"mnemonic":{"phrase":"Trust is a thermostat, not an accelerator","expands":"Set trust to match reliability; neither maximise nor minimise it"},
"mistakes":["Equating high satisfaction scores with calibrated trust","Showing a percentage with no explanation of what it means","Giving no route to challenge a materially affecting automated decision"],
"recall":[
{"q":"Goal of designing trust in automation?","a":"Appropriate reliance matching actual capability"},
{"q":"Omission vs commission error?","a":"Missing what the system missed vs following its wrong advice"},
{"q":"Three traits of human explanations?","a":"Contrastive, selective, social"},
{"q":"What is a counterfactual explanation?","a":"What would need to change for a different outcome"},
{"q":"How to evaluate explanations?","a":"Whether they help people catch planted errors, not whether liked"}
]
}
},
"67": {
"visuals": [
{"type":"compare","title":"Command vs intent","caption":"Effort moves from executing steps to specifying and judging.","after":0,"left":{"title":"Command-based","items":["Choose a tool","Set a parameter","Apply it step by step"]},"right":{"title":"Intent-based","items":["Describe desired outcome","System produces it in seconds","User evaluates and refines"]}},
{"type":"cycle","title":"Steering loop","caption":"Good generative tools make every pass of the loop cheap.","after":2,"steps":[{"t":"Specify","d":"Prompt plus structured inputs"},{"t":"Generate","d":"Stream output with progress"},{"t":"Compare variations","d":"Choosing is easier than describing"},{"t":"Edit region","d":"Change only the selected part"},{"t":"Keep history","d":"Undo, branch, restore earlier results"}]}
],
"notes": {
"oneLiner":"Generative UIs shift users from operating controls to specifying intent and judging output, so design starting, steering, verifying and recovering.",
"sections":[
{"h":"New interaction","items":["Nielsen: intent-based outcome specification vs command-based","Effort moves to expressing and evaluating","Output open-ended, varies, fluent but maybe wrong"]},
{"h":"Blank canvas","items":["Empty prompt = whole burden on user","Starter suggestions teach phrasing","Templates and presets with slots","Sliders, style pickers, reference images beat words for visual or numeric","Progressive disclosure of advanced options"]},
{"h":"Steering","items":["Variations: pick instead of describe","Regenerate and branch, non-destructively","Edit selected region, not everything","Persistent tone, length, style controls","History and undo","Blend prompting with direct manipulation","Stream text; progress, cancel, keep working"]},
{"h":"Verify and risks","items":["Citations that really support claims; test links","Mark AI content, survive copying","Signal uncertainty; preview before send, publish, buy, delete","Twenty variations overwhelm → small sets","Homogenisation, deskilling, safety reporting, screen-reader announcements"]}
],
"mnemonic":{"phrase":"SSVR: Start, Steer, Verify, Recover","expands":"The full loop to sketch for any generative feature"},
"mistakes":["Making chat the only way to do everything","Silently rewriting the user's prompt","Giving no way to compare or restore previous results"],
"recall":[
{"q":"Intent-based outcome specification?","a":"User states the desired result; system works out how"},
{"q":"Fix for the blank canvas problem?","a":"Suggestions, templates, structured inputs"},
{"q":"Why offer variations?","a":"Choosing is easier than describing what is wrong"},
{"q":"Why stream text?","a":"Early feedback, reduced perceived wait"},
{"q":"Before an agent sends an email?","a":"Show a preview and require confirmation"}
]
}
},
"68": {
"visuals": [
{"type":"layers","title":"Modality jobs","caption":"Give each kind of information to the mode that suits it.","after":2,"levels":[{"t":"Voice","d":"Commands, quick requests, hands-busy moments"},{"t":"Screen","d":"Comparison, long lists, precision, privacy"},{"t":"Touch or gesture","d":"Direct manipulation among visible items"}]},
{"type":"flow","title":"Recognition failure path","caption":"Change strategy after a failure, then offer another route.","after":1,"steps":[{"t":"First failure","d":"Re-prompt with a narrower question"},{"t":"Second failure","d":"Stop looping"},{"t":"Offer a route","d":"A screen or a human"}]}
],
"notes": {
"oneLiner":"Voice is linear and transient: keep prompts short, limit options, give feedback, and hand off to screen or touch where they are better.",
"sections":[
{"h":"Why voice is hard","items":["No visible menu, no state, can't skim or look back","Working memory limits spoken lists","User doesn't know what is accepted","Strengths: hands-free, eyes-free, fast simple commands, access","Timer = great; compare five listings = poor"]},
{"h":"Voice principles","items":["Key info last: recent words best remembered","Max two or three options","Introduce capabilities; hint when users stall","Gricean: shorter than written; handle follow-ups","Earcons and brief confirmations","Implicit: 'Playing jazz'; explicit for risky: 'Send 200 pounds to Sam. Confirm?'","Recognition errors: accents, noise, names, homophones"]},
{"h":"Multimodal","items":["Bolt 1980 Put-That-There: speech plus pointing","Oviatt: modes compensate for each other, fewer errors","Voice = commands; screen = compare, precision, privacy; touch = select","Consistent modes; screen mirrors assistant (recipe)"]},
{"h":"Context and inclusion","items":["Speech may be overheard → sensitive info on screen","Show listening, easy mute, be open about storage","Speech differences and accents misrecognised: test diverse speakers","Offer non-voice alternatives; captions and transcripts"]}
],
"mnemonic":{"phrase":"Say it short, end on the question","expands":"Brief prompts with options last, since the latest words are remembered best"},
"mistakes":["Porting a graphical flow into long spoken menus","Silence after a command so users doubt it worked","Demanding rigid exact phrasing instead of natural variation"],
"recall":[
{"q":"Why put the question last in a prompt?","a":"Listeners best remember the most recent words"},
{"q":"Max spoken options?","a":"Two or three, with more on request"},
{"q":"What is an earcon?","a":"A short non-speech sound signalling status"},
{"q":"Implicit vs explicit confirmation?","a":"Echo result for low risk; ask for risky actions"},
{"q":"After two recognition failures?","a":"Offer another route, such as a screen or a human"}
]
}
},
"69": {
"visuals": [
{"type":"spectrum","title":"Reality-virtuality continuum","caption":"Milgram and Kishino's 1994 range between real and virtual.","after":0,"left":"Real environment","right":"Virtual environment","marks":[{"t":"Real","pos":3},{"t":"Augmented reality","pos":30},{"t":"Augmented virtuality","pos":70},{"t":"Virtual","pos":97}]},
{"type":"compare","title":"Comfort and ergonomics","caption":"Reduce sensory conflict and bodily strain.","after":3,"left":{"title":"Do","items":["Teleport or fade for travel","Content in front, slightly below eye level","Gaze-and-pinch with hands resting","Generous targets"]},"right":{"title":"Avoid","items":["Uncontrolled camera acceleration","Raised-arm mid-air input","Content too high, low or to the side","Dropped frames and high latency"]}}
],
"notes": {
"oneLiner":"Spatial computing puts the interface around the body, so presence, comfort and ergonomics are design constraints, not extras.",
"sections":[
{"h":"Concepts","items":["AR overlays, VR replaces, mixed reality between","Milgram and Kishino 1994: reality-virtuality continuum","Passthrough headsets blur categories → 'spatial computing'","Screen = bounded rectangle; spatial = surrounds user; body part of input"]},
{"h":"Presence","items":["Feeling of being there (Slater)","Place illusion = being somewhere; plausibility illusion = events are real","Needs responsive tracking, consistent physics","Lag and glitches break it → performance is experience"]},
{"h":"Comfort","items":["Motion sickness = sensory conflict (eyes move, vestibular still)","Latency worsens it","No uncontrolled camera motion","Teleport or fades; narrowed field of view","Stable reference frame, steady frame rate, easy breaks","Adjustable comfort settings"]},
{"h":"Body, environment, accessibility","items":["Gorilla arm = raised-arm fatigue","Content in front, slightly below eye level, follow platform distances","Larger targets (Fitts's law, noisier pointing)","Anchor to surfaces; contrast over variable backgrounds; occlusion; safety; signal recording","Use 3D only where space carries meaning","Alternatives: voice, controllers, text size, seated, one-handed"]}
],
"mnemonic":{"phrase":"Eyes, Ears, Arms, Neck: protect them all","expands":"Sensory conflict, spatial audio cues, gorilla arm, and neck strain are the comfort checks"},
"mistakes":["Using the third dimension for its own sake, like forms in 3D","Moving the camera without user control","Assuming vision, hands, balance and mobility for everyone"],
"recall":[
{"q":"What did Milgram and Kishino propose?","a":"The 1994 reality-virtuality continuum"},
{"q":"Cause of VR motion sickness?","a":"Sensory conflict between visual and vestibular cues"},
{"q":"Where should primary content sit?","a":"In front, slightly below eye level"},
{"q":"Why gaze-and-pinch?","a":"Hands rest; small gesture confirms a gaze target"},
{"q":"When is 3D justified?","a":"When space carries meaning, e.g. a building at scale"}
]
}
},
"70": {
"visuals": [
{"type":"layers","title":"Privacy principles","caption":"Minimisation is the most practical lever for designers.","after":2,"levels":[{"t":"Data minimisation","d":"Collect only what a stated purpose needs"},{"t":"Purpose limitation","d":"Use data only for the purpose given"},{"t":"Transparency","d":"Explain collection and use in plain language"},{"t":"Control","d":"Access, correct, export and delete"},{"t":"Privacy by default","d":"Most protective settings until changed"}]},
{"type":"compare","title":"Consent design","caption":"Equal weight and plain words make consent meaningful.","after":3,"left":{"title":"Meaningful","items":["Just-in-time, explains benefit","Granular, least-data default","Equal prominence accept and decline","Withdraw as easily as give"]},"right":{"title":"Dark pattern","items":["Bright accept, faint decline link","Pre-ticked boxes","Double-negative wording","One modal accepting everything"]}}
],
"notes": {
"oneLiner":"Personalisation trades data for relevance; design privacy as appropriate information flow, minimise collection, and make consent genuine.",
"sections":[
{"h":"The bargain","items":["Relevance and saved effort vs misuse, breach, surprising inference, narrowing","Designers shape what is asked, explained, controllable"]},
{"h":"What privacy is","items":["Nissenbaum contextual integrity: flows carry context norms","Medical data to doctor fine; to employer violation","Solove: harms in collection, processing, dissemination, invasion","Aggregation and inference can reveal pregnancy or illness without a leak"]},
{"h":"Principles and consent","items":["Cavoukian Privacy by Design: proactive, default","Minimisation, purpose limitation, transparency, control, default","Ask of each field: what decision does it enable?","Consent fatigue; just-in-time, granular, plain, reversible","Brignull coined dark patterns; regulators treat as invalid consent"]},
{"h":"Overreach","items":["Creepiness: inference revealing unshared knowledge; show why","Filter bubbles (Pariser 2011): offer diversity and reset","No sensitive inferences for targeting","Editable interest categories","Extra protection for children and people in crisis","Mask values, lock-screen previews, show who can see"]}
],
"mnemonic":{"phrase":"Minimum, Purpose, Plain, Control, Protect","expands":"Minimise, limit purpose, explain plainly, give control, default to protection"},
"mistakes":["Treating a legal notice as sufficient communication","Collecting data speculatively, just in case","Assuming anonymised data cannot be re-identified"],
"recall":[
{"q":"What is contextual integrity?","a":"Privacy violated when a flow breaks the norms of its original context"},
{"q":"Most practical design lever?","a":"Data minimisation"},
{"q":"Who coined dark patterns?","a":"Harry Brignull"},
{"q":"What is a filter bubble?","a":"Personalisation isolating people from differing information"},
{"q":"Why can anonymised data fail?","a":"Combining datasets can re-identify individuals"}
]
}
},
"71": {
"visuals": [
{"type":"layers","title":"Blueprint lanes","caption":"Lanes run from the customer down to supporting systems.","after":2,"levels":[{"t":"Customer actions","d":"Steps the customer takes across the journey"},{"t":"Physical evidence","d":"Screens, emails, signage, tickets"},{"t":"Front-stage actions","d":"Staff or systems in view of the customer"},{"t":"Back-stage actions","d":"Staff work out of view"},{"t":"Support processes","d":"Internal systems, other teams, third parties"}]},
{"type":"flow","title":"Making a blueprint","caption":"Observe and review with staff, then use it for change.","after":4,"steps":[{"t":"Choose scope","d":"One persona and scenario"},{"t":"Gather evidence","d":"Customers, staff, observation, data"},{"t":"Draw journey","d":"Customer steps first"},{"t":"Add lanes","d":"Front stage, back stage, support"},{"t":"Mark fail points","d":"Pain, waits, opportunities"},{"t":"Review and use","d":"With the people who run it"}]}
],
"notes": {
"oneLiner":"A service blueprint links the front-stage experience to the back-stage people and systems that produce it, so problems can be traced to owners.",
"sections":[
{"h":"Beyond the interface","items":["Repair booking: site, email, technician, parts, payment, support","Wrong part arrives → pretty screen irrelevant","Shostack, HBR 1984: Designing Services That Deliver → blueprinting"]},
{"h":"Service qualities","items":["Intangible → create evidence","Produced and consumed together","Variable, people-dependent","Can't be stored → capacity meets demand"]},
{"h":"Anatomy","items":["Time left to right, swim lanes by visibility","Customer actions, physical evidence, front-stage, back-stage, support processes","Line of interaction; line of visibility; line of internal interaction","Fail points and wait points; add emotions","Journey map = customer's pain; blueprint = cause and owner"]},
{"h":"Making and using","items":["Scope, evidence, journey, lanes, mark pain, review, use","Interview staff: they know workarounds","Reveals lost handoffs, internal-convenience steps, redundant entry, batch waits, promise mismatches","App redesign won't fix manual spreadsheet delivery"]}
],
"mnemonic":{"phrase":"See it, Hide it, Support it","expands":"Above visibility line the customer sees; below it back-stage; underneath, support processes"},
"mistakes":["Building from internal assumptions without observation or customer input","Excessive detail nobody can read or a one-off deliverable","Ignoring staff experience and failure and recovery paths"],
"recall":[
{"q":"Who introduced blueprinting and when?","a":"Lynn Shostack, HBR 1984"},
{"q":"What does the line of visibility separate?","a":"What the customer sees from what they cannot"},
{"q":"Journey map vs blueprint?","a":"Blueprint adds organisational activity beneath each customer step"},
{"q":"Why interview staff?","a":"They know workarounds and real dependencies"},
{"q":"Best starting scope?","a":"One persona and one scenario"}
]
}
},
"72": {
"visuals": [
{"type":"cycle","title":"Reinforcing loop","caption":"Growth feeds itself until a balancing loop pushes back.","after":1,"steps":[{"t":"More users","d":"Sign-ups raise the stock of users"},{"t":"More content","d":"Active users create more content"},{"t":"More attraction","d":"Content draws further users in"}]},
{"type":"layers","title":"Leverage points","caption":"Stronger levers sit higher; parameter tweaks are weakest.","after":2,"levels":[{"t":"Goals and mindset","d":"What the system is for and believes"},{"t":"Rules","d":"Incentives and constraints of the system"},{"t":"Information flows","d":"Who sees what, and when"},{"t":"Parameters","d":"Numbers and thresholds: weakest lever"}]}
],
"notes": {
"oneLiner":"Products sit inside feedback loops; seeing stocks, loops, delays and purpose lets you anticipate consequences and pick stronger levers.",
"sections":[
{"h":"Why systems","items":["Effects loop back on causes: notification tweak → opens → metrics → roadmap","Linear thinking is surprised later, elsewhere, or oppositely","Forrester system dynamics; Meadows, Thinking in Systems (2008)","System = elements + interconnections + purpose"]},
{"h":"Core concepts","items":["Stock = accumulation; flows fill or drain; stocks create inertia","Reinforcing loop amplifies; balancing loop resists","Growth stalls when balancing loop dominates","Delays → overcorrection","Purpose = what it does, not what it claims"]},
{"h":"Leverage and gaming","items":["Weak: parameters; strong: information flows, rules, goals, mindset","Show true cost at decision moment > restraint banner","Goodhart: measure becomes target, stops being good","Pair balancing measures: speed with quality","Shifting the burden; tragedy of the commons"]},
{"h":"Tools","items":["Causal loop diagrams: plus same direction, minus opposite; label R and B","Stakeholder and ecosystem maps","Iceberg: events, patterns, structures, mental models","Pre-mortems, consequence scanning","Small experiments with monitoring"]}
],
"mnemonic":{"phrase":"SLDP: Stocks, Loops, Delays, Purpose","expands":"The four things to look for when mapping any product system"},
"mistakes":["Treating symptoms, like more tooltips, when structure causes confusion","Optimising one part at the expense of the whole","Ignoring delays and declaring success or failure too soon"],
"recall":[
{"q":"Meadows's three system components?","a":"Elements, interconnections, function or purpose"},
{"q":"Reinforcing vs balancing loop?","a":"Amplifies change vs resists change and seeks a target"},
{"q":"Why do delays cause overcorrection?","a":"People act again before the first change takes effect"},
{"q":"State Goodhart's law.","a":"When a measure becomes a target it ceases to be a good measure"},
{"q":"Weakest leverage point?","a":"Parameters such as thresholds"}
]
}
},
"73": {
"visuals": [
{"type":"flow","title":"The d.school model","caption":"Five stages, which real projects loop through rather than follow once.","after":0,"steps":[{"t":"Empathise","d":"Start with people's needs and context"},{"t":"Define","d":"Frame the problem"},{"t":"Ideate","d":"Generate many options"},{"t":"Prototype","d":"Make rough things to learn cheaply"},{"t":"Test","d":"Revise based on feedback"}]},
{"type":"compare","title":"Strengths and critiques","caption":"Keep the principles, address the weaknesses.","after":2,"left":{"title":"Gets right","items":["Human-centred start","Divergence before convergence","Prototyping as thinking","Iteration and collaboration"]},"right":{"title":"Criticised for","items":["Oversimplified linear process","Shallow research","Neglect of power and ethics","Commercial packaging"]}}
],
"notes": {
"oneLiner":"Design thinking brought useful habits to many organisations and attracted fair critique, so treat its model as a map and keep rigour.",
"sections":[
{"h":"Two lineages","items":["Scholarly: Simon 1969, design = changing situations into preferred ones","Rowe 1987, Cross, Schon: framing, reflection-in-action","Rittel and Webber 1973: wicked problems, no stopping rule, solutions change the problem","Popular: IDEO (Tim Brown, HBR 2008), Stanford d.school","Five stages: empathise, define, ideate, prototype, test","Double Diamond (British Design Council)"]},
{"h":"What it gets right","items":["Human-centred start","Diverge then converge","Prototyping as thinking","Iterate","Multidisciplinary collaboration"]},
{"h":"The critique","items":["Tidy linear diagram vs messy reality","Natasha Jen 2017: sticky notes replace critique and craft","Short empathy exercise is not ethnography","Ignores power, ethics, structural causes, local knowledge","Norman: magic recipe; useful parts predate the label","Outcomes rarely measured"]},
{"h":"Balanced stance","items":["Model = map, not procedure","Pair workshops with research, metrics, craft critique","First problem definition often wrong","Affected people as partners","Evaluate outcomes; admit when well-defined problems need other methods"]}
],
"mnemonic":{"phrase":"Map, not recipe","expands":"Stage models guide movement between stages; they are not a checklist guaranteeing innovation"},
"mistakes":["Running a one-day workshop and declaring the problem solved","Using empathy exercises in place of research with real users","Overlooking law, cost and system constraints, or claiming results without evidence"],
"recall":[
{"q":"Which Simon book frames design as preferred situations?","a":"The Sciences of the Artificial (1969)"},
{"q":"What is a wicked problem?","a":"No definitive formulation or stopping rule; solutions alter it"},
{"q":"Five d.school stages?","a":"Empathise, define, ideate, prototype, test"},
{"q":"Main critique of stage diagrams?","a":"Suggest a tidy linear path when design is messy and recursive"},
{"q":"How to treat the model?","a":"A map, moving between stages as evidence demands"}
]
}
},
"74": {
"visuals": [
{"type":"layers","title":"Arnstein's ladder","caption":"Test where your participants sit: real power sits higher up.","after":2,"levels":[{"t":"Delegated power","d":"Participants hold real decision authority"},{"t":"Partnership","d":"Power shared and negotiated"},{"t":"Consultation, placation","d":"Ideas collected; designers keep control"},{"t":"Manipulation, tokenism","d":"Involvement staged for appearance"}]},
{"type":"hub","title":"Participatory methods","caption":"Each method gives non-designers a way to express expertise.","after":3,"center":"Methods","spokes":[{"t":"Generative toolkits","d":"Cards, shapes, photographs build experiences"},{"t":"Cooperative prototyping","d":"Paper prototypes, e.g. PICTIVE"},{"t":"Design games","d":"Role-play to explore scenarios"},{"t":"Future workshops","d":"Critique present, imagine, plan"},{"t":"Ongoing partnerships","d":"Community in project governance"}]}
],
"notes": {
"oneLiner":"Participatory design makes affected people partners with real decision power, not just sources of data.",
"sections":[
{"h":"Why and roots","items":["User-centred: people as informants; participatory: voice in shaping","Knowledge designers can't get from outside + democratic right","Scandinavia 1970s, unions wanted say over workplace tech","UTOPIA: researchers and Nordic graphic workers on typesetting","Ehn: support skilled work, don't deskill","Mock-ups, role-play, design games","Schuler and Namioka 1993 book"]},
{"h":"Levels","items":["Sanders and Stappers 2008: for users → with users → support them to design","Co-creation = collective creativity; co-design = across the process","Arnstein 1969 ladder: manipulation, tokenism up to partnership, delegated power","Ideas collected but designers decide = low rung"]},
{"h":"Methods","items":["Generative toolkits (Sanders)","Cooperative prototyping; PICTIVE (Muller)","Design games and role-play","Future workshops","Ongoing partnerships and governance"]},
{"h":"Doing it well","items":["State decision power upfront and follow through","Pay people, accessible venues, interpreters, childcare","Include margins, not only articulate","Multiple ways to contribute; report back, credit","Limits: participants may not foresee options; staged legitimisation; small groups","'Nothing about us without us'"]}
],
"mnemonic":{"phrase":"Pay, Power, Plan, Partners","expands":"Compensate participants, be clear on decision power, plan for time, treat people as partners"},
"mistakes":["Treating a single workshop as participation","Recruiting the usual suspects and calling it inclusive","Collecting ideas then deciding privately, or leaving participants unpaid"],
"recall":[
{"q":"Where and when did participatory design start?","a":"Scandinavian workplaces, 1970s, with trade unions"},
{"q":"What was UTOPIA?","a":"Researchers and Nordic graphic workers' unions designing typesetting systems"},
{"q":"What does Arnstein's ladder assess?","a":"How much real power participants have"},
{"q":"Why pay participants?","a":"Unpaid participation reproduces inequality"},
{"q":"Sanders and Stappers's shift?","a":"From designing for users to designing with them"}
]
}
},
"75": {
"visuals": [
{"type":"flow","title":"A speculative project","caption":"The audience's response is where the learning lies.","after":2,"steps":[{"t":"Pick a trend","d":"A technology and its present tensions"},{"t":"Extrapolate","d":"Imagine a world where it is ordinary"},{"t":"Make an artefact","d":"Device, interface, contract, news report or film"},{"t":"Present","d":"Invite reaction, not a pitch"},{"t":"Reflect","d":"What disturbed, delighted or seemed absurd?"}]},
{"type":"compare","title":"Affirmative vs critical","caption":"Dunne and Raby's A/B contrast of purposes.","after":0,"left":{"title":"A: Affirmative","items":["Reinforces the status quo","Solves problems, makes things work","Products to be shipped"]},"right":{"title":"B: Critical","items":["Questions assumptions","Provokes thought and debate","Opens alternative possibilities"]}}
],
"notes": {
"oneLiner":"Speculative and critical design uses fictional artefacts to question assumptions and debate futures, not to predict or sell them.",
"sections":[
{"h":"Core idea","items":["Asks what we want, fear, take for granted","Outputs: objects, films, prototypes, scenarios = provocations","Dunne, Hertzian Tales 1999: critical design","Dunne and Raby, Royal College of Art: Design Noir 2001, Speculative Everything 2013","Affirmative vs critical; A/B"]},
{"h":"Related practices","items":["Design fiction: Sterling coined, Bleecker 2009; prototypes plus narratives","Speculative design: what if, which futures are preferable","Futures cone: widening futures; probable, plausible, preferable","Superflux: immersive scenarios"]},
{"h":"In practice","items":["Choose trend → extrapolate → make artefact → present → reflect","Craft creates credibility","Value is the conversation, before it's built","Product teams: write worst-case misuse news story","Supports ethics and long-term thinking"]},
{"h":"Critiques","items":["Whose futures? Western elite canon (Fry, Ansari, Prado, Oliveira)","Preaches to the converted","Oblique or aesthetic dystopias normalise","No accountability without affected communities → combine with co-design"]}
],
"mnemonic":{"phrase":"What if, not what will","expands":"Speculation widens the futures considered rather than predicting one"},
"mistakes":["Making a slick scenario with no clear question behind it","Mistaking prediction for speculation or presenting provocation as a commercial concept","Ignoring who is excluded and not documenting audience response"],
"recall":[
{"q":"Who wrote Speculative Everything?","a":"Dunne and Raby, 2013"},
{"q":"Affirmative vs critical design?","a":"Reinforces the status quo vs questions it"},
{"q":"What is design fiction?","a":"Prototypes and narratives making a possible world tangible"},
{"q":"What does the futures cone show?","a":"Futures widen with distance; probable, plausible, preferable subsets"},
{"q":"Name one critique.","a":"Centres Western privileged perspectives; lacks affected communities' involvement"}
]
}
}
});
