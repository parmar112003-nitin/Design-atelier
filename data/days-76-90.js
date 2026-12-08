window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  day: 76,
  minutes: 4,
  summary: "Every screen has a material and human cost; sustainable and humane design asks you to count both.",
  body: `## Design has a footprint

It is easy to think of digital products as weightless. They are not. Every page view travels through data centres, networks and a device that draws power, and every design decision changes how much data moves and how long a screen stays lit. At the same time, products shape the attention, mood and habits of the people who use them. Sustainable design looks at the first cost; humane design looks at the second. Both begin with the same shift: treating what your product takes from the world and from people as a design material, not an externality.

## The environmental side

The energy cost of a digital experience comes from three places: the servers that generate and store content, the networks that carry it, and the device that renders it. As a designer you rarely control the grid, but you strongly influence the amount of data a person must download and process. Heavy hero videos, uncompressed images, many web fonts, autoplaying media, long chains of scripts and endless scrolling feeds all increase transfer and computation. Practitioners working under the banner of the Sustainable Web Design community have proposed estimation models that convert bytes transferred into approximate emissions. Treat any specific figure with caution, because the models rest on assumptions about grid mix and device behaviour, but the direction is reliable: less data, fewer requests and shorter sessions mean less energy.

Practical levers a designer owns include:

- Choosing image formats and sizes deliberately, and asking whether an image is needed at all.
- Limiting typefaces and weights to those the hierarchy requires.
- Making video opt-in rather than autoplay, and offering lower-quality defaults on mobile.
- Designing pagination or clear stopping points instead of unbounded feeds.
- Supporting dark and light modes properly, which can reduce power on some display types, though the benefit depends on the hardware.
- Designing for longevity, so that a product runs acceptably on older devices rather than forcing upgrades.

Sustainability also has a lifecycle view. A feature nobody uses still costs storage and maintenance. Removing features, merging near-duplicate screens and retiring stale content are sustainability acts.

## The humane side

Humane design asks whether a product respects the limits of human attention and autonomy. The phrase gained wide currency through the Center for Humane Technology, co-founded by Tristan Harris, who argued that business models built on engagement metrics reward capturing time rather than serving needs. The related term dark patterns was coined by Harry Brignull in 2010 for interface tricks that push people into choices they would not otherwise make: hidden unsubscribe paths, pre-ticked consent boxes, confirmshaming copy, fake urgency and forced continuity. Many jurisdictions now regulate some of these tactics, and the site he started documents them under the name deceptive design.

Intermittent rewards, streak counters, autoplay of the next item and infinite scroll are not automatically unethical, but they exploit well-studied tendencies. A humane designer asks a simple test question: if the person understood exactly how this feature works and why it exists, would they still endorse it? If the honest answer is no, the feature is working against them.

## Value Sensitive Design

A useful scholarly frame is Value Sensitive Design, developed by Batya Friedman and colleagues. It treats human values such as privacy, autonomy, fairness and wellbeing as things to investigate explicitly, through three kinds of inquiry running together: conceptual (which values and which stakeholders), empirical (how people actually experience the design) and technical (how the system supports or undermines those values). Importantly, it distinguishes direct stakeholders, who use the product, from indirect stakeholders, who are affected without ever touching it, such as neighbours of a delivery hub or people captured in a photo.

## A worked example

Imagine a news app whose growth team wants autoplay of the next article and push notifications every hour. A humane and sustainable redesign might keep a clear end-of-feed state ("You are caught up"), let readers choose notification frequency during onboarding, default video to off on cellular connections, and measure success by return visits that readers rate as worthwhile rather than raw minutes spent. Notice that these choices cut data transfer and also restore control, so the two goals reinforce each other.

## Common mistakes

- Treating sustainability as a late-stage technical task rather than a design-time constraint.
- Quoting precise carbon numbers without understanding the model behind them.
- Assuming that anything that raises engagement is good for the user.
- Hiding the humane option instead of making it the default.
- Forgetting indirect stakeholders entirely.

## How to apply it

Add two lines to your design reviews: a weight budget (how many kilobytes should this view cost, and why) and a respect check (which behaviours does this feature encourage, and would users endorse them?). Pair these with metrics that reflect real benefit, such as task success or self-reported value, alongside engagement. Over time, defaults become culture. When the lightest and most honest path is also the easiest one to ship, sustainable and humane products stop being heroic exceptions.`,
  takeaways: ["Digital products consume energy through servers, networks and devices; designers control data weight and session length.","Dark patterns, coined by Harry Brignull, steer people toward choices they would not otherwise make.","Value Sensitive Design adds conceptual, empirical and technical inquiry and includes indirect stakeholders.","Ask whether users would endorse a feature if they fully understood how it works."],
  terms: [["Dark pattern","An interface technique that manipulates people into actions they did not intend, such as hidden cancellation or confirmshaming."],["Value Sensitive Design","A framework by Batya Friedman and colleagues that integrates human values into technology design through conceptual, empirical and technical inquiry."],["Indirect stakeholder","Someone affected by a system without being a direct user of it."]],
  reflect: "Pick one screen of a product you work on. Estimate its transferred weight in the browser network panel, list three things you could remove, and note one feature on it that you would struggle to justify to a user who understood how it works.",
  links: [{"label":"Sustainable Web Design","url":"https://sustainablewebdesign.org/"},{"label":"Deceptive Design (dark patterns)","url":"https://www.deceptive.design/"},{"label":"Center for Humane Technology","url":"https://www.humanetech.com/"}],
  video: {"label":"Search: sustainable web design and humane technology","url":"https://www.youtube.com/results?search_query=sustainable+web+design+humane+technology"},
  quiz: [{"q":"Which three places does the energy cost of a digital experience mainly come from?","options":["Servers, networks and the user's device","Fonts, colours and icons","Designers, developers and testers","Browsers, keyboards and mice"],"answer":0,"why":"Servers store and generate content, networks carry it, and the device renders it; designers mostly influence the amount of data and computation."},{"q":"Who coined the term dark patterns in 2010?","options":["Tristan Harris","Jakob Nielsen","Batya Friedman","Harry Brignull"],"answer":3,"why":"Harry Brignull introduced the term for manipulative interface tricks and later documented them on a dedicated site."},{"q":"A product defaults video to autoplay on cellular connections. What is the best sustainable and humane change?","options":["Keep autoplay but shorten the videos","Replace video with larger images only","Make video opt-in or default it off on cellular","Move autoplay into settings but keep it enabled"],"answer":2,"why":"Opt-in video reduces data transfer and restores user control, serving both goals."},{"q":"In Value Sensitive Design, who are indirect stakeholders?","options":["Investors who fund the product","People affected by the system without directly using it","Developers who maintain the code","Users with accessibility needs"],"answer":1,"why":"Indirect stakeholders, such as neighbours or people captured in photos, are affected without touching the product."},{"q":"Which three kinds of inquiry does Value Sensitive Design combine?","options":["Conceptual, empirical and technical","Visual, verbal and tactile","Quantitative, qualitative and financial","Legal, ethical and commercial"],"answer":0,"why":"The framework runs conceptual, empirical and technical investigations in parallel."},{"q":"Why should precise carbon figures for a web page be quoted cautiously?","options":["Because they are always wildly wrong","Because only servers produce emissions","Because carbon cannot be linked to data transfer at all","Because estimation models depend on assumptions such as grid mix and device behaviour"],"answer":3,"why":"The models are useful directionally, but their outputs rest on assumptions that vary."},{"q":"Which question is the lesson's simple humane test for a feature?","options":["Does it increase session length?","Does a competitor offer it?","Would users still endorse it if they understood exactly how and why it works?","Is it cheap to build?"],"answer":2,"why":"The endorsement test checks whether a feature serves people or merely captures them."},{"q":"A team wants to measure the success of a redesigned news feed humanely. Which metric pairing fits the lesson best?","options":["Raw minutes spent only","Task success or self-reported value alongside engagement","Notification opens only","Number of features shipped"],"answer":1,"why":"Pairing engagement with measures of real benefit prevents optimising for time captured."}]
}
,
{
  day: 77,
  minutes: 4,
  summary: "Behaviour change is a design problem of motivation, ability and timing, and it carries real ethical weight.",
  body: `## Why behaviour is the real outcome

Most products succeed or fail on behaviour: did the person finish onboarding, take the medication, save for retirement, recycle, return tomorrow? Interfaces are not the goal; they are tools for helping people do something they already want, or are willing, to do. Designing for behaviour change means working backwards from an observable action and asking what stands between a person and that action. The field draws on psychology, behavioural economics and public health, and it gives designers precise language for what is often hand-waved as "engagement".

## The Fogg Behavior Model

BJ Fogg, who founded the Persuasive Technology Lab at Stanford, proposed that a behaviour happens when three things converge at the same moment: motivation, ability and a prompt. In the compact form, B = MAP. If a behaviour is not happening, one of the three is missing. Motivation is the desire to do it; ability is how easy it is (time, money, effort, mental load, routine fit); a prompt is the cue that triggers action now. The model's most practical insight is that designers usually have more control over ability and prompts than over motivation. Making a step radically easier often works better than trying to persuade someone to want it more. Fogg later popularised the idea of tiny habits, anchoring a very small new action to an existing routine.

## COM-B and the Behaviour Change Wheel

Susan Michie and colleagues developed COM-B, which says behaviour arises from capability, opportunity and motivation. Capability covers physical and psychological skills; opportunity covers the physical and social environment; motivation covers both reflective intentions and automatic impulses. It sits at the centre of the Behaviour Change Wheel, a framework widely used in health interventions that links diagnoses to intervention types such as education, environmental restructuring, incentives and enablement. For designers, COM-B is a diagnostic checklist: before choosing a nudge, determine whether the barrier is skill, environment or desire.

## Nudges and choice architecture

Richard Thaler and Cass Sunstein popularised the term nudge in their 2008 book: an aspect of choice architecture that predictably alters behaviour without forbidding options or significantly changing incentives. Defaults are the most powerful example. Johnson and Goldstein's 2003 study of organ donation compared countries and found that consent rates were dramatically higher where people were enrolled by default and had to opt out, than where they had to opt in. Other common nudges include social norms ("most of your neighbours have already switched"), commitment devices, salience (making the important option visible) and reducing friction at the desired step.

## Hooks, habits and the ethics line

Nir Eyal's Hook model describes a loop of trigger, action, variable reward and investment. It is influential in product circles and useful for understanding why some products become habitual, but it is also where the ethical question becomes sharp. Eyal himself later wrote about distinguishing healthy habits from manipulation. A practical test is the one from Day 76: would the person endorse this mechanism if they saw all of it? Another is whether the behaviour you are encouraging serves the person's own stated goals. A medication reminder serves a goal the user set; a streak guilt-trip on a language app that the user cannot easily switch off may not.

## A worked example

Suppose a savings app finds that users set a goal but rarely deposit. Using Fogg's model you diagnose: motivation is fine (they set the goal), prompts are weak (no cue at the right moment), ability is low (transfers need five taps and a manual amount). The redesign adds an automatic round-up of each purchase to savings, a prompt right after payday, and a one-tap "add the usual amount" button. Nothing about motivation changed, yet deposits rise, because the design removed effort and supplied a timely cue. It also keeps the person in control: round-ups are visible and easy to pause.

## Common mistakes

- Reaching for gamification (badges, points) when the real barrier is ability.
- Prompting at the wrong moment, which trains people to ignore the prompt.
- Using defaults that serve the business rather than the person.
- Measuring only the target behaviour and not whether the person is better off.
- Assuming one nudge works for everyone; effects vary with context and population, and published nudge effects have not always replicated at the size first reported.

## How to apply it

1. Define the target behaviour as a specific, observable action by a specific person.
2. Diagnose the barrier with B = MAP or COM-B, using research rather than guesses.
3. Prefer removing friction and improving timing before adding persuasion.
4. Pick the smallest intervention, test it, and measure both behaviour and wellbeing.
5. Apply the endorsement test and write down why the user would approve.

Done well, behaviour design is simply respectful service: noticing what people are trying to do and clearing the path.`,
  takeaways: ["In the Fogg Behavior Model, behaviour occurs when motivation, ability and a prompt converge.","Designers usually have more leverage over ability and prompts than over motivation.","COM-B diagnoses barriers in capability, opportunity or motivation.","Defaults are powerful nudges and must be chosen to serve the person, not just the business."],
  terms: [["B = MAP","Fogg's shorthand: behaviour equals motivation, ability and prompt occurring together."],["Choice architecture","The way options are presented, which shapes decisions without removing choices."],["Nudge","A change in choice architecture that predictably alters behaviour without banning options or changing incentives much."]],
  reflect: "Choose one behaviour your product wants (for example completing a profile). Diagnose it with B = MAP: rate motivation, ability and prompt as low or high from evidence, and sketch one change that targets the weakest.",
  links: [{"label":"Fogg Behavior Model","url":"https://behaviormodel.org/"},{"label":"Laws of UX","url":"https://lawsofux.com/"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: Fogg behavior model explained","url":"https://www.youtube.com/results?search_query=fogg+behavior+model+explained"},
  quiz: [{"q":"In the Fogg Behavior Model, which three elements must converge for a behaviour to occur?","options":["Attention, memory and reward","Motivation, ability and prompt","Trigger, action and investment","Capability, opportunity and norms"],"answer":1,"why":"B = MAP stands for motivation, ability and prompt occurring together."},{"q":"Which element do designers usually have the most leverage over, according to the lesson?","options":["Ability and prompts","Motivation","Personality","Culture"],"answer":0,"why":"Making a step easier and cueing it at the right moment is more controllable than changing desire."},{"q":"Which framework did Susan Michie and colleagues develop?","options":["Hook model","Persuasive design pyramid","Nudge theory","COM-B and the Behaviour Change Wheel"],"answer":3,"why":"COM-B underlies the Behaviour Change Wheel used widely in health interventions."},{"q":"What did Johnson and Goldstein's 2003 organ donation study illustrate?","options":["Social proof overrides defaults","Financial incentives are the strongest nudge","Opt-out defaults produced much higher consent than opt-in","People ignore choice architecture"],"answer":2,"why":"Countries that enrolled people by default had dramatically higher consent rates."},{"q":"A savings app finds users set goals but rarely deposit. They are motivated, but transfers take five taps and there is no cue. What is the best first intervention?","options":["Add badges for goal setting","Automate round-ups and add a one-tap deposit with a timely prompt","Send motivational quotes daily","Increase interest rates in marketing copy"],"answer":1,"why":"The diagnosed barriers are ability and prompt, so reduce effort and add a well-timed cue."},{"q":"Which stages make up Nir Eyal's Hook model?","options":["Trigger, action, variable reward, investment","Motivation, ability, prompt","Awareness, interest, desire, action","Capability, opportunity, motivation"],"answer":0,"why":"The Hook model is a loop of trigger, action, variable reward and investment."},{"q":"Why is a default that serves only the business ethically weak?","options":["Defaults are always unethical","Defaults cannot be measured","Defaults reduce ability","People tend to accept defaults, so it steers them against their own interest"],"answer":3,"why":"Because defaults are powerful, using them against the person's interests exploits that power."},{"q":"Which caution about nudges does the lesson raise?","options":["They never work online","They are illegal in most countries","Effects vary by context and some published effects have not replicated at their original size","They only work with financial rewards"],"answer":2,"why":"Context and population matter, and replication has sometimes shown smaller effects."}]
}
,
{
  day: 78,
  minutes: 4,
  summary: "HCI has moved through distinct paradigms, and knowing them explains why we design and research the way we do.",
  body: `## Why history matters to a practitioner

The methods you use daily, from usability testing to ethnography to experience design, were not handed down as a bundle. Each emerged to answer a specific limitation of what came before. Understanding the history of human-computer interaction lets you see your toolkit as a set of historically situated bets, and helps you judge when an older idea is still the right one.

## Visions and early systems

In 1945 Vannevar Bush published "As We May Think", describing the Memex, a desk-sized device for storing and linking a person's documents by association. It anticipated hypertext decades before it existed. In 1963 Ivan Sutherland's Sketchpad let a person draw on a screen with a light pen, introducing interactive graphics and constraints. In 1968 Douglas Engelbart and his team demonstrated the oN-Line System in what became known as the Mother of All Demos: a mouse, windows, hypertext links, collaborative editing and video conferencing, all shown live. Engelbart's framing was augmenting human intellect, not automating tasks.

The ideas became products at Xerox PARC, where the Alto (1973) and later the Star (1981) combined a bitmap display, windows, icons and a pointing device. Apple's Lisa and then the Macintosh in 1984 brought the graphical user interface and direct manipulation to a mass audience. Ben Shneiderman later gave direct manipulation a formal description: continuous representation of objects, physical actions rather than command syntax, and rapid, reversible, incremental operations.

## The first paradigm: the mind as information processor

As computers entered offices, a discipline of human factors and cognitive engineering grew. Card, Moran and Newell's 1983 book The Psychology of Human-Computer Interaction modelled the user as an information processor and produced quantitative tools such as the GOMS model for predicting expert task time. Don Norman's work on mental models and the gulfs of execution and evaluation belongs to this period. The assumption was that a task is a well-defined goal, the user a rational processor, and the aim an efficient fit between the two. Usability engineering, heuristics and lab testing are the lasting legacy.

## The second paradigm: situated action and work

In 1987 Lucy Suchman's Plans and Situated Actions argued, from observing people using a photocopier, that plans do not so much govern action as serve as one resource within it; people improvise in context. This helped drive ethnography, participatory design (from Scandinavian traditions of involving workers in system design), and the field of computer-supported cooperative work. Attention moved from the individual at a desk to groups, practices and artefacts in real settings. Susanne Bødker described these shifts as waves of HCI, with the second wave centred on groups and work.

## The third paradigm: culture, experience and meaning

Bødker's third wave and Steve Harrison, Deborah Tatar and Phoebe Sengers' account of three paradigms describe computing leaving the office: homes, play, intimacy, aesthetics and culture. Mark Weiser's 1991 vision of ubiquitous computing, in which technology recedes into the background of everyday life, pointed this way. Here, success cannot be reduced to task time. Concepts such as user experience, emotional design, ambiguity as a resource, and values in design come to the fore. Methods grow to include cultural probes, long-term field studies and critical design.

## Reading the current moment

Many researchers now ask what a next paradigm looks like, with machine learning systems that act, adapt and make decisions, shared agency between people and software, and concern for societal consequences. You can already see the older paradigms coexisting. A checkout flow still deserves first-paradigm rigour (efficiency, error prevention). A hospital handover tool needs second-paradigm understanding of real practice. A meditation or companionship app lives in third-paradigm territory, where meaning matters more than speed.

## Common mistakes

- Treating the latest paradigm as a replacement rather than an addition; the earlier ones remain valid for their questions.
- Applying task-efficiency metrics to experiences whose value is meaning or pleasure.
- Believing that user needs are fully specifiable in advance, forgetting Suchman's point about improvisation.
- Crediting a single inventor for ideas that grew across many people and labs.

## How to apply it

When you meet a design problem, ask which paradigm's questions dominate. Is this about a person performing a defined task (measure efficiency and error), about a group's practices in context (observe and co-design), or about meaning and culture (explore with long-term, interpretive methods)? Choose methods to match. This habit prevents the common failure of using a usability lab to answer a question that is really about culture, or ethnography to settle a question about button placement.`,
  takeaways: ["Bush, Sutherland and Engelbart supplied visions and prototypes; PARC and Apple turned them into products.","The first paradigm treats the user as an information processor; the second focuses on situated work and groups; the third on culture, experience and meaning.","Suchman's situated action challenged the idea that plans determine behaviour.","Match your method to the paradigm that fits the question."],
  terms: [["Direct manipulation","An interaction style with continuous representation of objects and rapid, reversible, physical-style actions, described by Ben Shneiderman."],["Situated action","Suchman's view that behaviour is improvised in context rather than executed from a fixed plan."],["Ubiquitous computing","Mark Weiser's 1991 vision of computing woven into everyday environments and receding from attention."]],
  reflect: "Take three recent design questions from your work. For each, name which paradigm (information processing, situated work, or culture and meaning) the question belongs to, and note whether the method you used matched it.",
  links: [{"label":"Interaction Design Foundation - Human-Computer Interaction","url":"https://www.interaction-design.org/literature/topics/human-computer-interaction"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"ACM Digital Library","url":"https://dl.acm.org/"}],
  video: {"label":"Search: Engelbart Mother of All Demos","url":"https://www.youtube.com/results?search_query=engelbart+mother+of+all+demos"},
  quiz: [{"q":"Which 1968 event demonstrated the mouse, windows, hypertext and collaborative editing live?","options":["The Xerox Star launch","Sutherland's Sketchpad paper","Engelbart's Mother of All Demos","The Macintosh unveiling"],"answer":2,"why":"Douglas Engelbart's team showed the oN-Line System publicly in 1968."},{"q":"Which 1945 essay described the Memex?","options":["The Psychology of Human-Computer Interaction","As We May Think by Vannevar Bush","Plans and Situated Actions","Augmenting Human Intellect"],"answer":1,"why":"Bush's essay imagined associative linking of documents long before hypertext."},{"q":"What does Card, Moran and Newell's 1983 work typify?","options":["The first paradigm, modelling the user as an information processor","Ethnographic study of offices","Participatory design","Critical design"],"answer":0,"why":"Their book offered quantitative cognitive models such as GOMS."},{"q":"What was Suchman's central argument in Plans and Situated Actions?","options":["Plans fully determine user behaviour","Users never form goals","Photocopiers are poorly designed","Plans are one resource within improvised, context-bound action"],"answer":3,"why":"Her observations of photocopier use showed people improvising rather than following plans."},{"q":"A hospital handover tool is failing because designers did not understand how nurses really coordinate. Which paradigm's methods fit best?","options":["First paradigm lab timing only","Third paradigm cultural probes only","Second paradigm ethnography and co-design","None; handover is not an HCI topic"],"answer":2,"why":"Understanding real practice in context is the focus of the situated-work paradigm."},{"q":"Which Shneiderman property describes direct manipulation?","options":["Command syntax and hidden state","Rapid, reversible, incremental actions with continuous representation","Batch processing","Natural language only"],"answer":1,"why":"Direct manipulation uses visible objects and reversible physical-style actions."},{"q":"Mark Weiser's 1991 vision of ubiquitous computing emphasised what?","options":["Technology receding into everyday life","Bigger screens","Faster processors","Command-line power"],"answer":0,"why":"Weiser pictured computing that disappears into the background."},{"q":"Why is it a mistake to treat the third paradigm as replacing the first?","options":["The first is outdated and inaccurate","The paradigms are identical","Third-paradigm methods are cheaper","Earlier paradigms remain valid for questions about efficiency and error"],"answer":3,"why":"Different questions call for different paradigms; a checkout flow still benefits from efficiency thinking."}]
}
,
{
  day: 79,
  minutes: 4,
  summary: "Qualitative findings earn trust through a transparent, disciplined process, not through sample size.",
  body: `## What rigour means without numbers

Qualitative research is often dismissed as anecdotal, and sloppy qualitative work deserves some of that criticism. But rigour in this setting does not mean statistical power; it means a transparent, systematic and self-critical process that lets others judge how you reached your conclusions. If a stakeholder can see where a theme came from, trace it to real data, and watch you test it against contradicting evidence, they have grounds to trust it.

## Trustworthiness criteria

Yvonna Lincoln and Egon Guba proposed that qualitative work should be judged by criteria parallel to the quantitative ones:

- Credibility: do the findings plausibly reflect participants' experience? (Parallel to internal validity.)
- Transferability: is there enough description of context for readers to judge whether findings apply elsewhere? (Parallel to external validity.)
- Dependability: is the process documented well enough that it could be audited? (Parallel to reliability.)
- Confirmability: are findings grounded in data rather than the researcher's preferences?

These are not a checklist to recite; they are questions to ask of your own work at each stage.

## Thematic analysis in practice

Virginia Braun and Victoria Clarke's 2006 paper on thematic analysis became the standard reference. They describe six phases that are recursive rather than strictly linear:

1. Familiarise yourself with the data: read transcripts, rewatch recordings, note first impressions.
2. Generate initial codes: label meaningful segments, staying close to what participants said.
3. Search for themes: cluster codes into candidate patterns.
4. Review themes: check them against the coded extracts and the whole dataset.
5. Define and name themes: write a short statement of what each theme means and does not mean.
6. Produce the report: tell the story using vivid, representative extracts.

Braun and Clarke later emphasised reflexive thematic analysis, in which the researcher's perspective is acknowledged as part of the instrument. A theme is not something that "emerges" untouched from the data like a mineral; it is built through interpretation, so the interpretation should be declared. A crucial distinction is between a topic and a theme. "Onboarding" is a topic. "People abandon setup when it asks for information they do not yet have" is a theme, because it makes a claim.

## Techniques that add rigour

- Reflexivity notes: record your assumptions before analysis and revisit them.
- Audit trail: keep codebooks, memos and versions so decisions can be traced.
- Triangulation: compare across methods (interviews and analytics), sources or researchers.
- Negative case analysis: actively seek data that contradicts a theme and revise it.
- Member checking: share interpretations with participants where appropriate, understanding it is a conversation rather than a proof.
- Peer debrief or second coder: invite another analyst to challenge your coding. Calculating inter-coder agreement can be useful in some designs, though many reflexive approaches treat multiple perspectives as enriching rather than something to reduce to a score.

## Sample size and saturation

How many interviews are enough? Guest, Bunce and Johnson's 2006 study of interviews in a relatively homogeneous sample found that most themes appeared within the first twelve interviews. That is a useful orienting finding, not a law. Saturation depends on how varied your population is, how broad your question is and how deep your analysis goes. Nielsen's well-known advice about five users per usability round concerns finding problems for a single user group in iterative testing and should not be confused with a general rule for interview studies.

## A worked example

You interview ten freelancers about invoicing. You code the transcripts and cluster 140 codes into themes. One early theme says "freelancers hate invoicing software". Negative case analysis turns up three participants who like it. Looking closer, the real pattern is that people dislike tools that make them re-enter client details, while those who like their tool use one with a client directory. The theme is now sharper, evidenced and actionable: "re-entry of known information drives abandonment". You log the revision in your audit trail.

## Common mistakes

- Counting quotes as if frequency equalled importance.
- Cherry-picking vivid quotes that fit a prior belief.
- Reporting topics as themes.
- Using leading questions, then treating answers as discoveries.
- Over-claiming generality from a small, convenience sample.

## How to apply it

Before your next study, write a one-page analysis plan: how you will code, who else will review, how you will look for disconfirming evidence, and what you will say about limits. In your readout, show the path from raw extract to code to theme for at least one finding. This single habit changes how stakeholders receive qualitative work.`,
  takeaways: ["Qualitative rigour comes from a transparent, auditable process judged by credibility, transferability, dependability and confirmability.","Braun and Clarke's six phases of thematic analysis are recursive, and themes are built through declared interpretation.","A theme makes a claim; a topic only names an area.","Negative case analysis and audit trails make findings defensible."],
  terms: [["Thematic analysis","A method for identifying, analysing and reporting patterns of meaning in qualitative data."],["Reflexivity","Acknowledging and examining the researcher's own assumptions and influence on the analysis."],["Negative case analysis","Deliberately seeking data that contradicts an emerging theme and revising the theme accordingly."]],
  reflect: "Take a set of notes from a past interview. Write five codes, then draft two candidate themes as full-sentence claims. Search the notes for one piece of evidence that contradicts each and rewrite the claim if needed.",
  links: [{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Interaction Design Foundation - User Research","url":"https://www.interaction-design.org/literature/topics/user-research"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: Braun and Clarke thematic analysis explained","url":"https://www.youtube.com/results?search_query=braun+clarke+thematic+analysis+explained"},
  quiz: [{"q":"Which Lincoln and Guba criterion parallels internal validity?","options":["Confirmability","Transferability","Dependability","Credibility"],"answer":3,"why":"Credibility asks whether findings plausibly reflect participants' experience."},{"q":"How many phases does Braun and Clarke's 2006 thematic analysis describe?","options":["Four","Five","Six","Eight"],"answer":2,"why":"The phases run from familiarisation through to producing the report."},{"q":"Which of these is a theme rather than a topic?","options":["Onboarding","People abandon setup when asked for information they do not yet have","Navigation","Pricing page"],"answer":1,"why":"A theme states a claim about patterned meaning; the others only name areas."},{"q":"What did Guest, Bunce and Johnson (2006) find about saturation?","options":["Most themes appeared within about twelve interviews in a fairly homogeneous sample","Exactly five interviews always suffice","Saturation requires 100 interviews","Saturation cannot occur"],"answer":0,"why":"It is an orienting finding for homogeneous samples, not a universal law."},{"q":"Early on you conclude that freelancers hate invoicing software, but three participants like theirs. What technique is this, and what should you do?","options":["Member checking; ask them to agree","Inter-rater scoring; average the opinions","Triangulation; ignore the three","Negative case analysis; refine the theme to explain the difference"],"answer":3,"why":"Disconfirming cases should sharpen or revise the theme."},{"q":"What is the purpose of an audit trail?","options":["To prove statistical significance","To anonymise participants","To let others trace how decisions and themes were reached","To reduce interview length"],"answer":2,"why":"Documentation supports dependability by making the process inspectable."},{"q":"Why is Nielsen's five-user guidance not a rule for interview studies?","options":["It was disproved","It concerns finding usability problems for one user group across iterative rounds","It applies only to surveys","It requires statistical power"],"answer":1,"why":"The advice is about iterative usability testing, not about thematic saturation in interviews."},{"q":"In reflexive thematic analysis, how are themes viewed?","options":["As constructed through the researcher's declared interpretation","As objects that emerge untouched from data","As statistical clusters","As participant votes"],"answer":0,"why":"The researcher's perspective is part of the instrument and should be acknowledged."}]
}
,
{
  day: 80,
  minutes: 4,
  summary: "A small toolkit of statistics lets you say how much to trust a number, and when a difference is real.",
  body: `## Why designers need statistics

Dashboards and test reports are full of numbers: a 78 percent task completion rate, a conversion lift of 4 percent, a mean satisfaction of 4.1. Without basic statistical literacy it is easy to be fooled by noise, or to dismiss a real effect. You do not need to become a statistician. You need a handful of concepts that let you ask the right questions: how uncertain is this number, how big is the effect, and could chance explain it?

## Describing data

Start with the shape of the data. The mean is sensitive to extreme values; the median is robust. Task times are almost always right-skewed, because a few participants take far longer than the rest, so the median or the geometric mean (the mean of logged times, converted back) usually describes typical performance better than the arithmetic mean.

## Confidence intervals

A sample gives you an estimate; a confidence interval gives a range of plausible values for the true quantity. Suppose 8 of 10 participants complete a task. The observed rate is 80 percent, but with ten people the true rate could plausibly sit anywhere from roughly 50 to 95 percent. Jeff Sauro and James Lewis, whose book Quantifying the User Experience is a standard reference, recommend the adjusted Wald method for such small-sample completion rates, since the simple formula performs poorly near the extremes. The key habit is to report an interval, not just a point. A wide interval is itself a finding: it tells you the study cannot yet distinguish good from mediocre.

## Comparing conditions

To ask whether two designs differ, you compare their results and ask how surprising the difference would be if there were really no difference. That is what a p-value expresses: the probability of seeing data at least this extreme, assuming the null hypothesis (no difference) is true. It is not the probability that the design is better, and it is not the probability that the result is a fluke. Common tests include the t-test for comparing means of continuous measures such as time or ratings, with a paired version when the same people experience both designs, and the chi-square or Fisher exact test for comparing proportions such as conversion counts. When data are heavily skewed or ordinal, non-parametric alternatives like the Mann-Whitney test are safer.

## Effect size and practical significance

A tiny difference can be statistically significant with enough users, and a large difference can be non-significant with too few. So always ask how big the effect is. Cohen's d expresses a difference in standard deviation units, and in practice you can simply report the raw difference with its interval: "median time fell by 12 seconds, 95 percent interval 4 to 20". Then ask whether that matters to users and to the business. A statistically significant 0.1 percent lift may not justify the cost of a redesign.

## Error, power and multiple comparisons

Two kinds of error matter. A false positive (Type I) claims an effect that is not there; its rate is controlled by your significance threshold, conventionally 0.05. A false negative (Type II) misses a real effect; power is the probability of detecting an effect of a given size and depends on sample size, variability and effect size. Underpowered studies are the norm in UX, which is why null results from small tests should be read as "inconclusive" rather than "no difference". Finally, if you test many metrics or segments, some will cross the threshold by chance. Decide your primary metric in advance and treat extra findings as hypotheses.

## Standard instruments

The System Usability Scale (SUS), created by John Brooke, is a ten-item questionnaire that yields a score from 0 to 100. It is widely used and has published benchmarks, which let you compare against a reference distribution rather than interpreting a score in isolation. Remember that a score is a summary of perceived usability, not a diagnosis of what to fix; pair it with qualitative data.

## A worked example

A team tests two checkout layouts with 20 people each. Layout B has a mean task time of 62 seconds versus 71 for A, and a t-test returns p = 0.18. A careless read says "no difference". A better read: the observed gap is 9 seconds, the interval around it likely spans zero and several seconds either side, and with 20 per group the test had low power to detect a difference of this size. The honest conclusion is "inconclusive, B is promising", and the next step is a larger sample or a different design to test, not abandoning B.

## Common mistakes

- Reporting means for skewed time data without checking the distribution.
- Treating p = 0.049 and p = 0.051 as categorically different.
- Reading a non-significant result as proof of no effect.
- Running many comparisons and reporting only the hits.
- Quoting percentages from tiny samples without intervals.

## How to apply it

For your next study, decide the primary metric and the smallest difference you would care about before collecting data. Plot the data, report an interval alongside each key number, and use plain language: "we are fairly sure the true rate is between X and Y". That sentence is more honest, and in practice more persuasive, than a bare percentage.`,
  takeaways: ["Check the data's shape; task times are usually skewed, so use the median or geometric mean.","Report confidence intervals; wide ones signal that a study cannot yet decide.","A p-value is the probability of data this extreme if there were no true difference, not the probability the design is better.","Consider effect size and power, and fix your primary metric in advance."],
  terms: [["Confidence interval","A range of values consistent with the data that expresses uncertainty about a true quantity."],["Statistical power","The probability that a study detects a real effect of a given size."],["Effect size","The magnitude of a difference, independent of sample size."],["SUS","The System Usability Scale, a ten-item questionnaire giving a 0 to 100 perceived-usability score."]],
  reflect: "Find a recent metric you reported (a completion rate or average rating). Write down the sample size, estimate a plausible range for the true value, and rewrite the sentence in your report so it expresses that uncertainty.",
  links: [{"label":"Nielsen Norman Group - Why you only need to test with 5 users","url":"https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/"},{"label":"MeasuringU","url":"https://measuringu.com/"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: statistics for UX researchers confidence intervals","url":"https://www.youtube.com/results?search_query=statistics+for+ux+researchers+confidence+intervals"},
  quiz: [{"q":"Why is the median or geometric mean often better than the arithmetic mean for task times?","options":["Task times are right-skewed by a few very slow participants","Task times are symmetric","Medians are always larger","Means cannot be computed for times"],"answer":0,"why":"A few long times pull the arithmetic mean upward, so a robust measure describes typical performance better."},{"q":"8 of 10 participants complete a task. What is the most appropriate way to report this?","options":["80 percent, which is definitive","Report only the raw count","Zero percent failure","80 percent with an interval showing the true rate could plausibly be much lower or higher"],"answer":3,"why":"With ten people the uncertainty is large, so an interval is essential."},{"q":"What does a p-value express?","options":["The probability the new design is better","The probability the result is a fluke","The probability of data at least this extreme if there were no true difference","The size of the effect"],"answer":2,"why":"It is conditional on the null hypothesis and is not a probability about the design."},{"q":"A test of 20 people per group returns p = 0.18 for a 9-second improvement. What is the best conclusion?","options":["The designs are identical","Inconclusive but promising; the test may be underpowered","B is proven worse","Discard the data"],"answer":1,"why":"A non-significant result from a small sample does not prove no effect."},{"q":"Which describes statistical power?","options":["The probability of detecting a real effect of a given size","The chance of a false positive","The size of an effect","The width of a questionnaire"],"answer":0,"why":"Power depends on sample size, variability and effect size."},{"q":"Why decide the primary metric before collecting data?","options":["To make the study cheaper","To increase effect size","Because tools require it","To avoid chance findings from testing many metrics and reporting the hits"],"answer":3,"why":"Multiple comparisons produce spurious significant results unless the main metric is fixed in advance."},{"q":"Who created the System Usability Scale?","options":["Jakob Nielsen","Jeff Sauro","John Brooke","Don Norman"],"answer":2,"why":"John Brooke created SUS; Sauro and Lewis are known for quantitative UX methods and benchmarks."},{"q":"A tiny lift of 0.1 percent is statistically significant in a huge A/B test. What should you also consider?","options":["Nothing, significance is enough","Effect size and whether it matters practically against the cost of change","Only the p-value threshold","Whether the sample was too large to use"],"answer":1,"why":"Significance with large samples does not imply practical importance."}]
}
,
{
  day: 81,
  minutes: 4,
  summary: "A good experiment isolates one cause; validity is the discipline of knowing what your result can and cannot claim.",
  body: `## From observation to cause

Usability tests and analytics can tell you what happens. Experiments tell you what causes what. If you change a button label and conversion rises, was it the label, the day of the week, a marketing campaign, or the kind of person who arrived? An experiment deliberately controls the alternatives so that the only systematic difference between groups is the thing you changed.

## The vocabulary

The independent variable is what you manipulate (the layout version). The dependent variable is what you measure (time on task, errors, conversion). Confounding variables are other factors that vary alongside the independent variable and could explain the result. Control means holding those constant, or spreading them evenly by design. A hypothesis should be stated before the study, as a prediction that could be wrong: "Layout B will reduce median time to complete checkout compared with Layout A."

## Between-subjects and within-subjects

In a between-subjects design each participant sees only one condition. It avoids carryover (learning from the first design contaminates the second), but needs more people and is sensitive to individual differences between groups. In a within-subjects design each participant experiences every condition. It uses people efficiently and removes between-person variability, but order effects such as practice and fatigue can bias results. The remedy is counterbalancing: vary the order across participants. With several conditions a Latin square ensures each condition appears in each position equally often. A mixed design combines both.

Randomisation is the other core tool. Assign participants (or sessions) to conditions by chance, which tends to balance both the confounds you thought of and those you did not. Random assignment, not random sampling, is what licenses causal claims.

## Types of validity

Donald Campbell and Julian Stanley, and later Shadish, Cook and Campbell, distinguished several kinds of validity:

- Internal validity: can you conclude the manipulation caused the difference? Threats include confounds, selection bias, uneven dropout, and changes that occurred during the study.
- External validity: do findings generalise to other people, settings and times? A lab study with colleagues may not generalise to anxious first-time customers.
- Construct validity: does your measure actually capture the concept? Time on page may measure confusion rather than engagement.
- Statistical conclusion validity: were the analysis and sample adequate to detect the effect?

There is usually tension. Tight control improves internal validity but can reduce realism. Field experiments gain realism at the cost of control. Knowing the trade-off is more useful than pretending it away.

## Bias in the room

Participants infer what you want and may try to please you; these are demand characteristics. Researchers can lean toward expected results; the experimenter effect. Mitigations include neutral scripts, pre-registered hypotheses, blinding where feasible (for example, analysts not knowing which condition is which), and standardised procedures. The well-known Hawthorne effect, the idea that people change behaviour when observed, has been debated in detail by historians of the original studies, so cite it cautiously; the broader point that observation can alter behaviour stands.

## Online controlled experiments

A/B testing is the industry form. Ron Kohavi, Diane Tang and Ya Xu's book Trustworthy Online Controlled Experiments is the key reference and emphasises pitfalls. One is a sample ratio mismatch, where the split of traffic differs from the intended one (say 50/50 expected, but 48/52 observed with a large sample), which signals a bug that invalidates results. Another is peeking: checking results repeatedly and stopping when they look significant inflates false positives, so decide the sample size or use methods designed for sequential monitoring. A third is novelty effects, where a new design gets a temporary bump because it is new. Choosing guardrail metrics, such as page speed or complaints, protects against winning on one metric by harming another.

## A worked example

You want to know whether inline form validation reduces errors. You recruit 40 participants and randomly assign 20 to inline validation and 20 to validation on submit (between-subjects), use the same form and tasks, and pre-state that error count per form is the primary measure. A pilot reveals that two tasks have ambiguous wording, so you fix them before the real run. You report the difference with an interval, note that participants were recruited from a panel with high web fluency, and flag that as a limit on external validity.

## Common mistakes

- Changing several things at once and attributing the result to one.
- Letting participants self-select into conditions.
- Not counterbalancing in within-subjects designs.
- Stopping an A/B test the moment it looks significant.
- Measuring something convenient instead of something meaningful.

## How to apply it

Before any comparison, write one sentence naming the independent variable, the dependent variable, how people are assigned, and the biggest threat to validity. If you cannot write that sentence, you are not yet ready to run the test.`,
  takeaways: ["Experiments isolate cause by manipulating one variable and controlling or randomising the rest.","Between-subjects avoids carryover; within-subjects needs counterbalancing for order effects.","Internal, external, construct and statistical conclusion validity each answer a different question.","Online tests need guards against sample ratio mismatch, peeking and novelty effects."],
  terms: [["Confound","A variable that changes alongside the independent variable and could explain the result."],["Counterbalancing","Varying the order of conditions across participants to cancel out order effects."],["Sample ratio mismatch","A traffic split that deviates from the intended allocation, indicating a flaw in the experiment."],["Construct validity","The degree to which a measure captures the concept it is meant to represent."]],
  reflect: "Take a past A/B test or usability comparison. Write one sentence naming its independent variable, dependent variable, assignment method and biggest threat to validity, then redesign one element to reduce that threat.",
  links: [{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"MeasuringU","url":"https://measuringu.com/"},{"label":"Interaction Design Foundation - A/B Testing","url":"https://www.interaction-design.org/literature/topics/a-b-testing"}],
  video: {"label":"Search: experiment design validity UX research","url":"https://www.youtube.com/results?search_query=experiment+design+validity+ux+research"},
  quiz: [{"q":"What is the independent variable in an experiment?","options":["The outcome you measure","The factor you manipulate","A factor you cannot control","The sample size"],"answer":1,"why":"The independent variable is what the researcher changes between conditions."},{"q":"Which tool licenses causal claims about a manipulation?","options":["Random assignment to conditions","Large screens","Post-hoc interviews","Convenience sampling"],"answer":0,"why":"Random assignment balances known and unknown confounds across conditions."},{"q":"Why counterbalance in a within-subjects study?","options":["To reduce the number of participants","To avoid needing hypotheses","To raise statistical power directly by changing the measure","To cancel out order effects such as practice and fatigue"],"answer":3,"why":"Varying order across participants prevents any one condition benefiting from position."},{"q":"A lab study with colleagues finds a design works well, but real customers struggle. Which validity is mainly at issue?","options":["Internal","Statistical conclusion","External","Face validity only"],"answer":2,"why":"Findings did not generalise from the study sample and setting to the real population."},{"q":"Time on page is used as a measure of engagement but may really reflect confusion. What kind of problem is this?","options":["Selection bias","Construct validity","Order effect","Sample ratio mismatch"],"answer":1,"why":"The measure does not capture the intended concept."},{"q":"An A/B test planned as 50/50 shows a clearly skewed split in a large sample. What should you suspect?","options":["A sample ratio mismatch indicating a bug","A winning variant","A novelty effect","Perfect randomisation"],"answer":0,"why":"An unexplained deviation from the intended allocation signals a flaw that can invalidate results."},{"q":"Why is peeking at an A/B test and stopping at the first significant result a problem?","options":["It changes the hypothesis","It lowers traffic","It breaks randomisation","It inflates false positives"],"answer":3,"why":"Repeated looks increase the chance of declaring significance by chance."},{"q":"Which describes a demand characteristic?","options":["Uneven traffic allocation","A device malfunction","Participants infer what the researcher wants and adjust behaviour","A confounded variable in analytics"],"answer":2,"why":"Participants' guesses about the study's aims can bias their behaviour."}]
}
,
{
  day: 82,
  minutes: 4,
  summary: "Reading research papers is a learnable skill: read in passes, interrogate the method, and take what the evidence actually supports.",
  body: `## Why read primary sources

Blog summaries and conference talks compress studies into slogans, and slogans lose conditions. "Users do not read" or "choice overload" may rest on a narrow lab task that does not apply to your context. Reading the original paper lets you judge how strong the claim is, what exactly was tested, and whether it transfers to your problem. It also gives you the vocabulary to search further. For a designer moving toward research-level understanding, this is one of the highest-leverage habits.

## Where papers live

Human-computer interaction research is published mainly in conference proceedings, which carry weight in this field: CHI (the ACM Conference on Human Factors in Computing Systems), UIST for interaction technology, CSCW for collaboration, DIS for design, and others. Many are indexed in the ACM Digital Library, and many authors post preprints on their own sites or on open repositories. Journals such as the International Journal of Human-Computer Studies and Transactions on Computer-Human Interaction publish longer work. Preprints have not been peer reviewed, so read with extra scepticism.

## The three-pass method

S. Keshav's short 2007 paper "How to Read a Paper" describes a staged approach that works well:

1. First pass (about ten minutes): read the title, abstract, introduction, headings and conclusions, and glance at figures. Decide the category of paper (an empirical study, a system, a theory piece, a review), its contribution, and whether it deserves more time.
2. Second pass (about an hour): read with care but skip proofs and fine detail. Study the figures and tables. Note references you should follow up.
3. Third pass: attempt to reconstruct the work mentally, questioning assumptions. This is for papers central to your work.

Do not start at the beginning and grind through. Researchers rarely do.

## The standard structure

Empirical papers usually follow an introduction, related work, method, results, discussion and limitations arrangement. The method section is the heart: it says who participated, how they were recruited, what they did, and how outcomes were measured. Results report what was found; discussion interprets it. Reading the discussion first can mislead you, because it is the authors' interpretation. Read method and results with your own eyes before you read theirs.

## Questions to ask

- What exactly is the claim, and is it a causal claim or a correlational one?
- What is the sample: how many, who, how recruited, and how like your users? Many studies use university students or crowd workers.
- What was measured, and does the measure represent the concept (construct validity)?
- What was compared with what? A new technique beating a weak baseline proves little.
- How large is the effect, with what uncertainty? Look for effect sizes and intervals, not just significance.
- Were analyses planned or exploratory? Be wary of many comparisons with a few highlighted.
- What do the authors admit as limitations, and what do they not mention?
- Has anyone replicated it? Several well-known findings in psychology proved weaker on replication, so a single study is a lead, not a verdict.

## Qualitative papers and theory papers

For qualitative work, judge by the criteria from Day 79: is there a clear account of the process, evidence for themes, reflexivity and a rich description of context? Do not demand statistical generalisation from it. For theory and conceptual papers, ask what the framework lets you see that you could not before, what it leaves out, and whether it has been applied by others.

## A worked example

Suppose a paper claims that a new menu layout speeds selection by 15 percent. On the first pass you see it is an empirical study from a systems conference. On the second you find 16 participants, all students, comparing against a deliberately basic list, measuring time only for the first ten trials. These are not fatal, but they reduce your confidence. You note: promising, tested on novices, short exposure, weak baseline. You decide to run a small test of your own on your own users before adopting it. That is a good outcome: the paper changed your hypothesis without replacing your judgement.

## Common mistakes

- Reading only the abstract and treating it as the finding.
- Accepting a result because the venue is prestigious.
- Ignoring sample and setting.
- Citing a paper for a claim it does not make.
- Reading alone and never discussing; a reading group or a short written summary sharpens understanding.

## How to apply it

Choose one paper a fortnight on a topic from this course. After the three passes, write a half-page note answering: claim, method, sample, key result with size, limits, and one implication for your work. Keep the notes in a searchable place. In a few months you will have a personal library and a trained instinct for evidence.`,
  takeaways: ["HCI research appears largely in conferences such as CHI, UIST, CSCW and DIS, indexed in the ACM Digital Library.","Use Keshav's three passes rather than reading start to finish.","Read method and results before the authors' interpretation.","Interrogate sample, measures, baselines, effect size, limits and replication."],
  terms: [["Preprint","A manuscript shared publicly before or without peer review."],["Baseline","The comparison condition against which a new technique is judged."],["Replication","An independent repeat of a study to check whether the result holds."]],
  reflect: "Pick one HCI paper abstract that interests you. Do a ten-minute first pass, then write three sentences: the claim, the sample, and the biggest reason you might not trust it yet.",
  links: [{"label":"ACM Digital Library","url":"https://dl.acm.org/"},{"label":"Interaction Design Foundation - Human-Computer Interaction","url":"https://www.interaction-design.org/literature/topics/human-computer-interaction"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: how to read a research paper three pass method","url":"https://www.youtube.com/results?search_query=how+to+read+a+research+paper+three+pass+method"},
  quiz: [{"q":"Who described the three-pass approach in the 2007 paper How to Read a Paper?","options":["Susan Michie","Don Norman","S. Keshav","Ron Kohavi"],"answer":2,"why":"Keshav's short paper proposes staged reading from a quick scan to full reconstruction."},{"q":"What is the purpose of the first pass?","options":["Reproduce the proofs","Decide the paper's category and contribution and whether it merits more time","Check every reference","Write the review"],"answer":1,"why":"A rapid scan of title, abstract, headings and conclusions gives a bird's-eye view."},{"q":"Which section is described as the heart of an empirical paper?","options":["Method","Related work","Acknowledgements","Abstract"],"answer":0,"why":"The method reveals who took part, what they did and how outcomes were measured."},{"q":"A paper claims a new menu is 15 percent faster, tested on 16 students against a deliberately basic list. What is the appropriate reaction?","options":["Adopt it immediately","Ignore the baseline","Dismiss all HCI research","Treat it as a promising lead and test on your own users"],"answer":3,"why":"Small, narrow samples and weak baselines lower confidence but do not make the result useless."},{"q":"Why read method and results before the discussion?","options":["The discussion is always wrong","Discussions contain no information","The discussion is the authors' interpretation and can colour your reading","Method is shorter"],"answer":2,"why":"Forming your own view first keeps you from adopting their framing uncritically."},{"q":"What does a preprint lack?","options":["Authors","Peer review","References","Figures"],"answer":1,"why":"Preprints are shared before or without peer review, so read with extra scepticism."},{"q":"Which question tests construct validity when reading a paper?","options":["Does the measure represent the concept claimed?","Is the font readable?","How many authors are there?","Which conference was it at?"],"answer":0,"why":"Construct validity concerns whether the measured variable captures the intended idea."},{"q":"Why treat a single study as a lead rather than a verdict?","options":["Studies never contain data","Studies are always biased","Journals forbid conclusions","Findings may fail to replicate or be limited to the studied context"],"answer":3,"why":"Replication has shown some well-known findings to be weaker than first reported."}]
}
,
{
  day: 83,
  minutes: 4,
  summary: "Design problems are rarely solved like puzzles; they are framed, reframed and negotiated, and reflective practice is how designers cope.",
  body: `## Problems that resist definition

Imagine two tasks. One: find the shortest route between two cities. The other: reduce loneliness among older people in a neighbourhood. The first has a clear goal, an obvious test of success and a point at which you can stop. The second has none of those. You cannot agree on what loneliness is, any solution creates new effects, and there is no moment when you can say it is finished. Much of the design work you face in services, health, education and civic products is of the second kind. Design theory gives you names and tools for it.

## Simon: design as a science of the artificial

Herbert Simon, in The Sciences of the Artificial (1969), defined design broadly: to devise courses of action aimed at changing existing situations into preferred ones. He modelled design as problem solving through search and satisficing, accepting a good enough solution within limits of time and information, a concept he called bounded rationality. This view gave the early design methods movement its rational, process-oriented flavour.

## Rittel and Webber: wicked problems

In 1973, Horst Rittel and Melvin Webber published "Dilemmas in a General Theory of Planning", criticising the idea that social planning problems could be treated like tame scientific ones. They described wicked problems with properties that include:

- There is no definitive formulation; understanding the problem is the same as solving it.
- There is no stopping rule; you stop when you run out of time or resources, not when it is solved.
- Solutions are not true or false, but better or worse, judged differently by different stakeholders.
- Every solution is a one-shot operation, because it changes the situation and cannot be tried and undone freely.
- Every problem is essentially unique, and can be seen as a symptom of another problem.

The lesson for designers is not despair but humility, and a change in method: inquiry, stakeholder dialogue and iteration replace the hope of a single correct answer. Richard Buchanan's 1992 essay "Wicked Problems in Design Thinking" brought the concept into design, arguing that design has no predetermined subject matter, so the designer must discover or invent the particular subject from each situation.

## Schön: the reflective practitioner

Donald Schön's 1983 book The Reflective Practitioner studied how professionals such as architects, therapists and planners actually work. He argued that skilled practice is not the mere application of theory but a kind of knowing-in-action. Faced with a messy situation, a practitioner engages in a conversation with the situation: they make a move (a sketch, a prototype), see what it "talks back", and adjust. Schön distinguished two forms of reflection:

- Reflection-in-action: thinking while doing, noticing surprises and reshaping the move on the spot.
- Reflection-on-action: looking back afterwards to learn what happened and why.

He also described problem setting: before you can solve a problem you must name what you will attend to and frame the context. Different frames lead to different problems. "Poor adoption of the new patient portal" framed as a training problem, a usability problem, or a trust problem points to completely different work.

## Frames and abduction

Kees Dorst, building on this tradition, describes frame creation: when conventional approaches fail, designers look for an analogy or a new way of seeing the situation, which opens a different set of solutions. Nigel Cross's research into designerly ways of knowing observed that expert designers tend to proceed by solution conjecture, proposing an early answer as a way to understand the problem, rather than analysing the problem exhaustively first. Bryan Lawson's How Designers Think reaches a similar view, that problem and solution co-evolve.

## What this changes in practice

- Treat the brief as a hypothesis about the problem, not a given.
- Explicitly write down frames: how might this look if the problem were about trust, not usability?
- Prototype early to let the situation talk back, but keep a record of what each move taught you.
- Accept that stakeholders legitimately disagree about what better means, and surface those differences in workshops instead of burying them.
- Make decisions reversible where you can, since one-shot decisions in wicked contexts deserve extra care.

## A worked example

A city asks for an app to improve cycling safety. A tame framing yields a route planner. Reflective framing asks: who is unsafe, where, and why? Interviews reveal that the dominant concern is a handful of junctions plus drivers' behaviour, and that some riders do not cycle at all for reasons of confidence. You reframe from "navigation tool" to "confidence building and hazard reporting", prototype a lightweight hazard reporting flow, and observe what councils can act on. The brief changed because the framing changed.

## Common mistakes

- Rushing to solution without examining the frame.
- Treating a wicked problem as tame to make it manageable, then declaring victory.
- Assuming a single definition of success that suits every stakeholder.
- Doing reflection-in-action but never reflection-on-action, so lessons are lost.

## How to apply it

For your current project, write the problem three different ways and note how the first design move changes with each. Keep a short reflection log after each iteration: what surprised me, what frame I was using, and what I would now frame differently.`,
  takeaways: ["Rittel and Webber's wicked problems lack definitive formulations and stopping rules, and solutions are better or worse, not true or false.","Schön's reflective practitioner has a conversation with the situation, using reflection-in-action and reflection-on-action.","Framing decides which problem you solve; reframing is a core design skill.","Problem and solution co-evolve, so early conjectures and prototypes are ways of understanding."],
  terms: [["Wicked problem","A problem with no definitive formulation, no stopping rule and no objectively right solution, as described by Rittel and Webber."],["Reflection-in-action","Schön's term for thinking and adjusting while actually doing the work."],["Satisficing","Simon's term for accepting a good enough solution given limits of time and information."],["Framing","Choosing how to see and name a situation, which shapes the problem to be solved."]],
  reflect: "Write your current project's problem statement three different ways (for example as a usability, a trust and a motivation problem). Note what first design move each framing suggests, and which framing your team has been assuming.",
  links: [{"label":"Interaction Design Foundation - Wicked Problems","url":"https://www.interaction-design.org/literature/topics/wicked-problems"},{"label":"Interaction Design Foundation - Design Thinking","url":"https://www.interaction-design.org/literature/topics/design-thinking"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"}],
  video: {"label":"Search: Rittel Webber wicked problems design","url":"https://www.youtube.com/results?search_query=rittel+webber+wicked+problems+design"},
  quiz: [{"q":"Who published Dilemmas in a General Theory of Planning in 1973?","options":["Herbert Simon","Richard Buchanan","Donald Schön","Horst Rittel and Melvin Webber"],"answer":3,"why":"Rittel and Webber introduced the idea of wicked problems in that paper."},{"q":"Which is a property of a wicked problem?","options":["It has a clear stopping rule","It has a single agreed definition","Solutions are judged better or worse rather than true or false","It can be tried and undone freely"],"answer":2,"why":"Stakeholders evaluate solutions differently and there is no objective correct answer."},{"q":"What is reflection-in-action?","options":["Reviewing a project after completion","Thinking and adjusting while doing the work","Writing documentation","Presenting to stakeholders"],"answer":1,"why":"Schön used the term for in-the-moment noticing and reshaping of moves."},{"q":"Which book by Donald Schön studied how professionals actually work?","options":["The Reflective Practitioner","The Sciences of the Artificial","How Designers Think","Designerly Ways of Knowing"],"answer":0,"why":"The Reflective Practitioner (1983) is Schön's study of knowing-in-action."},{"q":"A team treats low adoption of a portal as purely a training issue, ignoring trust concerns. Which concept best explains the oversight?","options":["Satisficing","A stopping rule","Counterbalancing","A narrow frame that determined which problem was solved"],"answer":3,"why":"Different frames point to different problems; the chosen frame hid the trust issue."},{"q":"What did Herbert Simon mean by satisficing?","options":["Finding the mathematically optimal solution","Satisfying every stakeholder","Accepting a good enough solution within limits of time and information","Avoiding decisions"],"answer":2,"why":"Bounded rationality means we settle for adequate rather than optimal solutions."},{"q":"According to Nigel Cross's observations, expert designers often do what?","options":["Fully analyse the problem before proposing anything","Propose early solution conjectures to understand the problem","Avoid prototypes","Follow a fixed linear process"],"answer":1,"why":"Problem and solution co-evolve, so early conjectures are tools of understanding."},{"q":"Why should decisions on wicked problems be made reversible where possible?","options":["Because each solution changes the situation and is a one-shot operation","Because stakeholders dislike change","Because budgets are unlimited","Because wicked problems have definitive answers"],"answer":0,"why":"Rittel and Webber noted that solutions alter the situation and cannot be freely undone."}]
}
,
{
  day: 84,
  minutes: 4,
  summary: "Ethical research starts with respect for the people you learn from, and good practice is more than a signed form.",
  body: `## Why research ethics is a design skill

Every interview, usability session, survey and analytics event involves people who give you something: time, honesty, personal details, trust. Ethical practice is how you honour that. It is also practical. Participants who feel respected give richer data, organisations avoid legal and reputational harm, and your findings stand up to scrutiny. In many companies there is no ethics board, which means the responsibility sits with you.

## Where the principles come from

Modern research ethics emerged from abuses. After the Second World War the Nuremberg Code established that voluntary consent is essential in human experiments. The Declaration of Helsinki set out guidelines for medical research. In the United States, the 1979 Belmont Report, produced after revelations about unethical studies such as the Tuskegee syphilis study, set out three principles that still anchor practice:

- Respect for persons: people are autonomous and must be able to make informed, voluntary decisions; those with diminished autonomy deserve protection.
- Beneficence: do no harm, and maximise possible benefits while minimising possible harms.
- Justice: the burdens and benefits of research should be distributed fairly, and vulnerable groups should not be targeted merely for convenience.

These principles translate directly into UX contexts, even though the stakes are usually lower.

## Informed consent in practice

Informed consent means a participant understands what will happen, what data will be collected, how it will be used, who will see it, and that they can stop at any time without penalty. Good consent is:

- Plain language: avoid legalese, and say what recording, screen sharing or note-taking will cover.
- Specific: if you plan to share clips with the product team or quote them in a report, say so.
- Freely given: participants should not feel pressured, particularly if they are employees, patients or customers who depend on you.
- Ongoing: it is a conversation at the start and a right to withdraw throughout, not a signature that ends discussion.

Take extra care with minors, people in crisis, people with cognitive impairments, and anyone for whom taking part might carry risk. Requirements for consent from parents or guardians vary by jurisdiction, so check local rules.

## Data protection

Regulations such as the European Union's General Data Protection Regulation set rules about personal data: lawful basis for processing, purpose limitation, data minimisation, storage limits and individuals' rights to access and deletion. Whatever law applies, sound habits include collecting only what you need, storing recordings securely with restricted access, separating identity from data (use participant codes), setting a deletion date, and anonymising quotes and clips before wider sharing. Remember that a screen recording can contain other people's names and messages, so decide in advance how to handle that.

## Deception, debriefing and power

Sometimes studies withhold their true purpose, for example to avoid priming behaviour. Deception is ethically sensitive and should be minimised, justified by a compelling methodological need, and followed by a debrief that explains the real purpose and lets participants withdraw their data. Also pay attention to power: incentives should be fair and not coercive, and participants should never be made to feel they are being tested. Say clearly that you are evaluating the design, not them.

## Ethics in analytics and experiments

Ethics does not stop at the interview room. Large-scale online experiments can affect many people who never knowingly consented. A frequently discussed case is the 2014 study by Kramer, Guillory and Hancock published in the Proceedings of the National Academy of Sciences, in which the emotional content of some users' news feeds was manipulated; the paper provoked public criticism about consent and oversight. The case remains a prompt to ask whether an experiment could cause harm, whether people would reasonably expect it, and who reviews it. Applying the same questions to A/B tests that vary prices, messaging about health, or emotionally loaded content is sensible.

## A worked example

You plan to interview people about their personal finances and record sessions. Your consent script explains that the recording is used only by the research team, that clips with personal details will be blurred, that participation is voluntary and they may skip any question, and that recordings are deleted after six months. You offer an incentive that is fair but not so large that people feel obliged to endure discomfort. Mid-interview a participant becomes upset about debt. You pause, remind them they can stop, and offer a link to a support organisation. Afterwards you store notes using a code rather than a name.

## Common mistakes

- Treating consent as a checkbox rather than a conversation.
- Collecting everything just in case.
- Sharing identifiable clips widely because "it is only internal".
- Recruiting vulnerable people for convenience without extra safeguards.
- Assuming that a product team's enthusiasm replaces review.

## How to apply it

Create a one-page research ethics checklist covering consent, data handling, risk, compensation, vulnerable groups and review. Use it at the start of every study. When in doubt, ask whether you would be comfortable explaining the study, line by line, to the participant and to the press.`,
  takeaways: ["The Belmont Report's principles are respect for persons, beneficence and justice.","Informed consent should be plain, specific, freely given and revisitable.","Minimise data, secure it, anonymise it, and set deletion dates.","Deception needs strong justification and a debrief; online experiments raise ethical questions too."],
  terms: [["Informed consent","A participant's voluntary agreement based on understanding what will happen, what data is collected and their right to withdraw."],["Data minimisation","Collecting only the personal data needed for the stated purpose."],["Debrief","Explaining the true purpose of a study to participants afterwards, especially when deception was used."]],
  reflect: "Draft a consent script of fewer than 150 words for a study you might run. Check it names the recording, who will see it, how long it is kept, and the right to stop, then read it aloud to see whether it sounds human.",
  links: [{"label":"Belmont Report (US HHS)","url":"https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/index.html"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Interaction Design Foundation - User Research","url":"https://www.interaction-design.org/literature/topics/user-research"}],
  video: {"label":"Search: ethics in UX research informed consent","url":"https://www.youtube.com/results?search_query=ethics+in+ux+research+informed+consent"},
  quiz: [{"q":"Which three principles does the Belmont Report set out?","options":["Respect for persons, beneficence and justice","Autonomy, privacy and profit","Consent, secrecy and compensation","Validity, reliability and fairness"],"answer":0,"why":"The 1979 report anchors modern research ethics in these three principles."},{"q":"Which is a feature of good informed consent?","options":["Dense legal wording","Pressure to continue once started","A signature only, with no explanation","Specific, plain-language description including how clips may be shared"],"answer":3,"why":"Consent should be understandable, specific and freely given."},{"q":"A participant becomes upset during an interview about debt. What should you do?","options":["Continue to finish the script","End the study without comment","Pause, remind them they can stop, and offer support information","Ask them to sign again"],"answer":2,"why":"Respect for persons includes attending to distress and the right to withdraw."},{"q":"What does data minimisation mean?","options":["Deleting all data immediately","Collecting only the personal data needed for the stated purpose","Compressing video files","Sharing data with fewer people but keeping everything"],"answer":1,"why":"It is a core data-protection habit: do not collect more than you need."},{"q":"Why is deception in research ethically sensitive?","options":["It withholds information participants might need for consent, so it needs justification and a debrief","It always invalidates data","It is always illegal","It increases sample size"],"answer":0,"why":"Deception limits informed consent, so it must be minimised, justified and followed by a debrief."},{"q":"What did the 2014 Kramer, Guillory and Hancock study prompt discussion about?","options":["Typography in feeds","Accessibility in social media","Survey length","Consent and oversight in large online experiments"],"answer":3,"why":"Manipulating users' feed content raised questions about consent and review."},{"q":"Which practice best protects participant identity in your records?","options":["Filing notes under their full names","Sharing raw recordings with the whole company","Using participant codes and storing identities separately","Keeping data indefinitely"],"answer":2,"why":"Separating identity from data reduces risk if notes are shared or leaked."},{"q":"What does the principle of justice imply for recruitment?","options":["Pay everyone the same regardless of effort","Do not burden vulnerable groups simply because they are convenient to recruit","Recruit only experts","Avoid incentives"],"answer":1,"why":"Burdens and benefits of research should be distributed fairly."}]
}
,
{
  day: 85,
  minutes: 4,
  summary: "A strong case study is an argument about your thinking, built from decisions, trade-offs and honest outcomes.",
  body: `## What a case study is for

A portfolio case study is not a gallery of screens or a diary of your process. It is an argument: that you can understand a problem, make good decisions under constraint, work with other people and learn from results. The reader, usually a hiring manager or recruiter with limited time, is trying to answer a few questions quickly. Can this person think? Can they deliver? Would I want them in my team? Each case study should make those answers easy to find.

## Know your readers

Readers skim. A recruiter may spend under a minute before deciding whether to read further, while a design lead later reads more closely to probe your reasoning. So write in two layers: a scannable top (problem, role, outcome, a strong visual) and deeper sections for those who stay. Present two or three excellent projects rather than eight mediocre ones; depth beats volume. Choose projects that show range: perhaps a research-led project, a craft-heavy one and one that involved complex collaboration.

## A structure that works

1. Summary at the top. In three or four lines: the context, your role, the team, the timeframe and the result. Do not make the reader hunt for what you actually did.
2. The problem and why it mattered. State the business and user problem, not just the assignment. "Reduce drop-off in setup" is better than "redesign onboarding".
3. Constraints. Time, legacy technology, regulatory limits, team size. Constraints show judgement; a tidy story with no constraints is rarely believable.
4. Process, selectively. Show the moments that changed your direction: an interview insight, a failed prototype, a disagreement resolved by data. Skip generic steps that every designer performs.
5. Key decisions and trade-offs. This is the core. For two or three decisions, show the options you considered, the evidence, the choice and what you gave up.
6. The solution. Show the final design with annotations that explain why, not just what.
7. Outcome. Report results honestly, then reflect.
8. Reflection. What you would do differently, and what you learned.

## Be honest about outcomes

Do not invent numbers. If you have real metrics, give them with context: what was measured, over what period, compared with what. If you do not have metrics, which is common, describe qualitative evidence such as usability test results, stakeholder adoption, support-ticket changes or decisions your work enabled. If a project did not ship, say so, and explain what the work taught. Hiring managers know that outcomes are shaped by many people; they are more impressed by an accurate account of your contribution than by an inflated one.

## Show your role and credit the team

Say clearly what you did and what others did. Use "I" for your decisions and "we" for team outcomes. Naming collaborators, and describing how you worked with engineers, product managers and researchers, demonstrates maturity. Overclaiming is easy to detect in an interview, when you are asked to explain a detail.

## Visuals that carry the story

Use images to make a point, not to decorate. A before-and-after, a diagram of a flow, a sketch next to the final screen and an annotated screenshot each do work. Compress and caption images. Consider accessibility in your own portfolio: sufficient contrast, alt text, readable type and keyboard navigation. A portfolio that ignores those standards undermines a case study that claims to care about them.

## Handling confidentiality

If you are under a non-disclosure agreement, ask permission, anonymise the client, blur or recreate sensitive screens, and change figures while preserving the proportions that matter, saying clearly that you have done so. A case study about redacted work can still be strong if the thinking is visible.

## A worked example

Compare two openings for the same project. Version one: "I redesigned the mobile app for a regional bank. Here are the screens." Version two: "Customers of a regional bank were abandoning account setup at the identity-check step. As the sole designer on a team of five, I led research and redesign over ten weeks. After we cut the step from six fields to two and added progress feedback, usability test completion rose in our tests from 5 of 12 to 10 of 12; the release has since been rolled out to all new customers." Both could describe the same work. The second tells the reader what the problem was, what your role was, what you decided and how it turned out, with figures framed honestly as test results.

## Common mistakes

- Opening with process diagrams before the problem.
- Describing activities (we did workshops) instead of decisions and consequences.
- Showing only polished final screens, hiding the thinking.
- Vague or fabricated metrics.
- Case studies so long that nobody reaches the end.
- Taking credit for team work.

## How to apply it

Take one project and write its summary paragraph first, in under 80 words. Then list the three decisions that most shaped the outcome and gather the evidence for each. Build the page around those decisions. Have someone unfamiliar with the project read it for two minutes and tell you what they think you did. If their answer differs from your intention, revise the top of the page.`,
  takeaways: ["A case study is an argument about your thinking, not a gallery of screens.","Write two layers: a scannable summary and deeper decision sections.","Decisions and trade-offs are the core; process should be selective.","Report outcomes and your role honestly; do not invent metrics."],
  terms: [["Case study","A written account of a project that explains problem, role, decisions, solution and outcome."],["Trade-off","A choice that gains one benefit at the cost of another, which good case studies make visible."],["Non-disclosure agreement","A contract restricting what you may reveal about confidential work, which affects how you present it."]],
  reflect: "Write an under-80-word summary for one project covering context, your role, the problem and the outcome. Then list the three decisions that most changed the result and the evidence behind each.",
  links: [{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"},{"label":"Interaction Design Foundation - UX Design","url":"https://www.interaction-design.org/literature/topics/ux-design"}],
  video: {"label":"Search: UX portfolio case study that gets hired","url":"https://www.youtube.com/results?search_query=ux+portfolio+case+study+that+gets+hired"},
  quiz: [{"q":"What is a case study primarily meant to be, according to the lesson?","options":["A gallery of final screens","An argument about your thinking and decisions","A full diary of every meeting","A list of tools used"],"answer":1,"why":"It should show how you understand problems, decide and learn."},{"q":"Which section is called the core of a case study?","options":["Key decisions and trade-offs","Tools list","Acknowledgements","Mood boards"],"answer":0,"why":"Decisions, with options, evidence and what was given up, reveal judgement."},{"q":"Why write a case study in two layers?","options":["To hide weak work","To make the page longer","Because search engines require it","Because readers skim first and some read deeper later"],"answer":3,"why":"A scannable top serves skimmers; deeper sections serve those probing your reasoning."},{"q":"You have no hard metrics for a shipped project. What is the best approach?","options":["Invent plausible numbers","Remove the outcome section","Describe qualitative evidence such as test results and stakeholder adoption","Claim huge growth"],"answer":2,"why":"Honest qualitative evidence is more credible than fabricated figures."},{"q":"Which phrasing best conveys role and team?","options":["The design was improved","As the sole designer on a team of five, I led research and redesign","We did lots of things","Everything was designed by me"],"answer":1,"why":"It states role, team size and contribution clearly without overclaiming."},{"q":"What should you do with work under a non-disclosure agreement?","options":["Ask permission, anonymise or recreate screens, and note what you changed","Publish it unchanged","Never mention it","Share the raw files privately without telling anyone"],"answer":0,"why":"Thinking can still be shown while respecting confidentiality."},{"q":"Why include constraints in a case study?","options":["They make the result look worse","They fill space","They are required by recruiters' software","They show judgement; a story with no constraints is rarely believable"],"answer":3,"why":"Constraints reveal how you made decisions in a real setting."},{"q":"A reviewer says they cannot tell what you personally did. What should you revise?","options":["Add more screenshots","The colour palette","The summary and role statements at the top","The footer"],"answer":2,"why":"Clear role and contribution should be available at a glance."}]
}
,
{
  day: 86,
  minutes: 4,
  summary: "Polish is the sum of small, consistent decisions about spacing, alignment, hierarchy and detail.",
  body: `## What polish is

Polish is what separates an interface that works from one that feels considered. It is not decoration added at the end. It is the result of many small, systematic decisions that reduce visual noise and express a clear hierarchy. Because users read polish as a signal of care and reliability, it affects trust. The good news is that most of it is teachable, and a short checklist applied consistently removes the majority of rough edges.

## Spacing and the grid

Inconsistent spacing is the most common amateur tell. Adopt a base unit, often 4 or 8 pixels, and build a small scale from it (4, 8, 12, 16, 24, 32, 48). Choose from the scale rather than eyeballing. Apply the proximity principle: related items sit closer together than unrelated ones, so the space between groups should visibly exceed the space within them. A label should be closer to its own field than to the field above. Consistent padding inside similar components, such as cards and list rows, makes a screen feel calm.

## Alignment

Align edges deliberately. Left-align text in left-to-right interfaces and avoid centring long passages. Check that icons, labels and values share baselines or centrelines. Some alignment is optical, not mathematical: a play triangle centred geometrically looks off-centre and often needs a nudge, and a round icon may need to overshoot its box slightly to look the same size as a square one. Use your eye after the numbers.

## Hierarchy without shouting

Beginners create hierarchy by making things bigger. Practitioners use several levers together: size, weight, colour and contrast, space and position. Adam Wathan and Steve Schoger's book Refactoring UI makes the practical point that de-emphasising secondary content is often better than emphasising the primary. Use a lighter colour or smaller weight for supporting text instead of enlarging headings. Limit yourself to a few type sizes and two or three weights. A useful test is to squint, or blur the screen: the most important elements should still stand out.

## Colour and contrast

Build a restrained palette: a neutral ramp, one or two brand hues and semantic colours for success, warning and error. Do not rely on colour alone for meaning. Check text contrast against WCAG thresholds (at least 4.5 to 1 for body text), including placeholder, disabled and text-on-image states. Grey text on a coloured background often fails, because pure grey does not adapt; tint your neutrals toward the background hue instead.

## Borders, shadows and radius

Too many borders create clutter. Try separating regions with spacing or a subtle background change instead. Shadows should suggest elevation consistently: a small, soft shadow for resting cards, larger for popovers and modals, with a single light direction. Pick a corner radius family and stay within it. When shapes nest, a useful rule is that the outer radius equals the inner radius plus the padding between them; otherwise the corners look uneven.

## Typography details

Set line length to roughly 45 to 75 characters for body text, line height around 1.4 to 1.6 for paragraphs and tighter for headings. Use tabular numerals in tables and prices so digits line up. Avoid orphaned words in headings, and check that text truncation never hides critical information.

## States, edges and microcopy

Polish lives in the states people encounter rather than just the ideal screen. Design hover, focus, pressed, disabled, loading, empty, error and success states. An empty list with a helpful sentence and one action beats a blank white area. Check long names, short names, missing images and different languages; German strings are often longer than English, and some languages read right to left. Make sure focus rings are visible. Finally, write microcopy that is concise and consistent in tone and capitalisation.

## A worked example

Take a settings card that looks slightly off. Check it against the list. The padding is 14 on the left and 20 on the top, so you set both to 16. The title is bold and large, and the description is also dark grey, so you lighten the description and reduce the title weight. The icon is centred but looks small next to the text, so you enlarge it by two pixels and align it to the title's cap height. A 1-pixel border and a shadow compete, so you remove the border. The card now feels calmer without a single new element.

## Common mistakes

- Choosing spacing by eye each time.
- Using many sizes and weights with no system.
- Adding shadows and borders to everything.
- Polishing the happy path while error states remain raw.
- Perfecting a screen that has an unclear hierarchy to begin with. Polish amplifies good structure; it cannot rescue bad structure.

## How to apply it

Run a ten-minute refinement pass on one screen using this order: structure, spacing, alignment, hierarchy, colour and contrast, states, details. Work at actual size, then zoom out. Over time, your component library should encode these decisions so polish is the default rather than a heroic last step.`,
  takeaways: ["Use a spacing scale built on a base unit and keep related items closer than unrelated ones.","Build hierarchy from size, weight, colour and space, and de-emphasise secondary content.","Check contrast, nested corner radii and consistent elevation.","Design all states and edge cases, not only the ideal screen."],
  terms: [["Optical alignment","Adjusting elements so they look aligned to the eye even if the measurements differ."],["Spacing scale","A limited set of spacing values derived from a base unit, used consistently."],["Elevation","The visual impression of layers conveyed through shadow and surface tone."]],
  reflect: "Choose one screen and run the polish order: structure, spacing, alignment, hierarchy, colour and contrast, states, details. Note five specific changes you made and which checklist item each came from.",
  links: [{"label":"Material Design 3","url":"https://m3.material.io/"},{"label":"Apple Human Interface Guidelines","url":"https://developer.apple.com/design/human-interface-guidelines/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: UI design refinement spacing hierarchy tips","url":"https://www.youtube.com/results?search_query=ui+design+refinement+spacing+hierarchy+tips"},
  quiz: [{"q":"Which spacing approach does the lesson recommend?","options":["Eyeballing each gap","Using only one gap size everywhere","Choosing from a scale built on a base unit like 4 or 8 pixels","Using random values to avoid monotony"],"answer":2,"why":"A spacing scale yields consistency and rhythm."},{"q":"What does the proximity principle say about a label and its field?","options":["They should be far apart","The label should be closer to its own field than to the field above","Both should be centred","Spacing does not matter"],"answer":1,"why":"Related items should be visually grouped by smaller gaps."},{"q":"What is the nested corner radius rule mentioned?","options":["Outer radius equals inner radius plus the padding between them","Both radii should be zero","Inner radius is twice the outer","Radii should be random"],"answer":0,"why":"This keeps curves visually concentric."},{"q":"Which technique does Refactoring UI emphasise for hierarchy?","options":["Making everything bold","Removing all colour","Using many typefaces","De-emphasising secondary content instead of only enlarging primary content"],"answer":3,"why":"Lightening supporting text often creates hierarchy more elegantly than increasing size."},{"q":"What minimum contrast ratio is cited for body text under WCAG?","options":["2 to 1","3 to 1","4.5 to 1","10 to 1"],"answer":2,"why":"The lesson cites 4.5 to 1 for body text."},{"q":"A play triangle centred geometrically looks off-centre. What does this illustrate?","options":["Grids are useless","Optical alignment may differ from mathematical alignment","Icons need borders","Contrast failure"],"answer":1,"why":"Eyes judge alignment by visual weight, so nudges are sometimes required."},{"q":"A card feels cluttered because a border and a shadow compete. What is the best first fix?","options":["Remove one of them, such as the border","Add a second border","Increase font size","Add a gradient"],"answer":0,"why":"Reducing competing separators calms the design."},{"q":"Why does the lesson stress designing states like empty, error and loading?","options":["They are the only states that matter","Users never see them","They make files larger","Polish shows up in what people actually encounter, not just the ideal screen"],"answer":3,"why":"Rough raw states undermine the perceived quality of an otherwise polished design."}]
}
,
{
  day: 87,
  minutes: 4,
  summary: "Good design work depends on how teams decide together, and leadership is mostly the craft of creating conditions for that.",
  body: `## Design is a team sport

Hardly any significant product is made by a designer alone. Engineers, product managers, researchers, writers, data analysts, legal and support staff all shape outcomes. The quality of the final experience therefore depends on the quality of collaboration. Design leadership, which you can practise at any level, is the ability to help a group reach better decisions than it would alone, often without formal authority.

## Why teams struggle: structure and safety

Two classic ideas explain a lot. Melvin Conway observed in 1968 that organisations design systems that mirror their communication structures. If your mobile and web teams barely talk, expect inconsistent products. This is known as Conway's law, and it explains why many experience problems are really organisation problems. Second, Amy Edmondson's research from 1999 introduced psychological safety, a shared belief that the team is safe for interpersonal risk-taking. In safe teams, people admit mistakes and ask questions, which supports learning. Her studies of hospital teams found that better teams reported more errors, apparently because it was safer to speak up. For designers, this matters in critique: feedback only improves work when people feel able to give and receive it honestly.

Bruce Tuckman's model of group development (forming, storming, norming, performing, later with adjourning) offers another lens: conflict is a normal stage, not a sign of failure.

## Working with engineers and product managers

Partnership begins early. Bring engineers into discovery rather than handing them finished screens. Ask about technical constraints while the idea is still cheap to change. Share the problem, not just the solution, so they can propose alternatives. Product managers carry accountability for outcomes, priorities and trade-offs; design adds an understanding of users and craft. Agree explicitly on who decides what, and on shared success measures. Clear roles methods such as RACI (responsible, accountable, consulted, informed) or DACI (driver, approver, contributors, informed) can prevent circular debates by making decision rights visible.

Handoff is better understood as ongoing collaboration: annotated specs, a shared component library, regular design reviews of builds, and designers who look at the implemented result, not just the mock-up.

## Running useful critique

A critique is a structured conversation about whether a design meets its goals; it is not a vote on taste. Practical rules:

- The presenter states the goal, the audience and the type of feedback wanted.
- Feedback is tied to goals: "This may make it harder for first-time users to find the action" rather than "I do not like it".
- Describe what you see before judging it.
- Separate problem statements from solutions; let the owner decide how to resolve them.
- Keep the group small, include diverse perspectives, and agree what happens next.

## Influence without authority

Many leadership moves do not require a title:

- Frame the decision. Naming the real question ("Are we optimising for first-time or returning users?") changes the quality of the discussion.
- Make evidence visible: a two-minute clip of a user struggling can persuade more than a slide of opinions.
- Write things down. Short decision records capture the options, the choice and the reasoning, which saves arguments later.
- Build relationships before you need them. Understand what stakeholders care about, such as risk, speed or revenue, and show how the design serves it.
- Disagree and commit: argue your case with data, then support the decision once made, while revisiting if new evidence appears.

## Growing as a leader

As scope grows, the job shifts from producing artefacts to shaping direction, standards and people. Leaders set a clear vision of quality, coach others through feedback rather than redoing their work, hire for complementary strengths, and protect time for craft and learning. They also manage upward and sideways by communicating the value of design in the language of business outcomes without reducing it to them.

## A worked example

A designer proposes simplifying a form, and an engineer objects that a field is needed for a legal check. Instead of escalating, the designer asks to meet. They discover the legal requirement can be met by collecting that data later, after account creation. A one-page decision record notes the problem, the options, the choice and the review date. Trust grows because the designer sought the constraint instead of fighting it.

## Common mistakes

- Treating handoff as the end of design involvement.
- Defending work during critique instead of listening.
- Escalating disagreements before understanding the other view.
- Mistaking consensus for good decisions.
- Hoarding credit rather than naming contributors.

## How to apply it

Choose one recurring friction in your team. Diagnose it as a structure issue (Conway), a safety issue (Edmondson), or a decision-rights issue (DACI). Propose one small experiment, for example a standing fifteen-minute design and engineering sync, and review after a month.`,
  takeaways: ["Conway's law: organisations produce systems that mirror their communication structures.","Psychological safety, studied by Amy Edmondson, enables honest critique and learning.","Clarify decision rights with tools like RACI or DACI and collaborate with engineering from discovery onward.","Influence comes from framing decisions, showing evidence, writing decisions down and building relationships."],
  terms: [["Conway's law","The observation that systems tend to mirror the communication structure of the organisation that builds them."],["Psychological safety","A shared belief that a team is safe for interpersonal risk-taking such as admitting mistakes."],["DACI","A decision framework naming the driver, approver, contributors and informed parties."]],
  reflect: "Pick one recurring friction on your team and diagnose it as a structure, safety or decision-rights problem. Write a one-page decision record proposing a small experiment to address it, including a review date.",
  links: [{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"},{"label":"Interaction Design Foundation - UX Design","url":"https://www.interaction-design.org/literature/topics/ux-design"}],
  video: {"label":"Search: psychological safety Amy Edmondson teams","url":"https://www.youtube.com/results?search_query=psychological+safety+amy+edmondson+teams"},
  quiz: [{"q":"What does Conway's law state?","options":["Teams should be large","Handoffs should be avoided","Designers should lead engineers","Organisations design systems that mirror their communication structures"],"answer":3,"why":"Melvin Conway's 1968 observation links organisation structure to system structure."},{"q":"Who introduced the concept of psychological safety in team research in 1999?","options":["Bruce Tuckman","Melvin Conway","Amy Edmondson","Herbert Simon"],"answer":2,"why":"Edmondson's research studied how teams learn and take interpersonal risks."},{"q":"What did Edmondson's hospital team findings suggest?","options":["Better teams made more errors","Better teams reported more errors, likely because speaking up felt safer","Safety does not affect reporting","Error reporting is always punished"],"answer":1,"why":"Higher reporting reflected openness rather than worse performance."},{"q":"Which is the best way to give critique feedback?","options":["This may make it harder for first-time users to find the action","I do not like it","Change it to blue","Everyone knows this is wrong"],"answer":0,"why":"Feedback should be tied to goals and describe the effect, not taste."},{"q":"An engineer objects that a form field is legally required. What is the best response?","options":["Escalate to management immediately","Drop the redesign","Ignore the objection","Meet to understand the constraint and explore alternatives"],"answer":3,"why":"Seeking the underlying constraint often reveals options such as collecting data later."},{"q":"What is the purpose of a RACI or DACI framework?","options":["Tracking time","Scoring designs","Making decision rights visible","Choosing colours"],"answer":2,"why":"They clarify who drives, approves, contributes and is informed."},{"q":"Which describes Tuckman's view of conflict in teams?","options":["It is always a failure","Storming is a normal stage of group development","It never occurs","It can only be solved by managers"],"answer":1,"why":"Tuckman's model treats conflict as part of forming a working team."},{"q":"A team ships inconsistent mobile and web products and the teams barely talk. Which idea explains this best?","options":["Conway's law","Satisficing","Counterbalancing","Optical alignment"],"answer":0,"why":"Product structure mirrors the communication structure of the teams."}]
}
,
{
  day: 88,
  minutes: 4,
  summary: "A structured end-to-end critique turns scattered opinions into evidence-backed, prioritised recommendations.",
  body: `## Why practise full-product critique

Reviewing a real product end to end is how you integrate the lessons of the past eighty-seven days. Every earlier topic, from visual hierarchy and cognition to accessibility, research, systems and ethics, becomes a lens. The goal is not to find faults, which is easy, but to explain why the product works the way it does, where it fails its users, and what you would do about it, with reasoning that a team could act on.

## Critique versus opinion

Anyone can say they like or dislike a design. A critique states an observation, connects it to a principle or evidence, assesses its effect on users or business goals, and offers a direction. A helpful structure is:

1. Observation: what is actually there?
2. Interpretation: why might it have been done this way?
3. Evaluation: how well does it serve the goal, according to which principle or evidence?
4. Recommendation: what would you test or change, and what would it cost?

Tag each claim by its evidence strength: observed (you saw it happen or can demonstrate it), supported (backed by a known principle, guideline or research), or conjecture (your informed guess that needs testing). This honesty keeps the critique credible.

## The end-to-end method

Choose a product you can use fully, and define a scope, such as the first-time experience, the core task, and one secondary flow.

1. Context and goals. Who is the product for? What job does it do for them? What business goals can you infer (acquisition, retention, revenue)? Look at the market and alternatives. You are inferring, so say so.
2. Users and tasks. Write two or three plausible user scenarios. Walk through them as if for the first time, capturing every step and decision.
3. Structure and flow. Map the information architecture and the main journey. Count steps and decisions. Where do labels confuse? Where does navigation break the user's mental model?
4. Heuristic evaluation. Review against Nielsen's ten usability heuristics. Note each violation with location, a description and a severity rating from cosmetic to catastrophic, using frequency, impact and persistence as factors.
5. Interaction and visual design. Assess hierarchy, consistency, feedback, states, motion and the use of platform conventions.
6. Content and language. Are the labels, errors and instructions clear, human and consistent?
7. Accessibility. Check contrast, text scaling, keyboard and screen reader behaviour, touch target sizes, and reliance on colour. Even a quick audit with a tool and a manual keyboard pass reveals a lot.
8. Performance and trust. Note load behaviour, error recovery, privacy messaging, and any manipulative patterns.
9. Measurement. What would you track to see whether a change works? Define the metric you would use and the experiment you would run.
10. Ethics and wellbeing. Who benefits, who might be harmed, and does the design respect attention and autonomy?

## Prioritise before you present

A list of forty issues is not a critique. Group findings into themes and rank them by severity and effort. A simple two-axis grid of impact against effort quickly identifies the quick wins, the strategic bets and the things to leave alone. Present the top three to five recommendations in detail, each with the evidence, the proposed change (a sketch is enough) and how you would validate it.

## An illustrative walkthrough

Consider a hypothetical meal-delivery app, described here as an example and not any real product. In the first-time flow, a user must create an account before seeing any restaurants. Observation: a registration wall appears at step one. Interpretation: the team likely wants early contact details for retention. Evaluation: this adds an upfront cost before value is shown, and research on progressive engagement suggests letting people browse first reduces abandonment (supported, to be tested). Recommendation: allow browsing and defer sign-up until checkout, then A/B test completion with guardrails on order value. Elsewhere, the checkout button has contrast of 3 to 1, which fails guidelines (observed), and the delivery fee appears only on the last screen, which breaks the heuristic of visibility of system status and can feel deceptive (supported). Each finding is tagged and prioritised.

## Common mistakes

- Critiquing without naming the user or goal.
- Presenting your taste as a finding.
- Treating a product's constraints as obvious stupidity; you rarely know the technical, legal and organisational context.
- Listing problems without recommendations or priorities.
- Ignoring what the product does well. Recognising strengths shows balance and helps preserve them.

## How to apply it

Pick a product you use. Spend two hours working through the ten steps above on one core flow. Produce a two-page write-up: summary, three strengths, five prioritised issues with evidence tags, and one proposed experiment. Share it with a peer and ask them to challenge your evidence tags. Repeat monthly on a different product; the skill compounds fast.`,
  takeaways: ["A critique links observation, interpretation, evaluation and recommendation.","Tag claims as observed, supported or conjecture to stay credible.","Cover context, flow, heuristics, visuals, content, accessibility, trust, measurement and ethics.","Prioritise by impact and effort, and present a few well-evidenced recommendations."],
  terms: [["Heuristic evaluation","An expert review of an interface against recognised usability principles."],["Severity rating","A judgement of how serious a usability issue is, based on frequency, impact and persistence."],["Evidence tag","A label marking a claim as observed, supported or conjecture."]],
  reflect: "Choose a product and one core flow. Write five findings, each with an evidence tag and a recommendation, then rank them on an impact versus effort grid and justify your top two.",
  links: [{"label":"Nielsen Norman Group - 10 Usability Heuristics","url":"https://www.nngroup.com/articles/ten-usability-heuristics/"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"W3C Web Accessibility Initiative","url":"https://www.w3.org/WAI/"}],
  video: {"label":"Search: UX design critique case study walkthrough","url":"https://www.youtube.com/results?search_query=ux+design+critique+case+study+walkthrough"},
  quiz: [{"q":"What are the four parts of the critique structure in the lesson?","options":["Observation, interpretation, evaluation, recommendation","Idea, sketch, prototype, launch","Plan, do, check, act","Awareness, interest, desire, action"],"answer":0,"why":"A strong critique moves from what is there to why, how well, and what to do."},{"q":"What does the evidence tag supported mean?","options":["You saw it happen directly","A stakeholder said so","It is your guess","It is backed by a known principle, guideline or research"],"answer":3,"why":"Observed means seen, supported means backed by principle or research, conjecture means an informed guess."},{"q":"Which factors determine severity in a heuristic evaluation, according to the lesson?","options":["Cost, time and staff","Colour, size and weight","Frequency, impact and persistence","Age, gender and location"],"answer":2,"why":"How often it occurs, how much it hurts and whether users can overcome it determine severity."},{"q":"In the walkthrough, a registration wall appears before any restaurants are shown. What is the recommended direction?","options":["Add more registration fields","Let people browse first and defer sign-up until checkout, then test","Remove checkout","Make the wall bigger"],"answer":1,"why":"Progressive engagement can reduce abandonment, and the idea should be validated by an experiment."},{"q":"Which mistake does the lesson warn about regarding a product's constraints?","options":["Treating them as obvious stupidity without knowing the context","Never mentioning them","Overusing prototypes","Over-measuring"],"answer":0,"why":"You rarely know the technical, legal and organisational context behind a decision."},{"q":"Why prioritise findings before presenting?","options":["Because heuristics require it","To hide minor issues forever","To lengthen the report","A list of forty issues is not actionable; ranking by impact and effort shows what to do first"],"answer":3,"why":"Prioritisation turns observations into a plan."},{"q":"The delivery fee appears only on the final screen. Which heuristic does this chiefly breach?","options":["Flexibility and efficiency","Aesthetic design","Visibility of system status and honest communication of costs","Recognition rather than recall"],"answer":2,"why":"Hidden costs surprise users and can feel deceptive, violating transparency."},{"q":"Which should a critique include besides problems?","options":["Only praise","Strengths worth preserving and recommended experiments","A rewrite of the entire product","Competitor pricing"],"answer":1,"why":"Balanced critique recognises what works and proposes validated next steps."}]
}
,
{
  day: 89,
  minutes: 4,
  summary: "Retention, practice and feedback turn scattered reading into lasting expertise, and you can design the system that does it.",
  body: `## Learning is a design problem

You have spent weeks absorbing ideas. The risk now is that most of them fade. Cognitive science has studied how people learn and forget for well over a century, and its findings can be turned into a personal system, much as you would design a product around human limits. A good learning system makes the effective behaviours easy and the ineffective ones unnecessary.

## What research says about remembering

Hermann Ebbinghaus's 1885 experiments on memorising nonsense syllables described a forgetting curve: memory for new material drops steeply at first and then levels off. Two strategies counter this.

Retrieval practice. Henry Roediger and Jeffrey Karpicke's 2006 experiments showed that testing yourself on material produces better long-term retention than re-reading it, even though re-reading feels more productive. This is the testing effect. Practically, close the book and write what you remember, answer questions, or explain a concept from scratch.

Spaced practice. Cepeda and colleagues' 2006 review found that distributing study over time beats cramming for long-term memory. Spacing out reviews, with gaps that grow as the material is learned, is the idea behind spaced repetition software. Related is interleaving: mixing different topics or problem types in a session, which feels harder but often improves the ability to choose the right approach.

These are sometimes called desirable difficulties, a term from Robert Bjork: conditions that slow apparent learning but strengthen durable learning. The corollary is uncomfortable. If a method feels easy and fluent, be suspicious that it is not doing much.

## Deliberate practice and feedback

Anders Ericsson's research on expert performance emphasised deliberate practice: focused effort on specific aspects slightly beyond your current ability, with immediate feedback and the chance to repeat. Popular accounts oversimplified this into a number of hours, but the real message is quality. Designers improve fastest when they set a narrow target (for example, hierarchy in dense dashboards), attempt it, get critique from someone better, and try again. Passive consumption of case studies does not do this.

## Building blocks of a personal system

A workable system has four parts.

1. Capture. Keep one place for notes, links and screenshots. The aim is frictionless capture, so that nothing relies on memory. Tag by project and by concept.
2. Process. Within a few days, rewrite notes in your own words, and link each idea to something you already know. Writing connected notes, an approach popularised by the Zettelkasten method of sociologist Niklas Luhmann, builds a web of understanding rather than a pile of quotes.
3. Practise. Convert key ideas into questions and schedule retrieval: flashcards for terms, short written explanations for concepts, small redesign exercises for skills. Use spaced intervals, such as one day, three days, a week, a month.
4. Produce. Apply learning in real projects and share work. Teaching or writing a short explanation exposes gaps in understanding faster than anything else, sometimes called the protege effect or learning by teaching.

## Rhythms and constraints

Systems fail when they demand more than your life allows. Set a minimum viable routine: perhaps thirty minutes four times a week, with a fixed slot. Add a weekly review to ask what you learned, what you applied and what to drop, and a monthly review to adjust direction. Choose a small number of themes at a time, since attention is finite. Mix input types: books, papers, talks, building and critique. Aim for roughly as much time making as consuming.

## Seeking feedback and community

Learning accelerates with other people. Join or create a small group that meets regularly to critique work and discuss readings. Find a mentor or peer pair for honest feedback. Share work publicly in modest ways such as writing short notes on what you tried; the discipline of explaining to others sharpens thinking, and the replies correct errors.

## A worked example

A designer wants to deepen knowledge of accessibility. Capture: she saves articles into one notebook with a tag. Process: each Friday she rewrites three notes as a paragraph in her own words and links each to a past project. Practise: she turns key criteria into flashcards, reviewed with spacing, and every week audits one screen from a real product against them. Produce: monthly, she writes a short post on a mistake she found in her own work and asks a colleague to review it. After three months she can explain the principles without notes and her designs show it.

## Common mistakes

- Collecting resources instead of using them.
- Re-reading and highlighting as the main activity.
- Cramming before a deadline and expecting retention.
- Building an elaborate note system and never reviewing it.
- Learning in isolation with no feedback.
- Chasing too many topics at once.

## How to apply it

Design your system on one page: where you capture, when you process, which retrieval method you will use, which project you will apply it to, who gives you feedback, and when you review. Run it for four weeks, then adjust as you would after a usability test.`,
  takeaways: ["Retrieval practice and spaced practice improve long-term retention more than re-reading or cramming.","Desirable difficulties feel harder but strengthen durable learning.","Deliberate practice combines focused targets, feedback and repetition.","A system needs capture, process, practise and produce, plus a review rhythm and community."],
  terms: [["Testing effect","The finding that retrieving material from memory improves retention more than restudying it."],["Spaced repetition","Reviewing material at expanding intervals over time to strengthen memory."],["Deliberate practice","Focused practice on specific skills just beyond current ability, with feedback, as studied by Anders Ericsson."]],
  reflect: "Sketch your personal learning system on one page: where you capture notes, when you process them, how you will practise retrieval, one project to apply it to, who will give feedback and when you will review.",
  links: [{"label":"Laws of UX","url":"https://lawsofux.com/"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Smashing Magazine","url":"https://www.smashingmagazine.com/"}],
  video: {"label":"Search: retrieval practice spaced repetition how to learn","url":"https://www.youtube.com/results?search_query=retrieval+practice+spaced+repetition+how+to+learn"},
  quiz: [{"q":"What did Ebbinghaus's 1885 experiments describe?","options":["The testing effect","A forgetting curve where memory drops steeply then levels off","Deliberate practice","The Zettelkasten method"],"answer":1,"why":"He showed that memory for new material decays rapidly at first."},{"q":"What is the testing effect, as shown by Roediger and Karpicke in 2006?","options":["Retrieving material improves long-term retention more than re-reading","Tests cause anxiety","Re-reading is superior","Testing only helps experts"],"answer":0,"why":"Self-testing strengthens memory even though re-reading feels easier."},{"q":"Why does spaced practice beat cramming for long-term memory?","options":["It uses fewer minutes always","It removes the need for feedback","It avoids retrieval","Distributing study over time strengthens durable retention"],"answer":3,"why":"Cepeda and colleagues' review found spacing improved long-term retention."},{"q":"What does the term desirable difficulties imply?","options":["Methods that feel easy are best","Learning should be painful","Conditions that feel harder but strengthen durable learning","Difficulty is irrelevant"],"answer":2,"why":"Robert Bjork used it for conditions that slow apparent progress but improve lasting learning."},{"q":"What is the key message of deliberate practice?","options":["Total hours alone determine mastery","Focused work on specific skills with feedback and repetition","Practising only what you already do well","Avoiding feedback"],"answer":1,"why":"Ericsson stressed quality: targeted effort slightly beyond current ability, with feedback."},{"q":"A designer rereads and highlights articles all week. What change best follows the lesson?","options":["Close the notes and write what she remembers, then schedule spaced reviews","Highlight more colours","Read faster","Stop learning"],"answer":0,"why":"Retrieval practice with spacing outperforms passive re-reading."},{"q":"What are the four parts of the personal system described?","options":["Collect, store, hoard, archive","Plan, build, ship, measure","Read, highlight, share, forget","Capture, process, practise, produce"],"answer":3,"why":"The system moves from capture through rewriting and retrieval to applied output."},{"q":"Why add a weekly review to a learning routine?","options":["To replace practice","To increase reading volume","To check what you learned, applied and should drop, keeping the system realistic","To avoid feedback"],"answer":2,"why":"Regular review keeps the routine adjusted to your life and goals."}]
}
,
{
  day: 90,
  minutes: 5,
  summary: "Ninety days of learning only become expertise if you review honestly, notice what energised you, and commit to one focused deep dive.",
  body: `## Why a capstone

You now hold a wide map: visual craft, cognition, research, interaction, systems, accessibility, AI, service design, product thinking and theory. Breadth has done its job, which was to rebuild fundamentals and show you where the field's depths lie. The next step is a choice. Expertise is built by depth, and depth requires saying yes to some things and no to others. This lesson gives you a method for reviewing what you have learned, reading your own signals, and designing a focused next phase.

## Step one: review honestly, with evidence

Memory of a long programme is unreliable; recent and dramatic days dominate. So gather evidence before drawing conclusions. Look at:

- Your notes and exercise outputs: which days produced a lot, and which only a few lines?
- Your quiz results: where did you consistently struggle, and where did you answer confidently?
- Your behaviour: which topics did you read beyond the lesson, search further, bring up in conversation, or apply at work without being asked?
- Your reflections: when did you write, "I want to try this", and when did you write, "I should do this"?

The aim is not to grade yourself but to collect data about your own attention, much as you would observe users instead of asking what they like.

## Step two: separate energy from competence

Two signals are easy to confuse. Competence is how well you do something now. Energy is how much you are drawn to it: curiosity that survives a tiring day, the urge to go further, time that disappears. Mihaly Csikszentmihalyi's work on flow suggests that engagement is highest when challenge slightly exceeds skill and the task has clear goals and feedback. Self-determination theory, developed by Edward Deci and Richard Ryan, adds that sustained motivation comes from autonomy, competence and relatedness: feeling that you choose the work, that you are growing in skill, and that it connects you to others. These ideas offer useful questions for each of the ten tracks:

1. Did it pull me forward, or did I have to push myself?
2. Did I feel growing competence, or flat repetition?
3. Did I get to make choices, or merely follow steps?
4. Did I want to share and discuss it with others?

Score each track from one to five on energy and separately on current competence. Plot them in four quadrants. High energy with low competence is your growth frontier, the likeliest deep-dive candidates. High energy with high competence is a strength to extend. Low energy with high competence is a skill to maintain but not necessarily to expand. Low energy with low competence may simply be something to keep at a working level.

## Step three: look for the thread beneath the tracks

Tracks are administrative categories; your interest may cut across them. If you loved the days on cognition, research and ethics, the thread may be understanding people. If the systems, AI and craft days stood out, it may be building structures and tools. Write one sentence for the underlying question that keeps drawing you, such as "How do people make sense of complex information?" or "How can interfaces share control fairly with intelligent systems?" A good deep-dive topic usually sits where such a question meets a track.

## Step four: shape the deep dive

Plan a focused twelve-week phase, no more than one or at most two themes. A strong plan has:

- A guiding question, narrow enough to make progress yet rich enough to sustain you.
- A canon: five to eight core sources (foundational books, three or four papers, one or two practitioners worth following), chosen by following citations from this course's references.
- A practice project: something you will make or study, such as a redesign, a small research study with ethical safeguards, a pattern library, or a written analysis, so learning becomes visible.
- A feedback loop: at least one person or group who will critique your work every two to three weeks.
- A rhythm from Day 89: scheduled sessions, retrieval practice and weekly reviews.
- A visible output: an essay, a case study (Day 85) or a talk, to be shared publicly or with colleagues.
- Boundaries: what you will deliberately not pursue for now.

Remember the idea of T-shaped skills, popularised in design circles by IDEO: broad understanding across the field plus real depth in one area. The ninety days built the horizontal bar; this phase builds the vertical one.

## A worked example

A designer reviews their evidence. Quiz results show steady strength in visual days, but their notes on research methods, statistics and ethics are long and they read three additional articles on experiment validity. Self-scored energy is high for research and theory, moderate for systems and low for visual polish, which they already do well. The underlying thread: "How do we know a design decision is right?" Their deep dive: a twelve-week study of evaluation methods. Canon: Sauro and Lewis, Kohavi and colleagues, five CHI papers on measurement. Project: run and write up a small, ethically reviewed comparison of two flows at work. Feedback: a fortnightly call with a colleague in analytics. Output: a case study and an internal talk.

## How to apply it

Today, spend forty minutes on this: list your evidence, score your ten tracks on energy and competence, circle one or two candidates, write your guiding question and draft the seven plan elements on one page. Set the first session in your calendar. Ninety days gave you the map; this plan is your first deliberate step into the territory you chose.`,
  takeaways: ["Review with evidence from notes, quizzes, behaviour and reflections, not memory alone.","Separate energy from competence and plot each track on both.","Look for the underlying question that cuts across tracks.","Plan a twelve-week deep dive with a question, canon, project, feedback loop, rhythm, output and boundaries."],
  terms: [["Flow","Csikszentmihalyi's term for deep engagement when challenge slightly exceeds skill, with clear goals and feedback."],["Self-determination theory","Deci and Ryan's theory that sustained motivation depends on autonomy, competence and relatedness."],["T-shaped skills","Broad understanding across a field combined with depth in one area."],["Guiding question","A narrow yet rich question that focuses a period of study."]],
  reflect: "In forty minutes, score all ten tracks from one to five for energy and for competence, place them in the four quadrants, choose one or two deep-dive candidates, and write your guiding question and a one-page twelve-week plan.",
  links: [{"label":"Interaction Design Foundation - UX Design","url":"https://www.interaction-design.org/literature/topics/ux-design"},{"label":"Nielsen Norman Group articles","url":"https://www.nngroup.com/articles/"},{"label":"Laws of UX","url":"https://lawsofux.com/"}],
  video: {"label":"Search: T-shaped skills designer deep dive learning plan","url":"https://www.youtube.com/results?search_query=t-shaped+skills+designer+deep+dive+learning+plan"},
  quiz: [{"q":"Why gather evidence before reviewing the 90 days?","options":["Notes are always more accurate than behaviour","Evidence is required by law","Memory of a long programme is unreliable and favours recent or dramatic days","It removes the need to choose"],"answer":2,"why":"Using notes, quiz results and behaviour counters the distortions of memory."},{"q":"How does the lesson distinguish energy from competence?","options":["They are identical","Energy is how drawn you are to something; competence is how well you do it now","Energy is a skill score","Competence is curiosity"],"answer":1,"why":"A topic can be one without the other, and the difference guides where to invest."},{"q":"A track scores high on energy but low on competence. How should you treat it?","options":["Treat it as your growth frontier and a strong deep-dive candidate","Drop it","Maintain it at a working level only","Ignore energy and follow the market"],"answer":0,"why":"High energy with room to grow is where focused effort pays off most."},{"q":"Which three needs does self-determination theory say sustain motivation?","options":["Capture, process and produce","Money, status and speed","Trigger, action and reward","Autonomy, competence and relatedness"],"answer":3,"why":"Deci and Ryan identified these three psychological needs."},{"q":"According to the lesson, which condition gives the highest engagement in Csikszentmihalyi's flow work?","options":["Challenge far above skill","Tasks with no goals","Challenge slightly exceeding skill with clear goals and feedback","Tasks well below skill"],"answer":2,"why":"Flow arises when difficulty slightly stretches ability and feedback is clear."},{"q":"A designer's notes are longest for research and ethics, and they read extra articles on experiment validity. What does this suggest?","options":["They should switch to visual polish","Their energy lies in evaluation methods and questions of evidence","They should avoid research","Nothing can be inferred"],"answer":1,"why":"Behavioural signals such as depth of notes and voluntary reading point to genuine interest."},{"q":"Which element is NOT part of the recommended deep-dive plan?","options":["Learning every track equally at once","A feedback loop","A visible output","A guiding question"],"answer":0,"why":"The plan narrows to one or two themes with boundaries; spreading across all tracks defeats depth."},{"q":"What does a T-shaped skill profile mean?","options":["Deep expertise in every field","Only generalist knowledge","Only specialist knowledge","Broad understanding across the field plus depth in one area"],"answer":3,"why":"The ninety days built the horizontal bar; the deep dive builds the vertical bar."}]
}
);
