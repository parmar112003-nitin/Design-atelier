window.DW_DAYS = window.DW_DAYS || [];
window.DW_DAYS.push(
{
 "day": 31,
 "minutes": 5,
 "summary": "Card sorting shows how people group your content; tree testing shows whether they can actually find things in the structure you built.",
 "body": "## Two methods, two questions\n\nInformation architecture is full of opinions: the stakeholder who thinks \"Resources\" is a fine label, the developer who mirrors the database, the designer who likes tidy menus. Card sorting and tree testing replace opinion with evidence, and they answer two different questions. Card sorting asks: how do people naturally group and name this content? Tree testing asks: given a proposed structure, can people find things in it? One generates structure; the other evaluates it. Used together they form a loop you can repeat until the structure holds up.\n\n## Card sorting\n\nIn a card sort, participants receive a set of cards, each carrying the name of a piece of content or a feature, and group them in ways that make sense to them. The technique has roots in psychology (George Kelly's repertory grid work and later free-sorting studies used to reveal how people categorise), and it was adopted by information architects in the 1990s and 2000s. Donna Spencer's book on card sorting remains a practical reference.\n\nThere are three variants:\n\n- **Open sort:** participants create their own groups and name them. Use it early, when you have no structure yet. It exposes mental models and vocabulary.\n- **Closed sort:** participants place cards into categories you supply. Use it to test whether an existing set of categories works.\n- **Hybrid sort:** participants use your categories but may add their own.\n\nSessions can be moderated (you hear the reasoning, which is gold) or unmoderated through a tool (cheaper, more participants). Aim for about 15 participants for an open sort if you want stable patterns; Nielsen Norman Group has suggested around 15 for card sorting as a rule of thumb, and returns diminish after that. Keep the deck to roughly 30 to 60 cards. Fewer and the exercise is trivial; more and participants tire and sort carelessly.\n\n### Preparing good cards\n\nCards should name real content items, not categories, and they should use neutral wording. If a card says \"Billing history\" and the category you are hoping for is \"Billing\", you have planted the answer. Avoid cards that share a keyword, because people will group by matching words rather than meaning. Include items at a similar level of granularity, and write a short description on the back or in a tooltip only when a label is genuinely ambiguous.\n\n### Analysing results\n\nWith an open sort you look for two things. First, agreement: which cards are grouped together most often. A similarity matrix and a dendrogram (a tree diagram that clusters cards by how often they were paired) summarise this. Second, language: the names participants give groups, which feed your labels. Treat clusters as input, not as a finished sitemap. Some cards will have no consensus, and that is a finding: it suggests the item needs to be reachable from more than one place, or that it is poorly defined.\n\n## Tree testing\n\nOnce you have a draft hierarchy, tree testing checks it without the distraction of visual design. Participants see only a text outline of your structure, a collapsible tree of labels, and are given tasks such as \"Where would you find the cost of replacing a lost card?\" They click through the tree and mark where they would expect to find the answer. The method was formalised by Donna Spencer and others around 2000s under the name \"reverse card sorting\", and tools such as Treejack popularised it.\n\nBecause there are no menus, search or page layouts, a failure is a failure of the structure and labels alone. That isolation is the whole point.\n\n### Metrics that matter\n\n- **Success rate:** did they end at a correct node?\n- **Directness:** did they get there without backtracking?\n- **First click:** was their first branch choice correct? A wrong first click is a strong predictor of failure.\n- **Time taken:** longer times signal hesitation.\n\nWrite tasks as realistic scenarios, not instructions that echo labels. \"Find the Careers page\" gives the answer away; \"You want to see whether the company is hiring designers\" does not. Test 8 to 10 tasks, and have at least 30 participants if you want to compare success rates with any confidence.\n\n## Common mistakes\n\n- Running a closed sort before you know the right categories exist.\n- Using internal jargon on cards or in tree labels.\n- Treating the dendrogram as the answer instead of a starting hypothesis.\n- Testing only the top two levels, when the failures often hide deeper.\n- Skipping the second round. Tree test, fix the weakest branches, then test again.\n\n## Applying it\n\nStart with an open sort on a content inventory. Draft two candidate structures from the clusters. Tree test both against the same tasks. Ship the winner, then re-test after content changes, since structures decay as products grow.",
 "takeaways": [
  "Card sorting generates structure from users' own grouping; tree testing evaluates a structure for findability.",
  "Open sorts suit early discovery, closed sorts validate existing categories.",
  "Success, directness and first-click are the core tree-test metrics.",
  "Write neutral cards and scenario-based tasks so you do not leak the answer."
 ],
 "terms": [
  [
   "Open card sort",
   "Participants group cards and name the groups themselves."
  ],
  [
   "Tree testing",
   "Testing a text-only hierarchy to see whether people can find items in it."
  ],
  [
   "First-click success",
   "Whether the first branch a participant picks is on the correct path."
  ]
 ],
 "reflect": "Take a product you know and write 30 cards from its real content. Sort them yourself, then ask one friend to sort the same cards without seeing yours. Compare groups and labels.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles on card sorting",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Interaction Design Foundation - Card sorting",
   "url": "https://www.interaction-design.org/literature/topics/card-sorting"
  }
 ],
 "video": {
  "label": "Search: card sorting and tree testing tutorial",
  "url": "https://www.youtube.com/results?search_query=card+sorting+and+tree+testing+tutorial"
 },
 "quiz": [
  {
   "q": "What question does a tree test answer?",
   "options": [
    "How do people group this content?",
    "Which colour scheme is preferred?",
    "Can people find items in a proposed structure?",
    "How long do users stay on a page?"
   ],
   "answer": 2,
   "why": "Tree testing evaluates findability within a hierarchy, without visual design."
  },
  {
   "q": "Which method is best when you have no structure yet?",
   "options": [
    "Open sort",
    "Closed sort",
    "Tree test",
    "First-click test on a mock-up"
   ],
   "answer": 0,
   "why": "An open sort lets participants create and name groups, revealing mental models."
  },
  {
   "q": "Why should card labels avoid shared keywords?",
   "options": [
    "They make cards longer",
    "They break the analysis software",
    "They reduce the number of participants",
    "Participants may group by matching words rather than meaning"
   ],
   "answer": 3,
   "why": "Keyword matching produces superficial clusters that do not reflect real understanding."
  },
  {
   "q": "A tree-test participant clicks the wrong top-level branch first. What does this usually indicate?",
   "options": [
    "The task was too easy",
    "Strong likelihood of eventual failure",
    "The participant is an expert",
    "The labels are perfect"
   ],
   "answer": 1,
   "why": "First-click is a strong predictor of task success; a wrong first branch often leads to failure."
  },
  {
   "q": "Which task wording is best for a tree test?",
   "options": [
    "Find the Careers page",
    "You want to know whether the company is hiring designers",
    "Click Jobs",
    "Locate the careers label"
   ],
   "answer": 1,
   "why": "Scenario wording avoids echoing labels and leaking the answer."
  },
  {
   "q": "Your dendrogram shows one card with no consistent grouping. What is a sensible response?",
   "options": [
    "Delete the card silently",
    "Force it into the largest group",
    "Rerun with fewer participants",
    "Treat it as a finding: consider multiple access points or clarify the item"
   ],
   "answer": 3,
   "why": "Lack of consensus is itself informative about ambiguity or cross-cutting content."
  },
  {
   "q": "Roughly how many cards suit a typical card sort?",
   "options": [
    "30 to 60",
    "5 to 10",
    "200 to 300",
    "Exactly 100"
   ],
   "answer": 0,
   "why": "Too few is trivial, too many causes fatigue and careless sorting."
  },
  {
   "q": "After a first tree test reveals weak branches, what should you do?",
   "options": [
    "Launch anyway",
    "Switch to a closed sort only",
    "Fix the weakest branches and test again",
    "Add more menu items"
   ],
   "answer": 2,
   "why": "The method works as a loop: test, revise, retest."
  }
 ]
}
,
{
 "day": 32,
 "minutes": 5,
 "summary": "Forms are where users do the work that makes your product money; small structural choices decide whether they finish.",
 "body": "## Why forms deserve disproportionate attention\n\nMost products eventually reach a form: sign-up, checkout, booking, settings, applications. Forms are conversations in which the user must give something up (time, effort, personal data) in return for a promised outcome. Every extra field is a request for more of that payment, and every confusing label is friction on top. Luke Wroblewski's book Web Form Design, and years of usability testing since, have shown that relatively small changes in structure and wording can move completion rates substantially.\n\n## Start with what you really need\n\nThe most effective form optimisation is deletion. For each field ask: what will we do with this, and could we get it later or derive it? A phone number \"just in case\", a title, a second address line, a confirmation email field: each is a candidate for removal. Where data is only occasionally needed, make the field optional or defer it until the moment it is needed (progressive disclosure). Asking for less also lowers privacy anxiety.\n\n## Layout and structure\n\n### One column\n\nEye-tracking and usability studies, including work reported by Nielsen Norman Group and CXL, consistently find that a single column is completed faster and with fewer errors than multi-column layouts, because it gives one clear reading path. Exceptions exist for tightly related short fields such as city, state and postal code, or expiry date and security code.\n\n### Group and sequence\n\nGroup related fields under clear headings. Order questions the way a person would answer them in conversation, and put easier ones first. For long processes, split into steps with a visible progress indicator, but only if the steps are meaningful; a fake wizard that merely paginates a short form adds clicks.\n\n### Labels\n\nPlace labels above fields. Top-aligned labels are quickest to scan and work at every screen width. Use real, persistent labels, not placeholder text acting as a label. Placeholders disappear on input, strain short-term memory, usually have poor contrast, and are not reliably announced by assistive technology. Use placeholders only for example formats, and put hints in persistent helper text.\n\nMark exceptions, not the rule: if most fields are required, flag the optional ones with the word \"optional\" instead of scattering asterisks.\n\n## Inputs that fit the data\n\n- Use the right input type so mobile devices show the right keyboard (email, tel, numeric).\n- Use radio buttons for a small set of mutually exclusive options, because all choices are visible; reserve dropdowns for long lists such as countries.\n- Use checkboxes for multi-select and for single yes/no consent choices.\n- Make field width hint at expected length: a postal code field should not span the whole container.\n- Support autofill and use correct autocomplete attributes so browsers can populate names and addresses.\n- Accept flexible formats. If someone types a phone number with spaces or dashes, normalise it in code rather than rejecting it.\n\n## Validation and errors\n\nValidate at the right time. Instant validation on every keystroke is irritating, because it scolds users before they have finished. Validating when the field loses focus, or on submit, works better; some research on inline validation suggests it helps most for fields where rules are non-obvious, such as password creation or usernames, and for confirming success.\n\nAn effective error message does three things: says clearly that something is wrong, says where, and says how to fix it, in plain language. \"Invalid input\" fails all three. \"Enter a date in the format 24/12/2026\" succeeds. Show the message next to the field, not only in a banner at the top; if you also show a summary, link each item to its field. Never rely on colour alone to indicate an error; add an icon and text. Preserve everything the user has typed. Clearing a form after an error is among the most damaging mistakes you can make.\n\n## Buttons and finishing\n\nMake the primary action label specific (\"Create account\" beats \"Submit\"). Visually separate it from secondary actions such as Cancel, and avoid a Reset button, which invites destructive accidents. Confirm success clearly, and state what happens next.\n\n## Common mistakes\n\n- Placeholder-as-label.\n- Splitting a name into many fields for no reason.\n- Forced account creation before checkout.\n- Password rules revealed only after failure.\n- Disabled submit buttons that give no explanation of what is missing.\n\n## Applying it\n\nAudit one real form. Count fields, mark each as essential, deferrable or removable, then redesign with a single column, persistent labels and specific error text.",
 "takeaways": [
  "Delete or defer fields before polishing them.",
  "Single-column layouts with top-aligned persistent labels are fastest to complete.",
  "Errors should say what is wrong, where, and how to fix it, and must preserve user input.",
  "Pick input types, widths and controls that match the data."
 ],
 "terms": [
  [
   "Progressive disclosure",
   "Revealing fields or options only when they become relevant."
  ],
  [
   "Inline validation",
   "Checking input as the user completes a field rather than only on submit."
  ],
  [
   "Helper text",
   "Persistent guidance placed near a field, such as a format hint."
  ]
 ],
 "reflect": "Pick a form you used this week. List every field, decide which could be removed or deferred, then rewrite its three worst error messages.",
 "links": [
  {
   "label": "Nielsen Norman Group - Web form design guidelines",
   "url": "https://www.nngroup.com/articles/web-form-design/"
  },
  {
   "label": "W3C WAI - Forms tutorial",
   "url": "https://www.w3.org/WAI/tutorials/forms/"
  }
 ],
 "video": {
  "label": "Search: form design best practices UX",
  "url": "https://www.youtube.com/results?search_query=form+design+best+practices+UX"
 },
 "quiz": [
  {
   "q": "What is usually the most effective form optimisation?",
   "options": [
    "Removing or deferring unnecessary fields",
    "Adding more steps",
    "Using brighter buttons",
    "Making labels smaller"
   ],
   "answer": 0,
   "why": "Each field costs effort; deleting fields reduces cost and privacy concern."
  },
  {
   "q": "Why is placeholder text a poor substitute for a label?",
   "options": [
    "It is always too long",
    "It cannot be styled",
    "It slows page loading",
    "It disappears on input and is unreliable for accessibility"
   ],
   "answer": 3,
   "why": "Placeholders vanish when typing, strain memory, often have low contrast and are not dependable for assistive tech."
  },
  {
   "q": "For choosing one of four shipping speeds, which control is generally best?",
   "options": [
    "Dropdown",
    "Radio buttons",
    "Free text field",
    "Slider"
   ],
   "answer": 1,
   "why": "Radio buttons show all options at once for a small mutually exclusive set."
  },
  {
   "q": "Which error message follows good practice?",
   "options": [
    "Invalid input",
    "Enter a date in the format 24/12/2026",
    "Error 400",
    "Something went wrong"
   ],
   "answer": 1,
   "why": "It states the problem and how to fix it in plain language."
  },
  {
   "q": "When is inline validation most useful?",
   "options": [
    "On every keystroke for every field",
    "Never",
    "Only after three failed attempts",
    "For fields with non-obvious rules, such as passwords"
   ],
   "answer": 3,
   "why": "It helps where rules are hard to guess, and should not scold users mid-typing."
  },
  {
   "q": "A user submits with an error and the form clears. What is the issue?",
   "options": [
    "Lost input forces rework and is highly frustrating",
    "Nothing, it is a security measure",
    "It improves accuracy",
    "It is required by WCAG"
   ],
   "answer": 0,
   "why": "Preserving what the user typed is a basic requirement of error recovery."
  },
  {
   "q": "Most fields in your form are required. How should you mark them?",
   "options": [
    "Asterisk every required field",
    "Use red borders",
    "Mark the optional ones as optional",
    "Do not mark anything"
   ],
   "answer": 2,
   "why": "Flag the exception, not the rule, to reduce visual clutter."
  },
  {
   "q": "Which button label is best for an account sign-up form?",
   "options": [
    "Submit",
    "OK",
    "Create account",
    "Go"
   ],
   "answer": 2,
   "why": "Specific labels set accurate expectations about the outcome."
  }
 ]
}
,
{
 "day": 33,
 "minutes": 5,
 "summary": "Search, filters and sorting are the tools people use when browsing fails; each one answers a different need and breaks in different ways.",
 "body": "## Finding things at scale\n\nNavigation works while a catalogue is small. Beyond a certain size, people need tools to narrow it. Three controls do this work, and they are often confused. **Search** takes a typed query and returns matching items. **Filtering** removes items that do not meet criteria. **Sorting** reorders what remains. Searching is for when you know what you want and can name it; filtering is for when you know its attributes; sorting is for choosing among near equals.\n\n## Search\n\n### The search box\n\nStudies from Nielsen Norman Group and others repeatedly find that a large proportion of users, especially in content-heavy and e-commerce sites, go straight to the search box. So make it easy to find: a visible, wide text field with a magnifying-glass icon, usually in the top corner or centred on search-led products. Hiding it behind an icon on desktop costs usage. Make it wide enough for typical queries; a tiny box implies short queries and encourages them.\n\n### Query understanding\n\nPeople do not type what your database stores. They misspell, use synonyms, and enter vague phrases. Good search handles typos, stemming (running and run), synonyms (sofa and couch) and partial matches. Autocomplete or suggestions reduce typing and steer people toward queries that work; keep them fast, relevant and keyboard accessible. Recent searches are helpful on repeat-use products.\n\n### The results page\n\nShow the query the user entered, how many results, and keep the query editable. Highlight matched terms when useful. Rank by relevance, and make the ranking logic visible by offering sort options. For the zero-results case, never leave a dead end: correct likely spelling, suggest broader terms, show popular items, and offer ways to relax filters. A zero-results page is a design problem with a measurable cost, and logs of failed searches are one of the best free sources of research data you have.\n\n## Filtering\n\nFilters (also called facets) let people narrow by attributes: price, size, colour, date, status. The design questions are which facets, in what order, and how they behave.\n\n- Choose facets from real user criteria, not from whatever metadata exists. Card sorting and search logs reveal what matters.\n- Put the most used facets first and collapse the rest.\n- Show counts next to options so people know what they will get, and hide or disable options that would produce zero results.\n- Use control types that match the data: checkboxes for multi-select, sliders or range inputs for numbers, date pickers for dates.\n- Make active filters visible as removable chips near the results, plus a clear \"Reset all\" action.\n- Decide between instant application and an \"Apply\" button. Instant updates give fast feedback on desktop; on mobile or slow connections, batching changes can be less jarring.\n\nBe aware of the logic. Within a single facet, selections usually combine as OR (red or blue); across facets, as AND (red and medium). If your product behaves differently, users will be confused, so signal it.\n\n## Sorting\n\nSorting should offer a small number of meaningful options with a sensible default. \"Relevance\" is typically the default after a search; \"newest\" or \"recommended\" for browsing. State the current sort order explicitly. In data tables, allow sorting by column, show a direction indicator, and keep the sort stable when the user filters. Avoid sorts that reorder items unpredictably while someone is reading them.\n\n## Mobile considerations\n\nScreen space is scarce. A common pattern is a full-screen or bottom-sheet filter panel opened from a visible \"Filter\" button, with a results count on the confirm button (\"Show 128 results\") so users see the consequence of their choices. Keep the search field available at the top and sticky when scrolling long lists.\n\n## Common mistakes\n\n- Search that only matches exact strings.\n- Filters that reset when the user goes back to a result and returns.\n- Too many facets shown at once.\n- Zero-results pages with no recovery path.\n- Using a dropdown to hide sort options that people want to see.\n- Filter labels that use internal terminology.\n\n## Applying it\n\nOpen any large catalogue and test five queries: a misspelling, a synonym, a very vague term, a long phrase and a nonsense string. Note what happens, then design the improvements that would help most.",
 "takeaways": [
  "Search, filtering and sorting answer different needs: naming, narrowing and ordering.",
  "Good search tolerates typos and synonyms and never ends in a dead end.",
  "Choose facets from real user criteria, show counts and make active filters removable.",
  "Keep filter and sort state predictable across navigation."
 ],
 "terms": [
  [
   "Facet",
   "An attribute, such as price or colour, used to filter a result set."
  ],
  [
   "Autocomplete",
   "Query suggestions shown while the user types."
  ],
  [
   "Zero-results page",
   "The page shown when a search returns no matches."
  ]
 ],
 "reflect": "Run the five test queries (misspelling, synonym, vague, long, nonsense) on a product you use. Sketch a better zero-results page.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles on search and filtering",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Smashing Magazine",
   "url": "https://www.smashingmagazine.com/"
  }
 ],
 "video": {
  "label": "Search: search and filter UX design",
  "url": "https://www.youtube.com/results?search_query=search+and+filter+UX+design"
 },
 "quiz": [
  {
   "q": "Which statement best distinguishes filtering from sorting?",
   "options": [
    "Filtering reorders, sorting removes",
    "They are identical",
    "Sorting only applies to text",
    "Filtering removes items that do not match, sorting reorders what remains"
   ],
   "answer": 3,
   "why": "Filters narrow the set; sorting changes the order of the remaining items."
  },
  {
   "q": "Why is autocomplete useful?",
   "options": [
    "It hides results",
    "It reduces typing and steers users toward queries that work",
    "It replaces filters",
    "It removes the need for ranking"
   ],
   "answer": 1,
   "why": "Suggestions save effort and guide people to productive queries."
  },
  {
   "q": "What should a zero-results page do?",
   "options": [
    "Show only the words No results",
    "Offer spelling corrections, broader terms and ways to relax filters",
    "Redirect to the home page",
    "Hide the search box"
   ],
   "answer": 1,
   "why": "A recovery path prevents a dead end."
  },
  {
   "q": "Within a single facet such as colour, multiple selections usually combine as:",
   "options": [
    "AND",
    "XOR",
    "NOT",
    "OR"
   ],
   "answer": 3,
   "why": "Selecting red and blue typically shows items that are red or blue."
  },
  {
   "q": "What is the benefit of showing counts beside filter options?",
   "options": [
    "Users see what they will get and avoid empty results",
    "Prettier layout",
    "It speeds up the server",
    "It replaces sorting"
   ],
   "answer": 0,
   "why": "Counts reveal consequences before a click and help avoid zero results."
  },
  {
   "q": "On mobile, why put a results count on the filter confirm button?",
   "options": [
    "To save space",
    "To reduce taps to zero",
    "So users see the consequence of their filter choices",
    "It is required by Apple"
   ],
   "answer": 2,
   "why": "Seeing 'Show 128 results' tells users what applying filters will produce."
  },
  {
   "q": "Where should facets come from?",
   "options": [
    "Whatever metadata exists",
    "Competitors only",
    "Real user criteria revealed by research and search logs",
    "Developer preference"
   ],
   "answer": 2,
   "why": "Users filter on criteria meaningful to them, not on internal data fields."
  },
  {
   "q": "Which sort default is typical after a keyword search?",
   "options": [
    "Relevance",
    "Alphabetical",
    "Price high to low",
    "Random"
   ],
   "answer": 0,
   "why": "Relevance matches the intent of a query-driven results list."
  }
 ]
}
,
{
 "day": 34,
 "minutes": 5,
 "summary": "Onboarding is not a tour of features; it is the shortest honest path to the first moment a user feels the product's value.",
 "body": "## What onboarding is for\n\nOnboarding covers everything between a person first opening a product and their becoming capable and confident with it. Its job is not to explain every feature. Its job is to get the user to an \"aha\" moment, the first time they experience the core benefit, before motivation fades. Many teams measure this as activation: the percentage of new users who complete a key action that correlates with long-term retention. Product folk often cite examples such as a messaging product finding that teams who send a threshold number of messages retain well, but treat any specific numbers from anecdote with caution and derive your own from your data.\n\n## Principles\n\n### Value before setup\n\nAsk for the minimum needed to deliver value. Every question you ask before the user sees anything costs trust and patience. Where possible, let people try the product first and ask for sign-up when they have something to save (a pattern sometimes called delayed registration). If you need information to personalise, explain why you are asking.\n\n### Teach by doing\n\nPeople learn by acting. John Carroll and Mary Beth Rosson's research on the \"paradox of the active user\" in the 1980s described how users want to start using software immediately and skip manuals, even when reading would save time. Design for that: put guidance in the flow of the task instead of in front of it.\n\n### Just-in-time over up-front\n\nA five-screen carousel of feature descriptions is the classic onboarding failure. Users swipe through quickly, retain little and have no context. Contextual hints that appear when a feature becomes relevant are remembered because they attach to a real need.\n\n## Common patterns\n\n- **Welcome plus a single goal:** a short screen that states the benefit and leads to the first action.\n- **Setup wizard:** useful when configuration is genuinely required, such as connecting an account. Keep steps few, show progress, allow skipping.\n- **Checklist:** a visible list of starter tasks with a progress indicator. It leverages the goal-gradient effect, where people accelerate as they near completion. Make the first item easy to complete, even pre-ticked, to create momentum.\n- **Interactive walkthrough:** coach marks or tooltips that point at real interface elements and wait for the user to act. Short is better; three to five steps at most.\n- **Templates and sample data:** pre-filled content lets people see what a finished state looks like and explore without effort. It can solve the blank-page problem on creation tools.\n- **Empty-state guidance:** the first time a screen has no content, use the space to explain what belongs there and offer the primary action.\n\n## Personalisation\n\nA short question about role or goal can tailor the first experience, but only if the answer actually changes what the user sees. Asking a question and then ignoring the answer erodes trust. Keep such questions optional and skippable where you can.\n\n## Returning and feature adoption\n\nOnboarding is not just for day one. New features, new roles and returning dormant users need lightweight introductions too. Announce new features where they appear, once, with a way to dismiss and revisit. Avoid repeated modal interruptions.\n\n## Measuring\n\nDefine the activation event, then build a funnel from sign-up to that event and look for the step with the largest drop. Pair numbers with observation: watch five new users attempt the flow without help and note where they hesitate. Test copy and sequencing with experiments, but keep the long-term goal (retained, successful users) in view instead of optimising only for clicks through the flow.\n\n## Common mistakes\n\n- Feature-tour carousels that nobody reads.\n- Requiring a long profile before any value.\n- Tooltips that cover the thing they describe or cannot be dismissed.\n- Forgetting accessibility: coach marks must be reachable by keyboard and announced to screen readers.\n- Designing only for the ideal new user and ignoring people who arrive via invitation, who may join a populated workspace and need a different path.\n- Treating onboarding as a one-time project instead of an ongoing product area.\n\n## Applying it\n\nChoose a product and identify its aha moment in one sentence. Count the steps and screens between launch and that moment. Then redesign the path to remove at least half of them, and note which guidance you would move into the context of use.",
 "takeaways": [
  "Onboarding aims at an early moment of real value, not at feature coverage.",
  "Learning by doing and just-in-time hints beat up-front carousels.",
  "Checklists, templates and sample data reduce blank-page friction.",
  "Measure activation with funnels and observation together."
 ],
 "terms": [
  [
   "Activation",
   "A user completing the key action that signals they have experienced core value."
  ],
  [
   "Aha moment",
   "The first time a user clearly experiences the product's benefit."
  ],
  [
   "Goal-gradient effect",
   "The tendency to accelerate effort as a goal gets closer."
  ]
 ],
 "reflect": "Sign up for a product you have never used and record each screen until your first success. Mark every step you would cut or move into context.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles on onboarding and learnability",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Laws of UX - Goal-Gradient Effect",
   "url": "https://lawsofux.com/goal-gradient-effect/"
  }
 ],
 "video": {
  "label": "Search: user onboarding UX examples",
  "url": "https://www.youtube.com/results?search_query=user+onboarding+UX+examples"
 },
 "quiz": [
  {
   "q": "What is the primary goal of onboarding?",
   "options": [
    "Explain every feature",
    "Reach the user's first real experience of value",
    "Collect as much data as possible",
    "Reduce support tickets only"
   ],
   "answer": 1,
   "why": "Onboarding aims at the aha moment, not feature coverage."
  },
  {
   "q": "What did Carroll and Rosson's 'paradox of the active user' describe?",
   "options": [
    "Users read manuals thoroughly",
    "Users want to start using software immediately and skip instruction",
    "Users prefer long tutorials",
    "Users never learn"
   ],
   "answer": 1,
   "why": "People favour action over reading even when reading would save time."
  },
  {
   "q": "Why do feature-tour carousels often fail?",
   "options": [
    "They are too colourful",
    "They load slowly",
    "They are illegal",
    "Users skim them and lack the context to retain information"
   ],
   "answer": 3,
   "why": "Without a real task, information is not attached to need and is forgotten."
  },
  {
   "q": "The goal-gradient effect supports which pattern?",
   "options": [
    "Checklists with visible progress",
    "Modal pop-ups",
    "Long forms",
    "Hidden menus"
   ],
   "answer": 0,
   "why": "Progress indicators exploit the tendency to speed up near a goal."
  },
  {
   "q": "A personalisation question is asked, but the answer changes nothing. What is the issue?",
   "options": [
    "None",
    "It improves retention",
    "It erodes trust and wastes effort",
    "It increases activation"
   ],
   "answer": 2,
   "why": "Questions should only be asked if the answer changes the experience."
  },
  {
   "q": "What are templates and sample data good for?",
   "options": [
    "Hiding the interface",
    "Replacing sign-up",
    "Solving the blank-page problem by showing a finished state",
    "Removing the need for testing"
   ],
   "answer": 2,
   "why": "Pre-filled content helps people understand possibilities and begin exploring."
  },
  {
   "q": "What is delayed registration?",
   "options": [
    "Letting users try the product before asking them to create an account",
    "Slowing down sign-up deliberately",
    "Sending late emails",
    "Deleting accounts after a delay"
   ],
   "answer": 0,
   "why": "It defers the sign-up request until the user has something to save."
  },
  {
   "q": "Which combination best measures onboarding?",
   "options": [
    "Only page views",
    "Only satisfaction scores",
    "Developer opinion",
    "Funnel analytics plus observing real new users"
   ],
   "answer": 3,
   "why": "Numbers show where drop-off occurs and observation shows why."
  }
 ]
}
,
{
 "day": 35,
 "minutes": 5,
 "summary": "Empty states, error messages and microcopy are small words doing large work: they guide, reassure and recover moments of friction.",
 "body": "## The moments between the happy paths\n\nDesign reviews tend to focus on the screen full of data and the successful flow. Real products spend plenty of time elsewhere: nothing there yet, something went wrong, waiting, confirming. These moments are where users decide whether a product is on their side. The tool for them is mostly words, which is why this day pairs states with microcopy, the small pieces of interface text such as labels, hints, button text and messages.\n\n## Empty states\n\nAn empty state appears when there is no content to show. There are several kinds, and each needs different handling:\n\n- **First-use:** the user has not created anything yet. Use it to teach and invite: explain what will appear here and offer the primary action (\"Create your first project\").\n- **Cleared or user-completed:** an inbox reaches zero. A brief, positive acknowledgement is enough.\n- **No results:** a search or filter matched nothing. Offer ways to loosen criteria.\n- **Error or permission:** content cannot be shown because of a failure or lack of access. Explain why and what to do.\n\nA good empty state has a short headline, one line of explanation, and a clear call to action. An illustration can help warmth but should not replace information. Avoid leaving a blank area with only a small grey word, because the user cannot tell whether the product is broken, loading or empty. Also avoid presenting the empty state as marketing: someone who has already signed up does not need to be sold on the product again.\n\n## Error messages\n\nErrors are inevitable, so their design is part of the product. Nielsen's heuristic on helping users recognise, diagnose and recover from errors sets the standard: messages should be in plain language, precisely indicate the problem, and constructively suggest a solution.\n\nA useful structure is:\n\n1. **What happened**, without blame and without codes as the main content.\n2. **Why**, if it helps the user decide what to do.\n3. **What to do next**, with an action button where possible.\n\nCompare \"Error 500\" with \"We could not save your changes because the connection dropped. Your edits are kept on this page; try again when you are back online.\" The second is longer but saves the user from guesswork. Keep tone calm. Humour in an error message can backfire when the user has just lost work. Never blame the user: \"Invalid password\" implies fault, while \"That password does not match this account\" describes the situation.\n\nPlace messages where the problem is. Inline for field errors, toast notifications for transient and low-risk confirmations, banners for persistent system-level problems, and dialogs only when the user must decide before proceeding. Do not use auto-dismissing toasts for critical errors, as people may not finish reading them, and screen reader users may miss them unless they are announced via a live region.\n\n## Microcopy principles\n\n- **Be specific:** \"Save draft\" and \"Delete project\" beat \"OK\" and \"Yes\".\n- **Put the verb on the button:** the label should complete the sentence \"I want to...\"\n- **Use the user's vocabulary:** card sorting and support logs show the words people use.\n- **Front-load meaning:** people scan the first words of a line.\n- **Be consistent:** choose one term (for example \"project\") and keep it everywhere. Mixed terms make people wonder whether they are different things.\n- **Explain consequences before destructive actions:** \"Delete 14 files? This cannot be undone.\"\n- **Keep voice and tone distinct:** voice is the brand's stable personality; tone adapts to the situation, light at a celebration and plain at an error. Kate Kiefer Lee and Torrey Podmajersky have written influential guidance on this for product writing.\n\n## Loading and confirmation text\n\nState what is happening (\"Uploading 3 of 8 photos\") rather than a generic spinner when the wait is long. After actions, confirm the result and say what changed, especially for non-visible changes such as saved settings.\n\n## Common mistakes\n\n- Technical codes or stack traces shown to users.\n- \"Oops!\" used in place of information.\n- Truncated or generic messages like \"Something went wrong\" with no next step.\n- Capitalisation and punctuation that vary between screens.\n- Writing copy last, after the layout is locked and no space remains.\n\n## Applying it\n\nCollect every message in one flow into a spreadsheet: empty, loading, error and success. Rewrite each using the three-part structure and check terms for consistency.",
 "takeaways": [
  "Empty states should teach, invite and offer a next action, not just apologise.",
  "Good errors state what happened, why if useful, and what to do next, without blame.",
  "Microcopy should be specific, consistent, and in the user's vocabulary.",
  "Match message placement and persistence to severity."
 ],
 "terms": [
  [
   "Microcopy",
   "Small pieces of interface text such as labels, hints, buttons and messages."
  ],
  [
   "Empty state",
   "The view shown when there is no content to display."
  ],
  [
   "Voice and tone",
   "Voice is the stable brand personality; tone adjusts to context."
  ]
 ],
 "reflect": "Pick one flow and list every empty, loading, error and success message. Rewrite the five weakest ones and check for term consistency.",
 "links": [
  {
   "label": "Nielsen Norman Group - Error message guidelines",
   "url": "https://www.nngroup.com/articles/error-message-guidelines/"
  },
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  }
 ],
 "video": {
  "label": "Search: UX writing microcopy error messages empty states",
  "url": "https://www.youtube.com/results?search_query=UX+writing+microcopy+error+messages+empty+states"
 },
 "quiz": [
  {
   "q": "What should a first-use empty state do?",
   "options": [
    "Stay blank",
    "Explain what will appear and offer the primary action",
    "Show an advertisement",
    "Display a long tutorial"
   ],
   "answer": 1,
   "why": "It teaches and invites, turning absence into a starting point."
  },
  {
   "q": "Which error message is best?",
   "options": [
    "Error 500",
    "Invalid input",
    "Oops!",
    "We could not save because the connection dropped. Your edits are kept; try again when you are online."
   ],
   "answer": 3,
   "why": "It explains what happened, why, and what to do, in plain language."
  },
  {
   "q": "Why should a critical error not appear only in an auto-dismissing toast?",
   "options": [
    "Users may not finish reading it and assistive tech may miss it",
    "Toasts are ugly",
    "Toasts cost money",
    "They load slowly"
   ],
   "answer": 0,
   "why": "Transient messages are unsuitable for information the user must act on."
  },
  {
   "q": "Which button label follows microcopy best practice?",
   "options": [
    "OK",
    "Yes",
    "Delete project",
    "Submit"
   ],
   "answer": 2,
   "why": "A specific verb and object tells users exactly what will happen."
  },
  {
   "q": "What is the difference between voice and tone?",
   "options": [
    "They are the same",
    "Voice is audio only",
    "Voice is stable brand personality; tone adapts to the situation",
    "Tone is permanent; voice changes"
   ],
   "answer": 2,
   "why": "Brands keep a consistent voice while adjusting tone to context."
  },
  {
   "q": "Your app uses 'project', 'workspace' and 'folder' for one concept. What is the problem?",
   "options": [
    "Inconsistent terms make users wonder if they are different things",
    "None",
    "It improves SEO",
    "It shortens copy"
   ],
   "answer": 0,
   "why": "Consistent terminology reduces confusion."
  },
  {
   "q": "Which is best placement for a field-level validation error?",
   "options": [
    "A footer",
    "A separate page",
    "An email",
    "Next to the field"
   ],
   "answer": 3,
   "why": "Messages belong where the problem is."
  },
  {
   "q": "Before a destructive action, what should the copy include?",
   "options": [
    "A joke",
    "The consequences, such as how many items and whether it can be undone",
    "Nothing",
    "Only the word Confirm"
   ],
   "answer": 1,
   "why": "Explaining consequences allows informed decisions."
  }
 ]
}
,
{
 "day": 36,
 "minutes": 5,
 "summary": "A handful of durable principles, from Norman, Shneiderman and others, explain why good interactions feel obvious and bad ones feel like work.",
 "body": "## Interaction design as a conversation\n\nInteraction design shapes how a person and a system exchange actions and responses. The term was popularised in the 1980s by Bill Moggridge and Bill Verplank, who wanted a label for designing behaviour rather than only objects. Where visual design asks how something looks, interaction design asks how it behaves over time: what the user can do, what the system does back, and how the two stay in step. The principles below come from decades of practice and research, and they are the lens for the more specific topics (microinteractions, motion, touch) that follow.\n\n## Foundational principles\n\n### Norman's action cycle\n\nIn The Design of Everyday Things, Don Norman describes how people act in two broad gulfs. The **gulf of execution** is the gap between what the user wants to do and what the system lets them do; the **gulf of evaluation** is the gap between what the system did and the user's ability to tell. Good design bridges both: it makes available actions discoverable (signifiers, which you met on Day 11) and makes outcomes visible (feedback). Norman's seven stages of action, from forming a goal to evaluating the outcome, are a checklist for finding where an interaction breaks.\n\n### Shneiderman's eight golden rules\n\nBen Shneiderman's golden rules of interface design, from his work on direct manipulation in the 1980s, include: strive for consistency; enable frequent users to use shortcuts; offer informative feedback; design dialogs that yield closure; prevent errors; permit easy reversal of actions; support an internal locus of control; reduce short-term memory load. Several overlap with Nielsen's heuristics, which is reassuring: independent traditions converged on similar ideas.\n\n### Direct manipulation\n\nShneiderman also named direct manipulation: continuous representation of objects, physical actions instead of typed syntax, and rapid, reversible, incremental operations with immediate visible results. Dragging a file into a folder is direct; typing a move command is not. Direct manipulation lowers learning cost because the interface behaves like the world.\n\n### Feedback and response\n\nEvery action needs a visible reaction. Pressing a button should change its state at once, even if the work takes longer. Perceived speed is part of the interaction: Jakob Nielsen's frequently cited thresholds of about 0.1 second for instantaneous feeling, 1 second for keeping flow of thought and 10 seconds for holding attention are a useful frame for deciding where to show progress.\n\n### Fitts's and Hick's laws in practice\n\nTargets that are bigger and closer are faster to hit; fewer choices are faster to pick from. These laws, covered on Day 8, become interaction decisions: place primary actions in easy reach, and chunk big option sets.\n\n### Reversibility and forgiveness\n\nUndo is among the most powerful features an interface can have, because it changes the cost of exploring. When people know they can reverse an action, they act with confidence. Prefer undo over confirmation dialogs for frequent actions; confirmations are blunt and quickly become ignored.\n\n### Modes and states\n\nA mode is a state in which the same input produces different results. Modes cause errors when users do not notice the current mode. Jef Raskin's The Humane Interface argues strongly against invisible modes. If you must use them, make the active mode obvious and make escaping it easy.\n\n### Progressive disclosure\n\nShow what is needed now and reveal more on demand. This reduces initial complexity without removing power, and supports both novices and experts. Pair it with shortcuts and accelerators so that experts are not slowed by the novice path.\n\n## Designing an interaction step by step\n\n1. Define the user goal and the context in which it happens.\n2. Sketch the sequence of user actions and system responses.\n3. For each step ask: how does the user know what to do, and how do they know it worked?\n4. Identify error paths and design recovery.\n5. Consider interruptions, because real use is not linear.\n6. Prototype and watch people try it.\n\n## Common mistakes\n\n- Controls that look interactive but are not, or interactive elements that look static.\n- Feedback that arrives late, or only in a place the eye is not looking.\n- Hidden gestures as the only route to an important action.\n- Confirmation dialogs for everything, which teach users to click through them.\n- Treating consistency as sameness: it means similar things behave similarly, not that every screen must be identical.\n\n## Applying it\n\nChoose one task in an app you use daily. Walk it through Norman's stages, and write down where the gulf of execution or evaluation is widest. Propose one change to narrow each.",
 "takeaways": [
  "Norman's gulfs of execution and evaluation locate where interactions fail.",
  "Direct manipulation and visible feedback lower learning cost.",
  "Undo beats confirmation dialogs for building user confidence.",
  "Make modes visible and keep disclosure progressive."
 ],
 "terms": [
  [
   "Gulf of execution",
   "The gap between what a user wants to do and what the interface allows or reveals."
  ],
  [
   "Gulf of evaluation",
   "The gap between what the system did and the user's ability to perceive it."
  ],
  [
   "Direct manipulation",
   "Acting on visible objects with immediate, reversible feedback."
  ]
 ],
 "reflect": "Walk one everyday task through Norman's stages and mark the widest gulf. Sketch a one-screen fix.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Interaction Design Foundation - Interaction design",
   "url": "https://www.interaction-design.org/literature/topics/interaction-design"
  }
 ],
 "video": {
  "label": "Search: Don Norman gulf of execution and evaluation",
  "url": "https://www.youtube.com/results?search_query=Don+Norman+gulf+of+execution+and+evaluation"
 },
 "quiz": [
  {
   "q": "What is the gulf of evaluation?",
   "options": [
    "The gap between goal and available actions",
    "The cost of hardware",
    "A visual design term",
    "The gap between what the system did and the user's ability to perceive it"
   ],
   "answer": 3,
   "why": "Norman defines it as difficulty interpreting the system's state or response."
  },
  {
   "q": "Who introduced the concept of direct manipulation?",
   "options": [
    "Ben Shneiderman",
    "Steve Jobs",
    "Don Norman",
    "Jef Raskin"
   ],
   "answer": 0,
   "why": "Shneiderman named and described direct manipulation interfaces."
  },
  {
   "q": "Why is undo often better than a confirmation dialog for frequent actions?",
   "options": [
    "It is cheaper to build",
    "It is more secure",
    "It preserves flow and builds confidence without teaching users to click through warnings",
    "Dialogs are banned"
   ],
   "answer": 2,
   "why": "Frequent confirmations are ignored; undo makes mistakes cheap."
  },
  {
   "q": "What is the main risk with modes?",
   "options": [
    "They use too much memory",
    "They are slow",
    "Users may not notice the current mode and make errors",
    "They cannot be tested"
   ],
   "answer": 2,
   "why": "The same input produces different results; invisible modes cause slips."
  },
  {
   "q": "Which is an example of direct manipulation?",
   "options": [
    "Dragging a file into a folder",
    "Typing a command to move a file",
    "Reading a manual",
    "Emailing support"
   ],
   "answer": 0,
   "why": "The user acts on a visible object and sees an immediate result."
  },
  {
   "q": "A button gives no visible reaction for two seconds after press. Which principle is violated?",
   "options": [
    "Colour contrast",
    "Grid alignment",
    "Typography",
    "Informative feedback"
   ],
   "answer": 3,
   "why": "Actions need immediate visible acknowledgement even when work takes longer."
  },
  {
   "q": "What does progressive disclosure do?",
   "options": [
    "Hides all advanced features forever",
    "Reveals more options on demand to reduce initial complexity",
    "Adds more screens",
    "Removes shortcuts"
   ],
   "answer": 1,
   "why": "It keeps the surface simple while preserving power."
  },
  {
   "q": "Consistency in Shneiderman's rules means:",
   "options": [
    "Every screen is identical",
    "Similar situations lead to similar actions and responses",
    "Never changing a product",
    "Using one colour"
   ],
   "answer": 1,
   "why": "Consistency concerns predictable behaviour for similar things, not uniformity."
  }
 ]
}
,
{
 "day": 37,
 "minutes": 5,
 "summary": "Microinteractions are the tiny, single-purpose moments, a toggle, a like, a pull-to-refresh, that make a product feel responsive and alive.",
 "body": "## Small moments, large effect\n\nA microinteraction is a contained product moment built around a single task: switching a setting, setting an alarm, liking a post, refreshing a list, seeing a password strength meter. Dan Saffer, who wrote the book Microinteractions, argues that the difference between a product people merely tolerate and one they love often lives in these details. They are where function meets feeling.\n\n## The four-part structure\n\nSaffer breaks microinteractions into four parts. Using them as a checklist makes vague polish into something designable.\n\n1. **Trigger:** what starts it. Manual triggers are user-initiated (a tap, a hover, a swipe, a keystroke). System triggers start when conditions are met (a new message arrives, battery drops low). Triggers must be discoverable and sit where the user expects them.\n2. **Rules:** what happens once triggered, and what is allowed. Rules define the logic: a toggle can only be on or off; a password needs at least eight characters. Users do not see rules directly, but they feel them.\n3. **Feedback:** how the user knows what is happening. This includes visual changes, sound, vibration (haptics) and text. Feedback communicates the rules; it should be proportionate, so frequent actions deserve subtle feedback and rare, significant ones can be more expressive.\n4. **Loops and modes:** how it behaves over time. Does it repeat, change on subsequent uses, or stop after a time? A first-time hint may fade after a few uses; a long-running download loops until complete.\n\n## What microinteractions do\n\n- **Communicate status:** a button shows a spinner and then a checkmark, so the user knows the save succeeded.\n- **Provide feedback on actions:** a toggle slides and changes colour, which confirms input.\n- **Guide and prevent errors:** a password strength meter offers feedback while typing, and a shaking field signals a rejected entry.\n- **Show the result of a gesture:** pull-to-refresh stretches, spins and snaps back, communicating that the pull is being registered and what threshold triggers it.\n- **Add personality:** a distinctive but restrained animation can express brand character, as long as it does not delay the user.\n\n## Principles for good ones\n\n### Make them purposeful\n\nEvery microinteraction should earn its place by informing, confirming or guiding. If it does none of those, it is decoration. Decoration is fine in small doses, but it becomes noise when repeated hundreds of times.\n\n### Keep them fast\n\nFeedback for direct manipulation should feel immediate. Durations for UI transitions commonly sit in the range of roughly 100 to 300 milliseconds; Nielsen Norman Group's guidance on animation duration points to a similar range, with shorter times for small elements and longer for large ones. Anything much longer starts to feel like waiting.\n\n### Reduce friction for repeated use\n\nSomething charming the first time can irritate the hundredth. Consider how an interaction ages. Let frequent users skip or shorten it, and avoid blocking input while an animation plays.\n\n### Make them accessible\n\nRespect the reduced-motion setting available in operating systems, which should reduce or replace large movement with simple fades or no animation. Do not communicate a state by animation or colour alone; include text or icons. Haptic and sound feedback should be optional and never the only signal. Ensure state changes are announced to assistive technology, for example through accessible names and live regions.\n\n### Design the defaults\n\nMicrointeractions often involve defaults and sensible pre-filled choices. Dan Saffer encourages designers to look for ways to remove the need for interaction altogether: if the system can infer the setting, do not ask.\n\n## A worked example: a like button\n\nTrigger: tap on the heart. Rules: toggles between liked and not liked; the count updates; the action can be undone by tapping again. Feedback: the heart fills with colour, scales up briefly and settles back (about 200 ms), with the count incrementing, and a light haptic on supporting devices. Loops: none, but on first use a subtle hint might appear. Accessibility: the control has a name such as \"Like, 24 likes\", exposes its pressed state, and respects reduced motion by swapping scale for a simple colour change.\n\n## Common mistakes\n\n- Animations that block the next action.\n- Feedback that is far from the point of interaction.\n- Using the same flourish for every event, so important ones are lost.\n- Ignoring failure states: what happens when the like fails to send?\n- Designing the happy path only, with no loading or error variants.\n\n## Applying it\n\nPick a toggle, a button or a refresh in a product you use. Write out its trigger, rules, feedback and loops. Then design one improvement and one accessibility fallback.",
 "takeaways": [
  "Microinteractions have four parts: trigger, rules, feedback, loops and modes.",
  "Each should inform, confirm or guide, not merely decorate.",
  "Keep them fast and consider how they age with repeated use.",
  "Provide reduced-motion alternatives and non-animated signals."
 ],
 "terms": [
  [
   "Microinteraction",
   "A small, contained moment built around one task, such as a toggle or like."
  ],
  [
   "Trigger",
   "The user action or system condition that starts a microinteraction."
  ],
  [
   "Haptic feedback",
   "Tactile response such as vibration confirming an action."
  ]
 ],
 "reflect": "Choose one microinteraction on your phone and write its trigger, rules, feedback and loops. Add a reduced-motion version.",
 "links": [
  {
   "label": "Nielsen Norman Group - Microinteractions",
   "url": "https://www.nngroup.com/articles/microinteractions/"
  },
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  }
 ],
 "video": {
  "label": "Search: Dan Saffer microinteractions talk",
  "url": "https://www.youtube.com/results?search_query=Dan+Saffer+microinteractions+talk"
 },
 "quiz": [
  {
   "q": "Which is not one of Saffer's four parts of a microinteraction?",
   "options": [
    "Branding",
    "Trigger",
    "Rules",
    "Feedback"
   ],
   "answer": 0,
   "why": "The four parts are trigger, rules, feedback, and loops and modes."
  },
  {
   "q": "What is a system trigger?",
   "options": [
    "A user tap",
    "A mouse hover only",
    "A condition met inside the system, such as a new message arriving",
    "A voice command only"
   ],
   "answer": 2,
   "why": "System triggers start without direct user action when conditions are met."
  },
  {
   "q": "What is a typical duration range for UI transitions?",
   "options": [
    "1 to 5 milliseconds",
    "5 to 10 seconds",
    "About 100 to 300 milliseconds",
    "About one minute"
   ],
   "answer": 2,
   "why": "Short durations feel responsive; much longer starts to feel like waiting."
  },
  {
   "q": "A flourish is charming at first but irritates after daily use. What principle does this show?",
   "options": [
    "Microinteractions should be considered for repeated use",
    "Animation should be longer",
    "Sound is always better",
    "Colour matters most"
   ],
   "answer": 0,
   "why": "Design how an interaction ages and let frequent users skip or shorten it."
  },
  {
   "q": "What should happen when reduced motion is enabled?",
   "options": [
    "Nothing",
    "Animations become longer",
    "The app closes",
    "Large movement is reduced or replaced by simple fades or none"
   ],
   "answer": 3,
   "why": "Respecting the setting protects users sensitive to motion."
  },
  {
   "q": "Pull-to-refresh stretching and snapping is an example of which role?",
   "options": [
    "Branding",
    "Showing the result of a gesture and its threshold",
    "Navigation",
    "Error prevention only"
   ],
   "answer": 1,
   "why": "The animation tells the user the pull is registered and when it will trigger."
  },
  {
   "q": "Saffer suggests that sometimes the best microinteraction is:",
   "options": [
    "A bigger animation",
    "One the system makes unnecessary by inferring the setting",
    "One with sound",
    "One that blocks input"
   ],
   "answer": 1,
   "why": "Removing the need for interaction can be better than polishing it."
  },
  {
   "q": "Why include text or icons in addition to animation?",
   "options": [
    "To fill space",
    "For SEO",
    "To slow the interaction",
    "Animation or colour alone may not be perceived by everyone"
   ],
   "answer": 3,
   "why": "Multiple signals support accessibility."
  }
 ]
}
,
{
 "day": 38,
 "minutes": 5,
 "summary": "Motion in UI is a functional tool: it explains change, directs attention and expresses character, when it is fast, purposeful and restrained.",
 "body": "## Why motion matters\n\nScreens change constantly: panels open, lists reorder, pages transition. Without motion those changes are abrupt cuts, and the user must work out what happened. Motion carries continuity: this thing came from there and went to there. Our visual system is tuned to track moving objects, so well-designed motion reduces cognitive effort. Poorly designed motion does the opposite: it delays, distracts and can make people ill.\n\n## The jobs motion does\n\n- **Orientation:** showing where something came from or where it went. A card expanding into a detail view tells the user how the two screens relate.\n- **Focus:** drawing attention to a change, such as a newly added row briefly highlighting.\n- **Feedback:** confirming an action through a button press, a toggle or a drag.\n- **Status:** communicating progress, as a progress bar or skeleton screen does.\n- **Hierarchy and relationships:** staggering related elements or showing parent-child connections.\n- **Personality:** expressing brand character, which is the least essential job and should never hurt the others.\n\nIf a piece of motion does none of the first five, ask whether it is needed.\n\n## The classic principles, adapted\n\nDisney animators Ollie Johnston and Frank Thomas described twelve principles of animation in The Illusion of Life (1981). Several translate well to interfaces:\n\n- **Easing (slow in, slow out):** real objects accelerate and decelerate. Linear motion feels mechanical. Use ease-out (fast start, gentle stop) for elements entering, and ease-in for elements leaving. Material Design guidance builds on this with emphasised and standard easing curves.\n- **Anticipation and follow-through:** a small preparatory movement or slight overshoot can make an action readable, but keep it subtle.\n- **Staging:** make sure one clear thing moves at a time, so the eye knows where to look.\n- **Timing:** speed communicates weight and importance.\n\n## Duration and distance\n\nNielsen Norman Group's research-based guidance on animation duration suggests that UI animations sit best between roughly 200 and 500 milliseconds, with smaller elements near the shorter end and larger or more distant movements longer. Under about 100 ms the change is barely perceived; much beyond 500 ms users feel they are waiting. Exiting motion can be a bit faster than entering motion, since the user's attention has already moved on. Scale duration with distance travelled and the size of the element.\n\n## Choreography\n\nWhen several things move, relate them. Common techniques include:\n\n- **Shared element transitions:** an item persists across screens, moving and morphing between layouts.\n- **Staggering:** offsetting start times by a few tens of milliseconds to create a readable sequence rather than a simultaneous jumble.\n- **Directionality:** if a new screen slides in from the right, going back should slide it out to the right. Spatial consistency teaches the structure of your product.\n\n## Performance and implementation\n\nSmooth motion needs a steady frame rate, typically 60 frames per second. Animating properties like transform and opacity is cheap in browsers; animating layout properties such as width or top can cause jank. For designers, this means asking engineers early which motion is feasible, and specifying easing and duration values explicitly instead of handing over a video alone.\n\n## Accessibility\n\nVestibular disorders can cause nausea and dizziness when large parts of the screen move, especially parallax, zooming and spinning effects. Operating systems expose a reduced-motion preference, which designs should respect by substituting crossfades or removing movement. WCAG 2.2 includes success criteria on animation from interactions and on pausing moving content: auto-playing movement lasting more than five seconds needs a way to pause, stop or hide it. Never use flashing content more than three times per second.\n\n## Common mistakes\n\n- Long, decorative transitions on frequent actions.\n- Motion that blocks input until it finishes.\n- Using the default linear easing.\n- Animating everything at once so nothing stands out.\n- Inconsistent motion language between components, such as two different drawer animations in one product.\n- Forgetting that motion is invisible in static design files and so is not reviewed unless you prototype it.\n\n## Applying it\n\nDefine a small motion system: three durations (short, medium, long), two or three easing curves, and rules for when each applies. Then implement one transition, such as opening a modal, and test it at 150, 250 and 400 ms to feel the difference.",
 "takeaways": [
  "Motion should orient, focus, give feedback or show status before expressing personality.",
  "Use easing instead of linear motion; ease-out for entering, ease-in for exiting.",
  "Typical UI durations are about 200 to 500 ms, scaled to size and distance.",
  "Honour reduced-motion preferences and avoid flashing."
 ],
 "terms": [
  [
   "Easing",
   "Acceleration and deceleration applied to motion so it feels natural."
  ],
  [
   "Shared element transition",
   "An element that persists and moves between two screens."
  ],
  [
   "Reduced motion",
   "An OS setting asking apps to minimise non-essential movement."
  ]
 ],
 "reflect": "Prototype a modal opening three times with different durations and easings. Pick the best and write down why.",
 "links": [
  {
   "label": "Nielsen Norman Group - Animation duration",
   "url": "https://www.nngroup.com/articles/animation-duration/"
  },
  {
   "label": "Material Design 3 - Motion",
   "url": "https://m3.material.io/"
  }
 ],
 "video": {
  "label": "Search: UI motion design principles easing duration",
  "url": "https://www.youtube.com/results?search_query=UI+motion+design+principles+easing+duration"
 },
 "quiz": [
  {
   "q": "Which is a core functional job of UI motion?",
   "options": [
    "Increasing file size",
    "Hiding errors",
    "Orientation",
    "Replacing text"
   ],
   "answer": 2,
   "why": "Motion shows where things came from and went, helping users understand changes."
  },
  {
   "q": "Which easing suits an element entering the screen?",
   "options": [
    "Linear",
    "Random",
    "Ease-out",
    "Ease-in only"
   ],
   "answer": 2,
   "why": "Ease-out starts quickly and settles gently, feeling natural for entrances."
  },
  {
   "q": "What duration range is generally recommended for UI animation?",
   "options": [
    "About 200 to 500 ms",
    "10 to 50 ms",
    "2 to 5 seconds",
    "10 seconds"
   ],
   "answer": 0,
   "why": "Shorter is barely noticed, longer feels like waiting."
  },
  {
   "q": "Who described twelve principles of animation?",
   "options": [
    "Norman and Nielsen",
    "Saffer and Raskin",
    "Fitts and Hick",
    "Thomas and Johnston"
   ],
   "answer": 3,
   "why": "Frank Thomas and Ollie Johnston wrote The Illusion of Life."
  },
  {
   "q": "A new screen slides in from the right. How should going back behave?",
   "options": [
    "Fade only",
    "Slide out to the right",
    "Slide from the top",
    "Instantly cut"
   ],
   "answer": 1,
   "why": "Spatial consistency teaches the product's structure."
  },
  {
   "q": "Why do designers avoid animating layout properties like width?",
   "options": [
    "They look ugly",
    "They can cause jank and poor frame rates",
    "They are illegal",
    "They cost money"
   ],
   "answer": 1,
   "why": "Transform and opacity are cheaper to animate smoothly."
  },
  {
   "q": "A user has vestibular sensitivity. What should the UI do?",
   "options": [
    "Add more parallax",
    "Speed up animations",
    "Remove all feedback",
    "Respect reduced-motion settings with simpler alternatives"
   ],
   "answer": 3,
   "why": "Large movement can cause nausea; substitute fades or none."
  },
  {
   "q": "Staggering related elements helps by:",
   "options": [
    "Creating a readable sequence instead of a simultaneous jumble",
    "Making animation longer",
    "Hiding content",
    "Reducing contrast"
   ],
   "answer": 0,
   "why": "Offset timing guides the eye through related changes."
  }
 ]
}
,
{
 "day": 39,
 "minutes": 5,
 "summary": "Touch design starts from the body: thumbs, fingertips and grip decide what is comfortable, and gestures must be discoverable to be useful.",
 "body": "## Designing for hands, not cursors\n\nA mouse pointer is precise, hovering and single. A finger is imprecise, hides what is under it, and has no hover state. Touch interfaces therefore need different rules. Many of them follow directly from anatomy and from the way people hold devices.\n\n## Target size\n\nFitts's law (Day 8) says small, distant targets are slow and error-prone. For touch, the guidance has settled into recommended minimums. Apple's Human Interface Guidelines recommend a minimum tappable area of 44 by 44 points; Material Design recommends targets at least 48 by 48 density-independent pixels. WCAG 2.2 adds a minimum target size criterion at level AA of 24 by 24 CSS pixels (with exceptions), and a stricter enhanced criterion at AAA of 44 by 44. The visible icon may be smaller than the tap area; the padding counts. Also leave space between targets so that neighbouring taps do not collide, because the cost of a mistaken tap is higher when targets are tightly packed.\n\n## Where thumbs reach\n\nSteven Hoober's observational studies of how people hold phones, from around 2013, found that a large share of interactions are done with one hand and one thumb, and that grips shift depending on the task. The practical lesson is the idea of thumb zones: the lower centre of a phone screen is easiest to reach, while the top corners, especially on large phones, are hardest. Larger devices have pushed more people toward two-handed use or shifting grips, so avoid treating any single map as law.\n\nDesign implications:\n\n- Put frequent actions within comfortable reach: bottom navigation bars have become common for that reason.\n- Keep destructive or rare actions away from easy-reach areas or require confirmation.\n- Consider bottom sheets and reachable primary buttons for forms.\n- Remember left-handed users and users with limited dexterity; do not assume right-thumb dominance.\n\n## Gestures\n\nCommon touch gestures include tap, double tap, long press, swipe, drag, pinch and rotate. Each carries platform conventions: pinch to zoom, swipe from the left edge to go back on iOS, pull down to refresh, swipe on a list row to reveal actions.\n\n### The discoverability problem\n\nGestures are invisible. Unlike a button, a swipe offers no signifier. Don Norman and Jakob Nielsen wrote in 2010 about the usability risks of gesture-based interfaces: lack of visible affordances, inconsistent conventions across apps, and difficulty of recovering from accidental triggers. Therefore:\n\n- Use standard gestures for standard results.\n- Provide a visible alternative for any gesture-only function (a button or menu item).\n- Hint at hidden features through partial reveals, such as showing the edge of the next card, or a one-time coach mark.\n- Make gestures forgiving: support cancelling by moving back, and provide undo.\n\nAccessibility requires this too: WCAG 2.2 requires that functionality using dragging has a single-pointer alternative, and that path-based gestures have simpler alternatives, because people with motor impairments, or who use switch devices or voice control, cannot perform complex gestures.\n\n## Feedback in touch\n\nBecause the finger covers the target, feedback must appear where the eye can see it. Show a pressed state quickly, consider haptics, and avoid placing important labels where the thumb will cover them. Without hover, tooltips do not work; critical information cannot be hidden in them.\n\n## Ergonomics beyond the thumb\n\n- **Edge areas:** system gestures at screen edges can conflict with in-app controls. Keep a margin.\n- **Fatigue:** repeated long reaches and long scrolls add strain. Break heavy inputs into manageable steps.\n- **Context:** people tap while walking, on trains and in bright light. Raise contrast and enlarge targets for these environments.\n- **Tablets and foldables:** hold positions vary widely; test on real devices in real postures.\n- **Input range:** support stylus, keyboard and assistive devices, not just fingers.\n\n## Common mistakes\n\n- Tiny icon-only buttons placed together in a toolbar.\n- Gesture-only navigation with no visible alternative.\n- Swipe actions that clash with the system back gesture.\n- Hover-dependent menus on touch screens.\n- Testing only in a desktop browser's mobile emulator.\n\n## Applying it\n\nTake a screenshot of an app you know. Overlay a transparent shape showing thumb reach on your device. Mark each control green, amber or red by reachability, and move the three most important red items.",
 "takeaways": [
  "Touch targets should be at least about 44 to 48 units, with spacing, per Apple, Material and WCAG guidance.",
  "Thumb reach favours the lower centre of phone screens, but grips vary.",
  "Gestures are invisible, so provide standard conventions, visible alternatives and undo.",
  "Do not hide essential information behind hover."
 ],
 "terms": [
  [
   "Touch target",
   "The area that responds to a tap, which may be larger than the visible icon."
  ],
  [
   "Thumb zone",
   "The part of a screen comfortably reachable by a thumb in a given grip."
  ],
  [
   "Discoverability",
   "How easily users can find that an action exists."
  ]
 ],
 "reflect": "Map thumb reach on a screenshot of your most-used app. Identify one important control in a hard zone and propose a relocation.",
 "links": [
  {
   "label": "W3C - Understanding Target Size (Minimum)",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"
  },
  {
   "label": "Apple Human Interface Guidelines",
   "url": "https://developer.apple.com/design/human-interface-guidelines/"
  },
  {
   "label": "Laws of UX - Fitts's Law",
   "url": "https://lawsofux.com/fittss-law/"
  }
 ],
 "video": {
  "label": "Search: mobile touch targets thumb zone gestures UX",
  "url": "https://www.youtube.com/results?search_query=mobile+touch+targets+thumb+zone+gestures+UX"
 },
 "quiz": [
  {
   "q": "What minimum touch target does Apple's HIG recommend?",
   "options": [
    "16 by 16 points",
    "100 by 100 points",
    "44 by 44 points",
    "24 by 24 points"
   ],
   "answer": 2,
   "why": "Apple recommends at least 44 by 44 points for tappable controls."
  },
  {
   "q": "Material Design recommends touch targets of at least:",
   "options": [
    "48 by 48 dp",
    "12 by 12 dp",
    "200 by 200 dp",
    "8 by 8 dp"
   ],
   "answer": 0,
   "why": "Material recommends 48 dp minimum."
  },
  {
   "q": "Why are bottom navigation bars common on phones?",
   "options": [
    "They look modern only",
    "They use less code",
    "They are required by WCAG",
    "The lower screen is generally easier to reach with a thumb"
   ],
   "answer": 3,
   "why": "Frequent actions belong within comfortable reach."
  },
  {
   "q": "What is the main usability problem with gestures?",
   "options": [
    "They are too fast",
    "They are invisible, so users cannot discover them",
    "They require sound",
    "They cost battery"
   ],
   "answer": 1,
   "why": "Gestures lack visible signifiers."
  },
  {
   "q": "What does WCAG 2.2 require for dragging functionality?",
   "options": [
    "Nothing",
    "A single-pointer alternative",
    "Voice only",
    "A tutorial"
   ],
   "answer": 1,
   "why": "People unable to drag need another way to perform the action."
  },
  {
   "q": "Which design is risky on a touch screen?",
   "options": [
    "Larger padded buttons",
    "Visible back buttons",
    "Pressed states",
    "Menus that open only on hover"
   ],
   "answer": 3,
   "why": "Touch has no hover state."
  },
  {
   "q": "Your swipe-to-delete conflicts with the system back gesture from the left edge. What should you do?",
   "options": [
    "Keep a margin or change the gesture",
    "Ignore it",
    "Make users learn",
    "Remove back"
   ],
   "answer": 0,
   "why": "Edge conflicts cause accidental actions."
  },
  {
   "q": "Why should a toolbar of tiny adjacent icons be avoided?",
   "options": [
    "It is colourful",
    "It uses fonts",
    "Imprecise fingers cause mis-taps",
    "It is slow to render"
   ],
   "answer": 2,
   "why": "Small, tightly packed targets raise error rates."
  }
 ]
}
,
{
 "day": 40,
 "minutes": 5,
 "summary": "Responsive design makes one layout flow across any screen; adaptive design tailors distinct layouts; both begin with content and constraints, not devices.",
 "body": "## The problem and the idea\n\nEarly web pages assumed a desktop monitor. Mobile browsing broke that assumption, and for years teams built separate mobile sites. In 2010 Ethan Marcotte published an article in A List Apart called Responsive Web Design, and later a book, that proposed a different approach built from three ingredients: fluid grids, flexible images and CSS media queries. The page adjusts to the space it is given, instead of being cut for particular devices.\n\n## Responsive and adaptive\n\n**Responsive** design uses flexible layouts that continuously reshape across widths. **Adaptive** design delivers a fixed set of layouts for defined breakpoints, selecting the nearest one. In practice most products blend the two: fluid behaviour between breakpoints, and distinct layout changes at them. The more useful question is not which label applies but where the layout needs to change structure, and what should adapt in behaviour as well as in size.\n\n## Mobile first and content first\n\nLuke Wroblewski advocated mobile first: design the smallest screen first. The constraint forces prioritisation: what is essential? You then enhance for larger screens, adding space and secondary content. Starting from a desktop layout and removing things often yields cramped, hidden-content mobile versions. Content-first thinking extends the idea: let the content decide where breakpoints fall. A breakpoint belongs where the design starts to look wrong, not at the width of a particular popular phone.\n\n## Core techniques\n\n### Fluid grids and flexible units\n\nLayouts use relative units such as percentages, fractions and viewport-based sizes. Modern CSS (Flexbox and Grid) allows components to wrap and reflow naturally. Constrain maximum line length on wide screens so that text stays readable, around 50 to 75 characters per line.\n\n### Breakpoints and patterns\n\nTypical layout changes at breakpoints include:\n\n- Multi-column grids collapse to single column.\n- A persistent sidebar becomes a drawer or bottom navigation.\n- Tables transform into cards or allow horizontal scrolling with a pinned first column.\n- Secondary content moves below the main content or into expandable sections.\n- Horizontal navigation turns into a menu button, though visible tabs are more discoverable when they fit.\n\n### Responsive images and type\n\nServe appropriate image sizes so mobile users do not download desktop assets. Use fluid typography, where type size scales between minimum and maximum values, but keep a minimum readable size and respect users who enlarge text.\n\n### Container queries\n\nMedia queries respond to the viewport. Container queries, now supported in modern browsers, let a component respond to the size of its container. This matches how design systems think: a card should adapt to the slot it is placed in, wherever that slot appears.\n\n## Beyond width\n\nScreen width is only one variable. Consider:\n\n- **Input method:** touch versus mouse and keyboard. A narrow desktop window still has a mouse; a wide tablet still has fingers. Detect capabilities such as hover and pointer precision, not just size.\n- **Orientation and foldables:** layouts must handle rotation and changing posture.\n- **Zoom and text size:** WCAG's reflow criterion expects content to be usable at 320 CSS pixels wide, equivalent to zooming to 400 percent, without two-dimensional scrolling for most content.\n- **Context and connectivity:** slow networks, battery, bright sun.\n- **User preferences:** dark mode, reduced motion, larger text.\n\n## Designing the process\n\n1. Content inventory and priority: what matters most?\n2. Sketch the smallest layout, then grow it, noting where it breaks.\n3. Design components to be flexible: define min and max widths, wrapping and truncation rules.\n4. Prototype in the browser or a tool that supports constraints and auto layout, so behaviour is explicit.\n5. Test on real devices and with real content, including long names and translated strings.\n\n## Common mistakes\n\n- Treating a responsive design as three static mock-ups rather than a continuum.\n- Hiding important content on mobile instead of reorganising it.\n- Hover-only interactions on touch devices.\n- Fixed-width elements that cause horizontal scrolling.\n- Disabling pinch zoom, which harms accessibility.\n- Testing with perfect placeholder text: real data will break layouts.\n\n## Applying it\n\nOpen a content-rich page and resize the browser from 1400 down to 320 pixels. Note each point at which the layout looks wrong and sketch the structural change you would make. Those points are your real breakpoints.",
 "takeaways": [
  "Responsive design combines fluid grids, flexible media and media queries; adaptive selects fixed layouts for set breakpoints.",
  "Start from content and small screens, and let content decide breakpoints.",
  "Think beyond width: input method, zoom, orientation and preferences.",
  "Test with real content and real devices."
 ],
 "terms": [
  [
   "Breakpoint",
   "A viewport width at which the layout changes structure."
  ],
  [
   "Container query",
   "A CSS rule letting a component respond to its container size, not the viewport."
  ],
  [
   "Mobile first",
   "Designing the smallest screen first, then enhancing for larger ones."
  ]
 ],
 "reflect": "Resize a real page from 1400 to 320 pixels, note where the layout breaks and sketch the structural change at each point.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles on responsive design",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Smashing Magazine",
   "url": "https://www.smashingmagazine.com/"
  },
  {
   "label": "W3C - Understanding Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"
  }
 ],
 "video": {
  "label": "Search: responsive design vs adaptive design explained",
  "url": "https://www.youtube.com/results?search_query=responsive+design+vs+adaptive+design+explained"
 },
 "quiz": [
  {
   "q": "Who coined the term responsive web design?",
   "options": [
    "Ethan Marcotte",
    "Jakob Nielsen",
    "Don Norman",
    "Dieter Rams"
   ],
   "answer": 0,
   "why": "Marcotte published the article and later the book in 2010 and after."
  },
  {
   "q": "Which is not one of the three original ingredients of responsive design?",
   "options": [
    "Fluid grids",
    "Flexible images",
    "Media queries",
    "Native apps"
   ],
   "answer": 3,
   "why": "The ingredients were fluid grids, flexible images and media queries."
  },
  {
   "q": "What distinguishes adaptive from responsive design?",
   "options": [
    "Adaptive uses no CSS",
    "Adaptive selects among fixed layouts for defined breakpoints",
    "Responsive is only for mobile",
    "There is no difference"
   ],
   "answer": 1,
   "why": "Responsive is continuously fluid; adaptive chooses discrete layouts."
  },
  {
   "q": "Where should breakpoints be placed?",
   "options": [
    "At the width of the newest popular phone",
    "Where the content starts to look wrong",
    "At 1000px always",
    "Only at 768px"
   ],
   "answer": 1,
   "why": "Content should decide breakpoints, not specific devices."
  },
  {
   "q": "What do container queries enable?",
   "options": [
    "Faster servers",
    "Image compression",
    "Voice input",
    "Components responding to their container's size"
   ],
   "answer": 3,
   "why": "They suit component-based systems where a slot may vary."
  },
  {
   "q": "A narrow desktop window has a mouse. What does this show?",
   "options": [
    "Width does not reliably indicate input method",
    "Mouse users never exist",
    "Hover is always unavailable",
    "Layouts should ignore width"
   ],
   "answer": 0,
   "why": "Input capability and viewport size are separate variables."
  },
  {
   "q": "WCAG's reflow criterion expects content to work at roughly:",
   "options": [
    "2000 pixels",
    "Only desktop",
    "320 CSS pixels wide without two-dimensional scrolling",
    "Print layout"
   ],
   "answer": 2,
   "why": "It corresponds to 400 percent zoom for people who enlarge content."
  },
  {
   "q": "Why test with real content?",
   "options": [
    "Placeholders look dull",
    "It is cheaper",
    "Long names and translated strings break idealised layouts",
    "Responsive design needs lorem ipsum"
   ],
   "answer": 2,
   "why": "Real data reveals overflow and wrapping problems."
  }
 ]
}
,
{
 "day": 41,
 "minutes": 5,
 "summary": "Apple and Google both publish detailed design languages; knowing where they agree, where they differ and why helps you design for each platform without clumsy ports.",
 "body": "## Why platform conventions matter\n\nUsers spend most of their time in other people's apps, and the habits built there transfer to yours. This is Jakob's Law: people expect your product to work like the others they already know. Platform conventions are the accumulated shared habits of a given operating system: where the back control lives, how a list swipes, what a switch looks like. Respecting them lowers learning cost, builds trust, and benefits from accessibility and system features that come built in.\n\n## Two main systems\n\n**Apple's Human Interface Guidelines (HIG)** cover iOS, iPadOS, macOS, watchOS, tvOS and visionOS. Apple's long-standing principles of clarity, deference and depth shaped iOS 7 and later, and later guidance emphasises hierarchy, harmony and consistency with the system. Content takes priority, and interface chrome stays subtle.\n\n**Material Design** is Google's system, introduced in 2014 around the metaphor of paper and ink, with surfaces, elevation and meaningful motion. Material 3, also called Material You, emphasises personalisation, dynamic colour derived from the user's wallpaper, adaptive layouts and accessible defaults.\n\nBoth are living documents that change with each OS release, so check the official sites for current details rather than relying on memory.\n\n## Common differences\n\nDetails shift between versions, but these contrasts have been durable:\n\n- **Navigation:** iOS typically uses a bottom tab bar for top-level destinations and a back button in a navigation bar, with a swipe from the left edge to go back. Android has used a system-level back action (a button or gesture), plus bottom navigation bars, navigation drawers and navigation rails on larger screens.\n- **Primary action:** Material popularised the floating action button for a screen's main action; iOS more often places actions in the navigation bar or toolbar.\n- **Controls:** each platform has distinct switches, pickers, sheets, menus and alerts. iOS uses action sheets and context menus; Android uses menus, bottom sheets and dialogs.\n- **Typography:** Apple uses San Francisco and supports Dynamic Type; Android typically uses Roboto or a brand font with a defined type scale and supports user font scaling.\n- **Shape and depth:** Material uses shape, elevation and tonal colour in expressive ways; Apple has used translucency, blur and, more recently, new material effects across its platforms.\n- **Haptics and feedback:** both platforms have rich systems, but patterns differ.\n\n## Should you follow platform conventions or keep one brand experience?\n\nThere are three broad strategies.\n\n1. **Fully native:** separate designs following each platform. Best fit and access to new features, higher cost.\n2. **Shared design language with platform adaptation:** a common visual identity and information architecture, but native navigation, controls and behaviours. A common compromise.\n3. **Identical everywhere:** one design, usually via cross-platform frameworks, which risks feeling foreign on both platforms, and users notice when basic behaviours (scrolling physics, text selection, back behaviour) differ.\n\nThe question to ask is where deviation earns its cost. Distinctive branding, content presentation and unique features justify difference. Navigation mechanics, system dialogs, permission requests, share sheets and form controls rarely do.\n\n## System features to respect\n\n- **Accessibility:** Dynamic Type or font scaling, VoiceOver and TalkBack, reduced motion, high contrast, and switch control. Using standard components inherits much of this support.\n- **Dark mode and theming:** follow the system setting.\n- **Safe areas and notches:** keep content out of cut-outs and gesture areas.\n- **Notifications, widgets and shortcuts:** each platform has its own surfaces and rules.\n- **Permissions:** ask in context and explain why, before the system prompt appears.\n\n## Desktop and web\n\nThe web has no single platform. Follow web conventions: links are underlined or clearly marked, the browser back button works, URLs are shareable, and forms behave as expected. On desktop, honour keyboard shortcuts, right-click menus, resizable windows and multiple windows.\n\n## Common mistakes\n\n- Porting an iOS layout to Android unchanged, or the reverse.\n- Using custom controls where native ones would be familiar and accessible.\n- Ignoring text scaling and breaking layouts at larger sizes.\n- Overriding system gestures.\n- Following a guideline mechanically without understanding its purpose, or treating a platform guideline as a law rather than a well-researched default.\n\n## Applying it\n\nChoose a feature in an app that exists on both platforms. Compare its navigation, primary action and controls side by side, and write which differences are justified and which are accidental.",
 "takeaways": [
  "Platform conventions lower learning cost through Jakob's Law and bring accessibility and system features.",
  "Apple HIG and Material differ in navigation, primary action patterns, controls and visual language.",
  "Deviate only where it earns its cost, such as brand or unique features, not in basic mechanics.",
  "Always consult the current official guidelines."
 ],
 "terms": [
  [
   "Jakob's Law",
   "Users prefer your product to work like the other products they already know."
  ],
  [
   "Dynamic Type",
   "Apple's system for user-adjustable text sizes."
  ],
  [
   "Floating action button",
   "A prominent circular button for a screen's primary action in Material Design."
  ]
 ],
 "reflect": "Pick one feature and compare its iOS and Android versions side by side. List which differences are justified and which are accidental.",
 "links": [
  {
   "label": "Apple Human Interface Guidelines",
   "url": "https://developer.apple.com/design/human-interface-guidelines/"
  },
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  },
  {
   "label": "Laws of UX - Jakob's Law",
   "url": "https://lawsofux.com/jakobs-law/"
  }
 ],
 "video": {
  "label": "Search: Apple Human Interface Guidelines vs Material Design",
  "url": "https://www.youtube.com/results?search_query=Apple+Human+Interface+Guidelines+vs+Material+Design"
 },
 "quiz": [
  {
   "q": "Which law explains why users expect your product to work like others they know?",
   "options": [
    "Hick's Law",
    "Miller's Law",
    "Fitts's Law",
    "Jakob's Law"
   ],
   "answer": 3,
   "why": "Jakob's Law states that users spend most of their time on other products."
  },
  {
   "q": "Which company introduced Material Design?",
   "options": [
    "Apple",
    "Google",
    "Microsoft",
    "Meta"
   ],
   "answer": 1,
   "why": "Google introduced Material Design in 2014."
  },
  {
   "q": "Which control is strongly associated with Material Design's primary actions?",
   "options": [
    "Action sheet only",
    "Floating action button",
    "Notch",
    "Dock"
   ],
   "answer": 1,
   "why": "The FAB popularised a prominent primary action."
  },
  {
   "q": "What is Apple's system for user-adjustable text size called?",
   "options": [
    "Fluid Font",
    "Text Zoom Pro",
    "Roboto",
    "Dynamic Type"
   ],
   "answer": 3,
   "why": "Dynamic Type lets users scale text system-wide."
  },
  {
   "q": "A team ships an identical design on both platforms, ignoring system behaviours. What is the likely result?",
   "options": [
    "It feels foreign on both",
    "Perfect fit",
    "Lower cost with no downside",
    "Better accessibility automatically"
   ],
   "answer": 0,
   "why": "Basic behaviours that differ from user habits make it feel off."
  },
  {
   "q": "Where is deviation from platform convention most justified?",
   "options": [
    "Navigation mechanics",
    "System dialogs",
    "Brand expression and unique features",
    "Permission prompts"
   ],
   "answer": 2,
   "why": "Deviation should earn its cost; basics rarely do."
  },
  {
   "q": "When should an app explain why it needs a permission?",
   "options": [
    "In context, before the system prompt",
    "After denial only",
    "Never",
    "In the terms"
   ],
   "answer": 2,
   "why": "Explaining first increases understanding and acceptance."
  },
  {
   "q": "Which statement is correct about guidelines?",
   "options": [
    "They evolve with OS releases, so check current official sources",
    "They never change",
    "They are laws",
    "They apply only to iOS"
   ],
   "answer": 0,
   "why": "Platform guidelines are living documents."
  }
 ]
}
,
{
 "day": 42,
 "minutes": 5,
 "summary": "Prototypes are questions made tangible; the right fidelity is the lowest one that still answers what you need to learn.",
 "body": "## What a prototype is for\n\nA prototype is a representation of a design built to learn something. It might be sketches on paper, a clickable set of screens, or code that talks to real data. Its purpose is not to impress but to answer questions cheaply before building the real thing. Houde and Hill's 1997 paper \"What do prototypes prototype?\" is a good frame: they argued that a prototype can explore the role of a product (what it does for people), its look and feel, or its implementation, and that confusing these leads to wasted effort. Decide which question you are answering first.\n\n## Fidelity is multi-dimensional\n\nPeople speak of low and high fidelity as though it were a single dial. It is several:\n\n- **Visual fidelity:** how finished it looks.\n- **Interaction fidelity:** how closely it behaves like the final product: real gestures, transitions, timing.\n- **Content fidelity:** real or placeholder text and data.\n- **Functional fidelity:** whether anything actually works behind the interface.\n- **Breadth and depth:** how many flows are covered, and how deeply.\n\nA prototype can be low in one and high in another. A paper sketch with realistic content might be better for testing comprehension than a polished mock-up with lorem ipsum. A grey-box prototype with accurate timing can test an animation or workflow without any visual design.\n\n## Low fidelity\n\nPaper sketches, whiteboard drawings and wireframes are quick, cheap and disposable. Their strengths:\n\n- Fast iteration: you can try ten ideas in an hour.\n- Feedback on structure and flow, not colour and fonts. People feel free to criticise something that took two minutes to draw, whereas a polished design invites polite approval.\n- Wide participation: anyone can sketch and modify.\n\nTheir limits: poor at testing fine interaction, timing, or visual hierarchy, and some participants struggle to imagine how a paper prototype would behave. Wizard of Oz techniques, where a person behind the scenes simulates system behaviour, extend low fidelity to test smart or complex features before they exist.\n\n## High fidelity\n\nTools such as Figma, ProtoPie or code let you create realistic visuals and interactions. Use this level when:\n\n- Testing detailed interaction, motion or microinteractions.\n- Checking visual hierarchy, legibility and accessibility.\n- Gaining stakeholder or investor understanding, where realism matters.\n- Handing off a precise reference to engineers.\n\nThe risks: more time and emotional attachment, so teams become reluctant to throw ideas away; participants comment on surface details, which distracts from core concepts; and the glossy result can suggest a finished product, setting false expectations about timelines.\n\n## Choosing fidelity\n\nAsk these questions:\n\n1. What do I need to learn? (Concept, flow, layout, details, performance.)\n2. Who is it for? (Me, the team, test participants, executives.)\n3. What is the cheapest thing that could answer it?\n4. How reliable does the answer need to be? Higher stakes and later stages call for higher fidelity.\n\nA typical progression moves from sketches in discovery, to wireframes and low-fidelity clickable flows for structure, to high-fidelity prototypes for refinement, but it is not a strict ladder. Revisit low fidelity whenever you are testing a new concept.\n\n## Testing with prototypes\n\nGive participants realistic tasks, not instructions to click specific elements. Tell them it is a prototype and that you are testing the design, not them. Make sure the prototype supports the paths they are likely to try; dead ends are a hazard, so decide in advance what happens when someone clicks an unlinked area, and tell them. For high-fidelity tests, ensure timing is realistic, since artificial delays or instant responses skew perception.\n\n## Common mistakes\n\n- Polishing a prototype before the concept is validated.\n- Prototyping everything instead of the riskiest assumption.\n- Mixing fidelity levels within one test so that some parts look final and others do not, which biases attention.\n- Using placeholder content that hides real-world problems such as long text.\n- Treating a prototype as a specification: it shows intent, but behaviour details still need documentation.\n- Keeping a prototype too long and letting it become a pseudo-product.\n\n## Applying it\n\nChoose the riskiest assumption in a design you are working on. Write it as a question, then build the cheapest prototype that could answer it, set a time limit of 30 minutes and test it with one person.",
 "takeaways": [
  "A prototype exists to answer a question, so decide the question before the fidelity.",
  "Fidelity has several dimensions: visual, interaction, content, functional, breadth and depth.",
  "Low fidelity invites honest feedback on structure; high fidelity tests detail and impresses stakeholders.",
  "Prototype the riskiest assumption first."
 ],
 "terms": [
  [
   "Fidelity",
   "How closely a prototype resembles the final product along some dimension."
  ],
  [
   "Wizard of Oz",
   "A technique where a person secretly simulates system behaviour during testing."
  ],
  [
   "Wireframe",
   "A simplified layout drawing focused on structure rather than visual style."
  ]
 ],
 "reflect": "Write your riskiest design assumption as a question. Build a prototype in 30 minutes that could answer it and test it with one person.",
 "links": [
  {
   "label": "Nielsen Norman Group - Articles on prototyping",
   "url": "https://www.nngroup.com/articles/"
  },
  {
   "label": "Interaction Design Foundation - Prototyping",
   "url": "https://www.interaction-design.org/literature/topics/prototyping"
  }
 ],
 "video": {
  "label": "Search: low fidelity vs high fidelity prototyping UX",
  "url": "https://www.youtube.com/results?search_query=low+fidelity+vs+high+fidelity+prototyping+UX"
 },
 "quiz": [
  {
   "q": "What question does Houde and Hill's paper encourage you to ask first?",
   "options": [
    "Which tool is fastest",
    "What aspect of the product the prototype is meant to explore",
    "How many screens to draw",
    "Who will approve it"
   ],
   "answer": 1,
   "why": "Role, look and feel, and implementation are different questions."
  },
  {
   "q": "Which is a dimension of fidelity?",
   "options": [
    "Budget fidelity",
    "Interaction fidelity",
    "Colour of the logo",
    "Server fidelity only"
   ],
   "answer": 1,
   "why": "Visual, interaction, content, functional and breadth/depth are all dimensions."
  },
  {
   "q": "Why might low fidelity produce more honest feedback?",
   "options": [
    "It is prettier",
    "It has animations",
    "It is legally required",
    "People feel free to criticise something obviously unfinished"
   ],
   "answer": 3,
   "why": "Polished designs invite polite approval; rough ones invite critique."
  },
  {
   "q": "When is high fidelity most appropriate?",
   "options": [
    "Testing detailed interaction, motion and legibility",
    "Testing a vague concept",
    "Brainstorming",
    "Collecting card sorts"
   ],
   "answer": 0,
   "why": "Fine details need realistic visuals and behaviour."
  },
  {
   "q": "What is a Wizard of Oz prototype?",
   "options": [
    "A fantasy game",
    "A fully coded app",
    "A person simulates system behaviour behind the scenes",
    "A wireframe with colour"
   ],
   "answer": 2,
   "why": "It tests complex or smart features before they are built."
  },
  {
   "q": "A high-fidelity prototype can create what risk?",
   "options": [
    "It is too fast",
    "It cannot be tested",
    "Participants focus on surface details and expect a finished product",
    "It removes the need for research"
   ],
   "answer": 2,
   "why": "Polish distracts from concept and sets expectations."
  },
  {
   "q": "What should you prototype first?",
   "options": [
    "The riskiest assumption",
    "Everything",
    "The logo",
    "The footer"
   ],
   "answer": 0,
   "why": "Prototype where the learning value is highest."
  },
  {
   "q": "Why avoid mixing fidelity levels within one test?",
   "options": [
    "It is slower to export",
    "Participants dislike variety",
    "Tools forbid it",
    "It biases attention toward polished parts"
   ],
   "answer": 3,
   "why": "Some parts looking final and others not distorts feedback."
  }
 ]
}
,
{
 "day": 43,
 "minutes": 5,
 "summary": "A design system is not a UI kit; it is a shared language of principles, components, code and governance that lets many people build coherent products.",
 "body": "## Beyond the component library\n\nWhen teams first hear \"design system\" they often picture a Figma file of buttons. That is a UI kit, one artefact. A design system is the whole ecosystem that enables consistent, efficient and high-quality product work across teams. Nathan Curtis of EightShapes has defined design systems as a set of standards, documentation and reusable components, and many practitioners add: plus the people and processes that keep them alive. A useful short version: a design system is a product, serving other products and the people who make them.\n\n## What it contains\n\n- **Principles and foundations:** the values and rules behind decisions, along with fundamentals such as colour, typography, spacing, iconography, elevation and motion.\n- **Design tokens:** named values for those foundations, stored in a form both design and code can use (the subject of Day 44).\n- **Components:** reusable interface parts, designed and coded, with defined states, variants and behaviours (Day 45).\n- **Patterns:** guidance on solving recurring problems by combining components, such as forms, filtering, empty states or error handling.\n- **Content and voice guidelines:** writing standards, terminology and tone.\n- **Accessibility requirements:** built into components and documented as expectations, not bolted on.\n- **Code:** production-ready implementations in the technologies teams use.\n- **Documentation:** usage guidance, do and don't examples, API references, and rationale.\n- **Governance and contribution:** how decisions are made, how changes are proposed and released, who owns what.\n\n## Why teams build them\n\nThe benefits, as reported widely in industry, are consistency, speed and quality. Reusable components reduce duplicated effort and visual drift; accessibility fixes made once propagate everywhere; designers and engineers share a vocabulary, so handoff discussions are about problems, not about whether a corner radius is 6 or 8. A product with a coherent system also feels more trustworthy, in line with Jakob's Law and the consistency heuristic.\n\nThese benefits arrive only when the system is adopted and maintained. Many failed systems were technically fine but did not fit how teams worked, or were built, launched and abandoned.\n\n## Styleguide, pattern library, design system\n\nThe terms overlap and are used loosely. A **style guide** documents visual and brand rules. A **pattern library** catalogues reusable interface patterns. A **component library** provides coded or designed components. A design system includes all of these plus principles, process and the team behind them. Brad Frost's work on pattern libraries and atomic design (Day 46) and the public systems of organisations such as Google (Material), Atlassian, Shopify (Polaris), IBM (Carbon), and the UK Government (GOV.UK Design System) are good reference material. Reading how mature systems structure their documentation teaches a lot.\n\n## Centralised, federated, hybrid\n\nGovernance models differ. A **centralised** model has a dedicated team that owns the system and delivers to product teams; it is consistent but can become a bottleneck. A **federated** model draws contributors from product teams, which improves relevance but needs coordination. Many organisations run a **hybrid**: a core team owns foundations and key components while accepting contributions through a defined process. Choose according to the organisation's size, culture and how many products it ships.\n\n## Systems as products\n\nTreat the system like a product with users. Know who they are (designers, engineers, content writers, product managers), research their needs, and publish a roadmap. Measure outcomes: adoption rates, time to build common screens, accessibility defect counts, support requests, and satisfaction. Be wary of vanity measures such as component count. Release in versions with change logs so teams can upgrade safely, and plan deprecation instead of deleting without notice.\n\n## Common mistakes\n\n- Starting with a big visual redesign and calling it a system.\n- Building components before understanding what products actually need. A useful practice is auditing existing interfaces first (an interface inventory) to see what is duplicated.\n- Over-engineering flexibility so that components have dozens of options nobody understands.\n- Under-investing in documentation, so teams cannot find or understand what exists.\n- Ignoring contribution, so teams fork components silently.\n- Treating the system as a policing tool instead of an enabling one.\n- Forgetting that a system must be able to change, since products and brands evolve.\n\n## Applying it\n\nChoose one product and do a mini interface inventory: screenshot every distinct button, form field and heading style you can find. Count variations. The gap between the number you find and the number you need is your case for a system.",
 "takeaways": [
  "A design system is a product: principles, tokens, components, patterns, code, documentation and governance.",
  "Its value is consistency, speed and quality, realised only through adoption and maintenance.",
  "Governance can be centralised, federated or hybrid depending on organisation.",
  "Start with an interface inventory to find real duplication."
 ],
 "terms": [
  [
   "Design system",
   "A set of standards, reusable components, code and guidance, plus the processes that maintain them."
  ],
  [
   "Interface inventory",
   "A catalogue of existing UI elements used to reveal inconsistency."
  ],
  [
   "Governance",
   "How decisions, contributions and releases of the system are managed."
  ]
 ],
 "reflect": "Run a 30-minute interface inventory on one product and count its distinct buttons, text styles and input styles.",
 "links": [
  {
   "label": "Nielsen Norman Group - Design Systems 101",
   "url": "https://www.nngroup.com/articles/design-systems-101/"
  },
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  }
 ],
 "video": {
  "label": "Search: what is a design system explained",
  "url": "https://www.youtube.com/results?search_query=what+is+a+design+system+explained"
 },
 "quiz": [
  {
   "q": "What best describes a design system?",
   "options": [
    "A Figma file of buttons",
    "A set of standards, components, code, documentation and governance",
    "A brand logo guide",
    "A programming language"
   ],
   "answer": 1,
   "why": "It is a whole ecosystem, not just a UI kit."
  },
  {
   "q": "Which is a typical component of a design system?",
   "options": [
    "Salary bands",
    "Server hardware",
    "Sales scripts",
    "Design tokens"
   ],
   "answer": 3,
   "why": "Tokens store foundational design values."
  },
  {
   "q": "What is a risk of a purely centralised governance model?",
   "options": [
    "It becomes a bottleneck",
    "It has no consistency",
    "It has no documentation",
    "It cannot have code"
   ],
   "answer": 0,
   "why": "A single team may be slow to respond to many product teams."
  },
  {
   "q": "What does an interface inventory reveal?",
   "options": [
    "Server load",
    "Colour blindness rates",
    "Duplicate and inconsistent UI elements",
    "User age"
   ],
   "answer": 2,
   "why": "It catalogues existing elements to show variation."
  },
  {
   "q": "Which measure is a vanity metric for a system?",
   "options": [
    "Adoption rate",
    "Accessibility defects",
    "Component count alone",
    "Time to build common screens"
   ],
   "answer": 2,
   "why": "More components does not mean more value."
  },
  {
   "q": "Why do many design systems fail?",
   "options": [
    "They are not adopted or maintained",
    "They have too few colours",
    "They use tokens",
    "They are documented"
   ],
   "answer": 0,
   "why": "Value arrives only through adoption and upkeep."
  },
  {
   "q": "What distinguishes a design system from a style guide?",
   "options": [
    "It has no colour",
    "It is shorter",
    "It is only for engineers",
    "It includes components, code, principles and process as well as visual rules"
   ],
   "answer": 3,
   "why": "A style guide is one part of a larger system."
  },
  {
   "q": "Why plan deprecation instead of deleting components?",
   "options": [
    "It is more fun",
    "Teams need time to migrate safely",
    "Tools require it",
    "It saves fonts"
   ],
   "answer": 1,
   "why": "Versioning and deprecation let teams upgrade without breaking products."
  }
 ]
}
,
{
 "day": 44,
 "minutes": 5,
 "summary": "Design tokens turn design decisions into named, shared values so colour, space and type can change in one place and flow everywhere.",
 "body": "## From values to decisions\n\nA colour like #1A73E8 on a button is a value. It tells you what, but not why. If the same blue appears in 400 places and the brand changes, you must find and edit all of them, and you will miss some. A design token replaces the raw value with a name that records intent, such as color.action.primary, and every place that needs it refers to the name. Change the value of the token once and all uses update. The term was coined by Jina Anne at Salesforce around 2014, during work on the Lightning Design System, as a way to carry design decisions across platforms.\n\n## What tokens are\n\nA token is a named piece of design data: a key and a value, possibly with metadata such as description and type. Typical categories:\n\n- **Colour:** backgrounds, text, borders, actions, feedback colours.\n- **Typography:** font families, sizes, weights, line heights, letter spacing.\n- **Spacing and sizing:** margins, padding, gaps, icon sizes.\n- **Radius and borders:** corner shapes, stroke widths.\n- **Elevation:** shadow definitions.\n- **Motion:** durations and easing curves.\n- **Breakpoints and z-index layers.**\n\nTokens are platform-agnostic: the same source can be transformed into CSS custom properties, iOS Swift constants, Android resources and Figma variables, using tools such as Style Dictionary, which began at Amazon. The W3C Design Tokens Community Group has been working on a standard format so tools can exchange tokens, though you should check its current status before relying on it.\n\n## Layers of tokens\n\nMature systems separate tokens by purpose. A common three-tier model:\n\n1. **Primitive (or global, reference) tokens:** the raw palette and scales. Examples: blue-500 equals a specific hex, space-4 equals 16px. They describe what values exist, with no meaning attached.\n2. **Semantic (or alias, system) tokens:** map primitives to roles. color.text.primary refers to gray-900; color.surface.default refers to white; color.action.primary refers to blue-500. They describe what a value is for.\n3. **Component tokens:** specific to a component. button.background.default refers to color.action.primary. They permit fine control without breaking the system.\n\nThe power lies in indirection. To implement dark mode you do not rewrite components; you remap semantic tokens: color.surface.default now points to gray-900 and color.text.primary to gray-50. Material 3 uses reference, system and component tokens in this way. Rebranding means changing the primitives or the mappings, not hunting through components.\n\n## Naming\n\nNames are the interface to the system, so they deserve care.\n\n- Name by role, not appearance. color.text.danger will survive a change from red to orange; color.red will not.\n- Use a consistent structure, for example category, property, variant, state: color.action.primary.hover.\n- Avoid encoding platform or implementation details.\n- Keep scales predictable: numeric steps (100, 200, 300...) or t-shirt sizes (small, medium, large) used consistently.\n- Document each token's intent and when to use it.\n\n## What tokens solve, and what they do not\n\nTokens bring:\n\n- **Consistency:** the same decision is applied everywhere.\n- **Scalability:** themes, brands, density modes and platforms are manageable.\n- **Communication:** designers and developers share vocabulary; names show up in design tools and in code.\n- **Accessibility:** contrast pairings can be built into semantic tokens and checked once.\n\nThey do not guarantee good design. A badly chosen palette stays bad when tokenised, and too many tokens can be as confusing as raw values. Create a token only when a decision is shared or likely to change. A common failure is token explosion, with hundreds of near-duplicates nobody dares remove.\n\n## Working with tokens\n\n- In design tools, use variables or styles that map to tokens and avoid detaching or hardcoding values.\n- In code, reference tokens through CSS variables or the generated platform constants. A linter can flag raw values.\n- Store the source of truth in a repository, version it, and automate export so design and code do not drift.\n- Review changes carefully: altering a primitive can ripple through the entire product, so use release notes and visual regression tests.\n\n## Common mistakes\n\n- Skipping the semantic layer, so themes are impossible later.\n- Naming by appearance.\n- Creating one-off tokens to handle edge cases instead of questioning the design.\n- Letting design and code tokens diverge.\n- Using a scale with arbitrary gaps that does not match real needs.\n\n## Applying it\n\nList every colour used on one screen. Group them into primitives and semantic roles, then write a small token table with names. Check whether a dark theme could be made by remapping alone.",
 "takeaways": [
  "Tokens are named, shared design values that record intent and allow change in one place.",
  "Use layers: primitive, semantic and component tokens.",
  "Name by role and purpose, not appearance.",
  "Keep design and code tokens synchronised from one source of truth."
 ],
 "terms": [
  [
   "Design token",
   "A named value representing a design decision, such as a colour, spacing or duration."
  ],
  [
   "Semantic token",
   "A token that maps a primitive value to a role, like color.text.primary."
  ],
  [
   "Primitive token",
   "A raw value in a palette or scale with no assigned meaning."
  ]
 ],
 "reflect": "List the colours on one screen, sort them into primitive and semantic tokens, and test whether a dark theme could be done by remapping alone.",
 "links": [
  {
   "label": "Material Design 3",
   "url": "https://m3.material.io/"
  },
  {
   "label": "Nielsen Norman Group - Design Systems 101",
   "url": "https://www.nngroup.com/articles/design-systems-101/"
  }
 ],
 "video": {
  "label": "Search: design tokens explained primitive semantic component",
  "url": "https://www.youtube.com/results?search_query=design+tokens+explained+primitive+semantic+component"
 },
 "quiz": [
  {
   "q": "What is the main advantage of using a token instead of a raw hex value?",
   "options": [
    "Smaller screens",
    "Faster internet",
    "Better photography",
    "One named value can be changed and updates everywhere"
   ],
   "answer": 3,
   "why": "Tokens centralise decisions and record intent."
  },
  {
   "q": "Who is credited with coining the term design token?",
   "options": [
    "Jina Anne",
    "Don Norman",
    "Jakob Nielsen",
    "Ethan Marcotte"
   ],
   "answer": 0,
   "why": "Jina Anne coined it at Salesforce around 2014."
  },
  {
   "q": "Which is a semantic token?",
   "options": [
    "blue-500",
    "16",
    "color.action.primary",
    "Helvetica"
   ],
   "answer": 2,
   "why": "Semantic tokens describe a role, not a raw value."
  },
  {
   "q": "How does a layered token system make dark mode easier?",
   "options": [
    "By rewriting each component",
    "By deleting colours",
    "By remapping semantic tokens to different primitives",
    "By using images"
   ],
   "answer": 2,
   "why": "Indirection lets you change what roles point to."
  },
  {
   "q": "Which name is best?",
   "options": [
    "color.text.danger",
    "color.red",
    "color.1",
    "redText2"
   ],
   "answer": 0,
   "why": "Role-based names survive visual changes."
  },
  {
   "q": "What is token explosion?",
   "options": [
    "A rendering bug",
    "A security issue",
    "A colour clash",
    "Too many near-duplicate tokens nobody dares remove"
   ],
   "answer": 3,
   "why": "Over-creation makes the system as confusing as raw values."
  },
  {
   "q": "What tool began at Amazon to transform tokens into platform formats?",
   "options": [
    "Photoshop",
    "Style Dictionary",
    "Sketch",
    "Zeplin"
   ],
   "answer": 1,
   "why": "Style Dictionary exports tokens to CSS, iOS, Android and more."
  },
  {
   "q": "When should you create a new token?",
   "options": [
    "For every value used once",
    "When a decision is shared or likely to change",
    "Never",
    "Only for colour"
   ],
   "answer": 1,
   "why": "Tokens are for shared or changeable decisions."
  }
 ]
}
,
{
 "day": 45,
 "minutes": 5,
 "summary": "A component is more than a picture of a button: it is anatomy, states, variants, behaviour and rules, defined well enough to be reused without guessing.",
 "body": "## A component is a contract\n\nDefining a component means promising how a piece of interface looks, behaves and responds across all the situations it will meet. A button drawn once in its default state is a drawing. A button specified across sizes, emphasis levels, states and content conditions, with accessibility behaviour and guidance on when to use it, is a component. This day covers how to define one thoroughly, using vocabulary common to mature systems.\n\n## Anatomy\n\nAnatomy names the parts of a component. A text input might include a label, an input container, placeholder or value text, leading and trailing icons, helper text and an error message. Naming parts makes everything else possible: you can say which parts are required, which are optional, which are slots that accept other components, and which can be customised. Anatomy diagrams, with numbered callouts, are a standard feature of good documentation. They give designers, engineers and writers a shared vocabulary.\n\nDecide for each part:\n\n- Is it required or optional?\n- What content does it accept, and what are the limits (length, type)?\n- How does it behave when content is long, missing or localised?\n\n## States\n\nA state is a condition a component can be in. Interactive components commonly need:\n\n- **Default (enabled):** at rest.\n- **Hover:** a pointer is over it (not available on touch).\n- **Focus:** keyboard or assistive focus is on it, which needs a clearly visible indicator.\n- **Pressed or active:** being clicked or tapped.\n- **Disabled:** unavailable. Note that disabled elements often fail contrast requirements and can be confusing; consider providing explanation or leaving the control enabled and explaining on interaction.\n- **Selected or checked:** chosen, on, or current.\n- **Loading:** an action is in progress.\n- **Error or invalid, and success or valid:** validation outcomes.\n- **Read-only:** viewable but not editable.\n- **Dragged or reordering:** for relevant components.\n\nMany state bugs come from states nobody designed. Walking through each state for every component, in a matrix, is tedious but reliably exposes missing ones. Also consider combined states, such as focused and error, or disabled and selected.\n\n## Variants and properties\n\nVariants are the intentional options of a component. Examples for a button: emphasis (primary, secondary, tertiary), size (small, medium, large), icon placement (none, leading, trailing, icon-only), and destructive or not. In Figma, variants and component properties let designers switch these; in code they map to props or attributes.\n\nGood variant design follows these rules:\n\n- **Each variant must have a purpose.** If two variants are used interchangeably, merge them.\n- **Orthogonal properties beat enumerated lists.** Defining emphasis and size as separate properties keeps combinations manageable; creating one variant for every combination balloons into dozens.\n- **Limit options.** Every option adds testing, documentation and decision cost. Fewer, stronger variants make a system easier to use.\n- **Prefer composition to configuration.** Instead of a card with twenty options, offer a card with slots for header, media and actions. This is related to Brad Frost's atomic design idea, covered tomorrow.\n\n## Behaviour and responsiveness\n\nSpecify what a component does: how it handles keyboard interaction, how it animates, what happens on small screens, how it truncates or wraps text, and how it responds to different container sizes. For complex widgets such as menus, tabs, comboboxes and dialogs, align with the WAI-ARIA Authoring Practices, which describe expected keyboard behaviour and roles. Components with solid accessibility behaviour built in save every product team from reinventing it.\n\n## Usage guidance\n\nDocumentation should answer when to use the component, when not to, and what to use instead. Provide do and don't examples, content guidelines (for instance, button labels start with a verb and fit on one line), and notes on related components. Without this, teams pick components by looks.\n\n## Tokens and theming\n\nComponents should draw all visual values from tokens (Day 44), using component-level tokens where appropriate, so they theme correctly in dark mode, density modes and other brands.\n\n## Testing and quality\n\nCheck each component against a list: all states, long and empty content, right-to-left languages, high zoom, keyboard-only use, a screen reader pass, colour contrast in every theme and responsive behaviour. Automated visual regression tests and accessibility linting catch many regressions, but manual review is still needed.\n\n## Common mistakes\n\n- Designing only the happy-path default state.\n- Creating variants for every combination instead of orthogonal properties.\n- Omitting focus styles.\n- Components that look right but are built from nested divs without semantic roles.\n- Baking one product's content assumptions into the component.\n- Documenting how a component looks and not how it should be used.\n\n## Applying it\n\nChoose a simple component, such as a toggle or an input. Draw its anatomy, list every state in a matrix and write down its properties. Find at least two states you had not considered at first.",
 "takeaways": [
  "A component is a contract covering anatomy, states, variants, behaviour and usage guidance.",
  "Use a state matrix to find undesigned states, including combined ones.",
  "Prefer orthogonal properties and composition to long variant lists.",
  "Build accessibility and tokens into the component from the start."
 ],
 "terms": [
  [
   "Anatomy",
   "The named parts that make up a component."
  ],
  [
   "Variant",
   "An intentional option of a component, such as size or emphasis."
  ],
  [
   "Slot",
   "An area of a component that accepts other content or components."
  ]
 ],
 "reflect": "Pick one component, draw its anatomy, make a state matrix and list its properties. Note which states you initially missed.",
 "links": [
  {
   "label": "W3C - WAI-ARIA Authoring Practices Guide",
   "url": "https://www.w3.org/WAI/ARIA/apg/"
  },
  {
   "label": "Material Design 3 - Components",
   "url": "https://m3.material.io/"
  },
  {
   "label": "Nielsen Norman Group - Design Systems 101",
   "url": "https://www.nngroup.com/articles/design-systems-101/"
  }
 ],
 "video": {
  "label": "Search: component anatomy states variants design system",
  "url": "https://www.youtube.com/results?search_query=component+anatomy+states+variants+design+system"
 },
 "quiz": [
  {
   "q": "What is component anatomy?",
   "options": [
    "The named parts that make up a component",
    "Its colour palette",
    "Its file size",
    "Its release date"
   ],
   "answer": 0,
   "why": "Anatomy names the parts so teams share vocabulary."
  },
  {
   "q": "Which state is essential for keyboard users?",
   "options": [
    "Hover",
    "Dragged",
    "Focus",
    "Success"
   ],
   "answer": 2,
   "why": "A visible focus indicator shows where keyboard input will act."
  },
  {
   "q": "Why prefer orthogonal properties like emphasis and size?",
   "options": [
    "They look better",
    "They are required by browsers",
    "They avoid a variant for every combination",
    "They remove accessibility"
   ],
   "answer": 2,
   "why": "Separate properties keep combinations manageable."
  },
  {
   "q": "Which approach is preferable to a card with twenty options?",
   "options": [
    "Composition with slots",
    "More options",
    "A copy of the card per team",
    "Removing the card"
   ],
   "answer": 0,
   "why": "Slots let teams assemble content without exploding configuration."
  },
  {
   "q": "What often causes state bugs?",
   "options": [
    "Too much documentation",
    "Using tokens",
    "Strong naming",
    "States nobody designed, including combined states"
   ],
   "answer": 3,
   "why": "Combinations like focused and error are commonly overlooked."
  },
  {
   "q": "What resource describes expected keyboard behaviour for complex widgets?",
   "options": [
    "A font specimen",
    "WAI-ARIA Authoring Practices",
    "App store guidelines",
    "CSS reset files"
   ],
   "answer": 1,
   "why": "The APG documents roles and keyboard patterns."
  },
  {
   "q": "What should usage guidance include?",
   "options": [
    "Only a picture",
    "When to use, when not to, and what to use instead",
    "Only code",
    "Only the author name"
   ],
   "answer": 1,
   "why": "Without it, teams choose components by appearance."
  },
  {
   "q": "Two variants are used interchangeably by teams. What should you do?",
   "options": [
    "Add a third",
    "Hide both",
    "Rename them",
    "Merge them"
   ],
   "answer": 3,
   "why": "Each variant must have a distinct purpose."
  }
 ]
}
);
