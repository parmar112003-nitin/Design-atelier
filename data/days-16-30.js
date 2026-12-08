window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
  body: `## Why errors are a design problem

When a person makes a mistake in an interface, the instinct is to call it user error. Decades of human factors research say otherwise. Donald Norman, drawing on work by James Reason and others, argued that people reliably make two kinds of errors: slips and mistakes. Designing for those errors is part of the job, not an afterthought. Nielsen's fifth heuristic, error prevention, and ninth heuristic, help users recognise, diagnose and recover from errors, together cover the full lifecycle: stop the error if you can, and make it cheap to fix if you cannot.

## Slips and mistakes

A **slip** is an action that does not match the intention. You meant to tap Save and tapped Delete because the buttons sat too close together. You typed the right idea with a transposed digit. Slips tend to happen to experts doing routine tasks on autopilot. A **mistake** is a correct execution of a wrong plan. You wanted to cancel a subscription, but you chose the pause option because its label was ambiguous. Mistakes come from a wrong mental model, missing information or unclear wording.

The distinction matters because the remedies differ. Slips are reduced by changing the physical and visual structure of the interface: spacing, defaults, constraints, confirmation. Mistakes are reduced by better information: clearer labels, previews, examples and explanations of consequences.

## Prevention comes first

Practical prevention techniques include:

- **Constraints.** A date picker prevents impossible dates in a way a free-text field cannot. Disabling a Submit button until required fields are valid removes a whole class of failures, though you must tell people why it is disabled.
- **Sensible defaults.** Pre-select the safest or most common option, and never default to a destructive one.
- **Input formatting help.** Accept a phone number with spaces, dashes or brackets rather than rejecting it. Let the system do the cleaning, not the person.
- **Distance and distinction.** Keep destructive actions away from frequently used ones, and style them differently.
- **Previews.** Show what will happen before it happens, such as the number of files that will be deleted.

## Confirmation dialogs are weaker than they look

Designers often reach for an Are you sure? dialog. The trouble is that people click through confirmations by habit, so the dialog protects only until it becomes familiar. A better approach is to make the action reversible. Gmail's undo send and the undo toast after archiving a message are classic examples: they remove fear without adding friction to every action. Reserve confirmation for actions that are truly irreversible, and make the dialog specific. Delete 14 files permanently? with a button labelled Delete 14 files is far stronger than Are you sure? with OK and Cancel. For very high stakes, ask the person to type a name, as some code hosting services do before deleting a repository.

## Recovery when prevention fails

Some errors will happen anyway. Good recovery has several parts.

1. **Say what happened in plain language.** No codes alone, no blame. Compare Invalid input with Passwords must be at least 12 characters.
2. **Say how to fix it.** The message should contain the remedy, ideally an action button.
3. **Place it where the problem is.** An inline message next to the field beats a banner at the top that forces people to hunt.
4. **Preserve the work.** Nothing is more frustrating than a form that clears everything after one failed field. Keep the data.
5. **Offer an exit.** Undo, back, restore from trash and version history all give people confidence to explore.

Visually, do not rely on red alone. Pair colour with an icon and text so that people with colour vision deficiency or a screen reader get the message too. For forms, move focus to the first error or announce the summary so it is not missed.

## Timing of validation

Validating every keystroke can be hostile: a field flagged as an invalid email while you are still typing it feels like being heckled. Validating only on submit forces people to find and fix many errors at once. A common compromise is to validate when a field loses focus, then update live once the field has been flagged so the error disappears as soon as it is fixed. Positive feedback, such as a green tick for an available username, helps when the check is something the user cannot judge alone.

## Common mistakes

- Blaming language such as You entered an invalid value.
- Clearing the form on error.
- Technical jargon or raw server messages leaking into the interface.
- Failing to design the empty or failed state of an API call, leaving a spinner running forever.

## Applying it

For any flow you design, list the five or six most likely errors, then sort them into slips and mistakes. For each, ask whether you can prevent it, make it reversible, or at least explain it. Review the destructive actions in your product: is each one undoable, clearly worded and visually separated? Finally, read every error message out loud as if a colleague said it to you. If it would sound rude or baffling in person, rewrite it.`,
 "day": 16,
 "minutes": 5,
 "summary": "The best error message is the one a user never sees, and the second best helps them fix the problem in one step.",
 "takeaways": [
  "Slips are execution errors, mistakes are planning errors, and they need different fixes.",
  "Prevent first with constraints, defaults, previews and distance between risky controls.",
  "Prefer undo over confirmation dialogs, which people click through by habit.",
  "Error messages should say what happened, how to fix it, and appear next to the problem.",
  "Never discard the user's input when an error occurs."
 ],
 "terms": [
  [
   "Slip",
   "An error where the person has the right intention but performs the wrong action."
  ],
  [
   "Mistake",
   "An error caused by a wrong plan or misunderstanding, executed correctly."
  ],
  [
   "Forcing function",
   "A design constraint that prevents an action until a condition is met."
  ]
 ],
 "reflect": "Pick one destructive action in a product you use (delete, cancel, publish). Sketch how you would make it reversible instead of confirmed, and rewrite its error or confirmation text in plain language.",
 "links": [
  {
   "label": "Nielsen Norman Group - Error-message guidelines",
   "url": "https://www.nngroup.com/articles/error-message-guidelines/"
  },
  {
   "label": "Nielsen Norman Group - 10 Usability Heuristics",
   "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
  }
 ],
 "video": {
  "label": "Search: error prevention UX slips and mistakes",
  "url": "https://www.youtube.com/results?search_query=error+prevention+ux+slips+and+mistakes"
 },
 "quiz": [
  {
   "q": "A user means to press Save but taps Delete because the buttons are adjacent. What kind of error is this?",
   "options": [
    "A mistake",
    "A violation of consistency",
    "A slip",
    "A mental model gap"
   ],
   "answer": 2,
   "why": "The intention was right but the action was wrong, which is a slip. Spacing and visual distinction reduce slips."
  },
  {
   "q": "Which is an example of a mistake rather than a slip?",
   "options": [
    "Choosing Pause because its label seemed to mean Cancel",
    "Typing a transposed digit",
    "Tapping the wrong adjacent icon",
    "Double-clicking by accident"
   ],
   "answer": 0,
   "why": "A mistake follows from a wrong plan or understanding, here caused by an ambiguous label."
  },
  {
   "q": "Why are Are you sure? dialogs a weak protection?",
   "options": [
    "They load too slowly",
    "They cannot be styled",
    "They are not accessible by definition",
    "People learn to click through them by habit"
   ],
   "answer": 3,
   "why": "Repeated confirmations become routine and are dismissed without reading."
  },
  {
   "q": "Which approach does the lesson recommend for most reversible actions?",
   "options": [
    "Add a confirmation dialog to each",
    "Offer undo after the action",
    "Hide the action in a menu",
    "Disable the action by default"
   ],
   "answer": 1,
   "why": "Undo removes fear without adding friction to every action, as in undo send."
  },
  {
   "q": "Which error message follows the lesson's guidance?",
   "options": [
    "Invalid input",
    "Error 422",
    "You entered the wrong password",
    "Passwords must be at least 12 characters"
   ],
   "answer": 3,
   "why": "It states the problem in plain language and implies the fix, without blame or codes."
  },
  {
   "q": "A form fails validation on one field and clears all the others. What principle is broken?",
   "options": [
    "Use constraints",
    "Preserve the user's work",
    "Show a preview",
    "Increase distance between controls"
   ],
   "answer": 1,
   "why": "Recovery should keep the data already entered so people do not repeat effort."
  },
  {
   "q": "What is a sensible compromise for timing field validation?",
   "options": [
    "Validate on blur, then update live once flagged",
    "Only validate on submit",
    "Validate every keystroke from the start",
    "Never validate until the server responds"
   ],
   "answer": 0,
   "why": "Validating on blur avoids heckling mid-typing, and live updates after flagging clear the error quickly."
  },
  {
   "q": "Why should an error not rely on red colour alone?",
   "options": [
    "Red looks dated",
    "Red is reserved for success",
    "Some users cannot perceive the colour difference or use a screen reader",
    "Colour slows down page loading"
   ],
   "answer": 2,
   "why": "Pairing colour with an icon and text ensures people with colour vision deficiency or assistive tech get the message."
  }
 ]
},
{
  body: `## Visibility of system status

Nielsen's first heuristic says the system should keep users informed about what is going on, through appropriate feedback within a reasonable time. It is first for a reason. When an interface is silent, people cannot tell whether their action registered, whether the system is working, or whether it has failed. They respond the way people respond to a silent elevator: they press again, wander off, or lose trust.

Feedback answers three questions at any moment: Where am I? What is happening? What can I do next? Progress indicators, selected states, confirmation messages and changes in the interface all serve those answers.

## The three response time limits

The research behind response times is older than most interfaces. Robert Miller published a taxonomy of response times in 1968, and Jakob Nielsen later summarised practical limits that are still widely cited, which themselves follow from human perception research:

- **About 0.1 seconds.** The response feels instantaneous. The person feels they directly caused the outcome, as when dragging an object or typing. No special feedback is needed.
- **About 1 second.** The person's flow of thought stays uninterrupted, though they notice a delay. No spinner is needed, but the delay should not be longer.
- **About 10 seconds.** The limit of keeping attention on the task. Beyond it, people turn to other things, so you need clear progress indication and ideally a way to continue elsewhere or cancel.

These numbers are guides, not precise laws, but they give a useful vocabulary. Treat them as a way to decide what kind of feedback an operation needs.

## Choosing the right indicator

The correct pattern depends on duration and on what you can tell the user.

1. **Instant (under about a second).** Show the result, and perhaps a subtle state change such as a button pressing in. Avoid flashing a spinner that disappears immediately; the flicker is worse than no indicator.
2. **Short and unknown (one to ten seconds).** A looped spinner or indeterminate bar tells the person the system is alive. Spinners say nothing about how long to wait, so keep them for short waits.
3. **Long or measurable (over ten seconds).** Use a determinate progress bar with percent, steps or time estimate. People tolerate waiting more when they can see it progressing, and an estimated time helps them decide whether to stay.
4. **Background work.** Let people carry on, and notify them when complete, as with file uploads and exports.

## Perceived performance

Actual speed and perceived speed are different things, and design can influence the second. Skeleton screens, which show the page structure in grey before the content loads, make a wait feel purposeful, and progressive loading lets people begin reading while the rest arrives. Optimistic updates show the result of an action immediately and reconcile with the server later, as chat apps do when they show your message instantly with a small sending indicator. If the server rejects the action, you must show the failure and let the person retry, otherwise optimism becomes deception.

Animation can mask short delays, but it can also add them. A decorative transition that makes every screen take 600 milliseconds will feel sluggish regardless of how fast the server is.

## Feedback for every action

Each interactive element needs states that show the system received the input: hover, focus, pressed, loading, disabled, success and failure. A button that does nothing visible on click invites double submissions, which can create duplicate orders. Prevent those by switching the button to a loading state and disabling repeat clicks.

Confirmation messages should be proportionate. A toast saying Saved is fine for a settings change; a full-page confirmation with an order number is right for a purchase. Make toasts last long enough to read, and make sure screen readers are notified, for example through a live region, otherwise the status exists only for sighted users.

## Showing system state in context

Status is not only about loading. A good interface displays the current state persistently: which filter is active, whether you are online, whether a draft is saved, which step in a checkout you are on, which items are selected. Navigation highlights, breadcrumbs and step indicators answer the where-am-I question. Offline indicators and sync status for collaborative tools prevent the most painful surprises, such as discovering that an hour of work never saved.

## Common mistakes

- Infinite spinners with no timeout or error state.
- Progress bars that stall at 99 percent or move backwards, which erode trust.
- Silent failures: an action fails and nothing says so.
- Blocking the entire screen with a loader when only one region is loading.
- Overly chatty feedback that interrupts people for trivial events.

## Applying it

Time the main operations in a product you work on. Sort each into the three limits and check that the feedback matches: nothing for instant, a lightweight indicator for short waits, and progress plus escape for long ones. Then test your flows on a throttled connection. The status story that looks fine on office wifi often falls apart on a slow mobile network.`,
 "day": 17,
 "minutes": 5,
 "summary": "People need to know what the system is doing, and what they perceive as fast depends on thresholds that have barely changed in fifty years.",
 "takeaways": [
  "Visibility of system status is Nielsen's first heuristic: always tell people what is happening.",
  "Rough limits of 0.1s, 1s and 10s guide what feedback an operation needs.",
  "Use spinners for short unknown waits and determinate progress for long ones.",
  "Skeleton screens and optimistic updates improve perceived speed, provided failures are shown.",
  "Every interactive element needs visible states, and status messages should reach screen readers."
 ],
 "terms": [
  [
   "Perceived performance",
   "How fast a system feels to the user, which can differ from measured speed."
  ],
  [
   "Optimistic update",
   "Showing the result of an action immediately and reconciling with the server afterwards."
  ],
  [
   "Skeleton screen",
   "A placeholder layout shown while content loads."
  ]
 ],
 "reflect": "Throttle your browser to a slow 3G connection and walk through one key flow in a product you design. Note every moment where you were unsure what was happening, and sketch the feedback you would add.",
 "links": [
  {
   "label": "Nielsen Norman Group - Response Times: The 3 Important Limits",
   "url": "https://www.nngroup.com/articles/response-times-3-important-limits/"
  },
  {
   "label": "Nielsen Norman Group - Progress Indicators Make a Slow System Less Insufferable",
   "url": "https://www.nngroup.com/articles/progress-indicators/"
  }
 ],
 "video": {
  "label": "Search: visibility of system status UX feedback",
  "url": "https://www.youtube.com/results?search_query=visibility+of+system+status+ux+feedback"
 },
 "quiz": [
  {
   "q": "Which heuristic is first on Nielsen's list?",
   "options": [
    "Visibility of system status",
    "Error prevention",
    "Consistency and standards",
    "Recognition rather than recall"
   ],
   "answer": 0,
   "why": "Visibility of system status is the first heuristic."
  },
  {
   "q": "At roughly what response time does a system feel instantaneous?",
   "options": [
    "About 1 second",
    "About 5 seconds",
    "About 10 seconds",
    "About 0.1 seconds"
   ],
   "answer": 3,
   "why": "Around 0.1 seconds the person feels they directly caused the result."
  },
  {
   "q": "What is the main limit at about 10 seconds?",
   "options": [
    "Users stop noticing delay",
    "The limit of keeping attention on the task",
    "Servers time out",
    "Animations stop being smooth"
   ],
   "answer": 1,
   "why": "Beyond about ten seconds people turn to other things, so progress and escape routes are needed."
  },
  {
   "q": "Which indicator is best for an operation likely to take 40 seconds?",
   "options": [
    "No indicator",
    "A flashing spinner",
    "A tooltip",
    "A determinate progress bar with an estimate"
   ],
   "answer": 3,
   "why": "Long, measurable waits benefit from determinate progress that shows how far along things are."
  },
  {
   "q": "A chat app shows your message instantly and syncs later. What is this called?",
   "options": [
    "Skeleton screen",
    "Optimistic update",
    "Progressive disclosure",
    "Debouncing"
   ],
   "answer": 1,
   "why": "Optimistic updates show the outcome immediately and reconcile with the server afterwards."
  },
  {
   "q": "Why is a spinner that flashes for a fraction of a second problematic?",
   "options": [
    "The flicker can feel worse than no indicator",
    "It consumes bandwidth",
    "It violates colour contrast",
    "It blocks keyboard focus"
   ],
   "answer": 0,
   "why": "For near-instant operations a flickering indicator adds noise; show the result instead."
  },
  {
   "q": "A Pay button does nothing visible when clicked and users click again. What should you add?",
   "options": [
    "A larger button",
    "A tooltip on hover",
    "A loading state and disable repeat clicks",
    "A confirmation dialog after payment only"
   ],
   "answer": 2,
   "why": "Visible loading state plus preventing repeat submission avoids duplicate orders."
  },
  {
   "q": "What must accompany an optimistic update that the server rejects?",
   "options": [
    "Nothing, it can be ignored",
    "A page reload",
    "A visible failure and a way to retry",
    "A longer animation"
   ],
   "answer": 2,
   "why": "Otherwise the interface would mislead the user into believing the action succeeded."
  }
 ]
},
{
  body: `## Consistency and standards

Nielsen's fourth heuristic states that users should not have to wonder whether different words, situations or actions mean the same thing. It also tells designers to follow platform and industry conventions. Together these express a simple fact: people carry expectations from everything else they use. Jakob Nielsen has called this Jakob's Law in popular summaries: users spend most of their time on other sites, so they prefer yours to work the same way as those they already know.

Consistency is not a matter of taste. Every inconsistency forces the person to stop, notice, and learn, and each of those steps draws on working memory that could have gone to their task.

## Four kinds of consistency

It helps to separate the layers, because designers often protect one and neglect others.

1. **Internal consistency.** Within your product, the same thing looks and behaves the same way. A primary button is always the same style; a date is always formatted the same way; Delete does not sometimes say Remove and sometimes Discard.
2. **External consistency.** Alignment with the platform or the wider ecosystem. A shopping cart icon links to a cart; a magnifying glass means search; the logo links home; swiping back works as on the operating system.
3. **Functional consistency.** The same action produces the same result in every context. If dragging reorders items in one list, it should do so in the others.
4. **Linguistic consistency.** The same terms for the same concepts across labels, help and error messages. Switching between Workspace, Project and Space for one idea creates confusion about whether there are three things.

## Why conventions work

Conventions are shared solutions that have been tested by millions of people. A top navigation bar, a hamburger or tab bar on mobile, underlined or coloured text for links, a coloured primary button, a form that submits with the Enter key: none of these is optimal in the abstract, yet they are efficient because nobody has to learn them. Each convention is a small tax you do not charge users.

That does not mean copying is always right. Conventions are good defaults, so departing from them should be a deliberate decision with a clear benefit. A novel navigation system might help a game or an art portfolio, but it is expensive for an invoicing tool. A useful test is to ask what the person gains from the difference, and whether it is worth the learning cost for the whole audience.

## Platform conventions

Native platforms provide strong standards. Apple's Human Interface Guidelines and Google's Material Design specify how navigation, controls, gestures and typography should behave. An iOS app that puts a back arrow at the bottom, or an Android app that ignores the system back gesture, feels wrong even to people who cannot say why. On the web, the shared conventions are looser but real: underlined links, clickable logos, browser back working as expected, and URLs that represent state.

Cross-platform products face a genuine tension: consistency across platforms for the brand versus consistency with each platform for the user. In general, favour the user's platform for behaviours and navigation, and use brand for visual identity.

## Consistency within a design system

Internal consistency is why design systems exist. Tokens, components and patterns make the consistent choice the easy choice. When you find yourself designing a one-off variant, ask whether a missing component or pattern is the underlying problem. Inconsistency usually accumulates through many small, individually reasonable decisions by different people over time. Audits that collect screenshots of every button or form in a product can make the drift visible, and teams are often surprised by the count.

## When to break the rules

Breaking a convention can be justified when it solves a real problem, serves a specific audience, or is the point of the experience. Even then, signal the difference clearly. If an icon is nonstandard, label it. If a gesture is novel, teach it at the moment it is needed. Respect the convention for critical actions such as navigating, paying and signing in, where surprises cost the most.

## Common mistakes

- Redesigning a familiar pattern for originality's sake, such as a unique form control that behaves unlike any other.
- Using the same icon for different meanings, or different icons for the same meaning.
- Letting terminology drift between design, marketing and engineering.
- Treating consistency as visual sameness only, ignoring behaviour and language.
- Enforcing consistency so rigidly that the pattern no longer suits the context.

## Applying it

Take a product you work on and run a quick consistency audit. Screenshot five screens and list every element that does the same job. Check how many visual treatments exist for it. Then write a mini glossary of the ten most important nouns and verbs in the product and check that each is used for exactly one thing. Compare your findings to two competitors to see which conventions the category has already settled.`,
 "day": 18,
 "minutes": 5,
 "summary": "Users spend most of their time in other people's products, so what they already know is the most valuable design material you have.",
 "takeaways": [
  "Users bring expectations from other products, so conventions lower learning cost.",
  "Consistency has internal, external, functional and linguistic layers.",
  "Break a convention only for a clear benefit, and signal the difference.",
  "Favour the platform's behaviour and use brand for visual identity.",
  "Design systems make the consistent option the easy option."
 ],
 "terms": [
  [
   "Jakob's Law",
   "Users prefer your product to work the same way as the other products they already know."
  ],
  [
   "External consistency",
   "Agreement with platform and industry conventions beyond your own product."
  ],
  [
   "Convention",
   "A widely shared pattern that people expect without being taught."
  ]
 ],
 "reflect": "Choose one concept in a product you design and list every label used for it across the interface, help text and emails. Pick one term and write the rule down.",
 "links": [
  {
   "label": "Laws of UX - Jakob's Law",
   "url": "https://lawsofux.com/jakobs-law/"
  },
  {
   "label": "Nielsen Norman Group - Consistency and Standards",
   "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
  }
 ],
 "video": {
  "label": "Search: consistency and standards usability heuristic",
  "url": "https://www.youtube.com/results?search_query=consistency+and+standards+usability+heuristic"
 },
 "quiz": [
  {
   "q": "What does Jakob's Law say?",
   "options": [
    "Users prefer the newest design trends",
    "Users read in an F pattern",
    "Every screen needs a primary action",
    "Users spend most of their time on other products and expect yours to work similarly"
   ],
   "answer": 3,
   "why": "Users bring expectations from the many other products they use."
  },
  {
   "q": "Which is an example of linguistic consistency?",
   "options": [
    "Using the same icon size",
    "Using one term for one concept everywhere",
    "Aligning all text left",
    "Matching brand colours"
   ],
   "answer": 1,
   "why": "Linguistic consistency means the same words for the same concepts."
  },
  {
   "q": "A product uses Workspace, Project and Space for the same idea. What is the likely problem?",
   "options": [
    "Slower page loading",
    "Lower colour contrast",
    "Reduced touch target size",
    "Users wonder whether they are three different things"
   ],
   "answer": 3,
   "why": "Different words for one concept make people wonder if they refer to different things."
  },
  {
   "q": "What is external consistency?",
   "options": [
    "Matching your marketing site",
    "Agreement with platform and industry conventions",
    "Identical layouts on every screen",
    "Using the same fonts everywhere"
   ],
   "answer": 1,
   "why": "External consistency is alignment with conventions beyond your own product."
  },
  {
   "q": "When is breaking a convention most justified?",
   "options": [
    "When it solves a real problem and is signalled clearly",
    "When the team wants a fresh look",
    "When a competitor does it",
    "Whenever the brand guidelines allow"
   ],
   "answer": 0,
   "why": "A departure needs a clear benefit that outweighs learning cost, and should be signalled."
  },
  {
   "q": "For a cross-platform product, what does the lesson generally recommend?",
   "options": [
    "Identical behaviour on all platforms",
    "Ignore the platform's back gesture",
    "Platform behaviour for navigation, brand for visual identity",
    "Use only web patterns"
   ],
   "answer": 2,
   "why": "Favour the user's platform for behaviour and navigation, and brand for visuals."
  },
  {
   "q": "Why do design systems support consistency?",
   "options": [
    "They remove the need for testing",
    "They forbid customisation entirely",
    "They make the consistent choice the easy choice",
    "They speed up servers"
   ],
   "answer": 2,
   "why": "Tokens, components and patterns embed consistent decisions so teams reuse them."
  },
  {
   "q": "You find nine different button styles in a product audit. What is the most likely cause?",
   "options": [
    "Small, individually reasonable decisions accumulating over time",
    "Deliberate branding",
    "A browser rendering bug",
    "Accessibility requirements"
   ],
   "answer": 0,
   "why": "Inconsistency usually accumulates gradually through many small decisions by different people."
  }
 ]
},
{
  body: `## Why biases matter to designers

Cognitive biases are systematic patterns in how people judge and decide. They are not stupidity; they are by-products of mental shortcuts that usually work well and sometimes mislead. The research tradition behind them is largely the work of Daniel Kahneman and Amos Tversky from the 1970s onward, summarised for general readers in Kahneman's book Thinking, Fast and Slow. Designers meet biases in two places: in users, whose choices are shaped by them, and in the design team, whose research and decisions are shaped by them too.

The second is often overlooked. A team that knows about anchoring will design better pricing pages, but a team that knows about confirmation bias will run better research.

## Biases that shape user behaviour

**Anchoring.** People rely heavily on the first piece of information they see. A product shown at a high original price makes the discounted price feel like a bargain. Anchors appear in pricing tables, default values and suggested donation amounts. Used honestly, an anchor helps people calibrate. Used deceptively, with an invented original price, it becomes manipulation.

**Default effect.** People tend to stay with pre-selected options because changing them takes effort and the default implies a recommendation. A well-known illustration is the difference in organ donation rates between countries with opt-in and opt-out rules, discussed in research by Eric Johnson and Daniel Goldstein. Defaults are among the most powerful design decisions you make, which is a reason to choose them on behalf of the user rather than the business.

**Loss aversion.** Prospect theory, from Kahneman and Tversky, holds that losses loom larger than equivalent gains. Phrases like Do not lose your progress or free trial ends tomorrow use it. It is effective and easy to abuse.

**Social proof.** People look to others to decide what is right. Reviews, usage counts and people also bought lists work because of it. They work badly when the proof is thin or visibly manufactured.

**Choice overload.** Sheena Iyengar and Mark Lepper's well-known jam study suggested that very large assortments can reduce purchasing. Later analyses found the effect depends on context, so treat it as a caution rather than a rule: curate options and use progressive disclosure where choices are many.

**Framing.** The same facts presented differently produce different decisions. 90 percent fat-free feels better than 10 percent fat. Medical and financial interfaces especially need careful framing.

**Peak-end rule.** People judge an experience largely by its most intense moment and its end, rather than the average. A smooth checkout that ends in a confusing confirmation will be remembered badly. Pay particular attention to the final step of a flow.

**Present bias.** People overvalue immediate rewards compared with later ones, which is why saving, exercise and security setup are hard to start and why immediate small rewards help.

## Biases that shape design teams

- **Confirmation bias.** Seeking and remembering evidence that supports what you already believe. In research, it appears as leading questions and as focusing on quotes that back your preferred direction.
- **False consensus effect.** Assuming others think like you. Designers and engineers are rarely typical users.
- **Curse of knowledge.** Once you know something, it is hard to imagine not knowing it. This is why expert-written copy confuses beginners.
- **Survivorship bias.** Studying only the people who stayed. Analysing only active users tells you nothing about why others left.
- **Sunk cost fallacy.** Continuing a failing direction because of effort already spent.
- **Availability bias.** Giving weight to what is vivid or recent, such as the last angry support ticket.

## Using biases responsibly

Awareness of a bias is a tool, not a licence. A helpful test: would the person endorse this nudge if they understood it fully and could see the alternative? Setting a default of automatic pension enrolment, which people can leave, passes the test for many. A pre-ticked box that signs people up for marketing email does not. The line between helpful nudges and exploitation is the subject of the next lesson on dark patterns.

## Common mistakes

- Treating a bias as a guaranteed trick, rather than a tendency that varies by context and population.
- Citing popular studies without checking whether they replicated. Several famous psychology findings have been challenged, so prefer evidence from your own testing.
- Using biases to increase conversion at the expense of user interest.
- Ignoring the team's own biases while analysing the user's.

## Applying it

Take one critical screen, such as a pricing page or onboarding choice, and list which biases it triggers, deliberately or not. For each, decide whether it helps the user, and adjust. Then, for your next research project, write down your expected result in advance. Comparing it with what you find is a quick way to see your own confirmation bias at work.`,
 "day": 19,
 "minutes": 6,
 "summary": "Human judgement follows predictable shortcuts, and knowing them helps you design better and spot your own blind spots.",
 "takeaways": [
  "Cognitive biases are predictable shortcuts, studied by Kahneman and Tversky among others.",
  "Anchoring, defaults, loss aversion, social proof and the peak-end rule strongly shape choices.",
  "Design teams have biases too: confirmation, false consensus, curse of knowledge and survivorship.",
  "Use nudges only if users would endorse them when fully informed.",
  "Treat bias findings as tendencies, and verify with your own testing."
 ],
 "terms": [
  [
   "Anchoring",
   "Over-reliance on the first piece of information encountered."
  ],
  [
   "Default effect",
   "The tendency to keep a pre-selected option."
  ],
  [
   "Peak-end rule",
   "Experiences are judged mainly by their most intense point and their ending."
  ],
  [
   "Confirmation bias",
   "Favouring evidence that supports existing beliefs."
  ]
 ],
 "reflect": "Pick a pricing, signup or checkout screen. List three biases it triggers, then rewrite one element so the nudge benefits the user and would still make sense if explained out loud.",
 "links": [
  {
   "label": "Laws of UX - Peak-End Rule",
   "url": "https://lawsofux.com/peak-end-rule/"
  },
  {
   "label": "Nielsen Norman Group - Articles hub",
   "url": "https://www.nngroup.com/articles/"
  }
 ],
 "video": {
  "label": "Search: cognitive biases in UX design",
  "url": "https://www.youtube.com/results?search_query=cognitive+biases+in+ux+design"
 },
 "quiz": [
  {
   "q": "Which researchers are most associated with the study of cognitive biases and prospect theory?",
   "options": [
    "Norman and Nielsen",
    "Kahneman and Tversky",
    "Fitts and Hick",
    "Miller and Gestalt psychologists"
   ],
   "answer": 1,
   "why": "Kahneman and Tversky founded the heuristics-and-biases research tradition and prospect theory."
  },
  {
   "q": "A pricing page shows a crossed-out high price beside the sale price. Which bias is used?",
   "options": [
    "Survivorship bias",
    "Sunk cost",
    "Present bias",
    "Anchoring"
   ],
   "answer": 3,
   "why": "The high price acts as an anchor against which the discount feels larger."
  },
  {
   "q": "Why are defaults powerful?",
   "options": [
    "Users read every option carefully",
    "Changing them takes effort and they imply a recommendation",
    "They are always legal",
    "They load faster"
   ],
   "answer": 1,
   "why": "People tend to stick with pre-selected options."
  },
  {
   "q": "Which statement about the peak-end rule is correct?",
   "options": [
    "The most intense moment and the ending weigh heavily",
    "Experiences are judged by the average of all moments",
    "Only the first impression matters",
    "Endings do not affect memory"
   ],
   "answer": 0,
   "why": "People remember the peak and end disproportionately, so the final step of a flow matters."
  },
  {
   "q": "Analysing only people who are still active users and ignoring those who left is an example of what?",
   "options": [
    "Framing",
    "Choice overload",
    "Survivorship bias",
    "Social proof"
   ],
   "answer": 2,
   "why": "Looking only at survivors hides the reasons others dropped out."
  },
  {
   "q": "Why does the lesson suggest caution about the jam study on choice overload?",
   "options": [
    "It was never published",
    "It only applies to food",
    "Later analyses found the effect depends on context",
    "It contradicts loss aversion"
   ],
   "answer": 2,
   "why": "The effect is not universal, so treat it as a caution rather than a rule."
  },
  {
   "q": "Which test helps decide whether a nudge is acceptable?",
   "options": [
    "Would users endorse it if they fully understood it?",
    "Does it raise conversion?",
    "Do competitors use it?",
    "Is it cheap to build?"
   ],
   "answer": 0,
   "why": "A nudge users would endorse when informed respects their interests."
  },
  {
   "q": "A copywriter who knows the product well writes jargon-heavy onboarding copy. Which bias is at work?",
   "options": [
    "Availability bias",
    "Loss aversion",
    "Anchoring",
    "Curse of knowledge"
   ],
   "answer": 3,
   "why": "Once you know something it is hard to imagine not knowing it."
  }
 ]
},
{
  body: `## What dark patterns are

The term dark patterns was coined in 2010 by the UX designer Harry Brignull, who also maintains a catalogue of examples now hosted as Deceptive Design. He defines them as tricks used in websites and apps that make you do things you did not mean to, such as buying or signing up for something. The common thread is that the interface is designed to exploit predictable human behaviour against the person's own interests. Many designers now prefer the broader phrase deceptive design.

This matters beyond ethics. Regulators in several jurisdictions have begun to treat some of these practices as unlawful, and users who feel tricked lose trust in a product permanently.

## A taxonomy of common patterns

Several recurring types are worth recognising by name.

- **Roach motel.** Easy to get into, hard to get out of. Signing up takes one click; cancelling requires a phone call or a hidden multi-step process.
- **Confirmshaming.** Wording the decline option to make the person feel foolish or guilty: No thanks, I prefer paying full price.
- **Hidden costs.** Fees that appear only at the final checkout step, after the person has invested time.
- **Sneak into basket.** Adding extra items, such as insurance, without clear consent.
- **Forced continuity.** A free trial converts to a paid plan without a clear reminder, often with the card details already collected.
- **Misdirection.** Using visual emphasis so the option the business wants stands out while the user's preferred option is a faint link.
- **Privacy zuckering.** Tricking people into sharing more personal data than they intended. The name refers to Mark Zuckerberg, though the pattern appears across the industry.
- **Disguised ads.** Ads styled to look like content or navigation.
- **Nagging.** Repeated prompts, such as asking again and again to turn on notifications, with no permanent no.
- **Fake urgency and scarcity.** Countdown timers that reset or claims such as Only 2 left that are untrue.

## Persuasion versus manipulation

Not all persuasion is dark. Clear benefits, honest social proof and sensible defaults help people make decisions. The distinction is about whose interests are served and whether the person's autonomy is respected. Some questions that help:

1. **Transparency.** Would the design still work if the person knew exactly how and why it was built that way?
2. **Symmetry.** Is declining as easy as accepting? Is cancelling as easy as signing up?
3. **Accuracy.** Is everything the interface claims true?
4. **Benefit.** Does the person end up better off by their own standards?

Brignull and others emphasise symmetry in particular. A cancellation flow that takes ten steps when signup took one fails the test regardless of how polished it looks.

## Why teams drift into it

Dark patterns rarely start as villainy. They tend to emerge from metrics. When a team is rewarded for sign-ups, conversion or reducing churn, an A/B test will faithfully show that a hidden cancel button reduces churn. The number goes up, the pattern ships, and nobody has decided to deceive anyone. Short-term metrics reward manipulation, while its costs, in complaints, refunds, lost trust and regulatory risk, show up later and elsewhere.

Designers can interrupt this. Treat guardrail metrics such as complaint rates, refund requests, support contacts about cancellation and long-term retention as equal partners to conversion. Ask who benefits from a proposed change, and say it aloud in the meeting.

## Law and regulation

Regulation is moving. The European Union's Digital Services Act and rules on consumer protection and data privacy such as GDPR place limits on deceptive interface design, particularly around consent. In the United States, the Federal Trade Commission has taken action on practices such as hard-to-cancel subscriptions. Rather than memorising legal details, which vary and change, take the practical lesson: consent must be informed and freely given, and an interface that obscures it is a legal risk as well as an ethical one.

## What to do when asked to build one

You will occasionally be asked to ship something questionable. A few practical approaches:

- Name the pattern and the specific risk, without accusation: This is a roach motel pattern, and it may increase complaints and regulatory exposure.
- Offer an alternative that meets the underlying goal. If the goal is reducing churn, propose a pause option, a reminder before renewal or an honest exit survey.
- Show data on long-term effects where you can.
- Know your own line, and know in advance what you will not build.

## Common mistakes

- Assuming that because a pattern is common, it is acceptable.
- Treating ethics as separate from craft rather than part of it.
- Confusing a clear call to action with coercion.
- Evaluating success only by short-term conversion.

## Applying it

Audit one cancellation flow and one consent banner, ideally in a product you use yourself. Count the steps for signing up versus leaving, and compare how the accept and decline options are styled. Write one sentence for each describing who benefits.`,
 "day": 20,
 "minutes": 6,
 "summary": "When persuasive design stops serving the user and starts working against them, it becomes a dark pattern, and designers are the ones who build it.",
 "takeaways": [
  "Dark patterns, a term coined by Harry Brignull, steer users against their own interests.",
  "Common types include roach motel, confirmshaming, hidden costs, forced continuity and fake urgency.",
  "Symmetry, transparency, accuracy and benefit help separate persuasion from manipulation.",
  "They usually emerge from short-term metrics rather than deliberate malice.",
  "Use guardrail metrics and propose honest alternatives when pressed to ship one."
 ],
 "terms": [
  [
   "Dark pattern",
   "An interface design that tricks users into actions they did not intend, to benefit the business."
  ],
  [
   "Roach motel",
   "A flow that is easy to enter but difficult to leave."
  ],
  [
   "Confirmshaming",
   "Guilt-inducing wording on the option to decline."
  ],
  [
   "Guardrail metric",
   "A measure monitored to ensure that optimising one goal does not cause harm elsewhere."
  ]
 ],
 "reflect": "Choose a subscription you have. Map the steps to cancel versus the steps to join, and sketch a cancellation flow that would pass the symmetry test while still giving the business a fair chance to retain the customer.",
 "links": [
  {
   "label": "Deceptive Design (Harry Brignull)",
   "url": "https://www.deceptive.design/"
  },
  {
   "label": "Nielsen Norman Group - Articles hub",
   "url": "https://www.nngroup.com/articles/"
  }
 ],
 "video": {
  "label": "Search: dark patterns deceptive design Harry Brignull",
  "url": "https://www.youtube.com/results?search_query=dark+patterns+deceptive+design+harry+brignull"
 },
 "quiz": [
  {
   "q": "Who coined the term dark patterns?",
   "options": [
    "Don Norman",
    "Jakob Nielsen",
    "Daniel Kahneman",
    "Harry Brignull"
   ],
   "answer": 3,
   "why": "Harry Brignull introduced the term in 2010."
  },
  {
   "q": "A service is easy to join online but cancelling needs a phone call. Which pattern is this?",
   "options": [
    "Confirmshaming",
    "Roach motel",
    "Misdirection",
    "Nagging"
   ],
   "answer": 1,
   "why": "Easy in, hard out is the roach motel."
  },
  {
   "q": "What is confirmshaming?",
   "options": [
    "Wording the decline option to make users feel guilty",
    "Hiding costs until checkout",
    "Adding items to the basket",
    "Repeating prompts"
   ],
   "answer": 0,
   "why": "Confirmshaming shames people into accepting by phrasing the decline option as foolish."
  },
  {
   "q": "Which question tests symmetry?",
   "options": [
    "Is the page fast?",
    "Are the colours accessible?",
    "Is declining or cancelling as easy as accepting or signing up?",
    "Does the claim have a citation?"
   ],
   "answer": 2,
   "why": "Symmetry means the exit path is as easy as the entry path."
  },
  {
   "q": "According to the lesson, how do dark patterns often emerge in teams?",
   "options": [
    "Through deliberate plans to deceive",
    "From accessibility audits",
    "Through short-term metrics that reward manipulation",
    "From visual design trends"
   ],
   "answer": 2,
   "why": "A/B tests optimising conversion or churn can reward manipulative patterns without anyone intending to deceive."
  },
  {
   "q": "What is a guardrail metric?",
   "options": [
    "A measure watched to ensure optimising one goal does not cause harm elsewhere",
    "A security check",
    "A visual grid",
    "A legal requirement for all firms"
   ],
   "answer": 0,
   "why": "Guardrails such as complaints and refunds guard against harm from optimising conversion."
  },
  {
   "q": "Asked to build a hard-to-cancel flow to reduce churn, what does the lesson suggest?",
   "options": [
    "Build it quietly",
    "Refuse all work",
    "Hide it behind a settings page",
    "Name the pattern and propose honest alternatives such as a pause option"
   ],
   "answer": 3,
   "why": "Offering alternatives meeting the same goal keeps the conversation constructive."
  },
  {
   "q": "A countdown timer that resets every time the page loads is an example of what?",
   "options": [
    "Social proof",
    "Fake urgency",
    "Hidden costs",
    "Disguised ads"
   ],
   "answer": 1,
   "why": "Fake urgency uses untrue time pressure to push decisions."
  }
 ]
},
{
  body: `## What a heuristic evaluation is

A heuristic evaluation is an inspection method in which evaluators examine an interface and judge it against a set of recognised usability principles. It was developed by Jakob Nielsen and Rolf Molich in 1990, and Nielsen later refined the set of ten heuristics you met on Day 15. Nobody needs to recruit participants or build a lab, so it is cheap and fast. The price is that it relies on expert judgement rather than observed behaviour, so it finds likely problems rather than proven ones.

It is best used early, on a live product you want to improve, on a competitor's product, or before usability testing so that obvious problems are cleared first and test sessions can reveal subtler issues.

## Why more than one evaluator

Nielsen's research found that a single evaluator catches only a fraction of the problems, and that different evaluators find different problems. Aggregating the results of several people dramatically improves coverage. His commonly quoted recommendation is three to five evaluators, with diminishing returns beyond that. Evaluators should work independently first and only then compare findings, otherwise the first loud opinion shapes everyone's judgement.

Ideally evaluators include a mix of backgrounds: someone with usability expertise, someone with domain knowledge, and someone close to the technology. Domain knowledge helps spot problems in specialised workflows that a generalist would miss.

## The process

1. **Define scope and goals.** Decide which flows, user types and devices you are covering. Evaluating an entire product is not realistic; pick the critical tasks, such as sign-up, search and checkout.
2. **Choose the heuristics.** Nielsen's ten are the usual default. You can add domain-specific ones, such as for mobile, games or accessibility.
3. **Brief the evaluators.** Describe the users, their goals and the scenarios. An evaluator without user context will judge on personal preference.
4. **Individual passes.** Each evaluator goes through the interface at least twice: once to get a feel for the flow, once to examine individual elements against the heuristics. Record each problem as it is found.
5. **Consolidate.** Merge duplicates, discuss disagreements and agree on a single list.
6. **Rate severity.** Rank each problem so the team knows where to start.
7. **Report and recommend.** Present findings in a form the team can act on.

## Writing a good finding

A useful finding has several parts, and vague notes such as the navigation is confusing do not help anyone. Aim for:

- **Location.** The screen and element, with a screenshot.
- **Description.** What the problem is, in specific terms.
- **Heuristic violated.** The principle it breaks, which explains why it is a problem.
- **Evidence or consequence.** What is likely to happen to a user.
- **Severity.** The rating.
- **Recommendation.** A suggested direction, though not always a detailed solution.

An example: Checkout, step 2, the Continue button remains active when the postcode field is empty, then returns an error at the top of the page. Violates error prevention and visibility of system status. Users are likely to miss the error and abandon. Severity 3. Disable the button until the field is valid, or show an inline message.

## Severity ratings

Nielsen proposes a rating scale from 0 to 4: 0 means not a problem, 1 cosmetic, 2 minor, 3 major and 4 a usability catastrophe that must be fixed before release. Severity combines three factors: how frequently the problem occurs, how serious its impact is when it does, and how persistent it is, meaning whether users can learn to work around it. A rare problem that causes data loss may outrank a common one that is just irritating. Ratings from several evaluators can be averaged, because individual ratings are noisy.

## Strengths and limitations

Heuristic evaluation is quick, inexpensive and good at catching violations of well-known principles. It has real limits:

- It reflects evaluators' judgement, not actual users. It can miss problems that only arise from real contexts and can flag issues that users never experience, which are false positives.
- It is weaker at discovering what users need or why they behave as they do. For that you need research.
- Evaluators who are close to the product are prone to bias, and a heuristic list can encourage a checklist mentality.
- It tends to find many small issues but may not reveal the larger structural problems.

For these reasons, treat it as a complement to usability testing, not a replacement.

## Common mistakes

- Running it alone and treating the result as definitive.
- Listing opinions with no heuristic or evidence behind them.
- Skipping severity, leaving the team with an undifferentiated list of 80 items.
- Reporting only negatives. Note what works well, so it is preserved in future changes.
- Handing over a report without a conversation, so it is never acted on.

## Applying it

Run a mini evaluation with a colleague or two on a single flow, such as account creation in a product you know. Work independently, log ten findings each in the format above, then compare. Count how many problems were found by only one person. That number is the best argument you will ever have for using several evaluators.`,
 "day": 21,
 "minutes": 6,
 "summary": "A heuristic evaluation is a structured expert inspection that finds usability problems quickly, if you run it with discipline.",
 "takeaways": [
  "Heuristic evaluation is an expert inspection against recognised principles, developed by Nielsen and Molich.",
  "Three to five independent evaluators find far more problems than one.",
  "Strong findings state location, heuristic, consequence, severity and recommendation.",
  "Severity depends on frequency, impact and persistence, rated on a 0 to 4 scale.",
  "It complements usability testing; it cannot replace observing real users."
 ],
 "terms": [
  [
   "Heuristic evaluation",
   "An inspection method where experts judge an interface against usability principles."
  ],
  [
   "Severity rating",
   "A ranking of how serious a usability problem is."
  ],
  [
   "False positive",
   "A reported problem that real users would not actually experience."
  ]
 ],
 "reflect": "Pick one flow in a product you know and run a solo heuristic evaluation. Log at least eight findings in the format location, heuristic, consequence, severity and recommendation.",
 "links": [
  {
   "label": "Nielsen Norman Group - How to Conduct a Heuristic Evaluation",
   "url": "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/"
  },
  {
   "label": "Nielsen Norman Group - Severity Ratings for Usability Problems",
   "url": "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/"
  }
 ],
 "video": {
  "label": "Search: how to run a heuristic evaluation",
  "url": "https://www.youtube.com/results?search_query=how+to+run+a+heuristic+evaluation+ux"
 },
 "quiz": [
  {
   "q": "Who developed the heuristic evaluation method?",
   "options": [
    "Norman and Reason",
    "Nielsen and Molich",
    "Kahneman and Tversky",
    "Fitts and Hick"
   ],
   "answer": 1,
   "why": "Jakob Nielsen and Rolf Molich developed it in 1990."
  },
  {
   "q": "Why use several evaluators?",
   "options": [
    "Each finds different problems, so combined coverage is much better",
    "It reduces the cost",
    "It removes the need for severity ratings",
    "It guarantees no false positives"
   ],
   "answer": 0,
   "why": "Individual evaluators catch only a fraction of problems and overlap partially."
  },
  {
   "q": "What should evaluators do before comparing results?",
   "options": [
    "Agree on a single list",
    "Discuss each screen together",
    "Work independently",
    "Skip the second pass"
   ],
   "answer": 2,
   "why": "Independent work prevents one loud opinion from shaping everyone's judgement."
  },
  {
   "q": "Which is NOT one of the three factors contributing to severity?",
   "options": [
    "Frequency",
    "Impact",
    "Visual attractiveness",
    "Persistence"
   ],
   "answer": 2,
   "why": "Severity combines frequency, impact and persistence."
  },
  {
   "q": "On Nielsen's scale, what does a rating of 4 mean?",
   "options": [
    "Usability catastrophe to fix before release",
    "Cosmetic only",
    "Minor problem",
    "Major problem"
   ],
   "answer": 0,
   "why": "4 indicates a catastrophe that must be fixed before release."
  },
  {
   "q": "A finding says the navigation is confusing. What is wrong with it?",
   "options": [
    "Nothing, it is concise",
    "It is too positive",
    "It has a severity rating",
    "It has no location, heuristic, consequence or recommendation"
   ],
   "answer": 3,
   "why": "Useful findings are specific and linked to a heuristic and consequence."
  },
  {
   "q": "What is a limitation of heuristic evaluation?",
   "options": [
    "It needs a lab",
    "It reflects expert judgement, not observed user behaviour",
    "It cannot be repeated",
    "It only finds colour problems"
   ],
   "answer": 1,
   "why": "Because it relies on expert judgement it may produce false positives and miss real-context problems."
  },
  {
   "q": "When is heuristic evaluation especially useful?",
   "options": [
    "Only after launch",
    "When you need to learn user motivations",
    "When you need statistical significance",
    "Before usability testing, to clear obvious problems"
   ],
   "answer": 3,
   "why": "It is cheap and quick, so it helps clear obvious issues before testing."
  }
 ]
},
{
  body: `## Start with the decision, not the method

Many research projects fail before they begin because the team asks for research without saying what they will do with the answer. A useful starting point is to ask: what decision will this research inform, and what would we do differently depending on what we learn? If the answer is nothing, do not run the study. Research that exists to confirm a decision already made is theatre.

From the decision you derive a research question, and from the question you choose a method. Doing it in the other order, picking a favourite method and then looking for a question, is a common and expensive habit.

## Good research questions

A research question states what you need to understand. Weak questions are vague, such as What do users think of our app? Strong questions are specific and answerable: How do first-time freelancers decide which invoicing tool to trust? Why do people abandon the checkout after adding delivery details?

Some guidelines:

- Frame questions around behaviour, needs and context, not around your solution.
- Keep them open enough to allow surprise, but narrow enough to answer in the time you have.
- Separate the research question, which is what you want to learn, from interview or survey questions, which are what you ask participants. You rarely ask the research question directly.
- Write down assumptions and hypotheses so that you can later check what you got wrong.

## Generative and evaluative research

Research serves different purposes at different stages. **Generative** (or exploratory) research seeks to understand people, problems and opportunities before solutions exist: interviews, field studies, diary studies. **Evaluative** research assesses a specific design or product: usability testing, A/B tests, heuristic review. Teams often jump to evaluative methods because they are concrete, and skip discovery, then discover too late that they refined the wrong thing.

## Attitudinal and behavioural, qualitative and quantitative

Christian Rohrer's widely used framework from the Nielsen Norman Group arranges methods on two axes.

- **Attitudinal versus behavioural.** What people say versus what people do. Interviews and surveys capture attitudes; analytics and usability tests capture behaviour. Because stated and actual behaviour often differ, it helps to combine both.
- **Qualitative versus quantitative.** Qualitative methods explain why and how, using small samples and rich data. Quantitative methods measure how many and how much, using larger samples and numerical data.

A common summary is that qualitative research gives you insight into why something happens, while quantitative research tells you how widespread it is. Neither is better; they answer different questions.

## Choosing a method

Match method to question and context.

1. **What do people need and how do they work today?** Interviews, contextual inquiry, diary studies.
2. **Can people use this design?** Usability testing, moderated or unmoderated.
3. **How many people feel or do this?** Surveys, analytics.
4. **How should we organise our content?** Card sorting, tree testing.
5. **Which version performs better?** A/B testing, which needs enough traffic.
6. **Why did this metric move?** Combine analytics with session replays and follow-up interviews.

Practical constraints matter as well: time, budget, access to participants, and how much risk the decision carries. A small, low-risk change may need only a quick guerrilla test, while a major strategic bet warrants deeper work.

## Scoping and planning

A research plan is short but explicit. It typically contains:

- Background and the decision to be informed.
- Research questions and assumptions.
- Method and why it fits.
- Participants: who, how many, and how you will recruit them. Define screening criteria clearly, since the wrong participants invalidate everything.
- Materials: discussion guide, tasks, prototype.
- Timeline and logistics.
- How results will be shared, and with whom.

For qualitative studies, a small number of participants per distinct user group often reveals the main patterns. Nielsen has suggested five users per round for usability testing as an efficient approach when you iterate. This is a guide for finding problems, not for measuring statistics, and more groups require more participants.

Involve stakeholders early. People who help shape the questions and watch sessions are far more likely to act on the findings.

## Common mistakes

- Starting with the method, not the question.
- Asking users what they want instead of studying what they do.
- Recruiting friends, colleagues or only the most enthusiastic customers.
- Trying to answer ten questions in one study.
- Treating research as a phase at the end, not a continuous practice.
- Not recording assumptions, so you cannot tell what was learned.

## Applying it

Take a current project and write a one-page plan. State the decision it informs in a single sentence, then two research questions, the method and a recruiting screener with three criteria. Share it with a stakeholder and ask what they would do differently depending on each possible result. If they cannot say, sharpen the question.`,
 "day": 22,
 "minutes": 6,
 "summary": "Good research starts long before the first participant: with a sharp question, the right method and honest scope.",
 "takeaways": [
  "Start with the decision the research will inform, not with a favourite method.",
  "Good research questions are specific, open enough for surprise and not tied to your solution.",
  "Generative research explores problems, evaluative research tests solutions.",
  "Methods differ on attitudinal versus behavioural and qualitative versus quantitative axes.",
  "A short plan with scope, participants and sharing strategy prevents wasted studies."
 ],
 "terms": [
  [
   "Generative research",
   "Exploratory research done to understand people and problems before designing solutions."
  ],
  [
   "Evaluative research",
   "Research that assesses how well a specific design works."
  ],
  [
   "Screener",
   "A short set of questions used to select suitable participants."
  ]
 ],
 "reflect": "Write a one-page research plan for a real or imagined project: the decision, two research questions, chosen method, and a three-criterion participant screener.",
 "links": [
  {
   "label": "Nielsen Norman Group - When to Use Which User-Research Method",
   "url": "https://www.nngroup.com/articles/which-ux-research-methods/"
  },
  {
   "label": "Nielsen Norman Group - Why You Only Need to Test with 5 Users",
   "url": "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/"
  }
 ],
 "video": {
  "label": "Search: how to plan UX research questions and methods",
  "url": "https://www.youtube.com/results?search_query=how+to+plan+ux+research+questions+and+methods"
 },
 "quiz": [
  {
   "q": "What should you ask first when planning research?",
   "options": [
    "What decision will this inform?",
    "Which tool is cheapest?",
    "How many users can we recruit?",
    "Which method do we like?"
   ],
   "answer": 0,
   "why": "Research should exist to inform a decision, which shapes the question and method."
  },
  {
   "q": "Which is the strongest research question?",
   "options": [
    "What do users think of our app?",
    "Do users like blue?",
    "Why do people abandon checkout after adding delivery details?",
    "Is our design good?"
   ],
   "answer": 2,
   "why": "It is specific, behavioural and answerable."
  },
  {
   "q": "What is generative research?",
   "options": [
    "Testing a finished design",
    "Running an A/B test",
    "Exploring people and problems before solutions exist",
    "Auditing accessibility"
   ],
   "answer": 2,
   "why": "Generative research seeks to understand needs and opportunities."
  },
  {
   "q": "Which pairing is correct?",
   "options": [
    "Surveys capture attitudes; analytics capture behaviour",
    "Interviews capture behaviour; analytics capture attitudes",
    "Usability tests capture attitudes only",
    "Surveys give rich explanations of why"
   ],
   "answer": 0,
   "why": "Surveys capture what people say, analytics what they do."
  },
  {
   "q": "Qualitative research is best at answering which kind of question?",
   "options": [
    "How many people do this?",
    "What is the average value?",
    "Is the result statistically significant?",
    "Why and how does this happen?"
   ],
   "answer": 3,
   "why": "Qualitative methods explain why and how, using rich data from small samples."
  },
  {
   "q": "You need to know which of two checkout versions converts better. Which method fits?",
   "options": [
    "Diary study",
    "A/B test",
    "Card sort",
    "Contextual inquiry"
   ],
   "answer": 1,
   "why": "Comparing performance of versions at scale suits an A/B test, given enough traffic."
  },
  {
   "q": "Why does the screener matter?",
   "options": [
    "It speeds up scheduling",
    "It reduces cost of incentives",
    "It replaces the discussion guide",
    "Wrong participants can invalidate the findings"
   ],
   "answer": 3,
   "why": "If participants are not the target users, results do not apply."
  },
  {
   "q": "Why involve stakeholders early in research?",
   "options": [
    "To get free labour",
    "They are more likely to act on the findings",
    "To avoid writing a plan",
    "To reduce sample size"
   ],
   "answer": 1,
   "why": "People who help shape questions and observe sessions are more likely to use the results."
  }
 ]
},
{
  body: `## What interviews are for

User interviews are one-to-one conversations used to understand people's experiences, motivations, context and language. They are particularly good for exploring why people do things, how they currently solve a problem, and what words they use. They are not good for predicting future behaviour, measuring how many people feel something, or evaluating usability, where observing is better than asking.

The core difficulty is that people are poor reporters of their own behaviour. They forget, rationalise, and say what they believe you want to hear. Good interviewing is largely a craft of getting around these limits.

## Past behaviour beats future opinion

Rob Fitzpatrick's book The Mom Test makes a simple and useful point that echoes decades of research practice: ask about people's lives, not about your idea. Questions such as Would you use an app that does this? invite polite, optimistic and unreliable answers. People are bad at predicting what they will do. Instead, ask about specific past events: Tell me about the last time you booked a trip. What did you do first? That gives you facts and context rather than speculation.

Stories of real events reveal workarounds, frustrations and decisions that people would never think to mention in answer to an abstract question.

## Preparing

1. **Write a discussion guide.** Not a script, but a list of topics and a few key questions, ordered from broad to specific. Include a warm-up, the core topics and a close.
2. **Recruit well.** Use a screener to choose people who actually have the behaviour you are studying.
3. **Plan logistics.** Obtain consent for recording, test your tools, and have a note-taker if possible.
4. **Pilot.** Run one practice interview to check timing and wording.

Sessions of 30 to 60 minutes are typical, and fatigue sets in beyond that.

## Running the conversation

**Build rapport.** Begin with an easy, human question and explain that you are learning, not testing: there are no wrong answers.

**Ask open questions.** Open questions start with how, what, tell me about. Closed questions, answerable with yes or no, shut down detail.

**Avoid leading and loaded questions.** Do you find the search feature useful? presumes the answer. Try instead, How do you find things in the product? and let them bring up search, or not.

**Use the funnel.** Start broad, then narrow into detail on topics that matter.

**Follow up.** The best material usually comes from a second or third question. Useful probes include Can you tell me more about that? What happened next? Why was that important? Can you show me?

**Embrace silence.** After someone answers, wait a few seconds. People often fill the pause with the most honest or insightful part.

**Listen more than you talk.** A rough guide is that the participant should speak most of the time. Resist the urge to explain your design or defend it.

**Watch for the gap between words and actions.** If someone says they always read the instructions and then shows you a cluttered desk with none, trust the desk. Where possible, ask them to show you how they do the task, in their own environment.

## Common interviewing errors

- **Leading questions.** Suggesting the answer.
- **Asking about hypotheticals.** Would you, could you, if we built.
- **Pitching.** Describing your idea, which makes people polite.
- **Asking people to design.** Participants know their problems, not the best solutions.
- **Compliments as data.** That is a great idea is not evidence of demand. Commitments, such as time, money or an introduction, are stronger signals.
- **Interrupting and finishing sentences.**
- **Taking notes only on what confirms your hypothesis.**

## Capturing and sharing

Record with permission, and take light notes on key moments, quotes and your own observations, marked separately from what the participant said. Within a day, write a short summary of each session while it is fresh. Interviews generate large amounts of data, so decide how you will analyse it, a topic for the synthesis lesson later this week.

## Ethics

Obtain informed consent, explain how recordings and data will be used and stored, and allow people to skip any question or stop at any time. Treat sensitive topics with care and anonymise what you share. These obligations are not optional extras; they build the trust that makes honest answers possible.

## Applying it

Choose a task someone in your life performs regularly, such as planning meals or managing money. Write six open, non-leading questions based on past events, then run a fifteen minute interview. Review the recording afterwards and count how often you talked, led, or interrupted. Most people are surprised, and the count is the fastest way to improve.`,
 "day": 23,
 "minutes": 6,
 "summary": "An interview is a skilled conversation, and its quality depends mostly on what you refrain from saying.",
 "takeaways": [
  "Interviews explore why and how; they do not predict future behaviour or measure prevalence.",
  "Ask about specific past events instead of hypotheticals about your idea.",
  "Use open, non-leading questions and probe with follow-ups.",
  "Silence and listening produce the richest material.",
  "Obtain consent and treat the data with care."
 ],
 "terms": [
  [
   "Discussion guide",
   "A flexible outline of topics and questions for an interview."
  ],
  [
   "Leading question",
   "A question that suggests or presumes a particular answer."
  ],
  [
   "Probe",
   "A follow-up prompt that draws out more detail."
  ]
 ],
 "reflect": "Run a fifteen minute interview with a friend about how they do a regular task. Use only open, past-focused questions, record it with permission, and count how many times you interrupted or led them.",
 "links": [
  {
   "label": "Nielsen Norman Group - User Interviews 101",
   "url": "https://www.nngroup.com/articles/user-interviews/"
  },
  {
   "label": "The Mom Test (Rob Fitzpatrick)",
   "url": "https://www.momtestbook.com/"
  }
 ],
 "video": {
  "label": "Search: user interview techniques open questions",
  "url": "https://www.youtube.com/results?search_query=user+interview+techniques+open+questions"
 },
 "quiz": [
  {
   "q": "What are interviews best suited for?",
   "options": [
    "Measuring how many users want a feature",
    "Evaluating usability metrics",
    "Understanding why people do things and the context of their lives",
    "Predicting future behaviour"
   ],
   "answer": 2,
   "why": "Interviews explore motivations, context and language."
  },
  {
   "q": "Which question follows The Mom Test advice?",
   "options": [
    "Would you use an app like this?",
    "Do you think this idea is great?",
    "Tell me about the last time you booked a trip",
    "How much would you pay for this?"
   ],
   "answer": 2,
   "why": "Ask about specific past events, not opinions on your idea."
  },
  {
   "q": "Which is an open question?",
   "options": [
    "How do you find things in the product?",
    "Did you like the checkout?",
    "Is search useful?",
    "Do you always read emails?"
   ],
   "answer": 0,
   "why": "Open questions begin with how or what and invite detailed answers."
  },
  {
   "q": "Why is silence useful after an answer?",
   "options": [
    "It saves time",
    "It signals disapproval",
    "It ends the interview",
    "People often add the most honest detail to fill the pause"
   ],
   "answer": 3,
   "why": "A pause invites elaboration."
  },
  {
   "q": "A participant says that is a great idea. How should you treat this?",
   "options": [
    "Strong evidence of demand",
    "Not much evidence; a commitment is a stronger signal",
    "Proof of usability",
    "A reason to stop probing"
   ],
   "answer": 1,
   "why": "Compliments are cheap. Time, money or an introduction are stronger signals."
  },
  {
   "q": "Why should you avoid describing your idea in interviews?",
   "options": [
    "It breaks confidentiality",
    "It makes interviews too short",
    "It is illegal",
    "Pitching makes participants polite and biases answers"
   ],
   "answer": 3,
   "why": "People tend to be polite and tell you what you want to hear."
  },
  {
   "q": "What does a participant's cluttered desk contradict when they claim to always read instructions?",
   "options": [
    "The consent form",
    "Their words, which you should weigh against what you observe",
    "The discussion guide",
    "Nothing"
   ],
   "answer": 1,
   "why": "Observation of behaviour can contradict reported behaviour, and behaviour is more reliable."
  },
  {
   "q": "What is the purpose of a pilot interview?",
   "options": [
    "To check timing and wording",
    "To collect final data",
    "To recruit participants",
    "To replace consent"
   ],
   "answer": 0,
   "why": "A practice session reveals problems in the guide before real sessions."
  }
 ]
},
{
  body: `## What surveys can and cannot do

A survey collects self-reported answers from many people using a fixed set of questions. It is a quantitative attitudinal method, good for measuring how common an opinion, need or behaviour is, comparing groups, tracking change over time, and testing hypotheses that emerged from qualitative work. It is poor at discovering things you did not already think to ask about, explaining why people feel as they do, or measuring what they actually do.

A useful sequence is to explore with interviews first, so you know what to ask and in what words, then use a survey to see how widespread what you found is.

## Define the objective first

As with every method, begin with the decision. Write down what you want to learn and how you will use each question. A good test for every item: if the answers came back, what would we do differently? If nothing, cut it. Long surveys have lower completion rates and worse data, because tired respondents begin answering carelessly.

## Writing good questions

The survey methodology literature, from work such as Don Dillman's tailored design method, stresses that wording effects are large. Practical rules include:

- **One idea per question.** How satisfied are you with the speed and the design? is double-barrelled, so you cannot interpret the answer.
- **Neutral wording.** Avoid loaded or leading phrasing: How much do you love our new feature? Ask How would you rate the new feature?
- **Plain language.** Avoid jargon and acronyms participants may not know.
- **Specific time frames.** In the last month, how often did you use X? is more accurate than Do you often use X?
- **Avoid absolutes.** Always and never push respondents to disagree with sensible statements.
- **Provide balanced, exhaustive options.** Include an Other or None choice when relevant, and make sure categories do not overlap, for example 18-25 and 25-34.
- **Allow Not applicable or Prefer not to say** where forced answers would produce junk data.

## Question types

**Closed questions** offer fixed options and are easy to analyse: multiple choice, ranking, rating scales. **Open questions** allow free text and give richer insight, but need coding and are costly to analyse, so use them sparingly, usually at the end or following a closed question.

**Rating scales** need care. A Likert scale presents statements with agreement levels, typically five or seven points from strongly disagree to strongly agree. Label every point, not just the ends, keep the direction consistent across the survey, and include a neutral midpoint unless you have a reason not to. Be aware that people often favour agreement, a pattern called acquiescence bias.

## Order and structure

Start with easy, engaging questions, and place sensitive or demographic questions later. Group related questions, because earlier questions can influence later answers, known as order effects. Where it matters, randomise the order of options to reduce primacy effects, where people choose the first options more often. Show progress so respondents know how much remains, and test on mobile because many people will answer there.

## Sampling and bias

Who answers matters as much as what is asked. If you survey only people who visit your site and respond to a pop-up, you hear from the engaged and the vocal. This is **self-selection bias**. **Non-response bias** arises when those who do not respond differ systematically from those who do. Statements about the whole population are only reliable if your sample is representative of it. For a tool used by a defined audience, you can reason about this; for general claims, you often cannot. Be modest in what you conclude, and always report how many people responded and how they were reached.

Sample size depends on the precision you need and on how many subgroups you want to compare. Small samples can still guide decisions if you treat them as directional.

## Common survey instruments

Standardised questionnaires save you from reinventing and validating your own. The System Usability Scale, a ten-item questionnaire created by John Brooke, produces a single score for perceived usability and is widely used for benchmarking. Net Promoter Score, built on one likelihood-to-recommend question, is popular in business, though it says little about why and has its critics as a design metric. You will explore measurement instruments more in the product track.

## Common mistakes

- Double-barrelled, leading or jargon-filled questions.
- Surveys that are too long.
- Asking people to predict their behaviour.
- Treating a few hundred self-selected responses as representative.
- Never piloting the survey. Ask two or three people to complete it aloud and note where they hesitate.
- Collecting data you never use.

## Applying it

Draft a survey of eight questions to learn how people manage their personal tasks. Rewrite each question until it is single-barrelled and neutral, then pilot it with two people and ask them to explain in their own words what each question means. Differences between their interpretation and your intent show you where wording needs fixing.`,
 "day": 24,
 "minutes": 6,
 "summary": "Surveys scale well and are easy to get wrong, because every word in a question shapes the answer you receive.",
 "takeaways": [
  "Surveys measure prevalence and attitudes at scale; they do not explain why or capture actual behaviour.",
  "Explore with interviews first, then quantify with a survey.",
  "Use single-idea, neutral, plain-language questions with balanced options.",
  "Label scale points, keep direction consistent and watch acquiescence bias.",
  "Self-selection and non-response bias limit what a sample can tell you."
 ],
 "terms": [
  [
   "Double-barrelled question",
   "A question that asks about two things at once."
  ],
  [
   "Likert scale",
   "A rating scale measuring agreement with a statement across ordered points."
  ],
  [
   "Self-selection bias",
   "Distortion arising because respondents choose whether to take part."
  ]
 ],
 "reflect": "Write eight survey questions on a topic of your choice, then edit each to remove double-barrelled or leading wording. Pilot with two people and note where their interpretation differed from your intent.",
 "links": [
  {
   "label": "Nielsen Norman Group - Writing Good Survey Questions",
   "url": "https://www.nngroup.com/articles/survey-best-practices/"
  },
  {
   "label": "Nielsen Norman Group - Articles hub",
   "url": "https://www.nngroup.com/articles/"
  }
 ],
 "video": {
  "label": "Search: how to write good survey questions UX research",
  "url": "https://www.youtube.com/results?search_query=how+to+write+good+survey+questions+ux+research"
 },
 "quiz": [
  {
   "q": "Surveys are best for which purpose?",
   "options": [
    "Discovering unknown needs",
    "Observing real behaviour",
    "Measuring how common an attitude or need is",
    "Explaining why users feel as they do"
   ],
   "answer": 2,
   "why": "Surveys quantify prevalence and compare groups."
  },
  {
   "q": "Which question is double-barrelled?",
   "options": [
    "How satisfied are you with the speed and the design?",
    "How satisfied are you with checkout speed?",
    "How often did you use X in the last month?",
    "How would you rate the new feature?"
   ],
   "answer": 0,
   "why": "It asks about two things, so the answer is uninterpretable."
  },
  {
   "q": "Why prefer In the last month, how often... to Do you often...?",
   "options": [
    "It is shorter",
    "It avoids Likert scales",
    "It removes bias entirely",
    "It gives a specific time frame, improving accuracy"
   ],
   "answer": 3,
   "why": "Specific time frames reduce vague interpretation."
  },
  {
   "q": "What is acquiescence bias?",
   "options": [
    "Preference for the first option",
    "A tendency to agree with statements",
    "Dropping out of surveys",
    "Giving extreme answers only"
   ],
   "answer": 1,
   "why": "Respondents often tend to agree, which can distort agreement scales."
  },
  {
   "q": "A pop-up survey gets answers only from highly engaged users. What problem does this show?",
   "options": [
    "Order effects",
    "Double-barrelling",
    "Primacy",
    "Self-selection bias"
   ],
   "answer": 3,
   "why": "People who choose to respond may differ from those who do not."
  },
  {
   "q": "Which age options are poorly designed?",
   "options": [
    "18-24, 25-34, 35-44",
    "18-25, 25-34, 35-44",
    "Under 18, 18-34, 35 and over",
    "Prefer not to say, 18-34, 35+"
   ],
   "answer": 1,
   "why": "The categories overlap at 25."
  },
  {
   "q": "Where should open-ended questions usually go?",
   "options": [
    "At the end or after a related closed question, used sparingly",
    "Everywhere",
    "Never",
    "Only at the start"
   ],
   "answer": 0,
   "why": "They are costly to analyse, so use them sparingly."
  },
  {
   "q": "Why pilot a survey?",
   "options": [
    "To increase response count",
    "To avoid ethics review",
    "To find where questions are misunderstood",
    "To choose a font"
   ],
   "answer": 2,
   "why": "Piloting reveals hesitation and different interpretations before launch."
  }
 ]
},
{
  body: `## The core idea

Usability testing means observing representative users as they attempt realistic tasks with a product or prototype, to find problems and to learn what works. Its power comes from the gap between what people say and what they do. In an interview someone may tell you a form is fine; in a test you watch them pause for twenty seconds over a field label. The principle, long emphasised by Jakob Nielsen and by Steve Krug in Do not make me think and Rocket Surgery Made Easy, is simple: test early, test often, and test with small numbers.

## Formative and summative

**Formative** testing happens during design and aims to find and fix problems. It is typically qualitative, with a handful of participants per round. **Summative** testing measures performance against benchmarks, for example comparing task completion between two versions, and needs larger samples to produce reliable numbers. This lesson concentrates on formative testing, which is what most product teams run.

## How many participants

Nielsen and Landauer's analysis suggested that about five users uncover most of the major usability problems in a given round, and that you learn more by running several small rounds with fixes between them than one large study. This claim has often been misread. It applies to finding problems in a single user group with a given set of tasks. Different user groups need their own participants, and if you need statistics, five is far too few. Treat it as a guide to efficient iteration, not a universal rule.

## Moderated and unmoderated

In **moderated** testing, a facilitator is present, in person or remote, who can ask follow-up questions and probe. It produces deeper insight and suits early prototypes, complex tasks and sensitive subjects. In **unmoderated** testing participants complete tasks alone, often recorded through a platform. It is quicker and cheaper, scales to more participants, and works well for clear, well-defined tasks, but you cannot probe, and confused participants may simply give up.

## Planning a test

1. **Set goals.** What do you most need to learn? Perhaps whether people can find the pricing, or complete signup.
2. **Select tasks.** Use realistic scenarios rather than instructions. Instead of Click the Settings menu, say You have changed your phone number and want your account updated. Scenarios give motivation without revealing the route.
3. **Recruit** participants who match your target users, using a screener.
4. **Prepare the prototype** so that the key paths work. Test the test: run a pilot.
5. **Decide what to measure.** Task success, time on task, errors, and satisfaction ratings, alongside observations.

## Running a session

Welcome the participant, explain that you are testing the design, not them, and that nothing they do is wrong. Ask them to think aloud, saying what they are looking at, thinking and expecting. The think-aloud protocol, drawn from cognitive psychology and adapted for usability by Clayton Lewis and others, exposes reasoning that would otherwise be invisible. Remind them gently if they fall silent.

As the facilitator, your discipline matters most.

- **Stay neutral.** Do not help, hint, or react to errors. If a participant asks Should I click here? answer with What would you do if I were not here?
- **Do not defend the design.** Your job is to learn.
- **Let them struggle** a reasonable amount, since that is where the findings are, but stop a task if the person is distressed or hopelessly stuck.
- **Probe afterwards.** After a task, ask what they expected, what was confusing, and what they would change.
- **Observe behaviour,** not just comments. Where did they hesitate, backtrack, misclick?

Invite teammates to observe, ideally in a shared room or remote stream. Seeing real users struggle is more persuasive than any report.

## Analysing and reporting

After the sessions, collect the observed problems, group duplicates, and rate their severity using frequency, impact and persistence, as in the heuristic evaluation lesson. Note how many participants hit each issue. Report in terms the team can act on: the problem, the evidence including a clip or quote, the severity, and a recommended fix. Include what worked well. Prioritise a small number of fixes that can be tested in the next round.

## Common mistakes

- Testing with colleagues or friends who know too much.
- Leading tasks that give away the answer.
- Asking opinions about the design instead of watching use: Do you like it? is less valuable than Where would you click?
- Helping participants too early.
- Running one big test at the end, when it is too late to change anything.
- Fixing every issue discovered, rather than the most severe.
- Over-reading small samples as statistical truth.

## Applying it

Choose a prototype or live page and write three scenario-based tasks. Run them with two or three people, asking each to think aloud. Take notes on what people did, not on what they said they would do. Afterwards list the top three problems and one recommended change for each. If you only have remote access, a free screen-sharing call is enough.`,
 "day": 25,
 "minutes": 7,
 "summary": "Watching a handful of real people try to use your design is still the most reliable way to find out whether it works.",
 "takeaways": [
  "Usability testing observes representative users doing realistic tasks to find problems.",
  "Formative tests find issues during design; summative tests measure performance and need larger samples.",
  "Small rounds of about five users per group, repeated with fixes, are an efficient pattern.",
  "Use scenarios, think-aloud and a neutral facilitator who does not help or defend.",
  "Report problems with evidence and severity, and test again."
 ],
 "terms": [
  [
   "Think-aloud protocol",
   "Participants verbalise their thoughts while completing tasks."
  ],
  [
   "Formative testing",
   "Testing during design to find and fix problems."
  ],
  [
   "Task scenario",
   "A realistic goal described without revealing the interface route."
  ]
 ],
 "reflect": "Write three scenario-based tasks for a prototype or live product. Run them with two people using think-aloud, and list the top three problems with a recommended fix each.",
 "links": [
  {
   "label": "Nielsen Norman Group - Usability Testing 101",
   "url": "https://www.nngroup.com/articles/usability-testing-101/"
  },
  {
   "label": "Nielsen Norman Group - Why You Only Need to Test with 5 Users",
   "url": "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/"
  }
 ],
 "video": {
  "label": "Search: usability testing Steve Krug demo",
  "url": "https://www.youtube.com/results?search_query=usability+testing+steve+krug+demo"
 },
 "quiz": [
  {
   "q": "What is the main strength of usability testing?",
   "options": [
    "It shows what people actually do rather than what they say",
    "It produces statistics for any claim",
    "It replaces interviews",
    "It needs no preparation"
   ],
   "answer": 0,
   "why": "It reveals the gap between stated and actual behaviour."
  },
  {
   "q": "What distinguishes summative from formative testing?",
   "options": [
    "Summative uses fewer participants",
    "Formative is always unmoderated",
    "Formative needs no tasks",
    "Summative measures performance against benchmarks with larger samples"
   ],
   "answer": 3,
   "why": "Summative testing measures and needs reliable numbers; formative finds problems."
  },
  {
   "q": "The five users guidance is best understood as what?",
   "options": [
    "A rule for statistical significance",
    "An efficient guide for finding problems per user group in iterative rounds",
    "A requirement for all research",
    "A maximum sample size"
   ],
   "answer": 1,
   "why": "It applies to problem discovery in one group, and not to statistical measurement."
  },
  {
   "q": "Which is a good task scenario?",
   "options": [
    "Click the Settings menu",
    "Find the blue button",
    "Tell me what you think of the layout",
    "You changed your phone number and want your account updated"
   ],
   "answer": 3,
   "why": "Scenarios give motivation without revealing the route."
  },
  {
   "q": "A participant asks Should I click here? What should the facilitator say?",
   "options": [
    "Yes, that is right",
    "What would you do if I were not here?",
    "No, try elsewhere",
    "Let me show you"
   ],
   "answer": 1,
   "why": "Stay neutral and redirect to the participant's own judgement."
  },
  {
   "q": "What is an advantage of moderated testing?",
   "options": [
    "The facilitator can probe and ask follow-up questions",
    "Lower cost",
    "More participants per hour",
    "No need for a prototype"
   ],
   "answer": 0,
   "why": "Moderation allows deeper insight into reasoning."
  },
  {
   "q": "Which question is more valuable in a test?",
   "options": [
    "Do you like it?",
    "Is it pretty?",
    "Where would you click to update your address?",
    "Would you recommend it?"
   ],
   "answer": 2,
   "why": "Observing where people act is more reliable than collecting opinions."
  },
  {
   "q": "Why is it a mistake to run one big test at the end?",
   "options": [
    "It costs less",
    "Participants dislike it",
    "It is too late to change anything",
    "It needs moderation"
   ],
   "answer": 2,
   "why": "Early, repeated tests let you fix problems while change is cheap."
  }
 ]
},
{
  body: `## Why we need shared pictures of users

Teams make hundreds of decisions without a researcher in the room. Without a shared understanding of who the product is for, each person fills the gap with themselves, a phenomenon called the false consensus effect. Personas and Jobs To Be Done are two tools for making user understanding portable. They answer different questions, and each can be misused.

## Personas

A persona is a fictional but research-based profile representing a significant group of users. Alan Cooper popularised personas in the 1990s in his book The Inmates Are Running the Asylum, arguing that designing for a specific, concrete person is more effective than designing for everybody. A typical persona has a name, a photo, goals, frustrations, behaviours, context and a short narrative.

The key phrase is research-based. A persona built from stereotypes, internal opinion or a workshop of guesses is not a persona but a character, and it will lead the team astray with confidence. Real personas derive from patterns in interviews, field research and data, with attributes that vary by behaviour and goals, not by demographics for its own sake. Two people of the same age and income can have completely different needs; two people with different demographics can have identical ones.

**Making personas useful**

- Focus on goals, behaviours and context that affect design decisions, and leave out decoration such as favourite colours or hobbies that have no bearing.
- Keep the number small, typically three to five, with perhaps one primary persona whose needs must be satisfied first.
- Link every claim to evidence so you can defend it.
- Use them in decisions: Would Priya understand this label? Would this flow work for Marcus on a train with poor signal?
- Revisit regularly. Personas that sit in a drawer help nobody.

**Criticisms.** Personas are often accused of promoting stereotypes, of being pretty posters nobody uses, and of hiding diversity within a group. Some practitioners prefer behavioural segments or the persona spectrum, covered in the inclusive design lesson. These criticisms are fair when personas are weakly grounded, so treat them as a design discipline rather than an artefact.

## Jobs To Be Done

Jobs To Be Done, often shortened to JTBD, shifts the focus from the person to the progress they are trying to make. The idea is associated with Clayton Christensen, who argued that people hire products to do a job. His classic illustration, told by his collaborators, concerns milkshakes bought by commuters in the morning: the job was to make a long, boring drive more interesting and to keep hunger away until lunch, which explained why the competition was not other milkshakes but bananas, bagels and boredom. Tony Ulwick developed a related approach called outcome-driven innovation, and Bob Moesta and others have popularised the practice of interviewing for the moment of switching.

A job is stable, solution-independent and set in a circumstance. A common format is the job story or statement:

> When [situation], I want to [motivation], so I can [expected outcome].

For example: When I have just moved to a new city, I want to find a trustworthy dentist near me, so I can book without worrying about being overcharged.

Notice what the statement leaves out: age, gender, job title. It names a situation and a desired outcome. Notice also that it has functional parts, such as finding a dentist, and emotional and social parts, such as not feeling foolish.

**Forces of progress.** In switching interviews, JTBD practitioners look at four forces: the push of the current situation, the pull of a new solution, the anxiety about change, and the habit of the present way. Understanding all four explains why people adopt or ignore products.

## Personas versus Jobs

They are complements. A persona tells you who is involved, their skills, constraints and attitude. A job tells you why they act and what success means. Jobs are well suited to defining what to build and spotting competition; personas are well suited to shaping how it should feel and behave for specific people. Many teams use a persona for the who and a short job statement for the situation. Which tool you reach for depends on the question: Who are we designing for? versus What progress are they trying to make?

## Common mistakes

- Inventing personas without research.
- Including trivia that cannot influence a design decision.
- Using demographics instead of behaviours as the main axis.
- Writing jobs that are really features: I want a dashboard is a solution, not a job.
- Defining a job too broadly, such as Be happy, or too narrowly, which hides alternatives.
- Producing the artefact and never using it in reviews and decisions.

## Applying it

Take five interview notes or support conversations from a product you work on. Draft two job statements in the When, I want, So I can format, then identify two different people from your notes and write a half-page persona for each, based only on what you observed. Mark every assumption that you cannot yet support with evidence, and plan how to check it.`,
 "day": 26,
 "minutes": 6,
 "summary": "Personas and Jobs To Be Done are two ways to keep real people at the centre of decisions, with very different strengths and risks.",
 "takeaways": [
  "Personas are research-based profiles of significant user groups, popularised by Alan Cooper.",
  "A persona without evidence is a stereotype with a face.",
  "Jobs To Be Done focus on the progress people want in a situation, not on who they are.",
  "Job statements follow the pattern When, I want, so I can, and should not describe features.",
  "Use personas for who and how it should feel, and jobs for what to build and why."
 ],
 "terms": [
  [
   "Persona",
   "A research-based fictional profile representing a user group."
  ],
  [
   "Job To Be Done",
   "The progress a person wants to make in a particular situation."
  ],
  [
   "Job story",
   "A statement of situation, motivation and expected outcome."
  ]
 ],
 "reflect": "From five real user comments, write two job statements in the When, I want, so I can format and one evidence-based persona. List the assumptions you still need to verify.",
 "links": [
  {
   "label": "Nielsen Norman Group - Personas Make Users Memorable for Product Team Members",
   "url": "https://www.nngroup.com/articles/persona/"
  },
  {
   "label": "Interaction Design Foundation - Personas",
   "url": "https://www.interaction-design.org/literature/topics/personas"
  }
 ],
 "video": {
  "label": "Search: jobs to be done framework Christensen milkshake",
  "url": "https://www.youtube.com/results?search_query=jobs+to+be+done+framework+christensen+milkshake"
 },
 "quiz": [
  {
   "q": "Who popularised personas in the 1990s?",
   "options": [
    "Clayton Christensen",
    "Tony Ulwick",
    "Steve Krug",
    "Alan Cooper"
   ],
   "answer": 3,
   "why": "Alan Cooper's book The Inmates Are Running the Asylum promoted personas."
  },
  {
   "q": "What makes a persona trustworthy?",
   "options": [
    "A memorable name and photo",
    "It is grounded in research evidence",
    "It reflects the CEO's opinion",
    "It includes many hobbies"
   ],
   "answer": 1,
   "why": "Without research it is a stereotype."
  },
  {
   "q": "Which attribute is most useful in a persona?",
   "options": [
    "Favourite colour",
    "Star sign",
    "Exact salary only",
    "Goals, behaviours and context affecting design decisions"
   ],
   "answer": 3,
   "why": "Include what can influence design decisions."
  },
  {
   "q": "What does a Jobs To Be Done approach focus on?",
   "options": [
    "Demographics",
    "The progress a person wants to make in a situation",
    "Visual style",
    "Technical architecture"
   ],
   "answer": 1,
   "why": "JTBD centres on the job people hire a product to do."
  },
  {
   "q": "In the milkshake story, what was the main competition for the product?",
   "options": [
    "Bananas, bagels and boredom",
    "Other milkshakes",
    "Coffee shops only",
    "Nothing"
   ],
   "answer": 0,
   "why": "The job was making a long drive interesting and staving off hunger, so alternatives were anything that did that."
  },
  {
   "q": "Which is a well-formed job statement?",
   "options": [
    "I want a dashboard",
    "Users like dentists",
    "When I have just moved to a new city, I want to find a trustworthy dentist, so I can book without worrying",
    "Build a dentist finder"
   ],
   "answer": 2,
   "why": "It names a situation, a motivation and an outcome without prescribing a solution."
  },
  {
   "q": "Which is NOT one of the four forces of progress described?",
   "options": [
    "Push of the current situation",
    "Pull of a new solution",
    "Brand colour",
    "Anxiety about change"
   ],
   "answer": 2,
   "why": "The forces are push, pull, anxiety and habit."
  },
  {
   "q": "When might you favour a job statement over a persona?",
   "options": [
    "Defining what to build and who the real competition is",
    "Deciding the tone and feel for a specific person",
    "Choosing a typeface",
    "Writing error messages"
   ],
   "answer": 0,
   "why": "Jobs are solution-independent and expose alternatives and needs."
  }
 ]
},
{
  body: `## Seeing the whole experience

Users do not experience your product as a set of screens. They experience a sequence of moments over time, across channels, in a context that includes other people, devices and emotions. A journey map is a visualisation of that sequence from the user's point of view. It helps teams see gaps between touchpoints, find where the experience breaks down, and agree on where to focus.

The practice has roots in service design and customer experience work, and was popularised for digital teams by practitioners at Adaptive Path, whose widely shared Anatomy of an Experience Map is one reference. Nielsen Norman Group distinguishes related artefacts, which are worth separating.

## Three related maps

- **Journey map.** Focuses on one persona or user type pursuing a specific goal through a particular product or service. It follows a time sequence: for example, Priya buying a first home insurance policy.
- **Experience map.** A broader, product-agnostic view of how a person goes about a whole activity, such as getting fit, regardless of any one company.
- **Service blueprint.** Adds the backstage view: the staff actions, systems and processes that make each step possible. It is covered in Week 11.

Choose by scope. A journey map is the usual starting point for a product team.

## Anatomy of a journey map

The structure is flexible, but a good map generally has a few consistent layers.

1. **Actor and scenario.** Who the map is about, and the situation and goal. A map without a clear actor degenerates into a process diagram.
2. **Phases.** High-level stages, such as Realise the need, Research, Decide, Purchase, Use, Renew.
3. **Actions.** What the person does in each phase.
4. **Touchpoints and channels.** Where the interaction happens: website, call centre, email, store, app.
5. **Thoughts and questions.** What they are thinking, asking or worrying about.
6. **Emotions.** Often drawn as a line moving between positive and negative, which makes high and low points visible. It should be based on evidence from research, not on guesses.
7. **Pain points and opportunities.** Where friction occurs, and ideas for improvement.
8. **Ownership.** Who inside the organisation is responsible for each stage, which is useful for follow-through.

You do not need all layers. The more you include, the more you must support with evidence.

## Building one

**Start from research.** A journey map built in a workshop from team assumptions is a hypothesis map. This can be a legitimate starting point if labelled as such, but the real value comes from evidence: interviews, diary studies, support tickets, analytics and usability sessions.

**Choose scope and persona.** Pick one journey and one actor. Combining several personas muddles the story.

**List the steps** from the person's perspective, using their words, and group them into phases.

**Add the layers,** attaching evidence such as quotes, data points or session clips to each.

**Mark moments that matter.** Look for peaks, troughs and moments of truth where the relationship is made or lost. Recall the peak-end rule from earlier this week: the final stage and the most intense moments shape the memory of the whole.

**Identify opportunities.** For each pain point, ask what outcome the person needs, and what could change. Prioritise by severity and by how often the issue arises.

**Validate.** Show the map to people who have lived the journey, and to colleagues from other departments who may know about backstage reasons.

## Making it useful

A journey map is valuable only if people use it. Several habits help.

- Keep it to a readable size. A poster that no one can parse is decoration.
- Tell the story: walk the team through it as a narrative from the person's point of view.
- Involve cross-functional colleagues in building it, so ownership is shared. When customer support, sales and engineering contribute, the map reveals problems that cross boundaries.
- Link it to action: each opportunity should lead to a backlog item, an experiment or a research question.
- Update it. A map is a snapshot, and journeys change.
- Distinguish current-state maps, which describe reality, from future-state maps, which envision an improved experience.

## Common mistakes

- Mapping what the business does, rather than what the user experiences.
- Omitting evidence, so the map is opinion.
- Putting too many layers and too much text on it.
- Averaging several personas into one bland journey.
- Treating it as a deliverable rather than a thinking tool for alignment.
- Focusing only on your product, missing what happens before and after, such as comparing alternatives or asking a friend.

## Applying it

Choose one real journey, such as someone renewing a passport or signing up for a gym. Interview one person about the last time they did it, and map six to eight steps across at least three layers: actions, thoughts and emotions. Mark the single lowest point, then write one sentence on what would change the experience at that moment. Keep the quotes you heard next to each step.`,
 "day": 27,
 "minutes": 7,
 "summary": "A journey map turns scattered insights into one view of how a person moves through an experience, including the moments that hurt.",
 "takeaways": [
  "A journey map shows one actor's experience over time, across touchpoints, in their own terms.",
  "Journey maps, experience maps and service blueprints differ in scope and backstage detail.",
  "Core layers: actor, phases, actions, touchpoints, thoughts, emotions, pain points, opportunities.",
  "Ground the map in research evidence, or label it a hypothesis.",
  "The map is a tool for alignment and action, not a poster."
 ],
 "terms": [
  [
   "Journey map",
   "A visualisation of a user's steps, thoughts and emotions while pursuing a goal."
  ],
  [
   "Touchpoint",
   "Any point of interaction between a person and a product or service."
  ],
  [
   "Moment of truth",
   "A decisive moment that shapes the person's overall impression."
  ]
 ],
 "reflect": "Interview one person about a recent experience (renewing something, signing up, buying). Map six to eight steps with actions, thoughts and emotions, and mark the single lowest point with one proposed improvement.",
 "links": [
  {
   "label": "Nielsen Norman Group - Journey Mapping 101",
   "url": "https://www.nngroup.com/articles/journey-mapping-101/"
  },
  {
   "label": "Interaction Design Foundation - Customer Journey Maps",
   "url": "https://www.interaction-design.org/literature/topics/customer-journey-map"
  }
 ],
 "video": {
  "label": "Search: customer journey mapping UX how to",
  "url": "https://www.youtube.com/results?search_query=customer+journey+mapping+ux+how+to"
 },
 "quiz": [
  {
   "q": "What is a journey map?",
   "options": [
    "A sitemap of a website",
    "A visualisation of one actor's steps, thoughts and emotions toward a goal",
    "A list of features",
    "A technical flowchart"
   ],
   "answer": 1,
   "why": "It captures a user's experience over time from their point of view."
  },
  {
   "q": "What does a service blueprint add to a journey map?",
   "options": [
    "Colour palette",
    "Competitor prices",
    "Typography rules",
    "The backstage staff actions, systems and processes"
   ],
   "answer": 3,
   "why": "Blueprints show what makes each front-stage step possible."
  },
  {
   "q": "Which scope fits an experience map?",
   "options": [
    "One person using one screen",
    "A product-agnostic view of an activity such as getting fit",
    "A bug report",
    "A wireframe"
   ],
   "answer": 1,
   "why": "Experience maps are broader than any one company's product."
  },
  {
   "q": "Why is the emotion line valuable?",
   "options": [
    "It makes highs and lows visible, if based on evidence",
    "It decorates the map",
    "It replaces research",
    "It lists features"
   ],
   "answer": 0,
   "why": "It highlights peaks and troughs, but should come from research."
  },
  {
   "q": "A map created in a workshop from team assumptions is best described as what?",
   "options": [
    "A validated map",
    "A service blueprint",
    "A hypothesis map",
    "A persona"
   ],
   "answer": 2,
   "why": "Without evidence it is a set of hypotheses to be tested."
  },
  {
   "q": "Why combine several personas into one journey map?",
   "options": [
    "It saves time and gives clarity",
    "It is required",
    "You should not; it muddles the story",
    "It adds ownership"
   ],
   "answer": 2,
   "why": "One actor per map keeps the story coherent."
  },
  {
   "q": "How does the peak-end rule relate to journey maps?",
   "options": [
    "The most intense moments and the ending shape overall memory, so look at them closely",
    "It says to ignore the last stage",
    "It requires a peak at every phase",
    "It is unrelated"
   ],
   "answer": 0,
   "why": "Peaks and the end are weighted heavily in how experiences are recalled."
  },
  {
   "q": "Which habit makes a journey map actually useful?",
   "options": [
    "Maximum text per cell",
    "Keeping it private",
    "Never updating it",
    "Linking each opportunity to a backlog item, experiment or question"
   ],
   "answer": 3,
   "why": "Maps drive change only when tied to action."
  }
 ]
},
{
  body: `## From data to meaning

After a round of interviews or tests you may have hours of recordings, pages of notes and hundreds of quotes. That is data, not insight. Synthesis is the process of making sense of it: finding patterns, interpreting what they mean and framing them so a team can act. It is the step many teams rush, and it is where most of the value is created.

An observation is something you saw or heard: Four of six participants did not notice the Save draft link. A pattern is what recurs across observations. An **insight** goes further and explains why, with implications: People do not trust that work is saved unless something confirms it, so they hesitate to leave the page. Good insights are surprising enough to change a decision, grounded in evidence, and tied to human behaviour or need.

## Affinity diagramming

Affinity diagramming, adapted from the KJ method developed by the Japanese anthropologist Jiro Kawakita in the 1960s, is the standard technique for qualitative synthesis. It organises many notes by their natural relationships, from the bottom up, rather than into categories you decided in advance.

The steps:

1. **Capture notes.** Write one observation, quote or behaviour per sticky note, in the participant's own words where possible, and label each with the participant ID so you can trace it back. Keep notes factual, not interpretive: She hesitated before the Pay button, not She was nervous.
2. **Display everything** on a wall or digital board. Read them all.
3. **Cluster silently.** Team members move notes that feel related next to each other, without discussing, which reduces the influence of the loudest voice. Where notes belong in several places, duplicate them.
4. **Name the clusters** with a phrase describing the meaning, not a topic. Checkout is a topic; People are unsure what will happen after they pay is a theme.
5. **Group clusters** into higher-level themes, and look for relationships and tensions.
6. **Look for what is missing** and what surprised you.

Working as a team, including colleagues from product and engineering, builds shared understanding and makes findings easier to act on. It also exposes disagreement early.

## Other tools

- **Thematic analysis.** A more systematic approach, associated with Virginia Braun and Victoria Clarke, involves coding the data, generating themes and reviewing them. It is covered in more depth in Week 12.
- **Empathy maps.** A quick tool for summarising what users say, think, do and feel.
- **Rainbow spreadsheets.** A grid of participants against questions or tasks, coloured by finding, useful for usability test analysis.
- **Frequency counts.** Useful in moderation. With small samples, report counts such as 5 of 7 rather than percentages that suggest false precision.

## Crafting insights

A frequently used template for an insight statement runs: [Person or group] needs [need] because [reason], which means [implication]. For instance: First-time freelancers need reassurance that invoices were delivered because they fear looking unprofessional, which means delivery and read confirmation could matter more than design templates.

A reliable insight check:

- Is it based on multiple pieces of evidence?
- Does it explain why, rather than just what?
- Is it new or unexpected to the team?
- Does it suggest a direction without prescribing a solution?

From insights, move to **How Might We** questions, a framing popularised by IDEO and used widely in design sprints: How might we help freelancers feel certain their invoices arrived? These bridge from understanding to ideation, and should be neither so broad that anything qualifies nor so narrow that they dictate a solution.

## Rigour and bias

Synthesis is where confirmation bias does the most damage, since you decide what to notice. Protect against it by:

- Keeping observations separate from interpretation.
- Having more than one person cluster the notes.
- Actively looking for contradicting evidence and outliers.
- Tracing every insight to specific data.
- Not over-generalising from small samples. Qualitative research reveals what exists and why, not how often.

## Communicating findings

Findings that stay in a deck rarely change anything. Lead with the few insights that matter most, supported by memorable quotes or video clips, with clear implications and recommended next steps. Keep the full detail accessible for people who want to dig deeper. Present while stakeholders are still engaged, and where possible have them participate in the synthesis itself.

## Common mistakes

- Skipping synthesis and relaying a list of quotes.
- Writing notes as interpretation or solution.
- Labelling clusters by topic, so nothing is learned.
- Insights that restate observations: Users found navigation confusing.
- Letting the loudest or most senior person shape the clusters.
- Discarding outliers without examining them.

## Applying it

Take notes from three conversations or tests. Write 20 factual observations on separate notes, cluster them silently, and name each cluster with a sentence describing its meaning. Then write one insight statement using the template and a How Might We question that follows from it.`,
 "day": 28,
 "minutes": 7,
 "summary": "Research only becomes useful when raw observations are turned into patterns and then into insights a team can act on.",
 "takeaways": [
  "Observations become patterns, and patterns become insights that explain why and imply action.",
  "Affinity diagramming, from the KJ method, clusters notes bottom-up and works best as a team.",
  "Name clusters with meaning statements, not topics.",
  "Insight statements link a need, a reason and an implication; How Might We questions bridge to ideas.",
  "Guard against confirmation bias by separating observation from interpretation and tracing insights to data."
 ],
 "terms": [
  [
   "Affinity diagram",
   "A method of grouping notes into clusters based on natural relationships."
  ],
  [
   "Insight",
   "An evidence-based explanation of why people behave as they do, with implications for design."
  ],
  [
   "How Might We",
   "A question format that turns an insight into an open invitation to generate ideas."
  ]
 ],
 "reflect": "Write 20 factual observation notes from three interviews or tests, cluster them silently, name each cluster with a full sentence, and finish with one insight statement and one How Might We question.",
 "links": [
  {
   "label": "Nielsen Norman Group - Affinity Diagramming for Collaboratively Sorting UX Findings and Ideas",
   "url": "https://www.nngroup.com/articles/affinity-diagram/"
  },
  {
   "label": "Interaction Design Foundation - Affinity Diagrams",
   "url": "https://www.interaction-design.org/literature/topics/affinity-diagrams"
  }
 ],
 "video": {
  "label": "Search: affinity diagramming UX research synthesis",
  "url": "https://www.youtube.com/results?search_query=affinity+diagramming+ux+research+synthesis"
 },
 "quiz": [
  {
   "q": "Which is an insight rather than just an observation?",
   "options": [
    "Four of six participants missed the Save draft link",
    "Participant 3 clicked Save",
    "The page loaded in 2 seconds",
    "People hesitate to leave because nothing confirms their work is saved"
   ],
   "answer": 3,
   "why": "An insight explains why and has implications."
  },
  {
   "q": "Where does affinity diagramming originate?",
   "options": [
    "Gestalt psychology",
    "The KJ method by Jiro Kawakita",
    "Agile",
    "Atomic design"
   ],
   "answer": 1,
   "why": "It was adapted from the KJ method of Jiro Kawakita."
  },
  {
   "q": "Why cluster silently at first?",
   "options": [
    "To reduce the influence of the loudest voice",
    "To save time",
    "Because discussion is banned",
    "To avoid labelling"
   ],
   "answer": 0,
   "why": "Silent clustering lets each person contribute without being swayed early."
  },
  {
   "q": "Which is the best cluster name?",
   "options": [
    "Checkout",
    "Payments",
    "People are unsure what will happen after they pay",
    "Buttons"
   ],
   "answer": 2,
   "why": "A cluster should state meaning, not a topic."
  },
  {
   "q": "Which note is properly factual?",
   "options": [
    "She was nervous",
    "She hated the checkout",
    "She hesitated before the Pay button",
    "She wants a better design"
   ],
   "answer": 2,
   "why": "Notes should record observed behaviour, not interpretation."
  },
  {
   "q": "With small samples, how should you report frequency?",
   "options": [
    "Counts such as 5 of 7",
    "Percentages to one decimal",
    "Never",
    "As statistical significance"
   ],
   "answer": 0,
   "why": "Counts avoid the false precision of percentages."
  },
  {
   "q": "What does a How Might We question do?",
   "options": [
    "Concludes the research",
    "Replaces the insight",
    "Tests a prototype",
    "Bridges an insight to ideation without dictating a solution"
   ],
   "answer": 3,
   "why": "It frames an insight as an open invitation to generate ideas."
  },
  {
   "q": "Which practice helps guard against confirmation bias in synthesis?",
   "options": [
    "Having one person cluster everything",
    "Actively looking for contradicting evidence and outliers",
    "Discarding surprising notes",
    "Writing insights first"
   ],
   "answer": 1,
   "why": "Seeking disconfirming evidence counters the tendency to see what you expect."
  }
 ]
},
{
  body: `## What information architecture is

Information architecture, or IA, is the practice of organising, structuring and labelling content so that people can find what they need and understand where they are. Peter Morville and Louis Rosenfeld's book Information Architecture for the World Wide Web, known as the polar bear book after its cover, established the discipline for the web, and it is still the standard reference. Richard Saul Wurman, who coined the phrase information architect, argued that the problem of the age is not too little information but too much, badly organised.

IA is not the visual design of navigation. It is the thinking underneath: what the content is, how it relates, what to call things, and how people will move among them. A beautiful interface on a confused structure will still fail, which is why IA problems tend to show up as people being unable to find things despite the content being there.

## The four systems

Morville and Rosenfeld describe four interlocking components.

1. **Organisation systems.** How content is grouped and categorised.
2. **Labelling systems.** The names given to categories, links and buttons.
3. **Navigation systems.** How people move through the structure: menus, breadcrumbs, links, filters.
4. **Search systems.** How people query and retrieve content.

A change to one affects the others. Poor labels undermine navigation; a deep hierarchy increases dependence on search.

## Organisation schemes

Content can be grouped in several ways.

- **Exact schemes** have clear right answers: alphabetical, chronological, geographical. They work when users know exactly what they are looking for, such as a contact list sorted by name.
- **Ambiguous schemes** group by topic, task, audience or metaphor. They support browsing and are more flexible, but depend on shared understanding, and categories can be ambiguous.

Common organising dimensions include topic, task, audience, format and time. A university site, for example, might organise by audience (prospective students, staff, alumni) and by topic, which can clash: where does admissions for international students sit? Such conflicts are why testing structures with real users matters.

Structures can be **hierarchical** (tree), **sequential** (a step-by-step flow), **matrix** (users choose among dimensions, as with filters), or **database-driven**, in which content with metadata is assembled dynamically. Most real systems combine them.

## Mental models and labels

IA works when the structure matches the user's mental model, covered in Week 2. Labels should use the language of users, not internal jargon. Where users call it Pricing and the organisation calls it Commercial Packages, the user's word wins. Labels should be distinctive, since two labels like Resources and Library that sound similar force people to guess, and descriptive enough to predict what lies behind them, a quality called information scent. Strong scent helps people choose correctly; weak scent makes them backtrack.

## Breadth, depth and grouping

A hierarchy can be broad and shallow or narrow and deep. Research on menus summarised by Nielsen and others generally finds that breadth tends to work better than depth up to a sensible point: each extra click to drill down adds cost and chances to go astray, while a moderately long list of well-grouped items remains scannable. Keep categories mutually distinct and, as far as possible, balanced. Beware the miscellaneous bucket, which becomes a dumping ground.

Because users arrive via search and links, often to a deep page, each page should reveal its context: where it sits, what is nearby and how to move on. Treat every page as potentially the front door.

## Methods for designing IA

- **Content inventory and audit.** List what exists, and evaluate what is outdated, redundant or trivial. You cannot structure what you do not know.
- **User research** into how people think about the domain and the words they use.
- **Card sorting** to discover how users group content, and **tree testing** to check whether people can find things in a proposed structure. These are covered in the next block.
- **Sitemaps and flow diagrams** to document structure.
- **Taxonomies and metadata** to support tagging, faceted search and related content.
- **Governance:** rules and ownership, so that the structure survives new content. Many IAs decay because there is no one deciding where new pages belong.

## Common mistakes

- Mirroring the organisational chart. Users do not know or care how your company is divided.
- Internal jargon in labels.
- Categories that overlap so that users cannot tell where something belongs.
- Hiding important content deep in the hierarchy.
- Designing navigation before understanding content and users.
- Treating IA as a one-time project instead of ongoing governance.

## Applying it

Choose a site you use with a lot of content, such as a council, university or large retailer. Without looking at the navigation, list ten tasks a visitor might do. Then find each one and count the clicks and any wrong turns. Note where labels misled you or where the structure reflected the company, not your needs. That gap is what IA work closes.`,
 "day": 29,
 "minutes": 7,
 "summary": "Information architecture is the structure beneath the interface that lets people find, understand and trust what is there.",
 "takeaways": [
  "IA organises, structures and labels content so people can find it; it is more than navigation visuals.",
  "Four systems interlock: organisation, labelling, navigation and search.",
  "Match structure and labels to users' mental models and language, using information scent.",
  "Moderate breadth usually beats excessive depth, and every page is a potential front door.",
  "Inventory content, research users, test structures and govern ongoing change."
 ],
 "terms": [
  [
   "Information architecture",
   "The structural design of shared information environments, including organising and labelling."
  ],
  [
   "Information scent",
   "The cues that help people predict what they will find by following a link."
  ],
  [
   "Taxonomy",
   "A classification scheme for organising content into categories."
  ]
 ],
 "reflect": "Pick a content-heavy site. List ten visitor tasks, attempt each from the home page and record the clicks and wrong turns. Note two labels or groupings that reflect internal structure rather than user thinking.",
 "links": [
  {
   "label": "Nielsen Norman Group - Information Architecture: Study Guide",
   "url": "https://www.nngroup.com/articles/ia-study-guide/"
  },
  {
   "label": "Interaction Design Foundation - Information Architecture",
   "url": "https://www.interaction-design.org/literature/topics/information-architecture"
  }
 ],
 "video": {
  "label": "Search: information architecture fundamentals Morville Rosenfeld",
  "url": "https://www.youtube.com/results?search_query=information+architecture+fundamentals+morville+rosenfeld"
 },
 "quiz": [
  {
   "q": "Which book established information architecture for the web?",
   "options": [
    "The Design of Everyday Things",
    "Information Architecture for the World Wide Web by Morville and Rosenfeld",
    "Dont Make Me Think",
    "Thinking, Fast and Slow"
   ],
   "answer": 1,
   "why": "It is known as the polar bear book and remains a standard reference."
  },
  {
   "q": "Which is NOT one of the four IA systems?",
   "options": [
    "Animation",
    "Organisation",
    "Labelling",
    "Navigation"
   ],
   "answer": 0,
   "why": "The four are organisation, labelling, navigation and search."
  },
  {
   "q": "An alphabetical contact list is an example of what?",
   "options": [
    "Ambiguous scheme",
    "Metaphor scheme",
    "Exact scheme",
    "Task scheme"
   ],
   "answer": 2,
   "why": "Exact schemes, such as alphabetical or chronological, have clear right answers."
  },
  {
   "q": "What is information scent?",
   "options": [
    "The smell of a design",
    "A sitemap format",
    "Cues that help people predict what lies behind a link",
    "A taxonomy rule"
   ],
   "answer": 2,
   "why": "Strong scent helps people choose correctly."
  },
  {
   "q": "Users call it Pricing and the company calls it Commercial Packages. What should the label be?",
   "options": [
    "Pricing",
    "Commercial Packages",
    "Offerings",
    "Whatever marketing prefers"
   ],
   "answer": 0,
   "why": "Labels should use users' language."
  },
  {
   "q": "Why should every page reveal its context?",
   "options": [
    "Because search engines require it",
    "To increase page weight",
    "To meet legal rules",
    "Users often arrive at deep pages through search or links"
   ],
   "answer": 3,
   "why": "Every page can be a front door."
  },
  {
   "q": "What is a common cause of poor IA?",
   "options": [
    "Testing with users",
    "Mirroring the organisational chart",
    "Using plain labels",
    "Governance"
   ],
   "answer": 1,
   "why": "Users do not know or care how the organisation is divided."
  },
  {
   "q": "Why is governance part of IA?",
   "options": [
    "It is a legal rule",
    "It increases traffic",
    "It sets fonts",
    "Structures decay without ownership and rules for new content"
   ],
   "answer": 3,
   "why": "Without decisions about where new content belongs, the structure degrades."
  }
 ]
},
{
  body: `## What navigation does

Navigation answers three questions at every moment: Where am I? Where can I go? How do I get back? A good navigation system lets people build a mental map of the product, supports both goal-directed and exploratory use, and stays out of the way. The structure behind it is the information architecture from the previous lesson; navigation is its visible expression.

A central principle comes from the visibility argument that runs through Norman and Nielsen: options that are visible are easier to use than options that must be remembered or discovered. Most navigation trade-offs come down to how much visibility you can afford.

## Global, local and supplementary navigation

- **Global navigation** is consistent across the whole product: the main menu, tab bar or sidebar, giving access to major areas.
- **Local navigation** moves among pages within a section: a side menu in a documentation site, tabs within a settings page.
- **Supplementary navigation** supports other routes: breadcrumbs, related links, footers, search, and in-page contents lists.
- **Contextual navigation** appears within content, as in-text links and recommended next steps.

Keeping global navigation stable across pages is a kind of consistency that people lean on heavily.

## Common patterns

**Top navigation bar.** A horizontal list of primary sections at the top of the page. It is highly visible and conventional for the web, but limited by width, so it suits perhaps five to seven items. Dropdowns and mega menus extend it, at the cost of hover precision and accessibility problems; mega menus work best for content-heavy sites when well organised and keyboard accessible.

**Sidebar (vertical navigation).** Suits complex products with many sections, such as admin tools and documentation, because a vertical list can hold more items and nest hierarchy. It uses horizontal space, which is cheap on wide screens.

**Bottom tab bar.** The standard for mobile apps on iOS and common on Android. It places three to five top-level destinations within thumb reach, keeps all of them visible and shows the current location. Because it is persistent, people can switch context freely. Avoid placing more than five items, and avoid using it for actions rather than destinations.

**Hamburger menu.** Hides navigation behind an icon. It saves space but reduces discoverability: Nielsen Norman Group research has reported that hidden navigation tends to be used less and to reduce task success compared with visible navigation, especially on desktop. Use it when space is truly limited, and consider whether the most important destinations can stay visible alongside it.

**Navigation drawer.** A panel that slides in, common on Android and tablets, useful for larger sets of destinations, and best combined with a few primary ones surfaced elsewhere.

**Breadcrumbs.** A trail showing the path through a hierarchy, such as Home, Kitchen, Cookware. They help orientation on deep sites and let people jump up levels. They supplement but do not replace primary navigation.

**Tabs.** Switch between views of the same content or related sections, within a page. Tabs should be mutually exclusive peers and the active tab clearly marked.

**Search.** For large sites and knowledge bases, search is a navigation method in its own right, used heavily by some people from the start.

**Footer navigation.** A place for secondary and utility links, such as contact, legal and careers.

## Design principles

1. **Show where you are.** Highlight the current section clearly. Do not rely on colour only.
2. **Use clear, familiar labels.** Concrete words beat clever ones, and icons alone are often ambiguous; pair them with text.
3. **Keep it consistent.** Same position, same order, same behaviour across the product.
4. **Limit choices at each level.** Group items sensibly so that the number of top-level options stays manageable, reminding yourself of Hick's Law from earlier in the course.
5. **Prioritise.** Place the most important destinations first and most prominently. People often scan the first and last items more than the middle.
6. **Plan for scale.** Test whether your navigation still works with twice as many pages, translations that run 30 percent longer, and small screens.
7. **Make targets large enough** for touch, and ensure that every route can be used by keyboard and with assistive technology.

## Choosing a pattern

Consider the number of destinations, the frequency of switching, the platform, and the user's task style. A mobile app with four core areas suits a tab bar. A complex enterprise tool may combine a top bar for global actions, a sidebar for sections and tabs for views. A marketing site might use a simple top bar and a prominent call to action. Combining patterns is common, but too many competing systems on one screen causes confusion about which does what.

## Common mistakes

- Hiding primary destinations in a hamburger menu on desktop.
- Using internal or clever labels that do not describe the destination.
- Changing navigation structure between sections.
- Overloading mega menus.
- Disabling the browser back button or breaking deep links.
- Forgetting to indicate the current page.
- Putting actions such as Create in the same pattern as destinations.

## Applying it

Choose an app or site you use daily and draw its navigation as a map: global, local and supplementary. Then ask a friend to find three items while you observe, without helping. Note where they hesitated and which pattern or label caused it, and sketch one revision.`,
 "day": 30,
 "minutes": 7,
 "summary": "Navigation is how people move through an information architecture, and each pattern trades off visibility, space and effort.",
 "takeaways": [
  "Navigation answers: where am I, where can I go, how do I get back.",
  "Visible navigation is usually easier to use than hidden navigation.",
  "Match pattern to context: top bar, sidebar, bottom tabs, breadcrumbs, tabs and search each fit different needs.",
  "Show current location, use clear labels, stay consistent and limit choices per level.",
  "Test navigation for scale, translation and keyboard access."
 ],
 "terms": [
  [
   "Global navigation",
   "Navigation consistent across the whole product, giving access to major areas."
  ],
  [
   "Breadcrumbs",
   "A trail showing the path from the top of a hierarchy to the current page."
  ],
  [
   "Hamburger menu",
   "An icon that reveals navigation hidden off-screen."
  ]
 ],
 "reflect": "Map the navigation of an app you use daily as global, local and supplementary. Ask a friend to find three things without help, note where they hesitate and sketch one fix.",
 "links": [
  {
   "label": "Nielsen Norman Group - Hamburger Menus and Hidden Navigation Hurt UX Metrics",
   "url": "https://www.nngroup.com/articles/hamburger-menus/"
  },
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  }
 ],
 "video": {
  "label": "Search: navigation design patterns UX tab bar sidebar",
  "url": "https://www.youtube.com/results?search_query=navigation+design+patterns+ux+tab+bar+sidebar"
 },
 "quiz": [
  {
   "q": "Which three questions should navigation help answer?",
   "options": [
    "Where am I, where can I go, how do I get back",
    "Who made this, when, why",
    "What is new, what is free, what is popular",
    "How fast, how safe, how cheap"
   ],
   "answer": 0,
   "why": "These orient people within the product."
  },
  {
   "q": "What is global navigation?",
   "options": [
    "Only in the footer",
    "Navigation within one article",
    "Navigation consistent across the whole product",
    "A language selector"
   ],
   "answer": 2,
   "why": "Global navigation is the consistent top-level access to major areas."
  },
  {
   "q": "Which pattern suits a mobile app with four core destinations?",
   "options": [
    "Mega menu",
    "Breadcrumbs only",
    "Bottom tab bar",
    "Footer links"
   ],
   "answer": 2,
   "why": "Tab bars keep three to five destinations visible and in thumb reach."
  },
  {
   "q": "What does research cited in the lesson suggest about hidden navigation on desktop?",
   "options": [
    "It tends to be used less and reduce task success",
    "It improves task success",
    "It has no effect",
    "It is required by accessibility"
   ],
   "answer": 0,
   "why": "Nielsen Norman Group reported hidden navigation reduces usage and task success compared with visible navigation."
  },
  {
   "q": "What are breadcrumbs best for?",
   "options": [
    "Replacing primary navigation",
    "Showing ads",
    "Sorting results",
    "Orientation in deep hierarchies and jumping up levels"
   ],
   "answer": 3,
   "why": "They supplement primary navigation."
  },
  {
   "q": "Why should tabs be mutually exclusive peers?",
   "options": [
    "To save space",
    "So people understand they switch between views of related content",
    "To avoid labels",
    "To allow more than seven"
   ],
   "answer": 1,
   "why": "Tabs represent peer views, with the active one marked."
  },
  {
   "q": "How might translation affect navigation design?",
   "options": [
    "It does not",
    "It removes the need for icons",
    "It only affects colour",
    "Longer labels may break layouts, so plan for scale"
   ],
   "answer": 3,
   "why": "Translated text can be notably longer than the source language."
  },
  {
   "q": "Which is a navigation mistake?",
   "options": [
    "Highlighting the current page",
    "Putting an action such as Create in the same pattern as destinations",
    "Using the same order across pages",
    "Pairing icons with text"
   ],
   "answer": 1,
   "why": "Mixing actions with destinations confuses what each item does."
  }
 ]
}
);
