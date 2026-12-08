window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  day: 61,
  minutes: 5,
  summary: "Every team has more good ideas than capacity, so prioritisation is the design decision that sits above all your other design decisions.",
  body: `## Why designers must care about prioritisation

A roadmap is a statement of what a team believes is worth doing and, by omission, what it has decided not to do. Designers who treat prioritisation as a product manager's job end up polishing screens for features that should never have been built, or watching critical usability work slip because it has no champion. Understanding the main prioritisation tools lets you argue for the right work with the same rigour engineers use to argue for technical debt.

Prioritisation is fundamentally a problem of scarce capacity and uncertain value. You are estimating two things you cannot know in advance, the benefit of an item and its cost, and then ranking. The frameworks below do not remove the uncertainty. They make your assumptions visible so that they can be challenged.

## Common frameworks

**Impact versus effort** is the simplest. Plot each item on a two-by-two grid: high impact and low effort are quick wins, high impact and high effort are major projects, low impact and low effort are fill-ins, and low impact and high effort are the items to drop. It is fast and good for workshops, but it hides how impact was judged, and the loudest voice often wins the placement.

**RICE** was popularised by the product team at Intercom. Each item is scored on Reach (how many people in a period), Impact (how much it moves the goal for each person, on a coarse scale), Confidence (how sure you are of the other estimates, as a percentage) and Effort (person-months). The score is reach times impact times confidence, divided by effort. The confidence term is its best idea: it penalises items supported by opinion rather than evidence, which gives research a direct role in the scoring.

**MoSCoW**, associated with Dai Clegg and the DSDM agile method, sorts requirements into Must have, Should have, Could have and Won't have this time. It is useful for fixing the scope of a release, and its weakness is inflation: stakeholders label everything a Must.

**The Kano model**, developed by the Japanese researcher Noriaki Kano in the 1980s, classifies features by how they affect satisfaction. Basic expectations cause dissatisfaction when missing but earn no delight when present. Performance features raise satisfaction in proportion to how well they work. Delighters are unexpected and generate disproportionate pleasure. Features drift downward over time, so yesterday's delighter becomes today's baseline. Kano is a designer's framework because it is answered with user research, using paired questions about how a person would feel if a feature were present and absent.

**Cost of delay** comes from Don Reinertsen's work on product development flow. It asks what each week of delay costs, and it exposes items whose value decays quickly, such as a regulatory deadline or a seasonal launch. Weighted shortest job first applies the idea by dividing cost of delay by duration.

## From priorities to a roadmap

A prioritised list is not a roadmap. A roadmap communicates direction and sequence to people who need to plan around it. The common failure is the dated feature roadmap, which reads as a promise. When estimates slip, trust erodes, and the team ships to the calendar instead of to outcomes.

An alternative is the **now, next, later** roadmap, popularised by Janna Bastow. Items in Now are in progress and well understood, items in Next are likely but still being shaped, and items in Later are themes that may change. The format is honest about uncertainty, and it lets design work ahead of delivery on the Next column, researching and prototyping before engineering commits.

Frame roadmap items as problems or outcomes, such as reduce failed checkouts among first-time buyers, not as solutions such as redesign the payment page. This leaves room for design to discover a better answer.

## Where design judgment enters

Scoring models quietly privilege what is measurable. Reach and effort are easy to count, but the value of fixing a confusing permissions model or an inaccessible form is hard to express in a single number. Designers add value by supplying evidence for the soft terms: severity from usability testing, frequency from analytics, and the downstream cost of workarounds seen in support tickets.

Be alert to common mistakes:

- Treating the score as the decision. A framework is a conversation tool, and a surprising result should prompt discussion about which assumption is wrong.
- Ignoring dependencies. A low-scoring foundation, such as a design system component or a data model fix, may unblock many high-scoring items.
- Prioritising only new features. Usability debt, accessibility gaps and inconsistency accumulate interest, and they need explicit space.
- Scoring alone. Estimates made by one person reflect one perspective. Have design, engineering and product score separately and then compare, because the disagreements are where the information is.

## Applying it

Next time you are asked to design something, ask what it displaced and what evidence supports its priority. Bring a small piece of evidence to the roadmap discussion each cycle. Over time you shift the conversation from who wants it to who benefits, how many, and how sure are we.`,
  takeaways: ["Prioritisation is estimating uncertain benefit against cost; frameworks make the assumptions visible.", "RICE adds a confidence term that rewards evidence; Kano classifies features by their effect on satisfaction.", "Now, next, later roadmaps communicate direction without making date promises.", "Designers should supply evidence for soft factors like severity, frequency and usability debt.", "A score starts a conversation; it should not end one."],
  terms: [["RICE","Reach, Impact, Confidence, Effort: a scoring model that ranks items by reach times impact times confidence divided by effort."],["Kano model","A framework classifying features as basic, performance or delighter according to their effect on satisfaction."],["Cost of delay","The value lost for each unit of time an item is not delivered."],["Now, next, later","A roadmap format that groups work by certainty instead of by calendar date."]],
  reflect: "Take five items from a real or imagined backlog. Score them with RICE, then plot them on an impact-effort grid. Note where the two methods disagree and which assumption caused the difference.",
  links: [{label:"Nielsen Norman Group – Articles hub (prioritisation and roadmaps)", url:"https://www.nngroup.com/articles/"},{label:"Interaction Design Foundation – Kano model", url:"https://www.interaction-design.org/literature/topics/kano-model"}],
  video: {label:"Search: RICE prioritization framework explained", url:"https://www.youtube.com/results?search_query=RICE+prioritization+framework+explained"},
  quiz: [
    {q:"In the RICE model, what is the role of the Confidence term?", options:["It measures how many users are reached","It discounts the score when estimates rest on opinion rather than evidence","It converts effort into person-months","It ranks items by delight"], answer:1, why:"Confidence is a percentage that lowers the score of items whose reach and impact estimates are weakly supported, rewarding evidence."},
    {q:"Which Kano category describes a feature whose absence causes dissatisfaction but whose presence earns no extra delight?", options:["Delighter","Performance feature","Basic expectation","Indifferent feature"], answer:2, why:"Basic expectations are taken for granted; they only register when missing."},
    {q:"A stakeholder labels every requirement a Must have in a MoSCoW session. What failure is this?", options:["Scope inflation","Cost of delay","Confidence decay","Kano drift"], answer:0, why:"MoSCoW's known weakness is that everything gets labelled Must, which defeats the sorting."},
    {q:"What is the main risk of a dated feature roadmap?", options:["It is too flexible","It reads as a promise, and slipped estimates erode trust","It hides dependencies from engineers","It cannot include design work"], answer:1, why:"Dates on features become commitments, so slippage damages credibility and pushes teams to ship to the calendar."},
    {q:"In a now, next, later roadmap, what belongs in the Next column?", options:["Work in progress and fully understood","Items that are likely but still being shaped","Items that were rejected","Only technical debt"], answer:1, why:"Next holds probable work still being researched and shaped, which lets design work ahead of delivery."},
    {q:"Your team scores a design system component foundation low on RICE, but five high-scoring features depend on it. What should you do?", options:["Drop it because the score is low","Raise the dependency explicitly, since the score ignores what it unblocks","Rescore all five features lower","Move it to Won't have"], answer:1, why:"Scoring models often miss dependencies, so a foundation item may deserve priority because of what it unblocks."},
    {q:"Which question does cost of delay help answer?", options:["How many users will see the feature","Which items lose value fastest if postponed","Which feature is the most delightful","How long each item takes to design"], answer:1, why:"Cost of delay estimates the value lost per unit time, exposing urgency such as deadlines or seasonal windows."},
    {q:"Which is a better way to phrase a roadmap item?", options:["Redesign the payment page","Add a blue pay button","Reduce failed checkouts for first-time buyers","Ship the new checkout by March"], answer:2, why:"Framing items as outcomes or problems leaves room for the team to find the best solution and avoids premature commitment."}
  ]
}
,
{
  day: 62,
  minutes: 5,
  summary: "A strong design that is poorly explained often loses to a weaker one that is clearly argued; storytelling is how decisions get made.",
  body: `## Design is decided in rooms you may not be in

Most design work is judged through a presentation, a document or a recording that gets forwarded. The people who decide whether your work ships are usually busy, are not designers, and have a few minutes. If they cannot see the problem, the reasoning and the recommendation quickly, the quality of the underlying work does not matter. Presenting is therefore part of the craft, not a performance layered on top of it.

## Start with the audience, not the artefact

Before building any slides, answer three questions. Who is in the room and what do they care about? What decision do you need from them? What do they already believe? An executive weighs risk and revenue, an engineer weighs feasibility and clarity, and a peer designer weighs craft and consistency. The same work is told differently for each, and the single most common mistake is giving the full design process chronologically to people who only need the conclusion.

## Structure that works

Barbara Minto's Pyramid Principle, developed during her work at McKinsey and set out in her book of the same name, argues that busy readers should get the answer first and the supporting reasons after. In design terms: state your recommendation, give the two or three reasons that support it, and put the evidence beneath each reason. Minto also describes the situation, complication, resolution pattern for introductions: describe the shared context, introduce the problem that disturbs it, then present your answer as the resolution.

A usable design presentation therefore runs like this:

1. **Context**: the goal and the people, in a sentence or two.
2. **Problem**: what is going wrong, with one piece of evidence the room will believe, such as a clip of a participant stuck or a metric drop.
3. **Recommendation**: the design, shown as it would be used.
4. **Rationale**: why this over the alternatives, tied back to the goal and the evidence.
5. **Risks and open questions**: what you are unsure about and what you need.
6. **Decision requested**: the specific ask.

Naming risks yourself builds credibility, because the audience will find them anyway.

## The story is the user's, not yours

Nancy Duarte, in her book Resonate, analyses presentations as an alternation between what is and what could be, building tension between the current reality and a better future before landing on a call to action. For designers this is natural: the current experience is the what is, and your design is the what could be. Show a single user trying to do a single task. A short narrative about one person, with a name, a goal and an obstacle, is more memorable than a table of findings, and it can be backed by the numbers after.

Use real material. A thirty-second recording of a participant saying out loud that they cannot find the button does more than a slide stating that discoverability is low. Pair stories with a representative figure so the audience does not mistake one vivid anecdote for the whole picture.

## Slide craft

Edward Tufte's essay on the cognitive style of PowerPoint criticised slide templates for fragmenting reasoning into bullet fragments. Take the lesson without the extremes. Each slide should make one point, and its title should state that point as a sentence, not a topic label. Compare the title Navigation research with the title Half of testers could not find settings from the home screen. The second tells the audience what to conclude, and the body of the slide only needs to support it.

Show designs in context, on a device or inside a realistic flow, rather than as isolated frames. Walk through a task from start to finish. Animate or click through only when sequence matters.

## Delivering

- **Rehearse the opening and the ask**, which are the parts people remember. The middle can be more flexible.
- **Leave space for questions** and treat them as information about what the audience values.
- **Separate the presentation from the document.** A deck presented live needs little text; a deck that is read alone needs more. Do not try to make one artefact serve both.
- **Expect objections to be about risk.** When someone says it is too complicated, they are often worried about delivery cost or about being blamed. Respond to that concern directly.

## Common mistakes

- Opening with process and methodology instead of the problem.
- Presenting several options without a recommendation, which hands the decision back without help.
- Defending screens with taste ("it feels cleaner") instead of goals and evidence.
- Overlong decks. If you cannot state your point in two sentences, the structure is not ready.

## Applying it

Rewrite your next presentation as a single paragraph: situation, problem, recommendation, reasons and ask. Only then open the slide tool. If the paragraph is weak, the slides will not rescue it.`,
  takeaways: ["Begin with the audience and the decision you need, not with your process.", "Lead with the answer, then support it: the Pyramid Principle and situation-complication-resolution.", "Make each slide title a conclusion, not a topic label.", "Use real user evidence and one concrete story, balanced with representative data.", "State risks and the specific ask yourself."],
  terms: [["Pyramid Principle","Barbara Minto's method of stating the answer first and organising supporting reasons beneath it."],["Situation-complication-resolution","An opening pattern: shared context, the disturbing problem, then your answer."],["Action title","A slide title written as a full-sentence conclusion rather than a topic label."]],
  reflect: "Take a recent project and write its presentation as one paragraph covering situation, problem, recommendation, reasons and ask. Then rewrite three of its slide titles as action titles.",
  links: [{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"},{label:"Smashing Magazine – Articles on design communication", url:"https://www.smashingmagazine.com/"}],
  video: {label:"Search: presenting design work to stakeholders", url:"https://www.youtube.com/results?search_query=presenting+design+work+to+stakeholders"},
  quiz: [
    {q:"What does the Pyramid Principle recommend?", options:["Presenting evidence first so the audience reaches the conclusion themselves","Stating the answer first and then supporting reasons beneath it","Telling the story chronologically","Presenting several equal options"], answer:1, why:"Minto argues busy readers should receive the answer up front, with reasons and evidence arranged under it."},
    {q:"Which is the best action title for a slide?", options:["Navigation research","Findings","Half of testers could not find settings from the home screen","Usability test results overview"], answer:2, why:"An action title states the conclusion so the audience knows what to take away."},
    {q:"In the situation-complication-resolution pattern, what is the design recommendation?", options:["The situation","The complication","The resolution","The evidence"], answer:2, why:"The recommendation resolves the complication that disturbs the shared situation."},
    {q:"A stakeholder says your design is too complicated. What is often the underlying concern?", options:["They dislike the colour palette","Delivery cost or risk of being blamed","They want more slides","They want the research method changed"], answer:1, why:"Objections framed as complexity usually reflect concern about cost, risk or accountability, which you should address directly."},
    {q:"Why pair a vivid user clip with a representative data point?", options:["To avoid showing real users","To prevent one anecdote being mistaken for the whole picture","To lengthen the presentation","To avoid stating a recommendation"], answer:1, why:"Stories are persuasive but unrepresentative on their own, so a broader figure keeps the audience calibrated."},
    {q:"You present three design options and no recommendation. What is the likely result?", options:["The audience appreciates the neutrality","The decision is handed back without guidance","The decision is made faster","Risks are hidden"], answer:1, why:"Without a recommendation you push the judgment onto the audience, who are less equipped to make it."},
    {q:"What does the lesson say about naming risks in your own presentation?", options:["Avoid them to keep confidence high","It builds credibility because the audience will find them anyway","Only engineers care about them","They belong in an appendix only"], answer:1, why:"Raising risks yourself shows judgment and prevents the audience discovering them unprompted."},
    {q:"Which is the strongest opening for a stakeholder presentation?", options:["A chronological summary of your design process","The goal, the problem and one piece of convincing evidence","A tour of the design tool file","A list of methods used"], answer:1, why:"Opening with context and the problem orients the audience to the decision, instead of the process."}
  ]
}
,
{
  day: 63,
  minutes: 5,
  summary: "Critique is a skill with its own structure; done well it raises the quality of the work and the trust within the team.",
  body: `## What critique is, and what it is not

Design critique is a structured discussion in which a designer shares work and others help evaluate whether it achieves its goals. It differs from approval, where someone decides whether the work may proceed, and from brainstorming, where the aim is to generate options. Confusing these is the origin of most bad critiques. If the designer expects feedback and the room thinks it is giving a verdict, or if the room starts redesigning on the spot, the session fails regardless of the participants' goodwill.

Aaron Irizarry and Adam Connor, in their book Discussing Design, describe critique as a way of analysing how well design decisions work toward stated objectives. The key phrase is stated objectives. Critique without goals collapses into taste, and taste is not a basis for improving a product.

## Set the frame before showing anything

The presenter should open with four things:

- **Context**: who the work is for and the problem it addresses.
- **Goals**: what success looks like, in user and business terms.
- **Stage**: how finished the work is, so that people know whether to comment on layout, copy or direction.
- **What feedback is wanted**: for example, whether the hierarchy supports the main task, as opposed to anything you notice.

This focuses the discussion on the questions that matter now and prevents a polished-looking screen from being critiqued for details that will change. It also protects against the pull of the first strong opinion: when the frame is explicit, a comment about button colour at the sketch stage can be parked politely.

## Giving feedback

Good feedback is specific, tied to a goal, and descriptive instead of prescriptive.

1. **Observe**: say what you see or what happened when you tried the task. "The primary action and the cancel action have the same visual weight."
2. **Connect**: link it to the goal. "Users completing checkout need to find the primary action quickly."
3. **Question or suggest**: "What led to giving them equal emphasis?" Questions invite explanation and often reveal constraints.

Contrast this with "I don't like the layout" or "Make the button bigger". The first is unactionable, and the second jumps to a solution without the reasoning that would allow the designer to evaluate it.

Several lightweight formats help. "I like, I wish, what if" gives structure to participants who are unsure how to phrase feedback. The Critical Response Process, developed by the choreographer Liz Lerman for dance, runs in steps: statements of meaning from responders, the artist asking questions, responders asking neutral questions, and only then opinions, with the artist's permission. It is slower but it shows how strongly the order of a discussion affects its tone.

Kim Scott's formulation in Radical Candor, caring personally while challenging directly, is a useful reminder that kindness and honesty are not trade-offs. Vague praise and withheld criticism fail the designer just as harsh remarks do.

## Receiving feedback

Receiving critique is harder than giving it, because work carries identity. Practical habits:

- **Listen fully and take notes** before responding. Defending in real time closes down the information flow.
- **Ask clarifying questions** to find the underlying concern. A suggestion to make the header bigger may really be a concern that the user cannot tell where they are.
- **Separate the problem from the proposed solution.** You can accept that the problem is real while choosing a different fix.
- **Decide afterwards.** Receiving feedback does not oblige you to act on all of it. Report back on what you changed and why, which keeps participants engaged.

## Running a healthy critique

- Keep groups small and invite the right mix: someone who knows the users, someone who understands constraints, and a person from outside the project who brings fresh eyes.
- Timebox, and assign a facilitator who is not the presenter, so that someone can redirect solutioning and make sure quieter voices are heard.
- Write down the actions at the end. Without them, critique produces opinions and no change.
- Do it regularly. A team that critiques early and often treats feedback as normal, and the stakes of each session fall.

## Common mistakes

- Critiquing the designer instead of the design. Say "the label is ambiguous", not "you wrote a confusing label".
- Treating personal preference as evidence. Ask whether a comment can be checked against a goal or a user observation.
- Skipping early critique, then discovering fundamental problems when the work is expensive to change.
- Letting the most senior person speak first, which anchors everyone else.

## Applying it

At your next review, write the four framing points on the first slide, and ask participants to start each comment with an observation. Notice how the quality of the conversation changes.`,
  takeaways: ["Critique evaluates work against stated goals; it is not approval and not brainstorming.", "Frame context, goals, stage and the feedback you want before showing the work.", "Give feedback as observation, connection to a goal, then a question or suggestion.", "Separate the problem raised from the proposed solution when receiving feedback.", "Close with written actions and use a facilitator who is not the presenter."],
  terms: [["Critique","A structured discussion that evaluates how well design decisions serve stated objectives."],["Critical Response Process","Liz Lerman's stepwise feedback method that delays opinions until after meaning and neutral questions."],["Solutioning","Jumping to proposed fixes in feedback before the underlying problem is understood."]],
  reflect: "Rewrite three pieces of feedback you have received or given, such as make it pop, so they follow the observe, connect, question pattern. Note what information the new versions contain.",
  links: [{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"},{label:"Smashing Magazine – Design critique articles", url:"https://www.smashingmagazine.com/"}],
  video: {label:"Search: how to run a design critique", url:"https://www.youtube.com/results?search_query=how+to+run+a+design+critique"},
  quiz: [
    {q:"Why should a presenter state the stage of the work at the start of a critique?", options:["To avoid feedback entirely","So people comment on the right level, such as direction versus pixel details","To shorten the meeting","To justify decisions"], answer:1, why:"Stage tells the room whether to comment on direction, layout or polish, keeping the feedback relevant."},
    {q:"Which comment best follows the observe, connect, question pattern?", options:["Make the button bigger","I don't like this layout","The primary and cancel actions have equal weight; users need to find the primary quickly. What led to that choice?","This looks messy"], answer:2, why:"It states an observation, links it to a user goal and ends with a question that invites explanation."},
    {q:"What is the problem with a comment like make the button bigger?", options:["It is too polite","It jumps to a solution without the underlying problem","It is always wrong","It is about the designer"], answer:1, why:"Prescriptive comments skip the reasoning, so the designer cannot evaluate whether it is the right fix."},
    {q:"Critique differs from approval because", options:["Approval has no decision","Critique evaluates work against goals to improve it, while approval decides whether it may proceed","Critique is only for finished work","Approval requires a facilitator"], answer:1, why:"Confusing the two leads to a room delivering verdicts when the designer wants help improving the work."},
    {q:"Who developed the Critical Response Process?", options:["Kim Scott","Liz Lerman","Aaron Irizarry","Don Norman"], answer:1, why:"Choreographer Liz Lerman developed it for giving feedback on dance, and it has been adopted in design."},
    {q:"A reviewer says to make the header bigger. As the designer, what is a good response?", options:["Do it immediately","Refuse, since it is your decision","Ask what concern lies behind it, perhaps that users cannot tell where they are","Ask for it in writing"], answer:2, why:"Clarifying questions surface the underlying problem, which may have a better solution than the one proposed."},
    {q:"Why should the most senior person not speak first?", options:["They have nothing useful to say","It anchors everyone else's feedback","Seniority should be hidden","They must present"], answer:1, why:"Early senior opinions anchor the discussion and discourage dissenting views."},
    {q:"What ensures a critique produces change instead of just opinions?", options:["A longer meeting","Written actions at the end","Fewer participants only","Avoiding goals"], answer:1, why:"Recording actions converts discussion into decisions that can be followed up."}
  ]
}
);
window.DW_DAYS.push(
{
  day: 64,
  minutes: 5,
  summary: "AI systems are probabilistic and sometimes wrong, so interfaces must set expectations, support correction and fail gracefully.",
  body: `## Why AI needs its own interaction guidance

Traditional software is deterministic: the same input gives the same output, and errors are bugs. Systems built on machine learning behave differently. They produce outputs with varying confidence, they are wrong some of the time even when working as intended, and their behaviour can change as models are retrained. Interface conventions built for deterministic systems, such as a clear cause-and-effect between action and result, can mislead users when applied unchanged.

Because of this, several research groups have written guidance specifically for human-AI interaction. The most widely cited is the Guidelines for Human-AI Interaction from Saleema Amershi and colleagues at Microsoft Research, presented at the CHI conference in 2019. The team collected more than a hundred recommendations from industry and research literature, consolidated them into eighteen guidelines, and evaluated them with practitioners. Google's People + AI Research group (PAIR) published a similar People + AI Guidebook, and Apple's Human Interface Guidelines contain a section on machine learning.

## The shape of the Microsoft guidelines

The eighteen guidelines are grouped by when they matter in an interaction.

**Initially**: make clear what the system can do, and make clear how well it can do it. Users should not have to guess the system's capabilities, and they should know that it will make mistakes. Overpromising in marketing language is a design failure because it sets expectations the model cannot meet.

**During interaction**: time services based on context, show contextually relevant information, match relevant social norms, and mitigate social biases. An assistant that interrupts a driver or a meeting violates context. Language and imagery should not reinforce stereotypes.

**When wrong**: support efficient invocation, dismissal and correction, and scope services when in doubt, which means offering a modest default or asking for clarification instead of acting confidently on a weak guess. Make clear why the system did what it did.

**Over time**: remember recent interactions, learn from user behaviour, update and adapt cautiously, encourage granular feedback, convey the consequences of user actions, and provide global controls so the user can customise what is monitored and how the system behaves. Notify users about changes, because a model update that silently alters behaviour breaks the user's mental model.

## Designing for being wrong

The mindset shift is that errors are expected, so the question is what happens afterwards. Three patterns recur.

1. **Cheap correction.** If dismissing a suggestion or fixing a mistake takes one tap, a wrong prediction costs little. If it requires digging into settings, every error is expensive. Autocomplete works because ignoring a suggestion costs nothing: you keep typing.
2. **Graduated confidence.** The cost of a mistake should shape how assertively the system acts. A music recommendation can be wrong without consequence. An automated bank transfer cannot. Match the level of automation to the stakes: suggest, then ask for confirmation, then act automatically only for low-risk, reversible tasks.
3. **Recoverability.** Offer undo, preview and history, so users can try the system's output without fear.

## Mental models and expectations

Users form mental models of how a system works, and for AI systems those models are often wrong, in both directions. People may expect human-like understanding when the model is pattern matching, or they may distrust it entirely after one visible error. The first guidelines exist to calibrate expectations: show examples of what the system does well, state limits plainly, and avoid anthropomorphic framing that implies understanding or intentions the system lacks.

Feedback mechanisms matter as much. A thumbs-down button without any evidence that it changes anything teaches users that feedback is pointless. Where possible, show the effect of feedback, such as a recommendation disappearing or an acknowledgement of the preference learned.

## Control and agency

Research on mixed-initiative interfaces, notably Eric Horvitz's 1999 principles for combining automated services with direct manipulation, established concerns that remain current: weigh the cost of a wrong action against the benefit of the right one, consider the cost of interrupting the user, and allow efficient refinement of what the system proposes. People feel in control when they can steer, override and see what is happening.

## Common mistakes

- Presenting probabilistic output as certain fact.
- Making AI features undiscoverable, or conversely forcing them into every screen.
- Silently changing behaviour after model updates.
- Hiding the manual path, so that users cannot complete the task when the AI fails.
- Treating the model's accuracy as the product's usability. A highly accurate model in a clumsy interface still fails.

## Applying it

Audit one AI feature against the question of what happens when it is wrong. How many steps does correction take? Does the user know the feature's limits? Is there a manual alternative? Those three answers will predict how the feature survives contact with real users.`,
  takeaways: ["ML systems are probabilistic, so interfaces must expect and handle error.", "The Microsoft guidelines (Amershi et al., CHI 2019) organise 18 guidelines by initially, during, when wrong and over time.", "Make correction cheap and match automation level to the stakes.", "Notify users about behaviour changes and show the effect of their feedback.", "Keep a manual path and global controls so users retain agency."],
  terms: [["Mixed-initiative interaction","An approach combining automated services with direct user control, weighing costs and benefits of automated action."],["Scoping in doubt","Offering a modest default or asking for clarification when the system is unsure instead of acting confidently."],["Mental model","A user's internal understanding of how a system works and what it will do."]],
  reflect: "Pick an AI feature you use, such as autocomplete or recommendations. List what it does when wrong, how many steps correction takes, and which of the Microsoft guideline phases it handles worst.",
  links: [{label:"Microsoft Research – Guidelines for Human-AI Interaction", url:"https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/"},{label:"Google PAIR – People + AI Guidebook", url:"https://pair.withgoogle.com/guidebook/"},{label:"Apple Human Interface Guidelines", url:"https://developer.apple.com/design/human-interface-guidelines/"}],
  video: {label:"Search: guidelines for human-AI interaction Amershi", url:"https://www.youtube.com/results?search_query=guidelines+for+human-AI+interaction+Amershi"},
  quiz: [
    {q:"Who presented the Guidelines for Human-AI Interaction at CHI 2019?", options:["Eric Horvitz alone","Saleema Amershi and colleagues at Microsoft Research","Google PAIR","Don Norman"], answer:1, why:"Amershi and colleagues at Microsoft Research consolidated recommendations into 18 guidelines."},
    {q:"What does scoping services when in doubt mean?", options:["Disabling the feature","Offering a modest default or asking for clarification instead of acting confidently on a weak guess","Hiding the model's confidence","Increasing automation"], answer:1, why:"When uncertain, the system should reduce the assertiveness of its action."},
    {q:"Why does autocomplete tolerate errors well?", options:["It is always correct","Ignoring a wrong suggestion costs the user nothing","It requires confirmation","It hides suggestions"], answer:1, why:"Cheap dismissal makes wrong predictions low-cost, which is the principle of cheap correction."},
    {q:"An app silently changes how its recommendations work after a model update. Which guideline is violated?", options:["Notify users about changes","Mitigate social biases","Time services based on context","Remember recent interactions"], answer:0, why:"Silent changes break users' mental models, so changes should be communicated."},
    {q:"Which level of automation suits an irreversible, high-stakes action like a bank transfer?", options:["Act automatically","Suggest and require explicit confirmation","Hide the action","Act after a delay without notice"], answer:1, why:"Automation should be graduated by stakes; high-risk irreversible actions need confirmation."},
    {q:"What does Horvitz's 1999 work on mixed-initiative interfaces emphasise?", options:["Fully autonomous systems","Weighing costs of wrong action and interruption against benefits, and allowing refinement","Removing direct manipulation","Eliminating user feedback"], answer:1, why:"His principles combine automation with user control and consider the costs of errors and interruptions."},
    {q:"A thumbs-down button gives no sign that it changes anything. What is the likely result?", options:["Users give more precise feedback","Users learn that feedback is pointless","Model accuracy improves","Trust increases"], answer:1, why:"Without visible effect, feedback seems ineffective, so people stop providing it."},
    {q:"Why is a highly accurate model not enough for a good product?", options:["Accuracy never matters","A clumsy interface can still make errors costly and the limits unclear","Accuracy is hard to measure","Users prefer slower systems"], answer:1, why:"Usability depends on how errors, limits and control are handled, not only on model accuracy."}
  ]
}
,
{
  day: 65,
  minutes: 5,
  summary: "Conversation looks like the most natural interface, yet it removes the visible structure that makes graphical interfaces learnable.",
  body: `## The promise and the problem

Conversational interfaces, from early chatbots to voice assistants to modern language-model chat, appeal because people already know how to talk. There is no menu to learn. But the same openness is the central difficulty. A graphical interface shows what is possible through visible controls, whereas a text box shows nothing. Users must guess what the system understands, and the system must guess what the user means. Most failures in conversational design come from underestimating this gap.

## A short history worth knowing

In 1966 Joseph Weizenbaum at MIT published ELIZA, a program that imitated a Rogerian therapist by reflecting users' statements back as questions. It had no understanding, yet many people attributed understanding to it. This tendency to read intelligence into fluent language is now called the ELIZA effect, and it remains the main risk of conversational design: fluency raises expectations of competence that the system may not meet.

## Lessons from the study of conversation

The philosopher Paul Grice proposed in 1975 that conversation works because participants follow a cooperative principle, which he broke into maxims:

- **Quantity**: give as much information as needed and no more.
- **Quality**: say only what you have reason to believe is true.
- **Relation**: be relevant.
- **Manner**: be clear, brief and orderly.

These are practical design rules. A bot that answers a simple question with three paragraphs violates quantity. One that asserts a policy it is unsure about violates quality. One that answers an adjacent question violates relation. Erika Hall's book Conversational Design applies this thinking to interface work, emphasising that conversation is a collaborative activity, not an exchange of commands.

Conversation analysts such as Harvey Sacks and Emanuel Schegloff described turn-taking, repair and sequence, which explain why interactions feel natural. People repair misunderstandings constantly: "I meant the other account". A conversational interface needs repair as a first-class path.

## Core design elements

1. **Set expectations at the start.** Say what the assistant can do, and offer examples or suggested prompts. This restores some of the discoverability that graphical menus provide.
2. **Design the unhappy paths first.** The system will not understand some inputs. A good fallback names what it could not do and offers concrete alternatives, not a repeated "Sorry, I didn't get that". Escalating to a human should be easy and not hidden.
3. **Confirm in proportion to risk.** For low-stakes requests, act. For consequential ones, such as sending a payment, restate what will happen and ask for confirmation.
4. **Keep context but show it.** Remembering earlier turns reduces repetition, but users need to see what the system believes, so that they can correct it.
5. **Support recovery.** Allow users to edit a previous message, undo an action, or start over.
6. **Use structured elements when they are better.** Buttons, cards and lists inside a chat are often faster than free text for choices, dates or comparisons. Conversation is not a virtue in itself, and the best designs mix modes.

## Voice and personality

A conversational interface has a persona whether or not you design one. Tone words, apologies, humour and formality all shape trust. Decide on a voice that fits the brand and the context: a banking assistant and a game companion should not sound alike. Avoid false humanity. Presenting a bot as a person, or letting it claim feelings, misleads users and damages trust when discovered. Disclose that it is automated.

## Common mistakes

- Using chat for tasks that are quicker with a form or a menu, such as selecting a date or filtering a long list.
- Dead ends with no route to a human or an alternative.
- Long, uninterrupted walls of text, which ignore how reading works on small screens.
- Not handling multiple intents in a single message.
- Forgetting accessibility: chat widgets must work with screen readers and keyboard, and must announce new messages appropriately.
- Measuring only containment, the proportion of conversations not escalated. A bot that frustrates users into giving up looks successful by this measure.

## Applying it

Choose a task your product supports and write the conversation as a script, including three ways it can go wrong. Then ask whether a form would do the job better. If the conversation is better, check that each misunderstanding has a repair move. If a form is better, you have saved the user effort, which is the real goal.`,
  takeaways: ["Text boxes hide what is possible, so state capabilities and offer example prompts.", "Grice's maxims of quantity, quality, relation and manner are practical rules for system replies.", "Design repair and fallback paths first, with an easy route to a human.", "Mix structured elements such as buttons with free text where they are faster.", "Do not disguise a bot as a person, and measure success beyond containment."],
  terms: [["ELIZA effect","The tendency to attribute understanding to a system because its language is fluent."],["Cooperative principle","Grice's idea that conversation relies on participants being informative, truthful, relevant and clear."],["Repair","The moves participants use to correct a misunderstanding in conversation."],["Containment","The proportion of conversations a bot completes without escalating to a human."]],
  reflect: "Script a six-turn conversation for a task in your product, then add three misunderstandings with repair moves. Decide which steps would be better as buttons.",
  links: [{label:"Nielsen Norman Group – Articles hub (chatbots and conversational UX)", url:"https://www.nngroup.com/articles/"},{label:"Interaction Design Foundation – Chatbots", url:"https://www.interaction-design.org/literature/topics/chatbots"}],
  video: {label:"Search: conversational UX design principles", url:"https://www.youtube.com/results?search_query=conversational+UX+design+principles"},
  quiz: [
    {q:"What is the ELIZA effect?", options:["A bot's speed advantage","Attributing understanding to a system because its language is fluent","A voice recognition error","A type of chatbot persona"], answer:1, why:"Weizenbaum's ELIZA showed people read intelligence into fluent language, raising expectations."},
    {q:"A bot answers a yes/no question with three paragraphs. Which Gricean maxim is violated?", options:["Quality","Relation","Quantity","Manner only"], answer:2, why:"Quantity asks for as much information as needed and no more."},
    {q:"Which is the best fallback for an unrecognised input?", options:["Repeating Sorry, I didn't get that","Naming what it could not do and offering concrete alternatives","Closing the chat","Guessing silently"], answer:1, why:"Specific alternatives help users recover, whereas repeated generic apologies create loops."},
    {q:"Why offer suggested prompts at the start of a chat?", options:["To restore some discoverability a text box lacks","To shorten replies","To hide limitations","To avoid personas"], answer:0, why:"A bare text box shows nothing, so examples tell users what is possible."},
    {q:"Why is containment a misleading success metric on its own?", options:["It cannot be measured","Frustrated users who give up still count as contained","It measures speed","It ignores escalation entirely"], answer:1, why:"Users abandoning a failing bot look like successes unless satisfaction and task completion are also measured."},
    {q:"Which task is likely better with a form or picker than with chat?", options:["Choosing a date from a calendar","Asking an open question","Clarifying a misunderstanding","Describing a problem"], answer:0, why:"Structured controls are often faster and less error-prone for dates, choices and filters."},
    {q:"What should a conversational interface do before sending a payment on request?", options:["Act immediately","Restate what will happen and ask for confirmation","Ask the user to rephrase","Hide the amount"], answer:1, why:"Confirmation should be proportional to risk, and a payment is consequential."},
    {q:"What does the lesson say about presenting a bot as a human?", options:["It builds trust","It misleads users and damages trust when discovered","It is required","It improves accuracy"], answer:1, why:"Disclosure that the system is automated protects trust."}
  ]
}
,
{
  day: 66,
  minutes: 6,
  summary: "The goal of AI design is calibrated trust, where reliance matches the system's actual reliability, and explanation is one tool for reaching it.",
  body: `## Trust is not the same as more trust

It is tempting to treat user trust in an AI system as something to maximise. The research literature says otherwise. In their 2004 paper Trust in Automation: Designing for Appropriate Reliance, John Lee and Katrina See argued that the goal is appropriate reliance, in which a person's trust matches the automation's real capability. Too little trust leads to disuse: people ignore a system that would help them. Too much leads to misuse, or overreliance, where people accept output uncritically. Both are design problems, and both can occur with the same product depending on the user and the task.

## Automation bias and complacency

Raja Parasuraman and Dietrich Manzey reviewed decades of evidence in a 2010 paper on complacency and bias in human use of automation. They describe automation bias as the tendency to over-rely on automated cues, which produces omission errors (failing to notice something the system missed) and commission errors (following a wrong recommendation). The effect appears in expert users and in domains such as aviation and medicine. Telling users to be careful does not reliably fix it. Design has to help.

Interface decisions that influence reliance include:

- **Presentation of confidence.** Displaying uncertainty, when it is meaningful and understandable, helps users decide when to double-check. Fabricated precision, such as a confidence figure that is not well calibrated, does the opposite.
- **Friction in the right places.** Asking users to review the evidence before accepting a high-stakes recommendation reduces blind acceptance.
- **Evidence nearby.** Showing the sources or inputs behind an output makes verification cheap, and cheap verification gets used.
- **Visible limits.** State what the system does not know or cannot do.

## What explanation is for

Explainable AI aims to make a model's behaviour understandable. Technical methods such as LIME, introduced by Marco Ribeiro, Sameer Singh and Carlos Guestrin in 2016, approximate a complex model locally with a simple one to show which features influenced a prediction. These tools are valuable to developers, but a feature-importance chart is rarely what an end user needs.

Tim Miller's 2019 review, Explanation in Artificial Intelligence: Insights from the Social Sciences, drew on philosophy and psychology to argue that human explanations are contrastive (why this and not that), selective (a few key causes, not the full chain), and social (a conversation tailored to the listener). For designers, this suggests explanations like "recommended because you watched X, and unlike Y it is shorter" over a dump of model internals.

Match the explanation to the user's goal:

1. **Understanding why**: a short reason in the user's own terms.
2. **Deciding whether to rely**: confidence, sources, known failure cases.
3. **Changing the outcome**: what would need to differ, such as which input to alter. This is sometimes called a counterfactual explanation.
4. **Contesting a decision**: a route to a human and a way to correct data.

## Documentation and transparency beyond the screen

Transparency also operates at the level of the whole system. Margaret Mitchell and colleagues proposed model cards in 2019, short documents that describe a model's intended use, evaluation across groups and limitations. Timnit Gebru and colleagues proposed datasheets for datasets with a similar purpose. Designers rarely write these alone, but they can ask for them and translate their findings into user-facing disclosures, for instance when a system performs worse for certain accents or languages.

## Risks to watch

- **Explanations that persuade without informing.** Experimental work on explainable AI has found that explanations can increase trust even when the underlying output is wrong, because a plausible story feels convincing. Test whether explanations help people catch errors, not only whether people like them.
- **Transparency overload.** Too much information trains users to ignore it, like cookie banners.
- **Anthropomorphic cues.** Warm, confident language increases perceived competence regardless of accuracy.
- **Unequal performance.** If accuracy differs across groups, an average figure conceals harm.

## Common mistakes

- Equating a high satisfaction score with calibrated trust.
- Showing a percentage with no explanation of what it means.
- Offering explanations only after an error, instead of when the user makes a decision.
- Providing no route to challenge an automated decision that affects someone materially.

## Applying it

Take an AI output in a product and design three versions: a bare result, a result with a short contrastive reason, and a result with sources and a confidence indication. Test which version best helps people catch a deliberately planted error. The aim is catching errors, not liking the explanation.`,
  takeaways: ["The target is calibrated trust, not maximal trust: both disuse and overreliance cost users.", "Automation bias causes omission and commission errors even in experts.", "Human explanations are contrastive, selective and social (Miller, 2019).", "Make verification cheap by showing sources, confidence and limits.", "Evaluate explanations by whether they help people catch errors."],
  terms: [["Calibrated trust","Reliance on a system that matches its actual reliability."],["Automation bias","Over-reliance on automated cues, leading to omission and commission errors."],["Counterfactual explanation","An explanation of what would have to change for a different outcome."],["Model card","A short document describing a model's intended use, evaluation and limitations."]],
  reflect: "Design a bare result, a contrastive-reason version and a sources-plus-confidence version of one AI output. Write how you would test which best helps people spot a planted error.",
  links: [{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"},{label:"Google PAIR – People + AI Guidebook", url:"https://pair.withgoogle.com/guidebook/"}],
  video: {label:"Search: explainable AI user trust calibration", url:"https://www.youtube.com/results?search_query=explainable+AI+user+trust+calibration"},
  quiz: [
    {q:"According to Lee and See (2004), what is the goal of designing for trust in automation?", options:["Maximum trust","Appropriate reliance matching the system's capability","Zero reliance","Trust that never changes"], answer:1, why:"Both disuse and misuse are failures, so trust should be calibrated to actual reliability."},
    {q:"What is a commission error in the automation bias literature?", options:["Failing to notice what the system missed","Following a wrong automated recommendation","Refusing to use the system","Delaying a decision"], answer:1, why:"Commission errors occur when users act on incorrect automated advice; omission errors involve missed events."},
    {q:"According to Miller (2019), human explanations tend to be", options:["Exhaustive and technical","Contrastive, selective and social","Always visual","Probabilistic only"], answer:1, why:"People ask why this and not that, want a few key causes, and expect explanations tailored to them."},
    {q:"A counterfactual explanation tells the user", options:["How the model was trained","What would need to change for a different outcome","Which developer built it","The model's accuracy overall"], answer:1, why:"It describes the changes in input that would lead to a different result."},
    {q:"Why can explanations be risky?", options:["They are always inaccurate","They can raise trust even when the output is wrong","They slow down models","They are illegal"], answer:1, why:"A plausible story can be persuasive regardless of correctness, so test whether explanations help catch errors."},
    {q:"What does a model card document?", options:["Interface colours","Intended use, evaluation across groups and limitations of a model","Billing details","User personas"], answer:1, why:"Mitchell et al. proposed them to communicate how and where a model should be used."},
    {q:"Which design choice most directly supports cheap verification?", options:["Showing sources next to the output","Hiding confidence","Using friendlier language","Removing the manual path"], answer:0, why:"When evidence is nearby, checking an output takes little effort, so users actually do it."},
    {q:"A product reports an average accuracy of 95 percent but performs much worse for one language group. What is the concern?", options:["The average conceals unequal harm","Averages are always preferred","Accuracy does not matter","Language is irrelevant"], answer:0, why:"Aggregate metrics can hide unequal performance, so evaluate across groups and disclose limits."}
  ]
}
,
{
  day: 67,
  minutes: 6,
  summary: "Generative interfaces shift the user's job from operating controls to specifying intent and judging output, which demands new patterns.",
  body: `## A different kind of interface

Traditional interfaces ask users to issue commands step by step: choose a tool, set a parameter, apply it. Generative AI interfaces invert this. The user describes a desired outcome, and the system produces it, often in seconds. Jakob Nielsen has described this as intent-based outcome specification, contrasting it with the command-based interaction that has dominated since the early days of computing. The user's effort moves from execution to expressing what they want and evaluating what comes back.

This shift brings strengths and new problems. Output is open-ended, varies between attempts, and can be fluent but wrong. The designer's job is to help people form good requests, steer results, and verify them.

## The blank canvas problem

An empty prompt box places the whole burden of articulation on the user. People often do not know what the system can do, or how to phrase it. Common responses include:

- **Starter suggestions and examples** that show range and teach phrasing.
- **Templates and presets** for frequent tasks, with editable slots.
- **Structured inputs** such as sliders, style pickers or reference-image uploads alongside text, because words are a poor medium for visual or numeric parameters.
- **Progressive disclosure of advanced options**, so beginners are not overwhelmed and experts can still reach controls.

## Steering and iteration

First outputs rarely match intent exactly, so the quality of the interaction depends on how easily people can refine. Patterns that work:

1. **Variations.** Present several candidates so the user chooses, which is easier than describing precisely what is wrong.
2. **Regenerate and branch.** Allow retries while preserving earlier results, so exploration is not destructive.
3. **Direct editing of the output.** Let users select a region or passage and modify only that part, for example rewriting one paragraph or altering one area of an image, instead of regenerating everything.
4. **Parameter controls.** Offer handles for tone, length, style or strength that persist across iterations.
5. **History and undo.** Treat each generation as a state the user can return to.

The principle is to let users shift between specifying and manipulating. Pure prompting is slow for fine adjustments, and pure manipulation cannot create from nothing. The best tools combine them.

## Latency and streaming

Generation takes time. Streaming text token by token gives early feedback and lets users start reading, which reduces perceived wait. For longer jobs, show progress, allow cancellation, and let users continue working. Avoid spinners with no information on a task that may take a minute.

## Provenance, verification and honesty

Because generated content can contain fabricated details, interfaces should help verification:

- **Citations and sources** attached to claims, with links the user can open.
- **Marking AI-generated content** clearly, in a way that survives copying where possible.
- **Signalling uncertainty** and limits, rather than presenting every output with equal authority.
- **Review before action.** If the system will send, publish, purchase or delete, show a preview and require confirmation.

Be careful about false precision in citations: a citation interface that looks authoritative but links to sources that do not support the claim is worse than no citation. Test that links actually match.

## Pattern risks

- **Output volume overwhelms evaluation.** Generating twenty variations can burden the user with comparison. Keep sets small and meaningful.
- **Homogenisation.** Defaults shape results, and many users accepting defaults can produce sameness. Offer ways to steer style.
- **Skill atrophy and deskilling.** In professional tools, consider whether the interface helps users understand what was produced, not merely accept it.
- **Safety and misuse.** Interfaces should include reporting, content controls and clear policies, designed as part of the flow and not added after launch.
- **Accessibility.** Streaming text, dynamic updates and chat transcripts need announcements and logical focus management for screen reader users.

## Common mistakes

- Making chat the only way to do everything.
- Hiding what the system did to the input, such as silently rewriting a prompt.
- Giving no way to compare or restore previous results.
- Treating all outputs with the same visual authority regardless of risk.
- Launching without a plan for feedback, reporting and monitoring.

## Applying it

Choose a generative feature and sketch the full loop: how a first-time user starts, how they refine, how they verify, and how they recover from a bad result. Then identify one place where a direct control, such as a slider or selection, would be faster than another prompt.`,
  takeaways: ["Generative UIs shift effort from executing commands to specifying intent and judging output.", "Beat the blank canvas with suggestions, templates and structured inputs.", "Support iteration with variations, branching, partial edits, parameters and history.", "Help verification through citations, labels, previews and visible uncertainty.", "Combine prompting with direct manipulation instead of relying on chat alone."],
  terms: [["Intent-based outcome specification","Interaction in which the user states the desired result and the system determines how to produce it."],["Blank canvas problem","The difficulty users face when an empty prompt gives no clue what to ask."],["Provenance","Information about where content or a claim originated and how it was produced."]],
  reflect: "Sketch the loop for a generative feature: start, refine, verify, recover. Mark one step where a slider, selection or preset would beat another prompt.",
  links: [{label:"Nielsen Norman Group – Articles hub (AI and generative UX)", url:"https://www.nngroup.com/articles/"},{label:"Google PAIR – People + AI Guidebook", url:"https://pair.withgoogle.com/guidebook/"}],
  video: {label:"Search: generative AI UX design patterns", url:"https://www.youtube.com/results?search_query=generative+AI+UX+design+patterns"},
  quiz: [
    {q:"What does intent-based outcome specification mean?", options:["Users issue step-by-step commands","Users state the desired result and the system works out how","The system hides outputs","Users write code"], answer:1, why:"Nielsen contrasts it with command-based interaction; users describe the outcome."},
    {q:"Which pattern best addresses the blank canvas problem?", options:["Removing the prompt box","Starter suggestions and examples","Longer loading screens","Hiding capabilities"], answer:1, why:"Examples show range and teach phrasing, easing the burden of articulation."},
    {q:"Why offer variations in a generative tool?", options:["Choosing among candidates is easier than describing what is wrong","They reduce server load","They avoid citations","They eliminate iteration"], answer:0, why:"Recognition is easier than description, so variations speed steering."},
    {q:"A user wants to change only one paragraph of a generated document. Which pattern supports this?", options:["Regenerate everything","Direct editing of a selected region","Clearing the history","Starting a new chat"], answer:1, why:"Partial editing avoids discarding good output and speeds fine adjustment."},
    {q:"What is the benefit of streaming generated text?", options:["It makes output more accurate","It gives early feedback and reduces perceived wait","It removes the need for undo","It hides latency entirely"], answer:1, why:"Users can begin reading and see progress while generation continues."},
    {q:"What is the risk of a citation interface that links to sources that do not support the claim?", options:["It is harmless","It looks authoritative yet misleads, and is worse than no citation","It improves trust accurately","It speeds verification"], answer:1, why:"Misleading authority discourages checking, so links must be tested for relevance."},
    {q:"Before an AI agent sends an email on the user's behalf, the interface should", options:["Send silently","Show a preview and require confirmation","Hide the content","Ask the user to retype it"], answer:1, why:"Actions with external consequences need review before execution."},
    {q:"Why combine prompting with direct manipulation?", options:["Prompting is always faster","Prompting is slow for fine adjustments and manipulation cannot create from nothing","Manipulation is disallowed","It removes history"], answer:1, why:"Each mode has strengths, so the best tools let users shift between them."}
  ]
}
,
{
  day: 68,
  minutes: 6,
  summary: "Voice and multimodal systems remove the screen's affordances, so the design burden moves to language, timing, feedback and graceful fallbacks.",
  body: `## Why voice is hard to design

A voice interface has no visible menu, no persistent state and no easy way to scan. Speech is linear and transient: a listener cannot skim ahead or look back, and working memory limits how much can be held from a spoken list. Meanwhile the user must produce an utterance without knowing what the system accepts. This reverses the strengths of graphical interfaces, where options remain visible and recognition replaces recall.

Voice also has real strengths: hands-free and eyes-free operation, speed for simple commands, and access for people who cannot use a screen or keyboard easily. The design task is to use voice where those strengths apply and to avoid it where they do not. Setting a timer by voice is excellent. Comparing five product listings by voice is poor.

## Principles for voice interaction

**Keep prompts short, and put the key information last.** Because listeners process audio in order and the most recent words are best remembered, end a prompt with the question or option. "You have two appointments tomorrow. Would you like to hear them?" is better than the reverse.

**Limit options.** Listing more than two or three choices strains memory. Offer the common ones and allow the user to ask for more.

**Make capabilities discoverable.** Introduce what the system can do early, and offer a hint when users stall. Without cues, people try phrases the system cannot handle and conclude that it is broken.

**Use the cooperative principles of conversation.** Paul Grice's maxims of quantity, relation and manner apply directly. Spoken replies should be shorter than written ones. Handle context and follow-up questions, so that "and the day after?" works after a weather query.

**Design confirmation and feedback.** Without a screen, the user needs explicit signals that the system heard them, is processing, and has completed an action. Short sounds, sometimes called earcons, and brief confirmations serve this role. Confirm implicitly for low-risk actions by echoing the result ("Playing jazz") and explicitly for risky ones ("Send 200 pounds to Sam. Confirm?").

**Plan for recognition errors.** Speech recognition errs with accents, noise, names and homophones. Offer a re-prompt that changes strategy, such as asking a narrower question, after a first failure, and avoid infinite loops. After two failures, offer another route, such as a screen or a human.

## Multimodal interaction

Multimodal systems combine inputs and outputs, such as speech, touch, gesture, gaze and visual display. The idea has a long history. Richard Bolt's 1980 Put-That-There demonstration at MIT combined spoken commands with pointing, so that a user could say "put that there" while indicating an object and a location. Sharon Oviatt's research on multimodal interfaces found that people often prefer to split tasks across modes, and that combining modes can reduce errors by letting one mode compensate for the weaknesses of another, such as correcting a misrecognised word by touch.

Good multimodal design allocates each type of information to the mode that suits it:

1. **Voice** for commands, quick requests and hands-busy situations.
2. **Screen** for comparison, long lists, detailed information, precision and privacy.
3. **Touch or gesture** for direct manipulation and selection among visible items.

Modes should be complementary and consistent: what the user can do by voice they should be able to do by touch, and the screen should reflect what the voice assistant is doing, since divergence creates confusion. A smart display showing the recipe as the assistant reads steps is stronger than either alone.

## Context, privacy and social factors

People speak differently in a car, a kitchen and an open office. Spoken output may be overheard, so sensitive information such as health or balance details should be shown on a screen or require confirmation. Always-listening devices raise privacy concerns: show clearly when the device is listening, give simple controls to mute it, and be open about what is stored.

## Accessibility and inclusion

Voice can be transformative for people with motor or visual impairments, but it can exclude others. People with speech differences, stammering or accents underrepresented in training data may be misrecognised more often. Offer alternatives to voice for every task, and test with a diverse range of speakers. Provide captions or transcripts for audio output, which also helps deaf and hard-of-hearing users.

## Common mistakes

- Porting a graphical flow to voice, producing long menus read aloud.
- Silence after a command, leaving users unsure whether it worked.
- Rigid phrasing: demanding exact commands rather than accepting natural variation.
- Treating voice as the only modality when a screen is available.
- Ignoring privacy cues and shared environments.

## Applying it

Take a screen-based task, such as ordering coffee, and write it as a voice dialogue. Count the turns, mark where a screen would be faster, and decide which parts should be handed off to touch.`,
  takeaways: ["Speech is linear and transient, so keep prompts short and put the question last.", "Limit spoken options and make capabilities discoverable.", "Provide clear feedback and confirmation proportional to risk.", "Allocate information to the modality that suits it: voice for commands, screens for comparison and privacy.", "Offer non-voice alternatives and test with diverse speakers."],
  terms: [["Earcon","A short non-speech sound used to signal system status or events."],["Multimodal interaction","Interaction that combines several input or output channels such as speech, touch, gesture and visuals."],["Implicit confirmation","Confirming an action by echoing the result in the response instead of asking a separate question."]],
  reflect: "Write a voice dialogue for a task like ordering coffee. Count the turns, mark where a screen or touch would be faster, and decide what the system says when recognition fails twice.",
  links: [{label:"Nielsen Norman Group – Articles hub (voice interaction)", url:"https://www.nngroup.com/articles/"},{label:"Apple Human Interface Guidelines", url:"https://developer.apple.com/design/human-interface-guidelines/"}],
  video: {label:"Search: voice user interface design principles", url:"https://www.youtube.com/results?search_query=voice+user+interface+design+principles"},
  quiz: [
    {q:"Why should a spoken prompt put the question or options at the end?", options:["Listeners remember the most recent words best","It sounds more polite","It shortens the prompt","Speech recognition works better"], answer:0, why:"Audio is processed in order, and the latest words are easiest to recall."},
    {q:"Which task is best suited to voice?", options:["Comparing five product listings","Setting a timer while cooking","Reviewing a long table","Editing a spreadsheet"], answer:1, why:"Voice excels at short, hands-busy commands, not at comparison of many items."},
    {q:"What was demonstrated in Richard Bolt's 1980 Put-That-There system?", options:["Voice-only dictation","Combining speech with pointing to specify objects and locations","Gesture recognition without speech","Text chatbots"], answer:1, why:"It combined spoken commands with pointing, an early multimodal interface."},
    {q:"What does implicit confirmation look like?", options:["Asking are you sure","Echoing the result, such as Playing jazz","Staying silent","Repeating the whole menu"], answer:1, why:"Echoing the action confirms it without an extra turn, suitable for low-risk requests."},
    {q:"After two consecutive recognition failures, what should a voice system do?", options:["Repeat the same prompt","Offer another route such as a screen or a human","End the session silently","Increase the volume"], answer:1, why:"Changing strategy avoids loops that frustrate users."},
    {q:"Why should sensitive information such as a balance often appear on a screen instead of being spoken?", options:["Screens are faster","Spoken output may be overheard","Speech is inaccurate","Voice cannot say numbers"], answer:1, why:"Shared environments make spoken output a privacy risk."},
    {q:"What did Sharon Oviatt's research suggest about multimodal interfaces?", options:["Modes should never be combined","Combining modes can reduce errors because one compensates for another","Voice is always superior","Touch is unreliable"], answer:1, why:"Multimodal input lets users recover from errors in one mode using another."},
    {q:"Which design is most consistent with good multimodal practice?", options:["Features available only by voice","The screen reflects what the voice assistant is doing and tasks can be done by touch as well","Different content on each mode with no overlap","Voice only when a screen exists"], answer:1, why:"Consistency across modes prevents confusion and ensures accessibility."}
  ]
}
);
window.DW_DAYS.push(
{
  day: 69,
  minutes: 6,
  summary: "Spatial computing places interfaces in the user's body and environment, so ergonomics, comfort and presence become design constraints.",
  body: `## From screens to space

Augmented reality (AR) overlays digital content on the physical world, virtual reality (VR) replaces the world with a synthetic one, and mixed reality describes the range between. Paul Milgram and Fumio Kishino framed this in 1994 as the reality-virtuality continuum, running from the real environment at one end to a fully virtual environment at the other, with augmented reality and augmented virtuality in between. Current headsets, including Apple's Vision Pro and Meta's Quest line, blur these categories by combining passthrough video with virtual content, which is why the broader term spatial computing is widely used.

The design shift is large. A flat screen is a bounded rectangle viewed from outside. A spatial interface surrounds the user, who moves through it, so the body, not just the eyes and thumb, is part of the interaction.

## Presence and its fragility

Presence is the feeling of being in the virtual environment. Mel Slater and others have studied it extensively and distinguish place illusion, the sense of being somewhere, from plausibility illusion, the sense that events are really happening. Presence is supported by head tracking that responds correctly, consistent physics and believable responses to the user's actions. It is easily broken by lag, tracking glitches or objects that behave inconsistently, which is why technical performance is an experience issue, not just an engineering one.

## Comfort is not optional

Motion sickness in VR is usually explained by sensory conflict: the visual system reports movement while the vestibular system, which senses actual motion, reports that the body is still. High latency between head movement and the displayed update worsens the effect. Design practices that reduce discomfort include:

- **Avoid artificial camera movement** that the user does not control, such as sudden acceleration or rotation.
- **Prefer teleportation or short fades for travel**, or if continuous movement is used, offer comfort options such as a narrowed field of view during motion.
- **Keep a stable reference frame**, like a cockpit or visible ground, to anchor perception.
- **Maintain frame rate and responsiveness**, and fall back to simpler visuals rather than dropping frames.
- **Provide breaks and let users stop easily**, and never trap them in an experience.

Individual tolerance varies widely, so comfort settings should be adjustable and discoverable.

## Ergonomics of the body

Placing interfaces in space introduces physical effort. Holding arms up to interact in mid-air is tiring, an effect often called gorilla arm, first associated with early vertical touchscreens. Neck strain follows from interfaces placed too high, low or far to the side. Practical guidance:

1. **Place primary content in front of the user, slightly below eye level**, within a comfortable viewing cone that avoids constant head turning.
2. **Respect distance.** Content too close causes eye strain and too far makes text hard to read. Platform guidelines give recommended ranges, and you should follow them for the specific device.
3. **Support low-effort input.** Gaze-and-pinch systems, in which the user looks at a target and makes a small hand gesture, allow interaction with hands resting in the lap, reducing fatigue.
4. **Make targets generous.** Gaze and hand tracking are less precise than a mouse, so interactive elements need larger sizes and spacing than on a flat screen, as Fitts's law would predict for noisier pointing.
5. **Allow seated and standing use**, and different body sizes and abilities.

## Designing for the environment

In AR and passthrough experiences, the real world is part of the interface. Lighting changes legibility, clutter affects tracking, and other people appear in the scene. Consider:

- **Anchoring content to surfaces and objects** so that it behaves predictably as the user moves.
- **Legibility over variable backgrounds**: use sufficient contrast, or panels that provide a consistent backdrop.
- **Depth and occlusion**: virtual objects hidden correctly behind real ones feel believable, and errors are jarring.
- **Safety**: avoid obscuring hazards, and warn before immersive modes that hide the surroundings.
- **Social context**: bystanders may be recorded, so signal recording status.

## Interaction patterns

Familiar interface elements are being adapted, not discarded. Windows become floating panels, buttons gain hover and press feedback through light, sound and slight depth movement, and text must be large and carefully weighted for legibility. Use spatial audio as feedback and orientation, since sound that comes from the correct direction is a powerful cue. Provide persistent controls that the user can always find, such as a menu attached to the wrist or the periphery, and make exit easy.

Do not use the third dimension for its own sake. If a task is clearer in two dimensions, such as filling in a form, use a flat panel. Spatial design pays off where space carries meaning: visualising a building, rehearsing a procedure, comparing a product at scale, or collaborating around shared objects.

## Accessibility

Spatial interfaces assume vision, hand use, balance and mobility that not all users have. Provide alternatives such as voice, eye-only or controller-based input, adjustable text size and contrast, subtitles for audio, one-handed modes, and seated play. Test with people who have diverse bodies and abilities, because assumptions embedded in early designs are expensive to retrofit.

## Applying it

Sketch an AR or VR task from the side view, drawing where the user's head, eyes, hands and content sit. Check whether anything demands a raised arm or sustained neck angle, and revise.`,
  takeaways: ["Milgram and Kishino's continuum places AR and VR on a range between real and virtual.", "Presence depends on responsive tracking and consistency, and is easily broken by lag.", "Comfort problems like motion sickness arise from sensory conflict and latency; give users control.", "Design for the body: avoid arm fatigue, use gaze-and-pinch, and make targets generous.", "Use 3D only where space carries meaning, and provide accessible alternatives."],
  terms: [["Reality-virtuality continuum","Milgram and Kishino's 1994 range from fully real to fully virtual environments."],["Presence","The subjective sense of being in a virtual environment."],["Sensory conflict","A mismatch between visual and vestibular cues thought to cause VR motion sickness."],["Gorilla arm","Fatigue from holding the arms raised for sustained mid-air or vertical interaction."]],
  reflect: "Draw a side view of a user in an AR task with head, eyes, arms and content positions. Mark any pose held for more than a few seconds and redesign it to reduce effort.",
  links: [{label:"Apple Human Interface Guidelines – visionOS", url:"https://developer.apple.com/design/human-interface-guidelines/"},{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"}],
  video: {label:"Search: designing for VR and AR comfort and ergonomics", url:"https://www.youtube.com/results?search_query=designing+for+VR+and+AR+comfort+and+ergonomics"},
  quiz: [
    {q:"What did Milgram and Kishino propose in 1994?", options:["The gorilla arm effect","The reality-virtuality continuum","The Fitts's law formula","Presence theory"], answer:1, why:"They described a range from real to virtual environments, with AR and augmented virtuality between."},
    {q:"What is the commonly cited cause of VR motion sickness?", options:["Poor audio","Sensory conflict between visual and vestibular cues","Screen brightness only","Hand tracking"], answer:1, why:"Visual motion without matching physical motion produces conflict, worsened by latency."},
    {q:"Which travel technique is generally more comfortable?", options:["Sudden acceleration","Teleportation or short fades","Automatic camera rotation","Shaking the view"], answer:1, why:"Avoiding uncontrolled continuous motion reduces sensory conflict."},
    {q:"Where should primary content generally be placed?", options:["Far to the side","Directly overhead","In front, slightly below eye level","Behind the user"], answer:2, why:"A comfortable viewing cone in front avoids neck strain and constant head turning."},
    {q:"Why do gaze-and-pinch systems reduce fatigue?", options:["They use voice","Hands can rest while a small gesture confirms a gaze target","They avoid tracking","They hide interface elements"], answer:1, why:"Small gestures with resting hands avoid sustained raised-arm interaction."},
    {q:"Why should targets in spatial interfaces be larger than on a flat screen?", options:["Gaze and hand tracking are less precise","Screens are smaller","Users have larger hands","Spatial audio requires it"], answer:0, why:"Noisier pointing needs bigger, better-spaced targets, as Fitts's law predicts."},
    {q:"In which case is a 3D spatial presentation most justified?", options:["Filling in a form","Reading a long document","Visualising a building at scale","Reviewing a list"], answer:2, why:"Spatial design pays off when space itself carries meaning."},
    {q:"What breaks the sense of presence most readily?", options:["Responsive tracking","Lag, tracking glitches or inconsistent object behaviour","Spatial audio","Comfort settings"], answer:1, why:"Presence relies on consistent, timely responses to the user's actions."}
  ]
}
,
{
  day: 70,
  minutes: 6,
  summary: "Personalisation depends on data about people, so designers need a principled view of privacy, consent and the line between helpful and intrusive.",
  body: `## The bargain behind personalisation

Personalised experiences, such as recommendations, tailored feeds and adaptive interfaces, work by collecting and analysing data about behaviour. The benefits are real: relevant results, saved effort and a product that fits its user. The costs are also real: data can be misused, breached or inferred in ways people never expected, and tailoring can narrow what people see. Designers shape these trade-offs through what the interface asks for, how it explains it and what control it offers.

## What privacy actually is

Privacy is often reduced to secrecy, but scholars describe it more richly. Helen Nissenbaum's theory of contextual integrity holds that information flows carry norms tied to the context in which they occur. Medical details shared with a doctor are appropriate in that setting and a violation if passed to an employer. Under this view the question is not whether data is public or private but whether a particular flow matches the expectations of the context in which it was shared. This explains why users can feel violated by uses of data that are technically permitted.

Daniel Solove's taxonomy of privacy identifies harms in four broad areas: information collection, processing, dissemination and invasion. It reminds designers that harm can arise from aggregation and inference as well as from leaks, for example when scattered purchases reveal a pregnancy or a health condition.

## Principles that guide design

Ann Cavoukian's Privacy by Design framework asks that privacy be built into systems from the start, proactive rather than reactive, and set as the default. Many data protection regimes, including the European Union's General Data Protection Regulation, embody related ideas:

1. **Data minimisation**: collect only what is needed for a stated purpose.
2. **Purpose limitation**: use data only for the purpose given.
3. **Transparency**: explain collection and use in plain language.
4. **Control**: let people access, correct, export and delete their data.
5. **Privacy by default**: the most protective settings apply until the user changes them.

For designers, minimisation is the most practical lever. Each field you ask for and each signal you track should have a reason. Ask: what decision does this data enable, and could we do it with less?

## Consent that means something

A long modal asking users to accept everything is not meaningful consent. Users face consent fatigue and click through. Better practice includes:

- **Just-in-time requests** that explain the benefit at the moment of need, such as asking for location when the user opens a map feature.
- **Granular choices** with a clear default of the least data, and equal prominence for accepting and declining.
- **Plain language** describing what will happen, not legal phrasing.
- **Easy reversal**: withdrawing consent should be as easy as giving it.

Harry Brignull coined the term dark patterns for interface tricks that push people to act against their interests, and runs the site Deceptive Design cataloguing them. In privacy, examples include a bright accept button next to a faint decline link, pre-ticked boxes, and confusing wording where a double negative makes opting out hard. Regulators in several jurisdictions now treat such designs as invalid consent, so ethics and compliance point the same way.

## Personalisation without overreach

Several tensions need deliberate handling:

- **Creepiness.** People accept some inferences and reject others. A recommendation that reveals knowledge the user did not knowingly share feels intrusive. Test reactions, and show why something is recommended.
- **Filter bubbles.** Eli Pariser popularised the concept in 2011 to describe how personalisation may isolate people from differing information. Evidence on its size varies by context, but design can mitigate it by providing diverse options and allowing the user to adjust or reset the profile.
- **Sensitive inferences.** Avoid inferring protected or sensitive attributes such as health, sexuality or financial distress for targeting, and consider the consequences when a profile is wrong.
- **Control and visibility.** Give people a way to see what the system believes about them and change it, such as editable interest categories.
- **Vulnerable users.** Children and people in crisis deserve higher protection.

## Privacy in the interface itself

Beyond data policy, the interface can protect people in daily use: masking sensitive values by default, warning before a screen is shared or a notification reveals content on a lock screen, and showing clearly what is visible to whom when sharing. Make privacy settings findable and understandable, and test them like any other feature.

## Common mistakes

- Treating a legal notice as sufficient communication.
- Collecting data speculatively, just in case it is useful later.
- Burying privacy controls deep in settings.
- Assuming that anonymised data cannot be re-identified, since combining datasets can reveal individuals.
- Optimising engagement metrics with no regard to long-term trust.

## Applying it

Audit one flow that collects data. For each field or permission, write the purpose in one sentence and the consequence of removing it. Redesign the consent moment to be just-in-time, with equal-weight choices.`,
  takeaways: ["Contextual integrity frames privacy as appropriate information flow for a context.", "Minimisation, purpose limitation, transparency, control and privacy by default guide design.", "Meaningful consent is just-in-time, granular, plain-language and easy to reverse.", "Dark patterns in consent are unethical and increasingly regarded as invalid.", "Manage creepiness, filter bubbles and sensitive inferences deliberately."],
  terms: [["Contextual integrity","Nissenbaum's theory that privacy is violated when information flows break the norms of the context where it was shared."],["Data minimisation","Collecting only the data necessary for a stated purpose."],["Dark pattern","An interface technique that steers users into actions against their interests, a term coined by Harry Brignull."],["Privacy by default","Setting the most protective options until the user chooses otherwise."]],
  reflect: "Pick a flow that collects data. For each field, write its purpose and what breaks if you remove it, then redesign the consent step to be just-in-time with equally weighted accept and decline.",
  links: [{label:"Deceptive Design (Harry Brignull)", url:"https://www.deceptive.design/"},{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"}],
  video: {label:"Search: privacy by design and dark patterns in UX", url:"https://www.youtube.com/results?search_query=privacy+by+design+and+dark+patterns+in+UX"},
  quiz: [
    {q:"According to Nissenbaum's contextual integrity, a privacy violation occurs when", options:["Any data is collected","An information flow breaks the norms of the context in which it was shared","Data is stored in the cloud","Users read terms"], answer:1, why:"Privacy depends on whether flows match contextual expectations, not simply public versus private."},
    {q:"Which is the most practical design lever for privacy mentioned in the lesson?", options:["Longer legal notices","Data minimisation","More tracking","Hiding settings"], answer:1, why:"Each field or signal should have a purpose, and collecting less reduces risk."},
    {q:"Which consent design is most meaningful?", options:["One modal accepting everything","Just-in-time requests that explain the benefit at the moment of need","Pre-ticked boxes","A bright accept and faint decline link"], answer:1, why:"Contextual timing and clear explanation allow informed choices."},
    {q:"Who coined the term dark patterns?", options:["Eli Pariser","Harry Brignull","Ann Cavoukian","Daniel Solove"], answer:1, why:"Brignull coined it and runs the Deceptive Design site."},
    {q:"What is a filter bubble?", options:["A privacy setting","Personalisation that may isolate people from differing information","A data breach","A type of consent"], answer:1, why:"Eli Pariser popularised the concept of personalisation narrowing exposure."},
    {q:"A retailer's scattered purchase data reveals a customer's health condition. Which idea in Solove's taxonomy does this illustrate?", options:["Harm arising from aggregation and inference, not only leaks","Data deletion","Consent fatigue","Privacy by default"], answer:0, why:"Combining and analysing data can disclose sensitive facts without any breach."},
    {q:"What does privacy by default mean?", options:["Users must opt out of everything","The most protective settings apply until the user changes them","Privacy is optional","Data is never collected"], answer:1, why:"Protective settings are the starting state, in line with Cavoukian's framework."},
    {q:"Why is it wrong to assume anonymised data cannot identify people?", options:["Anonymisation is illegal","Combining datasets can re-identify individuals","Anonymised data is always public","Names are always retained"], answer:1, why:"Linking datasets can reveal identities, so anonymisation is not a guarantee."}
  ]
}
,
{
  day: 71,
  minutes: 6,
  summary: "Service blueprints show how front-stage experience depends on back-stage people, systems and processes, which screens alone cannot reveal.",
  body: `## Beyond the interface

A customer who books a repair online interacts with a website, but also with a confirmation email, a technician who arrives, a parts supplier, a payment system and a support line. If the technician arrives without the right part, the beautiful booking screen did not matter. Service design takes this wider view: it treats an experience as the product of many touchpoints, people and processes over time, and designs them together.

The term service design grew in the 1980s and 1990s. Lynn Shostack, a banking executive, published an influential article in the Harvard Business Review in 1984 titled Designing Services That Deliver, introducing service blueprinting as a way to map and manage the process of a service. The method has since been refined by many practitioners, and it remains the standard tool for connecting the visible experience to the operations that deliver it.

## Services have distinct qualities

Services differ from physical goods in ways that influence design. They are intangible, so evidence must be created through artefacts and cues. They are produced and consumed at the same time, so the customer is often part of the process. They are variable, because they depend on people. And they cannot be stored, so capacity must meet demand as it arises. Each of these makes consistency hard and makes coordination across teams central.

## Anatomy of a service blueprint

A blueprint is a diagram with time moving left to right and horizontal swim lanes arranged by visibility. A standard layout contains:

1. **Customer actions**: the steps the customer takes across the journey.
2. **Physical evidence**: the tangible or digital artefacts the customer sees, such as screens, emails, signage and tickets.
3. **Front-stage actions**: what staff or systems do in view of the customer.
4. **Back-stage actions**: what staff do out of view, such as preparing a part or checking an account.
5. **Support processes**: internal systems, tools and other teams, including data flows and third parties.

Lines divide the lanes. The **line of interaction** separates customer actions from the organisation's. The **line of visibility** separates what the customer can see from what they cannot. The **line of internal interaction** separates front-line employees from support functions. These lines make roles and dependencies explicit, and they make it easy to ask where a failure originates.

Many blueprints also mark **fail points**, where things commonly go wrong, and **wait points**, where customers queue or wait. Annotating emotions or pain points from research can turn a process map into a story about experience.

## How a blueprint differs from a journey map

A customer journey map describes the customer's perspective: their steps, thoughts and feelings. A blueprint extends it by adding the organisation's activities beneath each step. The journey map shows the pain, and the blueprint shows its cause and who can fix it. They are best used together, with the journey map to build empathy and the blueprint to drive operational change.

## Making a blueprint

1. **Choose a scope** and a specific persona and scenario. A blueprint of everything is useless.
2. **Gather evidence**: interviews with customers and with staff, observation of the service in action, and existing data such as complaints and process documents. Staff knowledge matters, since they know the workarounds.
3. **Draw the customer journey** first.
4. **Add the lanes** by working down from each customer step, asking what happens in view, then behind the scenes, then in supporting systems.
5. **Mark pain points, fail points and opportunities.**
6. **Review with the people who run the service**, since inaccuracies are common and the review builds ownership.
7. **Use it**: prioritise changes, redesign the flow, and clarify handoffs.

A common workshop approach is to place sticky notes on a wall and iterate. Digital tools exist, but the value comes from the conversation, not the artefact.

## What it reveals

Blueprints expose problems that interface review misses: handoffs between departments where information is lost, steps that exist only for internal convenience, redundant data entry, long waits caused by batch processing, and mismatches between what the front stage promises and what the back stage can deliver. They also show where a digital tool is a small part of a larger chain, which directs effort where it will matter. A redesigned app will not fix a delivery process that depends on a manual spreadsheet.

## Common mistakes

- Producing a blueprint only from internal assumptions, without observation or customer input.
- Excessive detail that no one can read; keep it to a level that supports decisions.
- Treating it as a one-off deliverable, not a living tool.
- Ignoring the staff experience, although staff are users of the back-stage systems and their difficulties surface as customer problems.
- Omitting failure scenarios and recovery paths.

## Applying it

Blueprint a simple service you know, such as returning an online order. Identify one fail point and trace it to a back-stage cause. Ask who owns it, and what change would remove it.`,
  takeaways: ["Service design treats experience as many touchpoints, people and processes over time.", "Shostack's 1984 article introduced blueprinting to map service delivery.", "A blueprint layers customer actions, evidence, front-stage, back-stage and support processes separated by lines of interaction, visibility and internal interaction.", "Journey maps show the customer's pain; blueprints show its causes and owners.", "Build from observation and staff input and review it with the people who run the service."],
  terms: [["Service blueprint","A diagram mapping customer actions against front-stage, back-stage and support processes over time."],["Line of visibility","The line separating what customers can see of a service from what happens out of sight."],["Fail point","A step where the service commonly breaks down."],["Touchpoint","Any point of contact between a customer and a service."]],
  reflect: "Blueprint returning an online order across five customer steps. Mark one fail point, trace it to a back-stage cause and note which team owns it.",
  links: [{label:"Nielsen Norman Group – Service Blueprints: Definition", url:"https://www.nngroup.com/articles/service-blueprints-definition/"},{label:"Interaction Design Foundation – Service design", url:"https://www.interaction-design.org/literature/topics/service-design"}],
  video: {label:"Search: service blueprint explained service design", url:"https://www.youtube.com/results?search_query=service+blueprint+explained+service+design"},
  quiz: [
    {q:"Who introduced service blueprinting in a 1984 Harvard Business Review article?", options:["Donella Meadows","Lynn Shostack","Herbert Simon","Pelle Ehn"], answer:1, why:"Shostack's Designing Services That Deliver introduced the method."},
    {q:"What does the line of visibility separate?", options:["Customer actions from evidence","What customers can see from what they cannot","Staff from managers","Digital from physical"], answer:1, why:"It divides front-stage actions visible to the customer from back-stage actions."},
    {q:"What is the main difference between a journey map and a service blueprint?", options:["Journey maps have no customer","A blueprint adds the organisation's activities beneath each customer step","A blueprint ignores pain points","They are identical"], answer:1, why:"Blueprints connect the customer's experience to the processes that produce it."},
    {q:"Which lane contains tasks like a staff member preparing a part out of the customer's view?", options:["Customer actions","Physical evidence","Back-stage actions","Front-stage actions"], answer:2, why:"Back-stage actions occur below the line of visibility."},
    {q:"Why should you interview staff when building a blueprint?", options:["To reduce cost","They know the workarounds and internal dependencies","They draw the diagram","Customers cannot be interviewed"], answer:1, why:"Staff knowledge reveals real processes that documents omit."},
    {q:"A redesigned app does not fix late deliveries caused by a manual spreadsheet. What does this show?", options:["Apps never matter","Experience depends on back-stage processes the interface cannot change","Blueprints are unnecessary","Customers are wrong"], answer:1, why:"A blueprint reveals when the cause of a problem lies beyond the screen."},
    {q:"Which scope is best when starting a blueprint?", options:["The whole organisation","A specific persona and scenario","Every customer type at once","Only digital steps"], answer:1, why:"A focused scope keeps the diagram usable."},
    {q:"What are fail points used for?", options:["Marking where things commonly go wrong","Listing staff","Showing brand colours","Naming touchpoints"], answer:0, why:"They flag risk areas for investigation and redesign."}
  ]
}
,
{
  day: 72,
  minutes: 6,
  summary: "Products live inside larger systems of people, incentives and feedback loops; designers who see these loops can anticipate consequences before they appear.",
  body: `## Why systems thinking matters

Design decisions rarely stay inside the screen. A notification tweak changes how often people open an app, which changes engagement metrics, which changes what the team builds next, which changes the notification policy. Effects loop back on their causes. Designers who think only in linear terms, such as a change and its immediate effect, are repeatedly surprised by results that arrive later, elsewhere, or in the opposite direction from what was intended.

Systems thinking is a discipline for seeing interconnections instead of isolated parts. Its modern roots include Jay Forrester's system dynamics at MIT in the 1950s and 1960s, and its best-known popular introduction is Donella Meadows's book Thinking in Systems, published after her death in 2008. Meadows defined a system as an interconnected set of elements coherently organised in a way that achieves something, and emphasised three components: elements, interconnections and a function or purpose.

## Core concepts

**Stocks and flows.** A stock is an accumulation, such as the number of active users, unread messages or technical debt. Flows are the rates at which it fills or drains, such as sign-ups and churn. Stocks change slowly and create delay and inertia: you cannot fix a backlog of unresolved support tickets in a day by hiring one person.

**Feedback loops.** A reinforcing loop amplifies change: more users attract more content, which attracts more users. A balancing loop resists change and seeks a target: as a queue grows, people give up and the queue shrinks. Most products involve both. Growth often stalls because a balancing loop, like community moderation capacity or market saturation, begins to dominate.

**Delays.** Effects often arrive after a lag, which leads people to overcorrect. A team sees no change after a week, makes another change, and then both take effect together.

**Purpose.** Meadows argued that a system's real purpose is revealed by what it does, not what it claims. If a platform says it exists to connect people but its design rewards time on site, the behaviour reveals the working goal.

## Leverage points

In an essay widely read in design circles, Meadows listed places to intervene in a system, ordered roughly from weak to strong. Weak leverage includes adjusting numbers like parameters or thresholds. Stronger leverage lies in the structure of information flows (who sees what, and when), in the rules of the system, and in the goals and the mindset from which the system arises. Designers often work at the parameter level, tweaking button placement or copy, while the strongest levers lie in what information is made visible and what the system rewards. For example, showing people the true cost of an action, in time or money, at the moment of decision changes behaviour more reliably than a banner urging restraint.

## Unintended consequences and gaming

Goodhart's law, popularly stated as when a measure becomes a target it ceases to be a good measure, describes a typical systems failure. If a support team is rewarded for short call times, agents may end calls early without solving problems, and repeat calls rise. A design team judged by feature count may ship many features that no one uses. Metrics steer behaviour, so consider what a metric invites people to do, and pair measures that balance one another, such as speed with quality.

Other recurring patterns include shifting the burden, where a quick fix relieves symptoms while weakening the capacity to solve the underlying problem, and the tragedy of the commons, where individually rational actions exhaust a shared resource such as attention or moderation capacity.

## Tools for designers

1. **Causal loop diagrams.** Draw variables as words and arrows showing how one influences another, marking each arrow as same direction (plus) or opposite (minus), and label loops as reinforcing or balancing. Even a rough diagram exposes hidden assumptions.
2. **Stakeholder and ecosystem maps.** Show who is affected, what they exchange, and who is absent. These complement service blueprints.
3. **Iceberg model.** Separate visible events from the patterns, structures and mental models beneath them.
4. **Pre-mortems and consequence scanning.** Ask who could be harmed, who could game this, and what happens at scale or in ten years.
5. **Small experiments with monitoring**, since complex systems resist prediction and respond best to probing and adjusting.

## Common mistakes

- Treating symptoms, such as adding more tooltips, when the structure causes confusion.
- Optimising a part at the expense of the whole, for example improving a checkout screen while increasing returns.
- Ignoring delays and declaring success or failure too soon.
- Assuming one's own users are the only ones affected, and overlooking non-users and wider society.
- Drawing diagrams so large they hide the key loop.

## Applying it

Choose a product behaviour you want to change. Draw a causal loop diagram with at least one reinforcing and one balancing loop, mark delays, and name one metric that could be gamed. Then identify a lever higher up Meadows's list than a parameter change.`,
  takeaways: ["Systems thinking looks at interconnections: stocks, flows, feedback loops, delays and purpose.", "Reinforcing loops amplify and balancing loops resist; growth often stalls when a balancing loop dominates.", "Meadows's leverage points show that information flows, rules and goals beat parameter tweaks.", "Goodhart's law warns that targets distort measures, so pair balancing metrics.", "Causal loop diagrams and pre-mortems expose unintended consequences."],
  terms: [["Feedback loop","A chain of cause and effect that returns to influence its own origin, either reinforcing or balancing."],["Leverage point","A place in a system where a small change can produce a large effect."],["Goodhart's law","The observation that a measure ceases to be reliable once it becomes a target."],["Stock","An accumulation in a system that changes only through inflows and outflows."]],
  reflect: "Draw a causal loop diagram for one behaviour in your product, with at least one reinforcing and one balancing loop, marking delays. Name a metric in it that could be gamed.",
  links: [{label:"Interaction Design Foundation – Systems thinking", url:"https://www.interaction-design.org/literature/topics/systems-thinking"},{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"}],
  video: {label:"Search: Donella Meadows thinking in systems leverage points", url:"https://www.youtube.com/results?search_query=Donella+Meadows+thinking+in+systems+leverage+points"},
  quiz: [
    {q:"In Meadows's terms, what three components make up a system?", options:["Inputs, outputs, users","Elements, interconnections and a function or purpose","Stocks, apps, screens","Goals, metrics, teams"], answer:1, why:"Meadows defined a system by its elements, their interconnections and its purpose."},
    {q:"What is a reinforcing feedback loop?", options:["A loop that resists change and seeks a target","A loop that amplifies change","A loop with no delay","A diagram only"], answer:1, why:"Reinforcing loops amplify, as when more users attract more content and so more users."},
    {q:"Why do delays cause overcorrection?", options:["Effects arrive late, so people act again before the first change takes effect","Delays remove feedback","They stop all change","They improve accuracy"], answer:0, why:"Without seeing a result, people make further changes that later combine with the earlier ones."},
    {q:"Which intervention is generally the weakest leverage point?", options:["Changing the system's goal","Changing information flows","Adjusting a parameter such as a threshold","Changing the rules"], answer:2, why:"Meadows ranked parameter tweaks as weak compared with information, rules and goals."},
    {q:"A support team is rewarded for short call times and repeat calls rise. Which idea explains this?", options:["Goodhart's law","Kano model","Pyramid principle","Fitts's law"], answer:0, why:"When a measure becomes a target, people optimise it at the expense of the real goal."},
    {q:"What does the shifting the burden pattern describe?", options:["A quick fix that relieves symptoms while weakening capacity to fix the underlying cause","Moving tasks between teams","Reducing effort","Balancing loops only"], answer:0, why:"Symptomatic fixes can erode the ability to solve the root problem."},
    {q:"How should a causal loop diagram mark an arrow where an increase in A causes a decrease in B?", options:["Plus","Minus","Delay only","Stock"], answer:1, why:"Opposite-direction influence is marked minus; same-direction is plus."},
    {q:"According to the lesson, a system's real purpose is revealed by", options:["Its mission statement","What it actually does and rewards","Its logo","Its documentation"], answer:1, why:"Meadows argued that behaviour reveals the working purpose regardless of stated aims."}
  ]
}
,
{
  day: 73,
  minutes: 6,
  summary: "Design thinking spread a useful habit of mind across industries, and also attracted serious criticism that every practitioner should understand.",
  body: `## Origins

The phrase design thinking has two lineages. The scholarly one runs through Herbert Simon, whose 1969 book The Sciences of the Artificial characterised design as the activity of devising courses of action aimed at changing existing situations into preferred ones. Later work by Peter Rowe (Design Thinking, 1987), Nigel Cross and Donald Schon examined how designers reason: by framing problems, reflecting in action and iterating between problem and solution. Horst Rittel and Melvin Webber's 1973 paper on wicked problems argued that social problems are ill-defined, have no definitive formulation or stopping rule, and every solution changes the problem.

The popular lineage comes from the design consultancy IDEO and Stanford's d.school. Tim Brown, IDEO's chief executive, described design thinking in a 2008 Harvard Business Review article as a discipline that uses the designer's sensibility and methods to match people's needs with what is technologically feasible and what a viable business strategy can convert into value. The d.school popularised a five-stage model: empathise, define, ideate, prototype and test. Variants such as the Double Diamond from the British Design Council, with its alternating phases of diverging and converging in problem and solution spaces, are widely used.

## What it gets right

The popular model captured several valuable principles and made them teachable to non-designers:

- **Human-centred starting point**: begin with people's needs and context, not with technology.
- **Divergence before convergence**: generate many options before choosing.
- **Prototyping as thinking**: make rough things early to learn cheaply.
- **Iteration**: expect to revise based on feedback.
- **Multidisciplinary collaboration**: bring diverse viewpoints to a problem.

These ideas helped organisations that had never worked this way to take users seriously, and they opened design to roles beyond visual craft.

## The critique

Over time, design thinking drew criticism from design leaders and scholars.

**Oversimplified process.** The stage diagrams suggest a tidy linear path, whereas real design is messy, recursive and uncertain. Teaching it as a fixed procedure can mislead people into believing that following steps guarantees innovation. In a widely discussed 2017 talk, the designer Natasha Jen criticised design thinking for lacking the critique and craft that evaluate whether outcomes are actually good, arguing that sticky-note workshops can substitute for rigorous work.

**Shallow research.** A short empathy exercise is not ethnography. Without sustained engagement, teams may confirm their assumptions and mistake a few conversations for understanding. Lucy Kimbell's academic analysis of design thinking asks what it means to treat it as a general, portable method and shows that practice varies widely by context.

**Neglect of power and ethics.** Methods built on empathy and prototyping can ignore who is making decisions, who benefits and who bears risk. Critics note that treating complex social problems as design challenges to be solved by outside facilitators can overlook structural causes and local knowledge, which Rittel and Webber's wicked problem framing would predict.

**Commercial packaging.** As it became a consulting product and a workshop format, the term lost precision. Don Norman wrote that it was often presented as a magic recipe, and argued that the useful contributions, such as reframing problems and iterating, existed before the label. The criticism that outcomes are rarely measured is fair, though evaluating a mindset is hard.

## A balanced view

It would be a mistake to dismiss design thinking altogether, or to accept it uncritically. A practical stance:

1. **Treat the model as a map, not a procedure.** Move between stages as evidence demands.
2. **Retain rigour.** Pair workshops with real research, measurable outcomes and critique of craft.
3. **Frame the problem carefully.** The first definition is often wrong, and Rittel and Webber suggest that formulating the problem is the problem.
4. **Include affected people as partners**, not only as sources of insight; the next day's topic of co-design addresses this.
5. **Evaluate outcomes**, asking what changed for people and for the organisation after the workshop ended.
6. **Be honest about context.** Where problems are well defined and technical, a different method may be better.

## Common mistakes

- Running a one-day workshop and declaring the problem solved.
- Using empathy exercises in place of research with real users.
- Treating the process steps as a checklist.
- Overlooking constraints such as law, cost and systems that determine what can be built.
- Claiming results without evidence.

## Applying it

Take a past project and trace how it actually unfolded. Where did it loop back? Where was the problem reframed? Compare the real path to the five-stage diagram, and note what the diagram leaves out.`,
  takeaways: ["Design thinking has a scholarly lineage (Simon, Rowe, Rittel and Webber) and a popular one (IDEO, d.school).", "Its strengths: human-centred starting point, divergence, prototyping, iteration and collaboration.", "Criticisms: oversimplified process, shallow research, neglect of power and ethics, and commercial packaging.", "Treat stage models as maps, and retain rigour, critique and outcome evaluation.", "Problem framing is itself a core design act, as wicked problems show."],
  terms: [["Wicked problem","A problem with no definitive formulation or stopping rule, where each solution alters the problem (Rittel and Webber, 1973)."],["Double Diamond","A model by the British Design Council alternating divergent and convergent phases for problem and solution."],["Problem framing","Deciding how to define the problem, which shapes the solutions that become visible."]],
  reflect: "Trace a real past project and draw its actual path, including loops and reframings. Compare it with the five-stage diagram and list what the diagram omits.",
  links: [{label:"Interaction Design Foundation – Design thinking", url:"https://www.interaction-design.org/literature/topics/design-thinking"},{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"}],
  video: {label:"Search: design thinking critique Natasha Jen", url:"https://www.youtube.com/results?search_query=design+thinking+critique+Natasha+Jen"},
  quiz: [
    {q:"Which book by Herbert Simon characterised design as changing existing situations into preferred ones?", options:["Thinking in Systems","The Sciences of the Artificial","Resonate","The Design of Everyday Things"], answer:1, why:"Simon's 1969 book framed design in this way."},
    {q:"What did Rittel and Webber's 1973 paper argue about wicked problems?", options:["They are easy to define","They lack a definitive formulation and every solution changes the problem","They only occur in engineering","They have a clear stopping point"], answer:1, why:"Social problems are ill-defined, and solutions reshape them."},
    {q:"Which is NOT one of the five d.school stages?", options:["Empathise","Define","Prototype","Monetise"], answer:3, why:"The stages are empathise, define, ideate, prototype and test."},
    {q:"What is a main criticism of stage diagrams for design thinking?", options:["They show too much iteration","They suggest a tidy linear process, while real design is messy and recursive","They include testing","They require research"], answer:1, why:"Teaching it as a fixed procedure can mislead people about how design works."},
    {q:"Why might a short empathy exercise be insufficient?", options:["It is illegal","It is not equivalent to sustained research and may confirm assumptions","It costs too much","It needs no users"], answer:1, why:"Brief encounters can reinforce existing assumptions without real understanding."},
    {q:"How does the lesson suggest treating the five-stage model?", options:["As a strict checklist","As a map to move around in as evidence demands","As a legal standard","As irrelevant"], answer:1, why:"Real work loops and reframes, so the model is a guide, not a procedure."},
    {q:"A team runs a one-day workshop and announces the problem solved. Which mistake is this?", options:["Over-researching","Treating a workshop as a substitute for rigorous work and evidence","Using prototypes","Including diverse voices"], answer:1, why:"The lesson lists this as a common mistake, since outcomes require evaluation."},
    {q:"Which stance toward design thinking does the lesson recommend?", options:["Accept it uncritically","Dismiss it entirely","Use its strengths while retaining rigour, critique and outcome evaluation","Use it only for visual design"], answer:2, why:"A balanced view values its principles while addressing its weaknesses."}
  ]
}
,
{
  day: 74,
  minutes: 6,
  summary: "Participatory design treats the people affected by a system as partners with decision power in designing it, not just as sources of data.",
  body: `## From users as subjects to users as partners

Most user-centred methods treat people as informants. Researchers observe or interview them, and designers interpret and decide. Participatory design holds that people affected by a design should have a real voice in shaping it, because they hold knowledge about their work and lives that designers cannot fully obtain from outside, and because they have a democratic right to influence systems that affect them. The shift is partly practical and partly political.

## Scandinavian roots

Participatory design emerged in Scandinavia in the 1970s, when computers were being introduced into workplaces and trade unions wanted workers to have a say in how technology changed their jobs. Projects such as UTOPIA, a collaboration between researchers and the Nordic graphic workers' unions in the early 1980s, developed tools and methods that let workers with deep craft knowledge participate in designing new typesetting systems. Pelle Ehn, a central figure, argued that design should support skilled work and not deskill it. Out of this tradition came methods such as mock-ups, role-playing and design games, intended to give non-designers ways to explore and express ideas without technical expertise. The 1993 book Participatory Design: Principles and Practices, edited by Douglas Schuler and Aki Namioka, brought these ideas to a wide audience, and the biennial Participatory Design Conference continues the tradition.

## Co-design, co-creation and levels of participation

Terms are used loosely. Elizabeth Sanders and Pieter Jan Stappers, in their 2008 article Co-creation and the New Landscapes of Design, describe a landscape in which design research has moved from designing for users, to designing with them, and sometimes to supporting people to design for themselves. They use co-creation for any act of collective creativity and co-design for collaborative creativity across the design process.

Participation exists at different depths. Sherry Arnstein's 1969 ladder of citizen participation, written about public planning, distinguishes manipulation and tokenism at the bottom, through consultation and placation, up to partnership and delegated power at the top. The ladder is a useful test: when you invite users to a workshop, are they consulted or do they share decisions? A session where participants' ideas are collected but designers retain all power sits low on the ladder, however friendly it feels.

## Methods

Participatory methods are designed to make expertise from experience accessible to people who are not designers:

1. **Generative toolkits.** Sanders developed approaches that give participants materials, such as cards, shapes and photographs, to build representations of experiences and futures, revealing needs they cannot easily state in words.
2. **Cooperative prototyping.** Participants work with paper or low-fidelity prototypes and walk through tasks, adjusting them together. The PICTIVE technique developed by Michael Muller uses paper and plastic materials to let users and designers compose interfaces jointly.
3. **Design games and role-play.** Structured play allows people to explore scenarios and constraints.
4. **Future workshops.** Participants critique the present, imagine alternatives and plan for realisation.
5. **Ongoing partnerships.** Beyond workshops, community members join project governance, reviewing decisions throughout.

## Doing it well

- **Be clear about decision power.** State at the outset what participants can influence and what is fixed, and follow through. Inviting input that will be ignored is worse than not asking.
- **Reduce barriers to taking part.** Pay people for their time and expertise, choose accessible venues and formats, provide interpreters and consider childcare and scheduling. Unpaid participation reproduces inequality.
- **Include a range of people**, especially those at the margins and not only the articulate and available. Seek those who are most affected.
- **Allow for different ways to contribute**, such as drawing, making, speaking or writing.
- **Share the outcomes.** Report back what was learned and what was done, and credit contributions.
- **Plan for relationships over time**, because trust takes longer than a workshop.

## Limits and critiques

Participation is not a cure-all. Participants may not foresee technical possibilities, so designers must contribute expertise rather than abdicate. Groups can be dominated by loud voices or by organisers' framing. Participation can be used as legitimisation, where involvement is staged to justify a predetermined outcome. Small groups cannot represent a whole population, so combine participatory work with other evidence. Time, cost and organisational resistance are practical barriers, and these must be negotiated honestly. The disability rights principle nothing about us without us captures the ethical ambition: people should not be designed for without being involved.

## Common mistakes

- Treating a single workshop as participation.
- Recruiting the usual suspects and calling it inclusive.
- Collecting ideas and then deciding privately.
- Not compensating participants.
- Ignoring power dynamics within the group, such as managers present alongside staff.

## Applying it

Take a project and place each current user touchpoint on Arnstein's ladder. Pick one decision to move up a rung, and plan how you would share that decision and pay the participants.`,
  takeaways: ["Participatory design gives affected people real decision power, rooted in Scandinavian workplace democracy and projects such as UTOPIA.", "Sanders and Stappers describe a shift from designing for users to designing with them.", "Arnstein's ladder is a test of how much power participants actually have.", "Use generative toolkits, cooperative prototyping, design games and future workshops.", "Pay participants, reduce barriers, be clear about influence and report back."],
  terms: [["Participatory design","A tradition in which the people affected by a system take part in decisions about its design."],["Co-design","Collaborative creativity between designers and non-designers across the design process."],["Ladder of citizen participation","Arnstein's 1969 typology of participation from manipulation to citizen control."],["Generative toolkit","A set of materials that lets participants build and express ideas about experiences and futures."]],
  reflect: "List the places in a current project where users are involved. Place each on Arnstein's ladder, choose one to move up, and sketch how you would share the decision and compensate participants.",
  links: [{label:"Interaction Design Foundation – Participatory design", url:"https://www.interaction-design.org/literature/topics/participatory-design"},{label:"Nielsen Norman Group – Articles hub", url:"https://www.nngroup.com/articles/"}],
  video: {label:"Search: participatory design co-design methods", url:"https://www.youtube.com/results?search_query=participatory+design+co-design+methods"},
  quiz: [
    {q:"Where did participatory design originate?", options:["Silicon Valley startups in the 2000s","Scandinavian workplaces in the 1970s, driven partly by trade unions","Japanese manufacturing","US military labs"], answer:1, why:"Unions wanted workers to influence how technology changed their jobs."},
    {q:"What was the UTOPIA project?", options:["A collaboration between researchers and Nordic graphic workers' unions on typesetting systems","An AI chatbot","A Silicon Valley accelerator","A design conference"], answer:0, why:"It involved workers with craft knowledge in designing new systems."},
    {q:"What does Arnstein's ladder help you assess?", options:["Colour accessibility","How much real power participants have","Prototype fidelity","Page speed"], answer:1, why:"It distinguishes tokenism from partnership and delegated power."},
    {q:"A workshop collects participants' ideas but designers decide privately. Where is this on the ladder?", options:["Citizen control","Low, near consultation or tokenism","Delegated power","Partnership"], answer:1, why:"Without shared decision power, participation remains consultative."},
    {q:"What is the purpose of a generative toolkit?", options:["To automate design","To let participants build representations that reveal needs hard to say in words","To test code","To measure speed"], answer:1, why:"Materials like cards and images help people express experiences and futures."},
    {q:"Why should participants be paid?", options:["It is irrelevant","Unpaid participation reproduces inequality and undervalues expertise","To shorten sessions","To avoid ethics review"], answer:1, why:"Compensation recognises their expertise and widens who can take part."},
    {q:"Which statement about the limits of participation is accurate?", options:["Participants always know technical options","Participation can be used as legitimisation for predetermined outcomes","Small groups represent everyone","Power dynamics do not matter"], answer:1, why:"Staged involvement can justify decisions already made, so designers must be honest about power."},
    {q:"What shift do Sanders and Stappers describe?", options:["From designing with users to designing for them","From designing for users to designing with them and supporting them to design","Away from research","Toward automated design"], answer:1, why:"They trace a movement toward collaborative creativity."}
  ]
}
,
{
  day: 75,
  minutes: 6,
  summary: "Speculative and critical design uses fictional artefacts to question assumptions and open debate about possible futures, not to predict or sell them.",
  body: `## Design as a way of asking questions

Most design aims to solve problems and make things work better. Critical and speculative design takes a different stance: it uses design to ask what we want, what we fear and what we take for granted. Its outputs, such as objects, films, prototypes and scenarios, are provocations that make people think and talk. They are not products to be shipped, though they borrow the look of products to feel real.

Anthony Dunne, in his 1999 book Hertzian Tales, proposed critical design as design that challenges narrow assumptions about the role products play in everyday life. With Fiona Raby he developed this at the Royal College of Art, in work that includes Design Noir (2001) and Speculative Everything (2013). Their formulation is often summarised as the contrast between affirmative design, which reinforces the status quo, and critical design, which questions it. They sometimes describe their work as A/B, where A is conventional design and B is design that opens up alternative possibilities.

## Related traditions

Several practices share this territory:

- **Design fiction.** The author Bruce Sterling is credited with the term, and Julian Bleecker developed it in a 2009 essay for design. It uses prototypes and narratives to make a possible world tangible, in the way a prop in a film makes a fictional world feel lived in. A mock user manual, an advertisement from the future or a product with unusual capabilities all count.
- **Speculative design.** Dunne and Raby emphasise speculation about futures, asking what if, and using the answers to debate which futures are preferable.
- **Futures studies and scenario planning.** Practitioners use frameworks such as the futures cone, in which possible futures widen with distance, with subsets labelled probable, plausible and preferable, a model developed over time by futures researchers including Joseph Voros and others. Design brings tangible form to what is otherwise abstract analysis.
- **Adversarial and radical design**, and projects such as the work of the studio Superflux, which build immersive scenarios of possible futures around technologies like climate change or algorithmic decision-making.

## How it works in practice

A typical speculative project follows a pattern:

1. **Choose a technology or social trend** and its present-day tensions, such as emotion recognition at work, personal data markets or automated hiring.
2. **Extrapolate**. Imagine a plausible world where it has become ordinary. What rules, jobs, habits or inequalities follow?
3. **Make an artefact from that world**: a device, a service interface, a contract, a news report or a short film. Craft matters because it creates credibility.
4. **Present it to an audience** in a way that invites reaction, such as in an exhibition, workshop or discussion, and not as a persuasive pitch.
5. **Reflect on the response**: what did people find disturbing, desirable or absurd, and why?

The value is the conversation it prompts. By making a future concrete, such projects let people debate it before it is built, when change is still possible.

## Value for practising designers

Even in commercial settings the approach is useful. Product teams can use design fiction to explore unintended consequences, for example by writing a news story about their product's worst-case misuse, as a form of pre-mortem. It supports ethical reflection on technologies like AI, surveillance or personalisation, and it can stretch strategic thinking beyond the next quarter. It trains a habit of questioning what a design assumes about people and society.

## Critiques

Scholars have challenged speculative design in several ways:

- **Whose futures?** Much of the canon comes from European and North American elite art schools, and critics argue it can centre privileged perspectives and treat other cultures' realities as material. Tony Fry, Ahmed Ansari, and Luiza Prado de O. Martins and Pedro Vieira de Oliveira have written about its Western framing and about the need for decolonial approaches that do not assume a single universal future.
- **Preaching to the converted.** Provocations shown in galleries may reach audiences who already agree, and may have little effect on how technologies are actually built.
- **Ambiguity and aesthetic distance.** Works can be so oblique that audiences miss the point or read it as marketing. Some dystopian scenarios become aesthetic pleasures that normalise instead of challenge.
- **Lack of accountability.** Without participation by affected communities, speculation about their futures can be presumptuous. This links directly to yesterday's lesson on co-design, and some practitioners now combine the two.

## Common mistakes

- Making a slick scenario with no clear question behind it.
- Mistaking prediction for speculation. The aim is to widen the range of futures considered.
- Ignoring who is imagined as the user and who is excluded.
- Presenting a provocation as a commercial concept, which confuses audiences.
- Not documenting the audience's response, which is where learning lies.

## Applying it

Choose a feature in your product and write a one-page news item from ten years ahead in which it has become widespread and has caused an unexpected problem. List the assumptions the story exposed, and decide what you would change in the design today.`,
  takeaways: ["Critical and speculative design uses fictional artefacts to question assumptions and debate futures, not to sell or predict them.", "Dunne and Raby contrast affirmative design with critical design and develop A/B thinking.", "Design fiction, futures cones and scenario work give tangible form to possible futures.", "Product teams can use it for consequence scanning and ethical reflection.", "Critiques include Western framing, limited audiences, ambiguity and lack of participation by affected communities."],
  terms: [["Critical design","Design that challenges assumptions about the role of products, as articulated by Dunne and Raby."],["Design fiction","The use of prototypes and narratives to make a possible world tangible for discussion."],["Futures cone","A model in which possible futures widen with distance, with subsets such as probable, plausible and preferable."],["Affirmative design","Design that reinforces existing values and the status quo."]],
  reflect: "Write a one-page news item from ten years ahead about a feature in your product that became widespread and caused an unexpected problem. List the assumptions it exposed and one design change you would make now.",
  links: [{label:"Interaction Design Foundation – Speculative design", url:"https://www.interaction-design.org/literature/topics/speculative-design"},{label:"Smashing Magazine", url:"https://www.smashingmagazine.com/"}],
  video: {label:"Search: Dunne and Raby speculative everything critical design", url:"https://www.youtube.com/results?search_query=Dunne+and+Raby+speculative+everything+critical+design"},
  quiz: [
    {q:"Which pair of authors is most associated with Speculative Everything (2013)?", options:["Simon and Rittel","Dunne and Raby","Sanders and Stappers","Amershi and Horvitz"], answer:1, why:"Anthony Dunne and Fiona Raby wrote it and developed critical and speculative design at the Royal College of Art."},
    {q:"How do Dunne and Raby contrast affirmative and critical design?", options:["Affirmative reinforces the status quo; critical questions it","Affirmative is digital; critical is physical","Affirmative is cheaper","They are identical"], answer:0, why:"Affirmative design supports existing assumptions, whereas critical design challenges them."},
    {q:"What is design fiction?", options:["A literary genre only","Using prototypes and narratives to make a possible world tangible for discussion","A prediction method","A marketing campaign"], answer:1, why:"It makes future worlds concrete using artefacts and stories."},
    {q:"What does the futures cone illustrate?", options:["Budget growth","Possible futures widening with distance, with subsets like probable and preferable","User flows","Colour contrast"], answer:1, why:"It is a futures studies model that classifies futures by likelihood and desirability."},
    {q:"How can a product team apply speculative methods?", options:["Writing a news story of its product's worst-case misuse to expose consequences","Skipping research","Predicting sales","Avoiding ethics"], answer:0, why:"Such scenarios act as a pre-mortem and reveal hidden assumptions."},
    {q:"Which is a critique of speculative design raised by scholars?", options:["It is too cheap","It often centres Western, privileged perspectives","It uses too much research","It lacks visuals"], answer:1, why:"Critics note its canon's European and North American framing and call for decolonial approaches."},
    {q:"The aim of speculation, in this lesson, is to", options:["Predict the single most likely future","Widen the range of futures considered and provoke debate","Sell a product","Replace research"], answer:1, why:"Speculative design is not prediction but a way to question and discuss futures."},
    {q:"Why might speculating about a community's future without their involvement be problematic?", options:["It is too expensive","It can be presumptuous and lacks accountability to those affected","It is always accurate","It eliminates ambiguity"], answer:1, why:"Participation by affected communities addresses this, linking to co-design."}
  ]
}
);
