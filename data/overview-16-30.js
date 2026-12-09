window.DW_OVERVIEW = window.DW_OVERVIEW || {};
Object.assign(window.DW_OVERVIEW, {
"16": {"scenes": [
{"say":"Someone taps Delete when they meant Save, and loses an hour of work. Blaming the user will not help. Errors are a design problem, and you can design for them.","show":{"t":"title"}},
{"say":"Here is the key split. A slip is a good plan executed wrongly, like hitting Delete beside Save. A mistake is a wrong plan, like choosing Pause when you wanted Cancel.","show":{"t":"illus","i":0}},
{"say":"Each one needs a different fix. Slips need structure, such as spacing, defaults and constraints. Mistakes need information, such as clear labels, previews and honest explanations.","show":{"t":"fig","i":0}},
{"say":"Prevent first. Prefer undo over confirmation dialogs, because people click through those out of habit.","show":{"t":"points","h":"Prevent before you warn","items":["Add constraints and defaults","Space out risky controls","Offer undo, not just confirm"]}},
{"say":"When an error does happen, here you can see a good design. The message sits beside the field, says how to fix it, and keeps what the person typed.","show":{"t":"illus","i":1}},
{"say":"A common mistake is blaming language, like you entered an invalid value, or clearing the whole form after one bad field. Instead, say what happened and keep their work.","show":{"t":"points","h":"Common mistake","items":["Blaming the user","Clearing the form","Raw server messages"]}},
{"say":"Remember this: the best error message is the one nobody sees. Today, read every error message in your product aloud. If it sounds rude in person, rewrite it.","show":{"t":"recap"}}
]},
"17": {"scenes": [
{"say":"You tap a button and nothing happens. Did it work? You tap again. Silence makes people press twice, wander off, or lose trust.","show":{"t":"title"}},
{"say":"The first heuristic says always keep users informed. Here you can see the three response time limits, from instant, to a short wait, to a long one.","show":{"t":"illus","i":0}},
{"say":"Each limit needs different feedback. Use a spinner for short, unknown waits. Use a progress bar for long ones, and give people a way to escape.","show":{"t":"fig","i":1}},
{"say":"Waiting also feels shorter when it looks purposeful. Grey skeleton placeholders and a loading button show the system is working, and stop repeat clicks.","show":{"t":"illus","i":1}},
{"say":"Every interactive element needs visible states, and status messages should also reach screen readers.","show":{"t":"points","h":"Feedback for everything","items":["Hover, focus, pressed states","Confirm every action","Announce status to screen readers"]}},
{"say":"One classic mistake is the endless spinner with no timeout and no error. Another is a progress bar that stalls at ninety nine percent. Always show failure.","show":{"t":"quote","text":"A silent failure is worse than a visible one."}},
{"say":"Remember: always tell people what is happening. Today, throttle your connection and test your main flows. Feedback that looks fine on office wifi often falls apart.","show":{"t":"recap"}}
]},
"18": {"scenes": [
{"say":"Why do people find a shopping cart without thinking? Because they have used a hundred others. Users spend most of their time in other products.","show":{"t":"title"}},
{"say":"Every inconsistency makes someone stop, notice and learn. Conventions lower that cost. Here you can see how logo, search, cart and buttons already carry meaning.","show":{"t":"illus","i":1}},
{"say":"Consistency has four layers. Internal, within your product. External, with the platform. Functional, in behaviour. And linguistic, in wording.","show":{"t":"fig","i":0}},
{"say":"Design systems make the consistent choice the easy choice. You can still break a rule, but only for a clear benefit, and you should signal the difference.","show":{"t":"points","h":"Break rules carefully","items":["Clear benefit only","Signal the difference","Use brand for visual identity"]}},
{"say":"For cross platform products, favour the platform's behaviour, and keep brand for colour and tone. Here is the same idea across your product, platform, behaviour and words.","show":{"t":"illus","i":0}},
{"say":"A common mistake is redesigning a familiar control just to be original, or treating consistency as visual sameness only. Behaviour and language count too.","show":{"t":"quote","text":"Do not be original where people want to be familiar."}},
{"say":"Remember: what users already know is your best design material. Today, write a glossary of your ten key words and check each means exactly one thing.","show":{"t":"recap"}}
]},
"19": {"scenes": [
{"say":"Why does a crossed out price make a discount feel bigger? Human judgement follows predictable shortcuts, and designers meet them everywhere.","show":{"t":"title"}},
{"say":"These cognitive biases were studied by Kahneman and Tversky. Here you can see anchoring in the struck through price, social proof in the badge, and a default plan preselected.","show":{"t":"illus","i":0}},
{"say":"Biases can help users or be turned against them. Each shortcut cuts both ways, so decide which side you are on.","show":{"t":"fig","i":0}},
{"say":"The peak end rule says people remember the best moment and the last step. A weak ending can spoil a good checkout flow.","show":{"t":"illus","i":1}},
{"say":"Design teams have biases too, such as confirmation bias and the curse of knowledge. Research gets better when you notice your own blind spots.","show":{"t":"points","h":"Team blind spots","items":["Confirmation bias","False consensus","Curse of knowledge"]}},
{"say":"One mistake is treating a bias as a guaranteed trick. These are tendencies, and some famous findings have not replicated. Test with your own users.","show":{"t":"quote","text":"A bias is a tendency, not a guarantee."}},
{"say":"Remember: nudge only in ways users would endorse if fully informed. Today, list the biases on one key screen, and write your expected research result before you start.","show":{"t":"recap"}}
]},
"20": {"scenes": [
{"say":"Signing up took one click. Cancelling took a phone call. That is not an accident. It is a dark pattern, a design that works against you.","show":{"t":"title"}},
{"say":"Harry Brignull coined the term in two thousand ten. Some types are roach motel, confirmshaming, hidden costs, forced continuity and fake urgency.","show":{"t":"fig","i":0}},
{"say":"Here you can see this roach motel. Signing up takes one step, while cancelling takes six. That fails the symmetry test.","show":{"t":"illus","i":1}},
{"say":"Persuasion becomes manipulation when it fails these tests. Regulators in several places now treat some of these practices as unlawful.","show":{"t":"points","h":"Persuasion or manipulation","items":["Symmetry","Transparency","Accuracy","Benefit to the user"]}},
{"say":"Here, visual weight and guilty wording push people to the option the business wants. Equal buttons and neutral words restore a real choice.","show":{"t":"illus","i":0}},
{"say":"Do not assume a pattern is fine because it is common. Teams drift into it through short term metrics. If pressed to ship one, propose an honest alternative.","show":{"t":"quote","text":"Nobody decides to deceive; metrics quietly do it."}},
{"say":"Remember: ethics is part of craft. Today, count the steps to sign up and to leave a product you use, and note who benefits.","show":{"t":"recap"}}
]},
"21": {"scenes": [
{"say":"You have no budget and no participants, but a launch is next week. How do you find the worst usability problems fast?","show":{"t":"title"}},
{"say":"A heuristic evaluation is an expert inspection against recognised principles, developed by Nielsen and Molich. It finds likely problems, not proven ones.","show":{"t":"points","h":"Heuristic evaluation","items":["Cheap and fast","Expert judgement","Likely problems, not proven"]}},
{"say":"One evaluator misses a lot. Here you can see that most problems were spotted by only one person, so use three to five working independently.","show":{"t":"illus","i":0}},
{"say":"The process keeps individual work first, then consolidation. Only afterwards do you compare findings and agree severity.","show":{"t":"fig","i":0}},
{"say":"A strong finding gives the location, the heuristic, the consequence, a fix and a severity from zero to four. Here is one example.","show":{"t":"illus","i":1}},
{"say":"A common mistake is running it alone, listing opinions with no heuristic, or skipping severity. Also note what works well, so it is kept.","show":{"t":"quote","text":"Your own list of problems is not the whole list."}},
{"say":"Remember: it complements testing and never replaces watching real users. Today, evaluate one flow with a colleague, then count the problems only one of you found.","show":{"t":"recap"}}
]},
"22": {"scenes": [
{"say":"A team asks for research, but nobody can say what they will do with the answer. That study will be wasted before it begins.","show":{"t":"title"}},
{"say":"Start with the decision, then the question, then the method. Picking a favourite method first is a common and expensive habit.","show":{"t":"fig","i":0}},
{"say":"Here you can see the difference. A weak question like what do users think of our app gives no direction. A strong one is specific, about behaviour, and answerable.","show":{"t":"illus","i":0}},
{"say":"Generative research explores problems. Evaluative research tests solutions. Choose which one you need before anything else.","show":{"t":"points","h":"Two kinds of research","items":["Generative explores problems","Evaluative tests solutions"]}},
{"say":"Methods sit on two axes, what people say versus what they do, and why versus how many. Combine them, since say and do often differ.","show":{"t":"illus","i":1}},
{"say":"One mistake is trying to answer ten questions in one study. Another is asking users what they want instead of studying what they do.","show":{"t":"quote","text":"If nothing would change, do not run the study."}},
{"say":"Remember: sharp question, right method, honest scope. Today, write a one page plan stating the decision your research informs in a single sentence.","show":{"t":"recap"}}
]},
"23": {"scenes": [
{"say":"Would you use an app that does this? Everyone says yes, politely, and then nobody uses it. Interviews need better questions.","show":{"t":"title"}},
{"say":"People forget, rationalise and say what you want to hear. So ask about their lives, not your idea. Here, past events give facts while future intent gives guesses.","show":{"t":"illus","i":0}},
{"say":"Ask about the last time something happened. Past events give facts. Hypotheticals give polite guesses.","show":{"t":"fig","i":0}},
{"say":"Use a guide to give the session shape. Go from broad to narrow, probe with follow ups, and let silence work. Here you can see most of the time belongs to the participant.","show":{"t":"illus","i":1}},
{"say":"Keep your questions open and non leading, and get consent from everyone you speak to.","show":{"t":"points","h":"Good interviewing","items":["Open, non leading questions","Probe with follow ups","Listen, then stay silent"]}},
{"say":"The usual mistake is talking too much, or leading the person to the answer you want. Interviews are not for measuring how many people agree.","show":{"t":"quote","text":"Ask about their life, not your idea."}},
{"say":"Remember: quality depends on what you do not say. Today, run a fifteen minute interview about the past, then count how often you talked or interrupted.","show":{"t":"recap"}}
]},
"24": {"scenes": [
{"say":"Two surveys ask almost the same thing and get very different answers. In a survey, every word in a question shapes what comes back.","show":{"t":"title"}},
{"say":"Surveys measure how common an opinion is. They do not explain why, or show what people actually do. Interview first, then survey to size what you found.","show":{"t":"fig","i":0}},
{"say":"Here you can see better questions. Split any double barrelled item into two, and label every point of a balanced scale.","show":{"t":"illus","i":0}},
{"say":"Keep questions single idea, neutral and plain, and watch out for acquiescence, the habit of agreeing with everything.","show":{"t":"points","h":"Question wording","items":["One idea per question","Neutral and plain words","Label every scale point"]}},
{"say":"Sampling matters too. Here, a self selected sample over represents enthusiasts, so the results do not describe everyone.","show":{"t":"illus","i":1}},
{"say":"A common mistake is surveys that are too long, or never piloted. Ask two or three people to complete it aloud and note where they hesitate.","show":{"t":"quote","text":"If the answers change nothing, cut the question."}},
{"say":"Remember: fix wording before you send. Today, draft eight questions, pilot them with two people, and ask what each question means to them.","show":{"t":"recap"}}
]},
"25": {"scenes": [
{"say":"In an interview, someone tells you the form is fine. In a test, you watch them stare at one field label for twenty seconds.","show":{"t":"title"}},
{"say":"Usability testing means watching representative users attempt realistic tasks. Test early, test often, and test with small numbers.","show":{"t":"points","h":"Usability testing","items":["Representative users","Realistic tasks","Small rounds, often"]}},
{"say":"Here you can see why five is a good start. Each extra participant finds fewer new problems, so small repeated rounds beat one big test.","show":{"t":"illus","i":0}},
{"say":"Moderated tests give you depth. Unmoderated tests give you scale. Choose based on your task and your prototype.","show":{"t":"fig","i":0}},
{"say":"In a session, the participant thinks aloud while an observer logs hesitations, errors and quotes. The facilitator stays neutral, and does not help or defend.","show":{"t":"illus","i":1}},
{"say":"A common mistake is testing with friends, or leading the task so it gives away the answer. Ask where would you click, not do you like it.","show":{"t":"quote","text":"Watch what people do, not what they say."}},
{"say":"Remember: a handful of real people beats guessing. Today, write three scenario tasks, run them with two or three people, and list the top three problems.","show":{"t":"recap"}}
]},
"26": {"scenes": [
{"say":"Your team makes hundreds of decisions without a researcher in the room. Each person quietly designs for themselves.","show":{"t":"title"}},
{"say":"A persona is a research based profile of a user group. Here you can see goals, frustrations and context gathered into one memorable character.","show":{"t":"illus","i":0}},
{"say":"A persona without evidence is a stereotype with a face. Jobs To Be Done take another view, focusing on progress in a situation rather than who someone is.","show":{"t":"points","h":"Persona or job","items":["Persona: who and how it feels","Job: what and why","Use both together"]}},
{"say":"Here is a job story. It describes the situation, the motivation and the outcome, using When, I want, so I can, without naming a feature.","show":{"t":"illus","i":1}},
{"say":"Four forces explain whether people adopt or ignore a product. Look at what pushes them to change, and what holds them back.","show":{"t":"fig","i":1}},
{"say":"A common mistake is a job that is really a feature. I want a dashboard is a solution, not a job. Also never invent personas without research.","show":{"t":"quote","text":"A persona without evidence is a stereotype with a face."}},
{"say":"Remember: use personas for who, and jobs for what to build. Today, draft two job statements from real interview notes, and mark your unproven assumptions.","show":{"t":"recap"}}
]},
"27": {"scenes": [
{"say":"Your product is not a set of screens. People live it as a series of moments, and some of them hurt.","show":{"t":"title"}},
{"say":"Before mapping, understand the person. Here you can see an empathy map, with what one user says, thinks, does and feels at a single moment.","show":{"t":"illus","i":0}},
{"say":"A journey map follows one user pursuing one goal over time. Here you can see stages across the top, then actions, thoughts, an emotion curve and opportunities.","show":{"t":"illus","i":1}},
{"say":"You do not need every layer, and more layers need more evidence. Ground the map in research, or label it a hypothesis.","show":{"t":"fig","i":0}},
{"say":"Build it from research, then validate with people who lived the journey. The map is a tool for alignment and action, not a poster.","show":{"t":"points","h":"Making it useful","items":["Start from research","Validate with real users","Use it to decide"]}},
{"say":"A common mistake is mapping what the business does, not what the user experiences, or averaging several personas into one bland journey.","show":{"t":"quote","text":"Map the user's experience, not your org chart."}},
{"say":"Remember: a journey map shows where the experience breaks. Today, interview one person about a recent task and map six steps, marking the lowest point.","show":{"t":"recap"}}
]},
"28": {"scenes": [
{"say":"You have hours of recordings and hundreds of quotes. That is data, not insight. Synthesis is where most of the value is created.","show":{"t":"title"}},
{"say":"An observation is what you saw. A pattern is what recurs. An insight explains why, and implies an action.","show":{"t":"fig","i":0}},
{"say":"Here you can see an affinity diagram. Sticky notes grouped by similarity reveal themes that no single note shows. Cluster silently, as a team.","show":{"t":"illus","i":0}},
{"say":"Name each cluster with a sentence describing its meaning, not just a topic. A topic label teaches you nothing.","show":{"t":"points","h":"Naming clusters","items":["Meaning, not topic","One sentence each","Trace back to data"]}},
{"say":"Here an insight explains why a pattern happens, and leads to a how might we question that bridges to ideas.","show":{"t":"illus","i":1}},
{"say":"A common mistake is skipping synthesis and handing over a list of quotes, or letting the loudest voice shape the clusters.","show":{"t":"quote","text":"Users found navigation confusing is not an insight."}},
{"say":"Remember: separate observation from interpretation. Today, write twenty factual notes, cluster them silently, and write one insight with a how might we question.","show":{"t":"recap"}}
]},
"29": {"scenes": [
{"say":"A beautiful interface on a confused structure still fails. People cannot find things, even when everything is there.","show":{"t":"title"}},
{"say":"Information architecture is organising, structuring and labelling content so people can find it. Here you can see four systems on one shop page: organisation, labelling, navigation and search.","show":{"t":"illus","i":0}},
{"say":"These systems interlock, so a change to one affects the others. Exact schemes suit known targets. Ambiguous schemes suit browsing.","show":{"t":"fig","i":1}},
{"say":"Match structure and labels to how users think and speak. Wide menus mean fewer clicks but more scanning. Deep menus mean simpler choices but more clicks.","show":{"t":"illus","i":1}},
{"say":"Every page is a potential front door, so moderate breadth usually beats excessive depth.","show":{"t":"points","h":"Designing IA","items":["Inventory the content","Research user language","Test the structure"]}},
{"say":"One mistake is mirroring the organisation chart. Users do not know or care how your company is divided, and internal jargon in labels will confuse them.","show":{"t":"quote","text":"Users do not care how your company is divided."}},
{"say":"Remember: structure comes before interface. Today, pick a content heavy site, list ten tasks, and count the clicks and wrong turns it takes to finish each.","show":{"t":"recap"}}
]},
"30": {"scenes": [
{"say":"You open an unfamiliar app. Where am I? Where can I go? How do I get back? Navigation has to answer all three, every moment.","show":{"t":"title"}},
{"say":"Here you can see a docs page with all three kinds: a global bar, a local section menu, and supplementary links such as breadcrumbs and the footer.","show":{"t":"illus","i":0}},
{"say":"Visible options are easier to use than hidden ones. Hidden navigation gets used less, so spend visibility where it matters most.","show":{"t":"fig","i":1}},
{"say":"Top bars, bottom tab bars and drawers trade visibility against space. Pick the pattern that fits your context.","show":{"t":"illus","i":1}},
{"say":"Show the current location, use clear labels, stay consistent, and limit the choices at each level.","show":{"t":"points","h":"Navigation principles","items":["Show current location","Use clear labels","Stay consistent","Limit choices per level"]}},
{"say":"A common mistake is hiding main destinations in a hamburger menu on desktop, or using clever labels that do not describe the destination.","show":{"t":"quote","text":"Visible options beat options you must remember."}},
{"say":"Remember: navigation is how people move through your structure. Today, draw an app's navigation as a map, then watch a friend find three items without help.","show":{"t":"recap"}}
]}
});
