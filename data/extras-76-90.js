window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
"76": {
"visuals": [
{"type":"flow","title":"Where the energy goes","caption":"Designers mostly influence the last two links: data weight and device time.","after":1,"steps":[{"t":"Servers","d":"Generate and store the content"},{"t":"Networks","d":"Carry the data to the person"},{"t":"Device","d":"Renders it and stays lit"},{"t":"Design choices","d":"Set how much data moves and how long"}]},
{"type":"compare","title":"Humane vs engagement-first","caption":"Same news app, two goals: the humane version also cuts data.","after":4,"left":{"title":"Growth-team version","items":["Autoplay next article","Hourly push notifications","Video on over cellular","Success = raw minutes"]},"right":{"title":"Humane redesign","items":["Clear end-of-feed state","Reader sets notification rate","Video off on cellular","Success = worthwhile returns"]}}
],
"notes": {
"oneLiner":"Every screen costs the planet and the person, so design counts both and defaults to the lighter, more honest path.",
"sections":[
{"h":"Footprint","items":["Products are not weightless: servers + networks + device","Designers control data weight and session length, not the grid","Carbon models rest on assumptions → direction reliable, figures shaky","Unused features still cost storage; removing them is sustainability"]},
{"h":"Levers you own","items":["Fewer images, formats chosen, fewer fonts and weights","Video opt-in, not autoplay","Stopping points instead of endless feeds","Design for older devices (longevity)"]},
{"h":"Humane side","items":["Engagement metrics reward capturing time, not serving needs","Dark patterns (Brignull, 2010): hidden unsubscribe, pre-ticked boxes, confirmshaming, fake urgency","Test: would they endorse it if they fully understood it?"]},
{"h":"Value Sensitive Design","items":["Friedman: values as things to investigate","Conceptual + empirical + technical inquiry together","Direct vs indirect stakeholders (neighbours, people in photos)"]},
{"h":"Applying it","items":["Review line 1: weight budget (KB per view, and why)","Review line 2: respect check","Pair engagement with task success or self-reported value"]}
],
"mnemonic":{"phrase":"Weigh it, Respect it","expands":"Weight budget for the planet, respect check for the person, in every design review"},
"mistakes":["Treating sustainability as a late technical task, not a design-time constraint","Quoting precise carbon numbers without knowing the model","Hiding the humane option instead of making it the default"],
"recall":[{"q":"Three sources of a digital experience's energy cost?","a":"Servers, networks, the user's device"},{"q":"Who coined dark patterns, and when?","a":"Harry Brignull, 2010"},{"q":"What three inquiries does Value Sensitive Design run?","a":"Conceptual, empirical, technical"},{"q":"What is an indirect stakeholder?","a":"Someone affected without using the product"},{"q":"The lesson's humane test question?","a":"Would users still endorse it if they understood exactly how and why it works?"}]
}
},
"77": {
"visuals": [
{"type":"hub","title":"B = MAP","caption":"Behaviour needs motivation, ability and a prompt together; design usually moves the last two.","after":1,"center":"Behaviour","spokes":[{"t":"Motivation","d":"Desire to do it"},{"t":"Ability","d":"How easy: time, effort, mental load"},{"t":"Prompt","d":"The cue that triggers action now"},{"t":"Missing one","d":"Behaviour does not happen"}]},
{"type":"cycle","title":"The Hook loop","caption":"Eyal's loop explains habits, and is where the ethics question gets sharp.","after":4,"steps":[{"t":"Trigger","d":"A cue starts the loop"},{"t":"Action","d":"The person does something"},{"t":"Variable reward","d":"Unpredictable payoff"},{"t":"Investment","d":"They put something in"}]}
],
"notes": {
"oneLiner":"Behaviour happens when motivation, ability and a prompt meet, so remove friction and time the cue before persuading.",
"sections":[
{"h":"Start from behaviour","items":["Work back from an observable action: what stands in the way?","Draws on psychology, behavioural economics, public health"]},
{"h":"Fogg: B = MAP","items":["Motivation + Ability + Prompt at the same moment","Missing one → no behaviour","Designers control ability and prompts more than motivation","Tiny habits: anchor a very small action to an existing routine"]},
{"h":"COM-B (Michie)","items":["Capability + Opportunity + Motivation","Centre of the Behaviour Change Wheel","Diagnose first: skill, environment or desire?"]},
{"h":"Nudges","items":["Thaler and Sunstein 2008: choice architecture, no banned options","Defaults strongest: Johnson and Goldstein 2003, opt-out beat opt-in","Also norms, commitment, salience, less friction"]},
{"h":"Ethics line","items":["Hook = trigger, action, variable reward, investment","Test: would they endorse it? Does it serve their own goals?","Savings app: round-ups + payday prompt + one tap"]}
],
"mnemonic":{"phrase":"MAP the route","expands":"Motivation, Ability, Prompt: find which one is missing, then clear that part of the path"},
"mistakes":["Reaching for badges and points when the real barrier is ability","Prompting at the wrong moment, training people to ignore it","Using defaults that serve the business rather than the person"],
"recall":[{"q":"What does B = MAP stand for?","a":"Behaviour = motivation, ability, prompt"},{"q":"What does COM-B stand for?","a":"Capability, opportunity, motivation (Behaviour)"},{"q":"What did the organ donation study show?","a":"Opt-out defaults gave much higher consent than opt-in"},{"q":"Stages of Eyal's Hook model?","a":"Trigger, action, variable reward, investment"},{"q":"Caution about nudges?","a":"Effects vary and some have not replicated at original size"}]
}
},
"78": {
"visuals": [
{"type":"flow","title":"From vision to product","caption":"Ideas took decades to travel from papers to mass-market machines.","after":1,"steps":[{"t":"Memex 1945","d":"Bush imagines linked documents"},{"t":"Sketchpad 1963","d":"Sutherland draws with a light pen"},{"t":"Mother of All Demos","d":"Engelbart shows mouse and windows, 1968"},{"t":"Alto and Star","d":"Xerox PARC builds the GUI"},{"t":"Macintosh 1984","d":"GUI reaches a mass audience"}]},
{"type":"layers","title":"Three paradigms","caption":"Each paradigm widened the question; none replaced the earlier ones.","after":4,"levels":[{"t":"Third: culture and meaning","d":"Experience, aesthetics, values, homes and play"},{"t":"Second: situated work","d":"Groups, practices, ethnography, participatory design"},{"t":"First: information processor","d":"Task efficiency, GOMS, usability testing"}]}
],
"notes": {
"oneLiner":"HCI moved from mind-as-processor to situated work to culture and meaning, and you pick methods by which question you face.",
"sections":[
{"h":"Visions and systems","items":["1945 Bush Memex: associative linking","1963 Sutherland Sketchpad: interactive graphics","1968 Engelbart demo: augmenting intellect","PARC Alto 1973, Star 1981 → Macintosh 1984","Shneiderman: direct manipulation = visible objects, reversible actions"]},
{"h":"Paradigm 1","items":["Mind = information processor","Card, Moran, Newell 1983; GOMS predicts expert time","Norman: mental models, gulfs","Legacy: usability engineering, heuristics, lab tests"]},
{"h":"Paradigm 2","items":["Suchman 1987: plans are one resource; action is situated","→ ethnography, participatory design, CSCW","Focus: groups and practices in real settings"]},
{"h":"Paradigm 3","items":["Weiser 1991 ubiquitous computing","Home, play, aesthetics, meaning","Cultural probes, long field studies, critical design"]},
{"h":"Use it","items":["Checkout = P1, handover = P2, meditation app = P3","Match the method to the question"]}
],
"mnemonic":{"phrase":"Mind, Work, Meaning","expands":"First paradigm: mind; second: work and groups; third: meaning and culture"},
"mistakes":["Treating the newest paradigm as a replacement for earlier ones","Applying task-efficiency metrics to experiences valued for meaning","Crediting a single inventor for ideas built across many labs"],
"recall":[{"q":"What was shown in the 1968 Mother of All Demos?","a":"Mouse, windows, hypertext, collaborative editing"},{"q":"What did Suchman argue?","a":"Plans are one resource in improvised, situated action"},{"q":"What did GOMS predict?","a":"Expert task time"},{"q":"Who envisioned ubiquitous computing in 1991?","a":"Mark Weiser"},{"q":"Which paradigm fits a hospital handover tool?","a":"Second: situated work, ethnography"}]
}
},
"79": {
"visuals": [
{"type":"hub","title":"Trustworthiness criteria","caption":"Lincoln and Guba's four questions mirror quantitative validity and reliability.","after":1,"center":"Trustworthy","spokes":[{"t":"Credibility","d":"Reflects participants' experience (internal validity)"},{"t":"Transferability","d":"Enough context to judge fit (external validity)"},{"t":"Dependability","d":"Process documented and auditable (reliability)"},{"t":"Confirmability","d":"Grounded in data, not preferences"}]},
{"type":"flow","title":"Braun and Clarke's six phases","caption":"The phases are recursive: expect to loop back.","after":2,"steps":[{"t":"Familiarise","d":"Read, rewatch, note impressions"},{"t":"Generate codes","d":"Label segments close to the data"},{"t":"Search themes","d":"Cluster codes into patterns"},{"t":"Review themes","d":"Check against extracts and dataset"},{"t":"Define and name","d":"State what each theme means"},{"t":"Produce report","d":"Tell it with vivid extracts"}]}
],
"notes": {
"oneLiner":"Qualitative findings earn trust through a transparent, auditable, self-critical process, not through sample size.",
"sections":[
{"h":"Rigour","items":["Not statistical power: transparent, systematic, self-critical","Stakeholders can trace a theme back to data"]},
{"h":"Lincoln and Guba","items":["Credibility = internal validity","Transferability = external validity","Dependability = reliability (auditable)","Confirmability = grounded in data"]},
{"h":"Thematic analysis","items":["Braun and Clarke 2006: six recursive phases","Familiarise → codes → search → review → define → report","Reflexive: researcher's view is part of the instrument","Topic names an area; theme makes a claim"]},
{"h":"Rigour techniques","items":["Reflexivity notes, audit trail, triangulation","Negative case analysis","Member checking = conversation, not proof","Second coder or peer debrief"]},
{"h":"How many?","items":["Guest, Bunce, Johnson 2006: most themes within ~12 interviews (homogeneous)","Orienting, not a law","Nielsen's five users = iterative usability, not interviews"]}
],
"mnemonic":{"phrase":"Show the path","expands":"Extract → code → theme: always let readers trace a finding from raw data to claim"},
"mistakes":["Counting quotes as if frequency equalled importance","Reporting topics as themes","Cherry-picking vivid quotes that fit a prior belief"],
"recall":[{"q":"Credibility parallels which quantitative idea?","a":"Internal validity"},{"q":"How many phases in Braun and Clarke's method?","a":"Six, recursive"},{"q":"Topic versus theme?","a":"A theme makes a claim; a topic only names an area"},{"q":"What is negative case analysis?","a":"Seeking contradicting data and revising the theme"},{"q":"Why not apply Nielsen's five users to interviews?","a":"It concerns iterative usability testing of one group"}]
}
},
"80": {
"visuals": [
{"type":"spectrum","title":"How sure is 8 of 10?","caption":"A point estimate hides a wide plausible range; the interval is the finding.","after":2,"left":"0 percent","right":"100 percent","marks":[{"t":"Interval low (~50)","pos":50},{"t":"Observed 80","pos":80},{"t":"Interval high (~95)","pos":95}]},
{"type":"matrix","title":"Two kinds of error","caption":"Underpowered UX studies often land bottom-left: a miss read as no difference.","after":5,"x":["Effect absent","Effect real"],"y":["Test says none","Test says effect"],"cells":[{"t":"False positive","d":"Type I: claims an effect that is not there"},{"t":"Correct detection","d":"Power: chance of catching a real effect"},{"t":"Correct null","d":"No effect, none claimed"},{"t":"False negative","d":"Type II: misses a real effect"}]}
],
"notes": {
"oneLiner":"Statistics tells you how much to trust a number: how uncertain, how big, and could chance explain it.",
"sections":[
{"h":"Describe","items":["Mean sensitive to extremes; median robust","Task times right-skewed → median or geometric mean"]},
{"h":"Intervals","items":["Interval = plausible range for the true value","8 of 10 done → true rate maybe ~50 to 95 percent","Adjusted Wald for small-sample completion (Sauro and Lewis)","Wide interval = study cannot decide yet"]},
{"h":"Comparing","items":["p = chance of data this extreme if no true difference","Not P(design better), not P(fluke)","t-test for means, paired if same people; chi-square or Fisher for proportions","Skewed or ordinal → Mann-Whitney"]},
{"h":"Size and power","items":["Effect size: Cohen's d or raw difference with interval","Type I = false positive (0.05); Type II = false negative","Power depends on n, variability, effect size","Many metrics → fix primary in advance"]},
{"h":"Instruments","items":["SUS by John Brooke: 10 items, 0 to 100","Use benchmarks; pair with qualitative data","20 per group, p = 0.18 → inconclusive, B promising"]}
],
"mnemonic":{"phrase":"Shape, Range, Size","expands":"Check the data's shape, report the range (interval), ask about effect size before believing a result"},
"mistakes":["Reading a non-significant small test as proof of no effect","Treating p = 0.049 and 0.051 as categorically different","Running many comparisons and reporting only the hits"],
"recall":[{"q":"Why prefer median for task times?","a":"Right skew from a few slow users"},{"q":"What does a p-value express?","a":"Probability of data this extreme if the null is true"},{"q":"What is statistical power?","a":"Probability of detecting a real effect of a given size"},{"q":"What is SUS and who created it?","a":"10-item 0 to 100 usability questionnaire, John Brooke"},{"q":"What to do when testing many metrics?","a":"Fix a primary metric in advance; treat the rest as hypotheses"}]
}
},
"81": {
"visuals": [
{"type":"compare","title":"Between vs within subjects","caption":"Each design trades one weakness for another; counterbalancing rescues within-subjects.","after":2,"left":{"title":"Between-subjects","items":["Each person sees one condition","No carryover","Needs more people","Group differences matter"]},"right":{"title":"Within-subjects","items":["Everyone sees all conditions","Efficient, removes person variance","Order effects: practice, fatigue","Counterbalance or Latin square"]}},
{"type":"hub","title":"Four validities","caption":"Each validity asks a different question of the same study.","after":3,"center":"Validity","spokes":[{"t":"Internal","d":"Did the manipulation cause it?"},{"t":"External","d":"Does it generalise to others?"},{"t":"Construct","d":"Does the measure capture the concept?"},{"t":"Statistical","d":"Were analysis and sample adequate?"}]}
],
"notes": {
"oneLiner":"A good experiment isolates one cause, and validity is knowing what the result can and cannot claim.",
"sections":[
{"h":"Vocabulary","items":["Independent variable = manipulated","Dependent = measured","Confound = varies alongside, could explain result","State a hypothesis that could be wrong, beforehand"]},
{"h":"Designs","items":["Between: one condition each, no carryover, more people","Within: all conditions, order effects → counterbalance, Latin square","Random assignment licenses causal claims (not random sampling)"]},
{"h":"Validity","items":["Internal: cause? Threats: confounds, selection, dropout","External: generalises? Lab colleagues vs anxious customers","Construct: time on page may be confusion","Statistical conclusion: adequate analysis and sample","Control vs realism tension"]},
{"h":"Bias","items":["Demand characteristics: participants please you","Experimenter effect","Neutral scripts, pre-registration, blinding","Hawthorne: cite cautiously"]},
{"h":"Online tests","items":["Kohavi, Tang, Xu: Trustworthy Online Controlled Experiments","Sample ratio mismatch = bug","Peeking inflates false positives","Novelty effects; guardrail metrics"]}
],
"mnemonic":{"phrase":"IV-DV-Who-Threat","expands":"One sentence: independent variable, dependent variable, how people are assigned, biggest validity threat"},
"mistakes":["Changing several things at once and crediting one","Stopping an A/B test the moment it looks significant","Measuring something convenient instead of something meaningful"],
"recall":[{"q":"What licenses causal claims?","a":"Random assignment to conditions"},{"q":"Why counterbalance?","a":"To cancel order effects like practice and fatigue"},{"q":"Construct validity asks?","a":"Does the measure capture the intended concept?"},{"q":"What does an SRM signal?","a":"A bug: traffic split differs from the intended one"},{"q":"Why is peeking a problem?","a":"Repeated looks inflate false positives"}]
}
},
"82": {
"visuals": [
{"type":"flow","title":"Keshav's three passes","caption":"Start with a quick scan, not page one; go deeper only where it pays.","after":2,"steps":[{"t":"First pass","d":"About ten minutes: abstract, headings, conclusions"},{"t":"Second pass","d":"About an hour: figures, tables, skip proofs"},{"t":"Third pass","d":"Reconstruct the work, question assumptions"}]},
{"type":"hub","title":"Interrogate the paper","caption":"Six questions to ask before trusting a claim.","after":4,"center":"The claim","spokes":[{"t":"Sample","d":"Who, how many, like your users?"},{"t":"Measure","d":"Does it represent the concept?"},{"t":"Baseline","d":"Weak comparison proves little"},{"t":"Effect size","d":"How big, with what uncertainty?"},{"t":"Limits","d":"What do authors admit or omit?"},{"t":"Replication","d":"Has anyone repeated it?"}]}
],
"notes": {
"oneLiner":"Read papers in passes, judge the method before the authors' story, and treat one study as a lead, not a verdict.",
"sections":[
{"h":"Why read originals","items":["Summaries become slogans and lose conditions","Judge strength, exact test, transfer to your context"]},
{"h":"Where papers live","items":["Conferences: CHI, UIST, CSCW, DIS","ACM Digital Library; author preprints","Journals: IJHCS, TOCHI","Preprints = not peer reviewed → extra scepticism"]},
{"h":"Three passes","items":["Keshav 2007, How to Read a Paper","Pass 1 ~10 min: category, contribution, worth it?","Pass 2 ~1 hour: figures, tables","Pass 3: reconstruct and challenge"]},
{"h":"Structure and questions","items":["Method = heart: who, recruited how, what done, measured how","Read method and results before discussion","Causal or correlational? Sample? Baseline? Effect size?","Planned vs exploratory; replication"]},
{"h":"Other papers","items":["Qualitative: judge by Day 79 criteria","Theory: what does it let you see, and what does it omit?","Menu example: 16 students, basic baseline → test on your users"]}
],
"mnemonic":{"phrase":"Scan, Study, Rebuild","expands":"Three passes: scan the shape, study the evidence, rebuild the argument yourself"},
"mistakes":["Reading only the abstract and treating it as the finding","Accepting a result because the venue is prestigious","Citing a paper for a claim it does not make"],
"recall":[{"q":"Who wrote the three-pass method?","a":"S. Keshav, 2007"},{"q":"Which section is the heart of an empirical paper?","a":"Method"},{"q":"Why read the discussion last?","a":"It is the authors' interpretation and colours your view"},{"q":"What is a preprint?","a":"A manuscript shared without peer review"},{"q":"Why is one study a lead, not a verdict?","a":"Findings may fail to replicate or be context-bound"}]
}
},
"83": {
"visuals": [
{"type":"compare","title":"Tame vs wicked","caption":"Wicked problems demand inquiry and humility, not a single correct answer.","after":2,"left":{"title":"Tame problem","items":["Clear goal and definition","Obvious test of success","A stopping point","Example: shortest route"]},"right":{"title":"Wicked problem","items":["No definitive formulation","No stopping rule","Solutions better or worse, not true","Each solution is one-shot"]}},
{"type":"cycle","title":"Conversation with the situation","caption":"Schön's loop: act, listen to what talks back, adjust, then reflect afterwards.","after":3,"steps":[{"t":"Make a move","d":"A sketch or prototype"},{"t":"Situation talks back","d":"Notice surprises"},{"t":"Reflect in action","d":"Reshape the move on the spot"},{"t":"Reflect on action","d":"Look back to learn why"}]}
],
"notes": {
"oneLiner":"Design problems are framed, reframed and negotiated, and reflective practice is how designers work through them.",
"sections":[
{"h":"Resists definition","items":["Shortest route = tame; reducing loneliness = open-ended","No agreed definition, no finish point"]},
{"h":"Simon 1969","items":["Design = change existing situations into preferred ones","Search and satisficing: good enough within limits","Bounded rationality"]},
{"h":"Rittel and Webber 1973","items":["Wicked: no definitive formulation, no stopping rule","Better or worse, not true or false","One-shot; each unique, a symptom of another problem","Buchanan 1992 brought it into design"]},
{"h":"Schön 1983","items":["Reflective Practitioner: knowing-in-action","Reflection-in-action vs reflection-on-action","Problem setting: portal = training, usability or trust?","Different frames → completely different work","Keep a reflection log: surprise, frame used, reframe"]},
{"h":"Frames and practice","items":["Dorst: frame creation via analogy","Cross: solution conjecture; Lawson: co-evolve","Brief = hypothesis; keep reversible; log reflections","Cycling app: navigation → confidence and hazard reporting","Write the problem three ways; note how the first move changes"]}
],
"mnemonic":{"phrase":"Frame, Move, Listen","expands":"Choose a frame, make a move, listen to what the situation says back, then reframe"},
"mistakes":["Rushing to a solution without examining the frame","Treating a wicked problem as tame, then declaring victory","Doing reflection-in-action but never reflection-on-action"],
"recall":[{"q":"Who defined wicked problems, and when?","a":"Rittel and Webber, 1973"},{"q":"What is satisficing?","a":"Accepting a good-enough solution within limits"},{"q":"Reflection-in-action means?","a":"Thinking and adjusting while doing"},{"q":"Why make decisions reversible?","a":"Solutions are one-shot and change the situation"},{"q":"What do Cross and Lawson say about problem and solution?","a":"They co-evolve; early conjectures aid understanding"}]
}
},
"84": {
"visuals": [
{"type":"hub","title":"Belmont principles","caption":"Three principles anchor research ethics, including everyday UX studies.","after":1,"center":"Belmont Report 1979","spokes":[{"t":"Respect for persons","d":"Informed, voluntary choice; protect the vulnerable"},{"t":"Beneficence","d":"Do no harm, maximise benefit"},{"t":"Justice","d":"Fair burdens; no targeting for convenience"}]},
{"type":"compare","title":"Consent: weak vs strong","caption":"Consent is a conversation with a right to withdraw, not a signature.","after":2,"left":{"title":"Checkbox consent","items":["Legalese","Vague about sharing","Pressure to continue","Signature ends it"]},"right":{"title":"Informed consent","items":["Plain language","Specific: clips, quotes, who sees","Freely given","Ongoing right to withdraw"]}}
],
"notes": {
"oneLiner":"Ethical research honours the people you learn from, and consent is an ongoing conversation, not a signed form.",
"sections":[
{"h":"Why it matters","items":["Participants give time, honesty, trust","Respect → richer data, less legal risk","Often no ethics board: it is on you"]},
{"h":"Origins","items":["Nuremberg Code: voluntary consent essential","Declaration of Helsinki: medical research","Belmont 1979 (after Tuskegee): respect, beneficence, justice"]},
{"h":"Consent","items":["Plain, specific, freely given, ongoing","Say what is recorded, who sees it, how long","Extra care: minors, crisis, cognitive impairment, risk","Guardian rules vary by jurisdiction"]},
{"h":"Data and deception","items":["GDPR: lawful basis, purpose limits, minimisation, deletion rights","Participant codes, restricted access, deletion date","Deception: minimise, justify, debrief","Fair incentives; evaluating the design, not them"]},
{"h":"Online experiments","items":["Kramer, Guillory, Hancock 2014: feed emotion study","Ask: harm? expected? who reviews?","Apply to A/B tests on prices, health, emotion","Checklist test: explain it line by line to participant and press"]}
],
"mnemonic":{"phrase":"Respect, Benefit, Fair","expands":"Belmont's three: respect for persons, beneficence, justice"},
"mistakes":["Treating consent as a checkbox rather than a conversation","Collecting everything just in case","Sharing identifiable clips widely because it is only internal"],
"recall":[{"q":"Three Belmont principles?","a":"Respect for persons, beneficence, justice"},{"q":"Four traits of good consent?","a":"Plain, specific, freely given, ongoing"},{"q":"What is data minimisation?","a":"Collect only what the stated purpose needs"},{"q":"What must follow deception?","a":"A debrief, with chance to withdraw data"},{"q":"What did the 2014 feed study prompt?","a":"Debate about consent and oversight online"}]
}
},
"85": {
"visuals": [
{"type":"flow","title":"Case study structure","caption":"Decisions and trade-offs are the core; the rest frames them.","after":2,"steps":[{"t":"Summary","d":"Context, role, team, time, result"},{"t":"Problem","d":"Business and user problem, not the assignment"},{"t":"Constraints","d":"Time, legacy tech, rules, team size"},{"t":"Decisions","d":"Options, evidence, choice, what you gave up"},{"t":"Outcome","d":"Honest results, then reflection"}]},
{"type":"stats","title":"The honest-numbers example","caption":"Figures are framed as test results, with team size and timeframe stated.","after":3,"items":[{"v":"5 of 12","l":"Completed in tests before redesign"},{"v":"10 of 12","l":"Completed in tests after redesign"},{"v":"6 to 2","l":"Fields in identity-check step"},{"v":"10 wks","l":"Sole designer, team of five"}]}
],
"notes": {
"oneLiner":"A case study is an argument about your thinking, built from decisions, trade-offs and honest outcomes.",
"sections":[
{"h":"Purpose and readers","items":["Argument, not gallery or diary","Readers skim: scannable top, deeper layers","2 or 3 excellent projects beat 8 mediocre","Show range: research, craft, collaboration"]},
{"h":"Structure","items":["Summary → problem → constraints","Process selectively: moments that changed direction","Decisions and trade-offs = the core","Annotated solution → outcome → reflection"]},
{"h":"Honesty","items":["Never invent numbers; give context","No metrics → qualitative evidence","Didn't ship? Say so and what it taught","I for decisions, we for team outcomes"]},
{"h":"Visuals, NDA","items":["Images make a point; compress and caption","Make the portfolio accessible","NDA: ask, anonymise, recreate screens, say what changed"]},
{"h":"Test it","items":["Write summary first in under 80 words","List 3 decisions with evidence","Stranger reads 2 minutes: what did I do?"]}
],
"mnemonic":{"phrase":"Problem, Role, Decision, Result","expands":"The four things the top of every case study must tell a skimmer"},
"mistakes":["Opening with process diagrams before the problem","Describing activities instead of decisions and consequences","Vague or fabricated metrics, or taking credit for team work"],
"recall":[{"q":"What is a case study, in one word?","a":"An argument about your thinking"},{"q":"Which section is the core?","a":"Key decisions and trade-offs"},{"q":"No metrics: what instead?","a":"Honest qualitative evidence"},{"q":"Why list constraints?","a":"They show judgement and make the story believable"},{"q":"Handling an NDA?","a":"Ask permission, anonymise, recreate, disclose changes"}]
}
},
"86": {
"visuals": [
{"type":"flow","title":"The refinement pass order","caption":"Work from structure outward to detail; polish cannot rescue bad structure.","after":8,"steps":[{"t":"Structure","d":"Is the hierarchy clear at all?"},{"t":"Spacing, alignment","d":"Scale values, shared edges"},{"t":"Hierarchy","d":"Size, weight, colour, space"},{"t":"Colour, contrast","d":"4.5 to 1 for body text"},{"t":"States, details","d":"Empty, error, focus, long text"}]},
{"type":"layers","title":"Hierarchy levers","caption":"Several levers together beat simply enlarging the primary item.","after":3,"levels":[{"t":"Size","d":"Larger reads first, but do not overuse"},{"t":"Weight","d":"Two or three weights, not many"},{"t":"Colour and contrast","d":"Lighten supporting text"},{"t":"Space and position","d":"Isolation and placement signal importance"}]}
],
"notes": {
"oneLiner":"Polish is the sum of small, consistent decisions about spacing, alignment, hierarchy and detail.",
"sections":[
{"h":"Spacing","items":["Base unit 4 or 8: scale 4, 8, 12, 16, 24, 32, 48","Proximity: gaps between groups exceed gaps within","Label nearer its own field","Consistent padding in cards and rows"]},
{"h":"Alignment, hierarchy","items":["Left-align text; share baselines","Optical alignment: play triangle nudged","Refactoring UI: de-emphasise secondary content","Few sizes, 2 or 3 weights; squint test"]},
{"h":"Colour, edges","items":["Restrained palette; tint greys toward background","Contrast 4.5 to 1 body text; not colour alone","Fewer borders; consistent shadows, one light","Nested radius: outer = inner + padding"]},
{"h":"Type, states","items":["Line length 45 to 75 characters; line height 1.4 to 1.6","Tabular numerals for tables and prices","Hover, focus, pressed, disabled, loading, empty, error, success","Test long names, missing images, other languages"]},
{"h":"Process","items":["Order: structure, spacing, alignment, hierarchy, colour, states, details","Work at actual size, then zoom out","Library encodes decisions"]}
],
"mnemonic":{"phrase":"Space, Align, Rank, Colour, States","expands":"The refinement checklist in order, after checking structure"},
"mistakes":["Choosing spacing by eye each time","Adding shadows and borders to everything","Polishing the happy path while error states stay raw"],
"recall":[{"q":"A typical spacing base unit?","a":"4 or 8 pixels"},{"q":"Nested radius rule?","a":"Outer radius = inner radius plus padding"},{"q":"WCAG body text contrast?","a":"At least 4.5 to 1"},{"q":"Ideal body line length?","a":"About 45 to 75 characters"},{"q":"Why design empty and error states?","a":"Polish shows in what people actually encounter"}]
}
},
"87": {
"visuals": [
{"type":"hub","title":"Three diagnoses for friction","caption":"Name the kind of problem before proposing a fix.","after":1,"center":"Team friction","spokes":[{"t":"Structure","d":"Conway: systems mirror communication"},{"t":"Safety","d":"Edmondson: can people speak up?"},{"t":"Decision rights","d":"RACI or DACI make owners visible"},{"t":"Stage","d":"Tuckman: storming is normal"}]},
{"type":"layers","title":"Influence without authority","caption":"Five moves any designer can make, from framing to commitment.","after":4,"levels":[{"t":"Frame the decision","d":"Name the real question"},{"t":"Make evidence visible","d":"A two-minute user clip beats opinions"},{"t":"Write it down","d":"Short decision records"},{"t":"Build relationships","d":"Know what stakeholders care about"},{"t":"Disagree and commit","d":"Argue with data, then support"}]}
],
"notes": {
"oneLiner":"Good design depends on how teams decide together, and leadership is creating the conditions for that.",
"sections":[
{"h":"Team sport","items":["Engineers, PMs, researchers, writers, legal all shape outcomes","Leadership at any level: better group decisions without authority"]},
{"h":"Structure and safety","items":["Conway 1968: organisations mirror communication in systems","Edmondson 1999: psychological safety","Hospital teams: better teams reported more errors","Tuckman: forming, storming, norming, performing; conflict normal"]},
{"h":"Engineers and PMs","items":["Involve engineers in discovery; share the problem","PM owns outcomes, priorities, trade-offs","RACI or DACI clarify decision rights","Handoff = ongoing collaboration; review built result"]},
{"h":"Critique","items":["Presenter states goal, audience, feedback wanted","Tie feedback to goals, not taste","Describe before judging; problems, not solutions","Small, diverse group; agree next steps"]},
{"h":"Influence, growth","items":["Frame, evidence, write decisions, relationships, disagree and commit","Leaders shape direction, standards, people","Form field example: legal check could be collected later"]}
],
"mnemonic":{"phrase":"Conway, Edmondson, DACI","expands":"Diagnose friction as structure, safety, or decision rights"},
"mistakes":["Treating handoff as the end of design involvement","Defending work in critique instead of listening","Escalating disagreements before understanding the other view"],
"recall":[{"q":"What is Conway's law?","a":"Organisations design systems mirroring their communication structure"},{"q":"What is psychological safety?","a":"Shared belief that interpersonal risk-taking is safe"},{"q":"What does DACI stand for?","a":"Driver, approver, contributors, informed"},{"q":"Good critique feedback style?","a":"Tied to goals, describes effect, not taste"},{"q":"Why write decision records?","a":"Capture options, choice, reasoning; save later arguments"}]
}
},
"88": {
"visuals": [
{"type":"flow","title":"Critique, four steps","caption":"Each claim moves from what is seen to what you would do.","after":1,"steps":[{"t":"Observation","d":"What is actually there?"},{"t":"Interpretation","d":"Why might it be this way?"},{"t":"Evaluation","d":"How well it serves the goal, by what evidence"},{"t":"Recommendation","d":"What to test or change, at what cost"}]},
{"type":"matrix","title":"Impact versus effort","caption":"Rank themes on two axes, then present the top three to five in detail.","after":3,"x":["Low effort","High effort"],"y":["Low impact","High impact"],"cells":[{"t":"Quick wins","d":"High impact, low effort: do first"},{"t":"Strategic bets","d":"High impact, high effort: plan and validate"},{"t":"Leave alone","d":"Low impact, low effort: rarely worth attention"},{"t":"Defer","d":"Low impact, high effort: skip for now"}]}
],
"notes": {
"oneLiner":"A structured end-to-end critique turns scattered opinions into evidence-backed, prioritised recommendations.",
"sections":[
{"h":"Why and what","items":["Integrates every earlier lens: hierarchy, cognition, access, research, ethics","Goal: explain why it works, where it fails, what to do","Critique ≠ opinion"]},
{"h":"Four parts, three tags","items":["Observation → interpretation → evaluation → recommendation","Tags: observed, supported, conjecture","Honest tagging keeps credibility"]},
{"h":"Ten-step method","items":["Context and goals, users and tasks, structure and flow","Heuristic evaluation: location, description, severity","Severity = frequency, impact, persistence","Visual, content, accessibility, performance and trust","Measurement; ethics and wellbeing"]},
{"h":"Prioritise","items":["Forty issues is not a critique","Group into themes; rank impact against effort","Present 3 to 5: evidence, sketch, validation"]},
{"h":"Walkthrough","items":["Hypothetical example, not a real product","Meal app: registration wall before restaurants → browse first, test","Checkout contrast 3 to 1 = fails (observed)","Fee only on last screen → system status, feels deceptive","Two-hour practice: 2-page write-up, 3 strengths, 5 issues, 1 experiment"]}
],
"mnemonic":{"phrase":"O-I-E-R, then tag","expands":"Observe, Interpret, Evaluate, Recommend; label each claim observed, supported or conjecture"},
"mistakes":["Critiquing without naming the user or goal","Presenting your taste as a finding","Treating a product's constraints as obvious stupidity"],
"recall":[{"q":"The four critique parts?","a":"Observation, interpretation, evaluation, recommendation"},{"q":"What does supported mean?","a":"Backed by a principle, guideline or research"},{"q":"What sets heuristic severity?","a":"Frequency, impact and persistence"},{"q":"How to prioritise findings?","a":"Themes ranked on impact versus effort"},{"q":"Why include strengths?","a":"Shows balance and preserves what works"}]
}
},
"89": {
"visuals": [
{"type":"cycle","title":"The personal learning system","caption":"Four parts loop, with weekly and monthly reviews keeping it realistic.","after":3,"steps":[{"t":"Capture","d":"One place, frictionless"},{"t":"Process","d":"Rewrite in your words, link ideas"},{"t":"Practise","d":"Retrieval at spaced intervals"},{"t":"Produce","d":"Apply and share; teach"}]},
{"type":"compare","title":"Feels productive vs works","caption":"Easy-feeling methods are suspect; desirable difficulties build durable memory.","after":1,"left":{"title":"Feels easy","items":["Re-reading","Highlighting","Cramming","Fluent, so assumed learned"]},"right":{"title":"Durable learning","items":["Retrieval practice","Spaced practice","Interleaving topics","Feels harder, lasts longer"]}}
],
"notes": {
"oneLiner":"Retention, practice and feedback turn reading into expertise, and you can design the system that does it.",
"sections":[
{"h":"Memory research","items":["Ebbinghaus 1885: forgetting curve, steep then level","Testing effect: Roediger and Karpicke 2006","Spacing beats cramming: Cepeda 2006","Interleaving: mix topics","Bjork: desirable difficulties"]},
{"h":"Deliberate practice","items":["Ericsson: narrow target just beyond ability","Immediate feedback, repeat","Quality, not hours (popular accounts oversimplified it)","Passive case-study reading does not do this","Example: hierarchy in dense dashboards, critique from someone better, retry"]},
{"h":"The system","items":["Capture: one place, tagged","Process: within days, rewrite in own words, link to known ideas; Zettelkasten (Luhmann)","Practise: spaced one day, three days, week, month","Produce: apply, teach (protege effect)"]},
{"h":"Rhythm, community","items":["Minimum routine: 30 minutes, four times weekly","Weekly and monthly review","Few themes at a time; mix books, papers, talks, building","As much making as consuming","Critique group, mentor, share work","Explaining to others sharpens thinking; replies correct errors","Worked example: weekly rewrite, spaced flashcards, one audit, monthly post"]}
],
"mnemonic":{"phrase":"CPPP","expands":"Capture, Process, Practise, Produce, with review rhythm and feedback around it"},
"mistakes":["Re-reading and highlighting as the main activity","Building an elaborate note system and never reviewing it","Learning in isolation with no feedback"],
"recall":[{"q":"What did Ebbinghaus describe?","a":"The forgetting curve"},{"q":"What is the testing effect?","a":"Retrieval beats re-reading for long-term retention"},{"q":"What are desirable difficulties?","a":"Harder conditions that strengthen durable learning (Bjork)"},{"q":"Deliberate practice needs what?","a":"Focused target, feedback, repetition"},{"q":"The four parts of the system?","a":"Capture, process, practise, produce"}]
}
},
"90": {
"visuals": [
{"type":"matrix","title":"Energy versus competence","caption":"High energy with low competence is your growth frontier.","after":2,"x":["Low competence","High competence"],"y":["Low energy","High energy"],"cells":[{"t":"Growth frontier","d":"High energy, low competence: likeliest deep dive"},{"t":"Strength to extend","d":"High energy, high competence: extend it"},{"t":"Working level","d":"Low energy, low competence: keep at working level"},{"t":"Maintain","d":"Low energy, high competence: keep, do not expand"}]},
{"type":"layers","title":"Seven plan elements","caption":"A twelve-week deep dive needs all seven, on one page.","after":4,"levels":[{"t":"Guiding question","d":"Narrow yet rich"},{"t":"Canon","d":"Five to eight core sources"},{"t":"Practice project","d":"Make or study something visible"},{"t":"Feedback loop","d":"Critique every two to three weeks"},{"t":"Rhythm and output","d":"Scheduled sessions; essay, case study or talk"},{"t":"Boundaries","d":"What you will deliberately not pursue"}]}
],
"notes": {
"oneLiner":"Ninety days become expertise when you review honestly, read your energy, and commit to one focused deep dive.",
"sections":[
{"h":"Why a capstone","items":["Breadth built the map; expertise needs depth","Depth = yes to some things, no to others","Method: review, read signals, find the thread, plan"]},
{"h":"Review with evidence","items":["Notes and exercises: which days produced a lot?","Quiz results: struggles and confidence","Behaviour: reading beyond, applying unprompted","Reflections: want to versus should"]},
{"h":"Energy versus competence","items":["Flow: challenge slightly above skill, clear goals, feedback","Self-determination: autonomy, competence, relatedness","Score ten tracks 1 to 5 each, plot quadrants","High energy, low competence = frontier","High energy and high competence = strength to extend","Low energy, high competence = maintain, not expand"]},
{"h":"Thread and plan","items":["Find the question beneath the tracks","Twelve weeks, one or two themes","Question, canon (5 to 8), project, feedback, rhythm, output, boundaries","T-shaped: 90 days built the bar; deep dive builds the stem"]}
],
"mnemonic":{"phrase":"Evidence, Energy, Thread, Plan","expands":"The four steps: review evidence, separate energy from competence, find the thread, shape the dive"},
"mistakes":["Judging the programme from memory instead of evidence","Confusing competence with energy when choosing a focus","Spreading across every track instead of setting boundaries"],
"recall":[{"q":"Why gather evidence first?","a":"Memory favours recent, dramatic days"},{"q":"Three needs in self-determination theory?","a":"Autonomy, competence, relatedness"},{"q":"What is the growth frontier quadrant?","a":"High energy, low competence"},{"q":"How long is the deep dive?","a":"About twelve weeks, one or two themes"},{"q":"What does T-shaped mean?","a":"Broad understanding plus depth in one area"}]
}
}
});
