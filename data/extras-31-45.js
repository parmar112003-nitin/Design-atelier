window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
 "31": {
  "visuals": [
   {
    "type": "compare",
    "title": "Two methods, two questions",
    "caption": "One generates structure, the other evaluates it.",
    "after": 0,
    "left": {
     "title": "Card sorting",
     "items": [
      "How do people group content?",
      "Generates structure and labels",
      "Open, closed or hybrid"
     ]
    },
    "right": {
     "title": "Tree testing",
     "items": [
      "Can people find things?",
      "Evaluates a proposed structure",
      "Text-only tree, no visual design"
     ]
    }
   },
   {
    "type": "stats",
    "title": "Rules of thumb",
    "caption": "Sample sizes and counts the lesson gives for each method.",
    "after": 2,
    "items": [
     {
      "v": "~15",
      "l": "participants for a stable open sort"
     },
     {
      "v": "30-60",
      "l": "cards in a typical deck"
     },
     {
      "v": "8-10",
      "l": "tasks in a tree test"
     },
     {
      "v": "30+",
      "l": "participants to compare success rates"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Card sorting builds the structure from how people group; tree testing proves they can find things in it.",
   "sections": [
    {
     "h": "Two questions",
     "items": [
      "Card sort = how do people group and name this content?",
      "Tree test = given this structure, can people find things?",
      "Generate then evaluate: a loop you repeat",
      "Replaces opinion (stakeholder, developer, designer) with evidence",
      "Card sorting roots: psychology, George Kelly; Donna Spencer's book is the reference"
     ]
    },
    {
     "h": "Card sorting",
     "items": [
      "Open = users make and name groups; early, no structure yet",
      "Closed = your categories; Hybrid = yours plus their additions",
      "About 15 participants for open; 30-60 cards",
      "Cards: real items, neutral wording, no shared keywords, similar granularity",
      "Analyse: similarity matrix, dendrogram, group names as labels"
     ]
    },
    {
     "h": "Tree testing",
     "items": [
      "Text-only collapsible hierarchy, tasks like finding a lost-card replacement cost",
      "No menus or layout, so failure = structure or labels",
      "Metrics: success, directness, first click, time",
      "Wrong first click strongly predicts failure",
      "Scenario tasks, not echoed labels; 8-10 tasks, 30+ people"
     ]
    },
    {
     "h": "Loop",
     "items": [
      "Open sort on content inventory",
      "Draft two structures from clusters",
      "Tree test both on same tasks",
      "Fix weakest branches, retest; structures decay as products grow",
      "Dendrogram clusters cards by how often participants paired them"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Sort to build, Tree to test",
    "expands": "Card sort generates structure; tree test checks findability; repeat."
   },
   "mistakes": [
    "Running a closed sort before knowing the right categories exist",
    "Treating the dendrogram as the answer, not a hypothesis",
    "Testing only top two levels, or skipping the second round"
   ],
   "recall": [
    {
     "q": "What question does a card sort answer?",
     "a": "How people naturally group and name content."
    },
    {
     "q": "Which sort suits early discovery?",
     "a": "Open sort."
    },
    {
     "q": "Name the four tree-test metrics.",
     "a": "Success, directness, first click, time."
    },
    {
     "q": "Why write tasks as scenarios?",
     "a": "Echoing labels leaks the answer."
    },
    {
     "q": "A card has no consensus. What does that suggest?",
     "a": "Needs multiple access points or is poorly defined."
    }
   ]
  }
 },
 "32": {
  "visuals": [
   {
    "type": "compare",
    "title": "Errors that help vs hurt",
    "caption": "Good errors say what, where and how to fix, and keep input.",
    "after": 4,
    "left": {
     "title": "Weak errors",
     "items": [
      "'Invalid input'",
      "Only a banner at the top",
      "Colour alone signals error",
      "Form cleared after error"
     ]
    },
    "right": {
     "title": "Good errors",
     "items": [
      "What is wrong and how to fix",
      "Next to the field",
      "Icon plus text",
      "Everything typed is preserved"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Audit a real form",
    "caption": "Deleting fields comes before polishing the ones left.",
    "after": 7,
    "steps": [
     {
      "t": "Count fields",
      "d": "List every field in a real form"
     },
     {
      "t": "Mark each",
      "d": "Essential, deferrable or removable"
     },
     {
      "t": "Single column",
      "d": "One clear reading path"
     },
     {
      "t": "Persistent labels",
      "d": "Above the field, not placeholders"
     },
     {
      "t": "Specific errors",
      "d": "Say what, where, how to fix"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Delete or defer fields first, then give users one column, real labels and errors that help.",
   "sections": [
    {
     "h": "Need less",
     "items": [
      "Form = user pays time, effort, data for an outcome",
      "Each field: what will we do with it? Get later or derive?",
      "Optional or deferred = progressive disclosure; less privacy anxiety",
      "Deletion is the best optimisation",
      "Wroblewski's Web Form Design: small structural and wording changes move completion rates"
     ]
    },
    {
     "h": "Layout",
     "items": [
      "One column = faster, fewer errors; exception: city/state/postal, expiry/security code",
      "Group under headings; easy questions first; conversational order",
      "Steps with progress only if meaningful; fake wizard adds clicks",
      "Labels above fields; persistent, not placeholder",
      "Mark optional, not required, if most are required"
     ]
    },
    {
     "h": "Inputs",
     "items": [
      "Right input type = right mobile keyboard",
      "Radio for few exclusive options; dropdown for long lists",
      "Checkbox for multi-select and consent",
      "Width hints length; autocomplete attributes; accept flexible formats",
      "Validation on blur helps non-obvious rules; success confirmation helps too"
     ]
    },
    {
     "h": "Validate and finish",
     "items": [
      "On blur or submit, not every keystroke; inline helps for passwords, usernames",
      "Error = what + where + how to fix, in plain language",
      "Message by the field; summary links to fields; never colour alone",
      "Keep typed input",
      "Button names the outcome: Create account, not Submit; no Reset"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Cut, One, Label, Tell",
    "expands": "Cut fields, one column, label above, tell errors what/where/how."
   },
   "mistakes": [
    "Placeholder used as the label",
    "Forcing account creation before checkout",
    "Disabled submit button with no hint what is missing"
   ],
   "recall": [
    {
     "q": "Most effective form optimisation?",
     "a": "Remove or defer fields."
    },
    {
     "q": "Why not placeholders as labels?",
     "a": "They vanish, strain memory, low contrast, unreliable for assistive tech."
    },
    {
     "q": "Radio buttons or dropdown for four options?",
     "a": "Radio: all choices visible."
    },
    {
     "q": "Three parts of a good error?",
     "a": "That it is wrong, where, how to fix."
    },
    {
     "q": "Better primary label than Submit?",
     "a": "A specific one such as Create account."
    }
   ]
  }
 },
 "33": {
  "visuals": [
   {
    "type": "flow",
    "title": "Three narrowing tools",
    "caption": "Each control does a different job on the same catalogue.",
    "after": 0,
    "steps": [
     {
      "t": "Search",
      "d": "Typed query returns matching items"
     },
     {
      "t": "Filter",
      "d": "Remove items that miss the criteria"
     },
     {
      "t": "Sort",
      "d": "Reorder what remains"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Filter logic",
    "caption": "Mixed logic confuses users, so signal how filters combine.",
    "after": 2,
    "left": {
     "title": "Within one facet",
     "items": [
      "Selections usually combine as OR",
      "Example: red or blue"
     ]
    },
    "right": {
     "title": "Across facets",
     "items": [
      "Selections usually combine as AND",
      "Example: red and medium"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "Search names it, filters narrow it, sorting orders it, and none should ever dead-end.",
   "sections": [
    {
     "h": "Three controls",
     "items": [
      "Search = know what, can name it",
      "Filter = know attributes",
      "Sort = choose among near equals",
      "Needed when browsing fails at scale",
      "Hiding search behind an icon on desktop costs usage"
     ]
    },
    {
     "h": "Search",
     "items": [
      "Many users go straight to search; box visible, wide, magnifier icon",
      "Handle typos, stemming, synonyms, partial matches",
      "Autocomplete: fast, relevant, keyboard accessible",
      "Results: show query, count, editable; highlight matches",
      "Zero results: fix spelling, broaden, show popular, relax filters"
     ]
    },
    {
     "h": "Filters",
     "items": [
      "Facets from real user criteria, not whatever metadata exists",
      "Most-used first; collapse rest; counts; hide zero-result options",
      "Controls: checkbox, slider/range, date picker",
      "Active filters as removable chips plus Reset all",
      "Within facet OR, across facets AND; instant vs Apply"
     ]
    },
    {
     "h": "Sort and mobile",
     "items": [
      "Few meaningful options, sensible default: relevance after search",
      "State current order; table columns show direction",
      "Mobile: Filter button, sheet, Show 128 results button, sticky search",
      "Avoid sorts that reorder items while someone is reading",
      "Make ranking visible by offering sort options"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Name it, Narrow it, Number it",
    "expands": "Search names, filter narrows, sort orders; counts and results show consequences."
   },
   "mistakes": [
    "Search that only matches exact strings",
    "Filters that reset after returning from a result",
    "Too many facets shown at once"
   ],
   "recall": [
    {
     "q": "Filter vs sort?",
     "a": "Filter removes non-matches; sort reorders the rest."
    },
    {
     "q": "Why autocomplete?",
     "a": "Less typing and steers to queries that work."
    },
    {
     "q": "What should a zero-results page offer?",
     "a": "Spelling fixes, broader terms, popular items, relaxed filters."
    },
    {
     "q": "Red and blue in one facet combine as?",
     "a": "OR."
    },
    {
     "q": "Why counts beside options?",
     "a": "Show consequence and avoid empty results."
    }
   ]
  }
 },
 "34": {
  "visuals": [
   {
    "type": "hub",
    "title": "Common onboarding patterns",
    "caption": "Pick the pattern that fits the first-value moment.",
    "after": 2,
    "center": "Onboarding",
    "spokes": [
     {
      "t": "Welcome + goal",
      "d": "Benefit then first action"
     },
     {
      "t": "Setup wizard",
      "d": "Only if configuration is required"
     },
     {
      "t": "Checklist",
      "d": "Progress uses goal-gradient effect"
     },
     {
      "t": "Walkthrough",
      "d": "Three to five coach marks"
     },
     {
      "t": "Templates",
      "d": "Sample data fixes blank page"
     },
     {
      "t": "Empty states",
      "d": "Explain and offer primary action"
     }
    ]
   },
   {
    "type": "flow",
    "title": "Measure activation",
    "caption": "Numbers show where users drop; observation shows why.",
    "after": 5,
    "steps": [
     {
      "t": "Define activation",
      "d": "The key action tied to retention"
     },
     {
      "t": "Build funnel",
      "d": "Sign-up through to that event"
     },
     {
      "t": "Find biggest drop",
      "d": "The step losing most users"
     },
     {
      "t": "Watch five users",
      "d": "Note where they hesitate"
     },
     {
      "t": "Test copy",
      "d": "Experiments, with retention in view"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Onboarding is the shortest honest path to the aha moment, not a tour of features.",
   "sections": [
    {
     "h": "Goal",
     "items": [
      "Everything from first open to capable and confident",
      "Aim: aha moment before motivation fades",
      "Activation = % completing key action linked to retention",
      "Derive numbers from your own data, not anecdotes",
      "Example: a messaging product found teams sending enough messages retained well; verify with your data"
     ]
    },
    {
     "h": "Principles",
     "items": [
      "Value before setup; delayed registration; explain why you ask",
      "Teach by doing: paradox of the active user (Carroll and Rosson)",
      "Just-in-time hints beat five-screen carousels",
      "If you need info to personalise, say why you are asking",
      "Empty-state guidance: first blank screen explains what belongs there"
     ]
    },
    {
     "h": "Patterns",
     "items": [
      "Welcome + one goal",
      "Wizard: few steps, progress, skippable",
      "Checklist: goal-gradient; first item easy, even pre-ticked",
      "Walkthrough: 3-5 steps, wait for the user to act",
      "Templates, sample data, empty-state guidance"
     ]
    },
    {
     "h": "Beyond day one",
     "items": [
      "Personalise only if answers change the experience; keep skippable",
      "Announce new features once, in place, dismissible",
      "Funnel to biggest drop + watch five new users",
      "Invited users join populated workspaces: different path",
      "Optimise long-term retained success, not clicks through the flow"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "AHA: Act, Hint, Activate",
    "expands": "Let users act, hint in context, measure activation."
   },
   "mistakes": [
    "Feature-tour carousels nobody reads",
    "Requiring a long profile before any value",
    "Tooltips that cover their target or cannot be dismissed"
   ],
   "recall": [
    {
     "q": "Primary goal of onboarding?",
     "a": "Reach the user's first real experience of value."
    },
    {
     "q": "Goal-gradient effect?",
     "a": "People accelerate as they near a goal; use checklists."
    },
    {
     "q": "What is delayed registration?",
     "a": "Try first, sign up when there is something to save."
    },
    {
     "q": "Why do carousels fail?",
     "a": "Skimmed, no context, little retained."
    },
    {
     "q": "How to measure onboarding?",
     "a": "Funnel analytics plus observing new users."
    }
   ]
  }
 },
 "35": {
  "visuals": [
   {
    "type": "hub",
    "title": "Four kinds of empty state",
    "caption": "Each kind needs different handling.",
    "after": 1,
    "center": "Empty state",
    "spokes": [
     {
      "t": "First-use",
      "d": "Teach, invite, offer primary action"
     },
     {
      "t": "Cleared",
      "d": "Brief positive acknowledgement"
     },
     {
      "t": "No results",
      "d": "Offer ways to loosen criteria"
     },
     {
      "t": "Error or permission",
      "d": "Explain why and what to do"
     }
    ]
   },
   {
    "type": "flow",
    "title": "Anatomy of a good error",
    "caption": "Three parts, no blame, no codes as the main content.",
    "after": 2,
    "steps": [
     {
      "t": "What happened",
      "d": "Plain language, no blame"
     },
     {
      "t": "Why",
      "d": "If it helps the user decide"
     },
     {
      "t": "What next",
      "d": "Action button where possible"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Small words in empty, error and waiting moments decide whether users feel the product is on their side.",
   "sections": [
    {
     "h": "Empty states",
     "items": [
      "First-use: teach and invite, e.g. Create your first project",
      "Cleared: short positive note",
      "No results: loosen criteria; error/permission: why plus next step",
      "Headline + one line + clear call to action",
      "Not blank grey word, not marketing"
     ]
    },
    {
     "h": "Errors",
     "items": [
      "Nielsen: recognise, diagnose, recover; plain, precise, constructive",
      "Structure: what happened, why, what next",
      "Calm tone; humour backfires after lost work",
      "Describe, never blame: That password does not match this account",
      "Illustration adds warmth but never replaces information"
     ]
    },
    {
     "h": "Placement",
     "items": [
      "Inline for fields; toast for transient low-risk",
      "Banner for persistent system problems",
      "Dialog only when a decision is needed",
      "No auto-dismiss toast for critical errors; announce via live region",
      "Error codes are never the main content"
     ]
    },
    {
     "h": "Microcopy",
     "items": [
      "Specific: Save draft, Delete project, not OK/Yes",
      "Verb on the button; user's vocabulary; front-load meaning",
      "One term everywhere",
      "Destructive: Delete 14 files? This cannot be undone.",
      "Voice stable, tone adapts"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "What, Why, Where-next",
    "expands": "Every message states what happened, why, and what to do next."
   },
   "mistakes": [
    "Showing technical codes or stack traces",
    "Using 'Oops!' or 'Something went wrong' with no next step",
    "Writing copy last, after layout leaves no space"
   ],
   "recall": [
    {
     "q": "What should a first-use empty state do?",
     "a": "Explain what appears and offer the primary action."
    },
    {
     "q": "Three parts of an error message?",
     "a": "What happened, why, what to do next."
    },
    {
     "q": "Why not an auto-dismiss toast for critical errors?",
     "a": "Users may not finish reading; screen readers may miss it."
    },
    {
     "q": "Voice vs tone?",
     "a": "Voice is stable personality; tone adapts to situation."
    },
    {
     "q": "Why keep terms consistent?",
     "a": "Mixed terms suggest different things."
    }
   ]
  }
 },
 "36": {
  "visuals": [
   {
    "type": "compare",
    "title": "Norman's two gulfs",
    "caption": "Good design bridges both: discoverable actions and visible outcomes.",
    "after": 1,
    "left": {
     "title": "Gulf of execution",
     "items": [
      "Gap: what I want vs what system allows",
      "Bridged by signifiers"
     ]
    },
    "right": {
     "title": "Gulf of evaluation",
     "items": [
      "Gap: what system did vs what I can tell",
      "Bridged by visible feedback"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Design an interaction",
    "caption": "For each step ask how users know what to do and that it worked.",
    "after": 2,
    "steps": [
     {
      "t": "Goal and context",
      "d": "Define what the user wants to do"
     },
     {
      "t": "Sketch sequence",
      "d": "User actions and system responses"
     },
     {
      "t": "Ask per step",
      "d": "How do they know what, and that it worked?"
     },
     {
      "t": "Design recovery",
      "d": "Identify error paths"
     },
     {
      "t": "Consider interruptions",
      "d": "Real use is not linear"
     },
     {
      "t": "Prototype, watch",
      "d": "See people try it"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Good interactions bridge what users want to do and what they can see happened.",
   "sections": [
    {
     "h": "Norman",
     "items": [
      "Gulf of execution = goal vs available actions",
      "Gulf of evaluation = system result vs ability to tell",
      "Bridge with signifiers and feedback",
      "Seven stages of action = checklist for breaks",
      "Moggridge and Verplank popularised the term in the 1980s: designing behaviour"
     ]
    },
    {
     "h": "Shneiderman",
     "items": [
      "Eight golden rules: consistency, shortcuts, feedback, closure, prevent errors, easy reversal, locus of control, low memory load",
      "Direct manipulation: visible objects, physical actions, rapid reversible steps",
      "Dragging a file beats typing a move command",
      "Norman and Shneiderman, plus Nielsen's heuristics, converged on similar ideas",
      "Fitts and Hick in practice: primary actions in easy reach, chunk big option sets"
     ]
    },
    {
     "h": "Feel and forgiveness",
     "items": [
      "Every action gets visible reaction, even if work is slow",
      "Nielsen thresholds: 0.1 s instant, 1 s flow, 10 s attention",
      "Undo beats confirmation dialogs for frequent actions",
      "Modes: make active mode obvious, escape easy (Raskin)",
      "Progressive disclosure plus shortcuts for experts"
     ]
    },
    {
     "h": "Process",
     "items": [
      "Goal and context → sequence → per-step check",
      "Error paths, interruptions",
      "Prototype and watch",
      "Consistency = similar things behave similarly, not identical screens",
      "Hidden gestures as the only route to important actions fail"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Do-See bridge",
    "expands": "Bridge the gulf of doing (execution) and the gulf of seeing (evaluation)."
   },
   "mistakes": [
    "Controls that look interactive but are not",
    "Late feedback, or feedback away from the eye",
    "Confirmation dialogs for everything, so users click through"
   ],
   "recall": [
    {
     "q": "Gulf of evaluation?",
     "a": "Gap between what the system did and the user's ability to tell."
    },
    {
     "q": "Who named direct manipulation?",
     "a": "Ben Shneiderman."
    },
    {
     "q": "Why prefer undo over confirmation?",
     "a": "Builds confidence; frequent confirmations get ignored."
    },
    {
     "q": "Risk with modes?",
     "a": "Users miss the current mode and err."
    },
    {
     "q": "Nielsen's three time thresholds?",
     "a": "About 0.1 s, 1 s, 10 s."
    }
   ]
  }
 },
 "37": {
  "visuals": [
   {
    "type": "flow",
    "title": "Four parts of a microinteraction",
    "caption": "Saffer's structure turns vague polish into something designable.",
    "after": 1,
    "steps": [
     {
      "t": "Trigger",
      "d": "User action or system condition starts it"
     },
     {
      "t": "Rules",
      "d": "What happens and what is allowed"
     },
     {
      "t": "Feedback",
      "d": "Visual, sound, haptic, text"
     },
     {
      "t": "Loops and modes",
      "d": "Behaviour over time"
     }
    ]
   },
   {
    "type": "hub",
    "title": "What microinteractions do",
    "caption": "Each should inform, confirm or guide, not just decorate.",
    "after": 2,
    "center": "Microinteraction",
    "spokes": [
     {
      "t": "Status",
      "d": "Spinner then checkmark"
     },
     {
      "t": "Action feedback",
      "d": "Toggle slides and recolours"
     },
     {
      "t": "Prevent errors",
      "d": "Strength meter, shaking field"
     },
     {
      "t": "Gesture result",
      "d": "Pull-to-refresh stretch and snap"
     },
     {
      "t": "Personality",
      "d": "Restrained brand animation"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "A microinteraction is one tiny task, built from trigger, rules, feedback and loops, where function meets feeling.",
   "sections": [
    {
     "h": "What and structure",
     "items": [
      "One contained task: toggle, like, refresh, strength meter (Dan Saffer)",
      "Trigger: manual (tap, swipe) or system (new message, low battery)",
      "Rules: logic, e.g. on/off, 8+ characters",
      "Feedback: visual, sound, haptic, text; proportionate to frequency",
      "Loops and modes: repeats, fades after use, long-running"
     ]
    },
    {
     "h": "Jobs",
     "items": [
      "Status: spinner → checkmark",
      "Action feedback: toggle slides",
      "Guide and prevent errors: meter, shake",
      "Gesture result: pull-to-refresh threshold",
      "Personality, as long as it never delays"
     ]
    },
    {
     "h": "Principles",
     "items": [
      "Purposeful: inform, confirm or guide, else decoration",
      "Fast: about 100-300 ms; longer feels like waiting",
      "Ages well: skippable for frequent users, never block input",
      "Accessible: reduced motion, text or icon, optional haptics, live regions",
      "Best may be removing the interaction by inferring defaults"
     ]
    },
    {
     "h": "Like button",
     "items": [
      "Tap heart; toggles; undo by tapping again",
      "Fill, scale, settle ~200 ms, count up, light haptic",
      "Name: Like, 24 likes; pressed state exposed",
      "Reduced motion: colour change instead of scale",
      "Ignoring failure states: what if the like fails to send?"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "TRFL: Trigger, Rules, Feedback, Loops",
    "expands": "Saffer's four parts, in order."
   },
   "mistakes": [
    "Animations that block the next action",
    "One flourish for every event, so important ones are lost",
    "Designing only the happy path, no loading or error variants"
   ],
   "recall": [
    {
     "q": "Saffer's four parts?",
     "a": "Trigger, rules, feedback, loops and modes."
    },
    {
     "q": "What is a system trigger?",
     "a": "A condition met in the system, like a new message."
    },
    {
     "q": "Typical UI transition duration?",
     "a": "About 100 to 300 ms."
    },
    {
     "q": "What to do with reduced motion on?",
     "a": "Reduce or replace movement with fades or none."
    },
    {
     "q": "Why add text or icons to animation?",
     "a": "Animation or colour alone may not be perceived."
    }
   ]
  }
 },
 "38": {
  "visuals": [
   {
    "type": "hub",
    "title": "The jobs motion does",
    "caption": "Personality is the least essential job; never let it hurt the rest.",
    "after": 1,
    "center": "Motion",
    "spokes": [
     {
      "t": "Orientation",
      "d": "Where it came from or went"
     },
     {
      "t": "Focus",
      "d": "Highlight a new change"
     },
     {
      "t": "Feedback",
      "d": "Confirm press, toggle, drag"
     },
     {
      "t": "Status",
      "d": "Progress bar, skeleton screen"
     },
     {
      "t": "Hierarchy",
      "d": "Stagger, parent-child links"
     },
     {
      "t": "Personality",
      "d": "Brand character, least essential"
     }
    ]
   },
   {
    "type": "spectrum",
    "title": "How long should it take?",
    "caption": "UI animation sits in the middle; scale with size and distance.",
    "after": 3,
    "left": "Too fast to notice",
    "right": "Feels like waiting",
    "marks": [
     {
      "t": "Under ~100 ms: barely seen",
      "pos": 8
     },
     {
      "t": "200-500 ms: UI sweet spot",
      "pos": 45
     },
     {
      "t": "Beyond 500 ms: waiting",
      "pos": 90
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Motion is a functional tool: fast, purposeful and restrained, it explains change instead of decorating it.",
   "sections": [
    {
     "h": "Why and jobs",
     "items": [
      "No motion = abrupt cuts; users work out what happened",
      "Jobs: orientation, focus, feedback, status, hierarchy, personality",
      "If none of the first five, ask if it is needed",
      "Visual system tracks moving objects; good motion cuts cognitive effort"
     ]
    },
    {
     "h": "Principles",
     "items": [
      "Thomas and Johnston: twelve principles of animation",
      "Easing: ease-out entering, ease-in leaving; not linear",
      "Anticipation and follow-through: subtle",
      "Staging: one clear thing moves; timing = weight",
      "Poor motion delays, distracts and can make people ill"
     ]
    },
    {
     "h": "Duration and choreography",
     "items": [
      "About 200-500 ms; small shorter, large longer",
      "Under 100 ms barely seen; beyond 500 ms waiting",
      "Exit a bit faster than enter",
      "Shared element, staggering by tens of ms, directionality: in from right, out to right",
      "Material builds on easing with standard and emphasised curves"
     ]
    },
    {
     "h": "Build and access",
     "items": [
      "60 fps; animate transform and opacity, not width or top",
      "Specify easing and duration, not just video",
      "Reduced motion: crossfades or none; vestibular risks",
      "WCAG: moving content over 5 s needs pause; flashing no more than 3 per second",
      "Motion is invisible in static files; prototype it or it goes unreviewed"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "OFF-SHP: Orient, Focus, Feedback, Status, Hierarchy, Personality",
    "expands": "Jobs of motion in priority order."
   },
   "mistakes": [
    "Long decorative transitions on frequent actions",
    "Default linear easing and animating everything at once",
    "Motion that blocks input until it finishes"
   ],
   "recall": [
    {
     "q": "Core job of UI motion?",
     "a": "Orientation, focus, feedback, status or hierarchy."
    },
    {
     "q": "Easing for entering elements?",
     "a": "Ease-out."
    },
    {
     "q": "Typical UI duration?",
     "a": "About 200 to 500 ms."
    },
    {
     "q": "Slide in from right; back should?",
     "a": "Slide out to the right."
    },
    {
     "q": "Why avoid animating layout properties?",
     "a": "Can cause jank; transform and opacity are cheaper."
    }
   ]
  }
 },
 "39": {
  "visuals": [
   {
    "type": "stats",
    "title": "Minimum touch targets",
    "caption": "The visible icon may be smaller; padding counts toward the tap area.",
    "after": 1,
    "items": [
     {
      "v": "44pt",
      "l": "Apple HIG minimum tap area"
     },
     {
      "v": "48dp",
      "l": "Material Design minimum"
     },
     {
      "v": "24px",
      "l": "WCAG 2.2 AA minimum (CSS px)"
     },
     {
      "v": "44px",
      "l": "WCAG 2.2 AAA enhanced"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Making gestures usable",
    "caption": "Gestures are invisible, so add convention, alternatives and undo.",
    "after": 3,
    "left": {
     "title": "Risky gestures",
     "items": [
      "No visible signifier",
      "Inconsistent across apps",
      "Gesture-only functions",
      "Accidental triggers hard to undo"
     ]
    },
    "right": {
     "title": "Safer gestures",
     "items": [
      "Standard gestures, standard results",
      "Button or menu alternative",
      "Hints: partial reveal, coach mark",
      "Cancel by moving back; undo"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "Design for fat, imprecise thumbs: big spaced targets, reachable controls, and gestures that are never the only way.",
   "sections": [
    {
     "h": "Fingers vs cursors",
     "items": [
      "Finger: imprecise, covers target, no hover",
      "Targets: Apple 44 pt, Material 48 dp",
      "WCAG 2.2: 24 px AA, 44 px AAA",
      "Padding counts; space targets to avoid mis-taps",
      "Mouse: precise, hovering, single. Finger: imprecise, hides target, no hover"
     ]
    },
    {
     "h": "Thumb zones",
     "items": [
      "Hoober: many use one hand, one thumb; grips shift",
      "Lower centre easiest; top corners hardest",
      "Frequent actions in reach: bottom nav",
      "Rare or destructive actions away or confirmed",
      "Do not assume right thumb; maps are not law"
     ]
    },
    {
     "h": "Gestures",
     "items": [
      "Tap, long press, swipe, drag, pinch, rotate; platform conventions",
      "Invisible: Norman and Nielsen 2010 flagged hidden affordances, inconsistency, accidents",
      "Standard gestures, visible alternative, hints, cancel, undo",
      "WCAG 2.2: single-pointer alternative to dragging; simpler path gestures",
      "Fatigue: long reaches and scrolls strain; break heavy input into steps"
     ]
    },
    {
     "h": "Feedback and context",
     "items": [
      "Finger hides target: show pressed state, haptics",
      "No hover: tooltips cannot hold critical info",
      "Keep edge margins for system gestures",
      "Walking, glare: more contrast, bigger targets; test real devices",
      "Support stylus, keyboard and assistive devices, not just fingers"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Thumb Rule: 44-48, Reach, Reveal",
    "expands": "Target size, thumb reach, make gestures revealed."
   },
   "mistakes": [
    "Tiny adjacent icon-only buttons in a toolbar",
    "Gesture-only navigation with no visible alternative",
    "Hover-dependent menus or testing only in a desktop emulator"
   ],
   "recall": [
    {
     "q": "Apple's minimum target?",
     "a": "44 by 44 points."
    },
    {
     "q": "Material's minimum target?",
     "a": "48 by 48 dp."
    },
    {
     "q": "Which screen area is easiest to reach?",
     "a": "Lower centre."
    },
    {
     "q": "Main gesture problem?",
     "a": "Invisible, so not discoverable."
    },
    {
     "q": "WCAG 2.2 for dragging?",
     "a": "Provide a single-pointer alternative."
    }
   ]
  }
 },
 "40": {
  "visuals": [
   {
    "type": "compare",
    "title": "Responsive vs adaptive",
    "caption": "Most products blend the two.",
    "after": 1,
    "left": {
     "title": "Responsive",
     "items": [
      "Flexible layouts reshape continuously",
      "Fluid grids, flexible images, media queries"
     ]
    },
    "right": {
     "title": "Adaptive",
     "items": [
      "Fixed set of layouts",
      "Picks nearest for defined breakpoints"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Designing the process",
    "caption": "Start with content, grow from small, test with real data.",
    "after": 5,
    "steps": [
     {
      "t": "Inventory content",
      "d": "Decide what matters most"
     },
     {
      "t": "Smallest layout",
      "d": "Grow it, noting where it breaks"
     },
     {
      "t": "Flexible components",
      "d": "Min, max widths; wrap and truncate"
     },
     {
      "t": "Prototype with constraints",
      "d": "Browser or auto layout tools"
     },
     {
      "t": "Test real devices",
      "d": "Real content: long names, translations"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Let content and constraints, not devices, decide how one design flows across every screen.",
   "sections": [
    {
     "h": "Origins",
     "items": [
      "Marcotte, 2010: fluid grids + flexible images + media queries",
      "Responsive = continuous; adaptive = fixed layouts at breakpoints",
      "Ask where structure must change",
      "Mobile browsing broke the desktop assumption; separate mobile sites were common",
      "Common: fixed-width elements causing horizontal scroll"
     ]
    },
    {
     "h": "Mobile and content first",
     "items": [
      "Wroblewski: design smallest screen first; forces priority",
      "Enhance upward; shrinking desktop gives cramped mobile",
      "Breakpoint where design looks wrong, not at a popular phone width",
      "Typical shifts: horizontal nav to menu button, though visible tabs are more discoverable"
     ]
    },
    {
     "h": "Techniques",
     "items": [
      "Relative units, Flexbox, Grid; line length 50-75 characters",
      "Columns → one; sidebar → drawer or bottom nav; tables → cards",
      "Responsive images; fluid type with minimum size",
      "Container queries: component responds to its container",
      "Hover-only interactions fail on touch devices"
     ]
    },
    {
     "h": "Beyond width",
     "items": [
      "Input: hover and pointer, not just size",
      "Orientation, foldables, zoom",
      "WCAG reflow: 320 CSS px = 400% zoom, no 2D scroll",
      "Preferences: dark mode, reduced motion, larger text",
      "Test long names and translated strings"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Small First, Break Where It Breaks",
    "expands": "Start mobile, add breakpoints only where content looks wrong."
   },
   "mistakes": [
    "Treating responsive design as three static mock-ups",
    "Hiding important content on mobile, or disabling pinch zoom",
    "Testing only with perfect placeholder text"
   ],
   "recall": [
    {
     "q": "Who coined responsive web design?",
     "a": "Ethan Marcotte."
    },
    {
     "q": "Three ingredients?",
     "a": "Fluid grids, flexible images, media queries."
    },
    {
     "q": "Where do breakpoints go?",
     "a": "Where the content starts to look wrong."
    },
    {
     "q": "What do container queries do?",
     "a": "Let components respond to container size."
    },
    {
     "q": "WCAG reflow width?",
     "a": "320 CSS pixels, without two-dimensional scrolling."
    }
   ]
  }
 },
 "41": {
  "visuals": [
   {
    "type": "compare",
    "title": "Apple vs Material",
    "caption": "Durable contrasts; check current guidelines for details.",
    "after": 2,
    "left": {
     "title": "Apple HIG (iOS)",
     "items": [
      "Bottom tab bar, back in nav bar",
      "Actions in nav bar or toolbar",
      "Action sheets, context menus",
      "San Francisco, Dynamic Type"
     ]
    },
    "right": {
     "title": "Material (Android)",
     "items": [
      "System back; drawers, rails",
      "Floating action button",
      "Menus, bottom sheets, dialogs",
      "Roboto or brand font, font scaling"
     ]
    }
   },
   {
    "type": "spectrum",
    "title": "How native to go",
    "caption": "Deviate only where it earns its cost.",
    "after": 3,
    "left": "Fully native",
    "right": "Identical everywhere",
    "marks": [
     {
      "t": "Separate native designs",
      "pos": 5
     },
     {
      "t": "Shared language, native behaviour",
      "pos": 50
     },
     {
      "t": "One design, feels foreign",
      "pos": 95
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Know where Apple and Google agree and differ, and deviate from platform habits only where it earns its cost.",
   "sections": [
    {
     "h": "Why conventions",
     "items": [
      "Jakob's Law: users expect products to work like others",
      "Conventions lower learning cost, build trust, inherit accessibility",
      "Guidelines are living: check official sites",
      "Web has no single platform: underlined links, working back, keyboard shortcuts on desktop",
      "Treat a guideline as a well-researched default, not a law"
     ]
    },
    {
     "h": "Two systems",
     "items": [
      "Apple HIG: clarity, deference, depth; content first",
      "Material (2014): paper and ink, elevation, motion",
      "Material 3: dynamic colour, personalisation, adaptive layouts",
      "Shape and depth: Material tonal colour and elevation; Apple translucency and blur"
     ]
    },
    {
     "h": "Differences",
     "items": [
      "Nav: iOS tab bar, back, edge swipe; Android system back, drawers, rails",
      "Primary action: FAB vs toolbar",
      "Controls: action sheets vs menus and bottom sheets",
      "Type: San Francisco and Dynamic Type vs Roboto and scaling",
      "Safe areas and notches: keep content out of cut-outs"
     ]
    },
    {
     "h": "Strategy and respect",
     "items": [
      "Fully native; shared language + adaptation; identical (feels foreign)",
      "Deviate for brand, content, unique features; not navigation, dialogs, permissions",
      "Respect: text scaling, VoiceOver and TalkBack, dark mode, safe areas",
      "Ask permission in context, explain before system prompt",
      "Web: working back button, shareable URLs"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Jakob's Law, Native Basics",
    "expands": "Users expect familiar platform habits; keep basics native, differ on brand."
   },
   "mistakes": [
    "Porting an iOS layout to Android unchanged, or the reverse",
    "Custom controls where native ones are familiar and accessible",
    "Ignoring text scaling or overriding system gestures"
   ],
   "recall": [
    {
     "q": "What is Jakob's Law?",
     "a": "Users want your product to work like ones they know."
    },
    {
     "q": "Who introduced Material Design, when?",
     "a": "Google, 2014."
    },
    {
     "q": "What is the FAB?",
     "a": "Floating action button for a screen's primary action."
    },
    {
     "q": "Apple's adjustable text system?",
     "a": "Dynamic Type."
    },
    {
     "q": "Where is deviation justified?",
     "a": "Brand expression and unique features."
    }
   ]
  }
 },
 "42": {
  "visuals": [
   {
    "type": "hub",
    "title": "Fidelity has dimensions",
    "caption": "A prototype can be low in one and high in another.",
    "after": 1,
    "center": "Fidelity",
    "spokes": [
     {
      "t": "Visual",
      "d": "How finished it looks"
     },
     {
      "t": "Interaction",
      "d": "Gestures, transitions, timing"
     },
     {
      "t": "Content",
      "d": "Real or placeholder text"
     },
     {
      "t": "Functional",
      "d": "Does anything work behind it"
     },
     {
      "t": "Breadth and depth",
      "d": "How many flows, how deep"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Low vs high fidelity",
    "caption": "Choose the cheapest level that answers your question.",
    "after": 3,
    "left": {
     "title": "Low fidelity",
     "items": [
      "Fast iteration, cheap, disposable",
      "Honest feedback on structure",
      "Weak for timing and hierarchy"
     ]
    },
    "right": {
     "title": "High fidelity",
     "items": [
      "Tests motion, legibility, details",
      "Persuades stakeholders",
      "Costs time; invites surface comments"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "A prototype is a question made tangible; use the lowest fidelity that still answers it.",
   "sections": [
    {
     "h": "Purpose",
     "items": [
      "Built to learn, not to impress",
      "Houde and Hill 1997: role, look and feel, implementation",
      "Decide the question first",
      "Mixed fidelity biases attention toward polished parts"
     ]
    },
    {
     "h": "Fidelity",
     "items": [
      "Not one dial: visual, interaction, content, functional, breadth/depth",
      "Paper with real content can beat polished lorem ipsum",
      "Grey-box with accurate timing tests flow",
      "Low-fidelity strengths: wide participation, feedback on flow not colour"
     ]
    },
    {
     "h": "Low vs high",
     "items": [
      "Low: ten ideas an hour; critique comes freely; anyone can sketch",
      "Low limits: timing, hierarchy, imagination; Wizard of Oz extends it",
      "High (Figma, ProtoPie, code): motion, hierarchy, accessibility, stakeholders, handoff",
      "High risks: attachment, surface comments, false expectations",
      "Quick tests: 30 minutes, one person, one riskiest question"
     ]
    },
    {
     "h": "Choose and test",
     "items": [
      "What to learn? Who for? Cheapest answer? How reliable?",
      "Not a strict ladder; revisit low for new concepts",
      "Realistic tasks; say testing design, not them",
      "Plan for unlinked clicks; realistic timing",
      "Do not keep a prototype so long it becomes a pseudo-product"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Ask, then Fidelity",
    "expands": "Question first, then pick the cheapest fidelity that answers it."
   },
   "mistakes": [
    "Polishing before the concept is validated",
    "Mixing fidelity levels in one test",
    "Treating a prototype as a specification"
   ],
   "recall": [
    {
     "q": "What does a prototype exist for?",
     "a": "Answering a question cheaply."
    },
    {
     "q": "Name fidelity dimensions.",
     "a": "Visual, interaction, content, functional, breadth and depth."
    },
    {
     "q": "Why is low fidelity honest?",
     "a": "People freely criticise rough work."
    },
    {
     "q": "What is Wizard of Oz?",
     "a": "A person secretly simulates system behaviour."
    },
    {
     "q": "What to prototype first?",
     "a": "The riskiest assumption."
    }
   ]
  }
 },
 "43": {
  "visuals": [
   {
    "type": "hub",
    "title": "Inside a design system",
    "caption": "A UI kit is only one artefact of the whole ecosystem.",
    "after": 1,
    "center": "Design system",
    "spokes": [
     {
      "t": "Principles",
      "d": "Values plus foundations"
     },
     {
      "t": "Tokens",
      "d": "Named design values"
     },
     {
      "t": "Components",
      "d": "States, variants, behaviours"
     },
     {
      "t": "Patterns",
      "d": "Forms, filtering, errors"
     },
     {
      "t": "Code",
      "d": "Production-ready implementations"
     },
     {
      "t": "Documentation",
      "d": "Usage, do and dont, rationale"
     },
     {
      "t": "Governance",
      "d": "Decisions, contribution, releases"
     }
    ]
   },
   {
    "type": "spectrum",
    "title": "Governance models",
    "caption": "Choose by organisation size, culture and number of products.",
    "after": 4,
    "left": "Centralised",
    "right": "Federated",
    "marks": [
     {
      "t": "Centralised: consistent, bottleneck",
      "pos": 5
     },
     {
      "t": "Hybrid: core plus contributions",
      "pos": 50
     },
     {
      "t": "Federated: relevant, needs coordination",
      "pos": 95
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "A design system is a product serving other products: principles, tokens, components, code and governance, not just a UI kit.",
   "sections": [
    {
     "h": "Definition and contents",
     "items": [
      "Curtis: standards, documentation, reusable components, plus people and process",
      "Principles, foundations, tokens, components, patterns",
      "Content and voice, accessibility, code, documentation",
      "Governance and contribution",
      "UI kit = one artefact; system = whole ecosystem enabling consistent, efficient work"
     ]
    },
    {
     "h": "Why and terms",
     "items": [
      "Benefits: consistency, speed, quality; shared vocabulary",
      "Accessibility fixes once propagate everywhere",
      "Only with adoption and maintenance",
      "Style guide < pattern library < component library < system",
      "References: Material, Polaris, Carbon, GOV.UK, Atlassian"
     ]
    },
    {
     "h": "Governance",
     "items": [
      "Centralised: consistent, can bottleneck",
      "Federated: relevant, needs coordination",
      "Hybrid: core team plus defined contributions",
      "Choose by size, culture, products shipped",
      "Interface inventory: screenshot every button, field and heading; count variations"
     ]
    },
    {
     "h": "As a product",
     "items": [
      "Know users: designers, engineers, writers, PMs; roadmap",
      "Measure: adoption, build time, accessibility defects, support, satisfaction",
      "Not component count",
      "Versions, changelogs, planned deprecation",
      "Start with interface inventory"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Kit is not System: PTC-DG",
    "expands": "Principles, Tokens, Components, Documentation, Governance make a system."
   },
   "mistakes": [
    "Starting with a big visual redesign and calling it a system",
    "Over-engineering options and under-investing in documentation",
    "Using the system as policing, ignoring contribution so teams fork silently"
   ],
   "recall": [
    {
     "q": "Short definition of a design system?",
     "a": "A product serving other products and their makers."
    },
    {
     "q": "Risk of centralised governance?",
     "a": "Becomes a bottleneck."
    },
    {
     "q": "What does an interface inventory reveal?",
     "a": "Duplicate and inconsistent UI elements."
    },
    {
     "q": "A vanity metric?",
     "a": "Component count alone."
    },
    {
     "q": "Why plan deprecation?",
     "a": "Teams need time to migrate safely."
    }
   ]
  }
 },
 "44": {
  "visuals": [
   {
    "type": "layers",
    "title": "Three token tiers",
    "caption": "Indirection means dark mode remaps semantics, not components.",
    "after": 2,
    "levels": [
     {
      "t": "Primitive",
      "d": "Raw palette and scales: blue-500, space-4"
     },
     {
      "t": "Semantic",
      "d": "Roles: color.text.primary, color.action.primary"
     },
     {
      "t": "Component",
      "d": "button.background.default points to semantic"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Naming tokens",
    "caption": "Role-based names survive a change from red to orange.",
    "after": 3,
    "left": {
     "title": "By appearance",
     "items": [
      "color.red",
      "redText2",
      "color.1"
     ]
    },
    "right": {
     "title": "By role",
     "items": [
      "color.text.danger",
      "color.action.primary.hover",
      "Consistent category, property, variant, state"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "Tokens turn design decisions into named values, so one change flows everywhere.",
   "sections": [
    {
     "h": "Idea",
     "items": [
      "#1A73E8 is a value; color.action.primary records intent",
      "Change the token once, all uses update",
      "Coined by Jina Anne, Salesforce, about 2014",
      "Without tokens: brand changes mean hunting 400 places and missing some",
      "Bad palette stays bad when tokenised; tokens do not guarantee good design"
     ]
    },
    {
     "h": "Kinds and tools",
     "items": [
      "Colour, typography, spacing, radius, elevation, motion, breakpoints",
      "Platform-agnostic: CSS variables, Swift, Android, Figma variables",
      "Style Dictionary (Amazon); W3C community format in progress",
      "Token = key, value, plus metadata such as description and type",
      "Contrast pairings built into semantic tokens are checked once"
     ]
    },
    {
     "h": "Layers",
     "items": [
      "Primitive = what values exist",
      "Semantic = what a value is for",
      "Component = specific to one component",
      "Dark mode: remap semantic tokens, rewrite no components",
      "Material 3: reference, system, component"
     ]
    },
    {
     "h": "Naming and use",
     "items": [
      "Role not appearance; category.property.variant.state",
      "Predictable scales; document intent",
      "Token only if shared or likely to change; avoid explosion",
      "Source of truth in repo, versioned, automated export",
      "Primitive changes ripple: release notes, visual regression"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Raw, Role, Part",
    "expands": "Primitive raw value, semantic role, component part."
   },
   "mistakes": [
    "Skipping the semantic layer, so themes become impossible",
    "Naming by appearance, or one-off tokens for edge cases",
    "Letting design and code tokens diverge"
   ],
   "recall": [
    {
     "q": "Why a token over a hex?",
     "a": "One named value changes everywhere and records intent."
    },
    {
     "q": "Who coined design token?",
     "a": "Jina Anne."
    },
    {
     "q": "Which is semantic: blue-500 or color.action.primary?",
     "a": "color.action.primary."
    },
    {
     "q": "How do layers ease dark mode?",
     "a": "Remap semantic tokens to other primitives."
    },
    {
     "q": "What is token explosion?",
     "a": "Hundreds of near-duplicates nobody dares remove."
    }
   ]
  }
 },
 "45": {
  "visuals": [
   {
    "type": "hub",
    "title": "Component states",
    "caption": "Many bugs come from states nobody designed, including combined ones.",
    "after": 2,
    "center": "States",
    "spokes": [
     {
      "t": "Default",
      "d": "At rest"
     },
     {
      "t": "Hover",
      "d": "Pointer over; not on touch"
     },
     {
      "t": "Focus",
      "d": "Needs a visible indicator"
     },
     {
      "t": "Pressed",
      "d": "Being clicked or tapped"
     },
     {
      "t": "Disabled",
      "d": "Unavailable; often fails contrast"
     },
     {
      "t": "Selected",
      "d": "Chosen, on or current"
     },
     {
      "t": "Loading",
      "d": "Action in progress"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Variant design",
    "caption": "Separate properties keep combinations manageable.",
    "after": 3,
    "left": {
     "title": "Avoid",
     "items": [
      "A variant for every combination",
      "Interchangeable variants",
      "Card with twenty options"
     ]
    },
    "right": {
     "title": "Prefer",
     "items": [
      "Orthogonal properties: emphasis, size",
      "Merge variants with same purpose",
      "Composition: slots for header, media, actions"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "A component is a contract: anatomy, states, variants, behaviour and usage, defined so no one has to guess.",
   "sections": [
    {
     "h": "Anatomy",
     "items": [
      "Named parts: label, container, icons, helper text, error",
      "Per part: required or optional, content limits",
      "Long, missing or localised content behaviour",
      "Slots accept other components",
      "Drawing of a default button is not a component; specified across conditions it is"
     ]
    },
    {
     "h": "States",
     "items": [
      "Default, hover, focus, pressed, disabled, selected",
      "Loading, error/success, read-only, dragged",
      "Focus needs clear indicator; disabled fails contrast",
      "State matrix reveals gaps; check combined states",
      "Anatomy diagrams with numbered callouts give shared vocabulary"
     ]
    },
    {
     "h": "Variants",
     "items": [
      "Each variant has a purpose; merge interchangeable ones",
      "Orthogonal properties: emphasis, size, icon placement",
      "Limit options; prefer composition to configuration",
      "Figma properties map to code props",
      "Disabled: consider explaining on interaction instead"
     ]
    },
    {
     "h": "Behaviour, use, quality",
     "items": [
      "Keyboard, animation, truncation, container size; WAI-ARIA Authoring Practices",
      "Usage: when, when not, instead; do and dont; verb button labels",
      "Values from tokens so theming works",
      "Test: states, long or empty content, RTL, zoom, keyboard, screen reader, contrast",
      "Components baking in one product's content assumptions fail others"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "A-S-V-B-U",
    "expands": "Anatomy, States, Variants, Behaviour, Usage: the component contract."
   },
   "mistakes": [
    "Designing only the happy-path default state",
    "Omitting focus styles, or building from divs without semantic roles",
    "Documenting how it looks, not how to use it"
   ],
   "recall": [
    {
     "q": "What is anatomy?",
     "a": "The named parts that make up a component."
    },
    {
     "q": "Essential state for keyboard users?",
     "a": "Focus."
    },
    {
     "q": "Why orthogonal properties?",
     "a": "Avoid a variant for every combination."
    },
    {
     "q": "Better than a card with twenty options?",
     "a": "Composition with slots."
    },
    {
     "q": "Where to find keyboard patterns for widgets?",
     "a": "WAI-ARIA Authoring Practices."
    }
   ]
  }
 }
});
