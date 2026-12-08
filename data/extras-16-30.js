window.DW_EXTRAS = window.DW_EXTRAS || {};
Object.assign(window.DW_EXTRAS, {
 "16": {
  "visuals": [
   {
    "type": "compare",
    "title": "Slips vs mistakes",
    "caption": "Different causes need different remedies: structure for slips, information for mistakes.",
    "after": 1,
    "left": {
     "title": "Slip",
     "items": [
      "Right intention, wrong action",
      "Tapped Delete next to Save",
      "Happens to experts on autopilot",
      "Fix: spacing, defaults, constraints"
     ]
    },
    "right": {
     "title": "Mistake",
     "items": [
      "Correct action, wrong plan",
      "Chose Pause, wanted Cancel",
      "Wrong mental model or unclear label",
      "Fix: labels, previews, explanations"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Recovering from an error",
    "caption": "Good recovery runs through five parts, in this order of thinking.",
    "after": 4,
    "steps": [
     {
      "t": "Say what happened",
      "d": "Plain language, no codes alone, no blame"
     },
     {
      "t": "Say how to fix",
      "d": "Include the remedy, ideally an action button"
     },
     {
      "t": "Place it inline",
      "d": "Next to the problem, not a distant banner"
     },
     {
      "t": "Preserve the work",
      "d": "Never clear the form after one failed field"
     },
     {
      "t": "Offer an exit",
      "d": "Undo, back, trash, version history"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "The best error message is the one never seen; the second best fixes the problem in one step.",
   "sections": [
    {
     "h": "Two kinds of error",
     "items": [
      "Slip = right intention, wrong action (Save/Delete too close)",
      "Mistake = correct execution of wrong plan (Pause vs Cancel)",
      "Slips → fix structure: spacing, defaults, constraints",
      "Mistakes → fix information: labels, previews, examples"
     ]
    },
    {
     "h": "Prevent first",
     "items": [
      "Constraints: date picker, disabled Submit (say why)",
      "Safe defaults, never destructive",
      "Accept messy input; the system cleans it",
      "Distance and different styling for destructive actions",
      "Previews: 'delete 14 files'"
     ]
    },
    {
     "h": "Confirm vs undo",
     "items": [
      "Are-you-sure dialogs get clicked through by habit",
      "Prefer undo: undo send, archive toast",
      "Confirm only when truly irreversible",
      "Be specific: button 'Delete 14 files'; type a name for top stakes"
     ]
    },
    {
     "h": "Recover and validate",
     "items": [
      "Plain message + fix + inline + keep data + exit",
      "Colour plus icon plus text, not red alone",
      "Move focus to first error",
      "Validate on blur, then live once flagged; not every keystroke"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "PREVENT, then PLAIN FIX",
    "expands": "Prevent with constraints/defaults/undo; recover with plain language, remedy, inline placement, kept data."
   },
   "mistakes": [
    "Blaming wording like 'You entered an invalid value'",
    "Clearing the whole form after one error",
    "Raw server messages or an endless spinner on failure"
   ],
   "recall": [
    {
     "q": "Slip or mistake: tapping Delete instead of Save?",
     "a": "Slip; fix with spacing and distinction"
    },
    {
     "q": "Why are confirmation dialogs weak?",
     "a": "People click through them by habit"
    },
    {
     "q": "Better alternative for reversible actions?",
     "a": "Undo"
    },
    {
     "q": "What validation timing is the compromise?",
     "a": "On blur, then live updates once flagged"
    },
    {
     "q": "Name the five parts of recovery",
     "a": "What happened, how to fix, inline, preserve work, exit"
    }
   ]
  }
 },
 "17": {
  "visuals": [
   {
    "type": "stats",
    "title": "Three response limits",
    "caption": "Each threshold changes what feedback an operation needs.",
    "after": 1,
    "items": [
     {
      "v": "0.1s",
      "l": "Feels instantaneous, you caused it"
     },
     {
      "v": "1s",
      "l": "Flow of thought stays uninterrupted"
     },
     {
      "v": "10s",
      "l": "Limit of keeping attention on task"
     }
    ]
   },
   {
    "type": "layers",
    "title": "Pick the indicator",
    "caption": "Match the feedback to duration and what you can tell the user.",
    "after": 2,
    "levels": [
     {
      "t": "Background work",
      "d": "Let people carry on, notify when complete"
     },
     {
      "t": "Over 10s: progress bar",
      "d": "Determinate, with percent, steps or estimate"
     },
     {
      "t": "1-10s: spinner",
      "d": "Looped indicator says the system is alive"
     },
     {
      "t": "Under 1s: result",
      "d": "Show the outcome; avoid a flashing spinner"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Never leave users guessing: match feedback to how long the wait is.",
   "sections": [
    {
     "h": "Status first",
     "items": [
      "Heuristic 1 = visibility of system status",
      "Silence → press again, wander off, lose trust",
      "Feedback answers: Where am I? What is happening? What next?"
     ]
    },
    {
     "h": "Time limits",
     "items": [
      "0.1s = instant, no feedback needed",
      "1s = flow kept, no spinner needed",
      "10s = attention limit → progress plus cancel",
      "Guides, not precise laws"
     ]
    },
    {
     "h": "Indicator choice",
     "items": [
      "Instant → result, subtle state change",
      "1-10s unknown → spinner",
      "10s+ measurable → determinate bar with estimate",
      "Background → continue elsewhere, notify"
     ]
    },
    {
     "h": "Feel faster",
     "items": [
      "Skeleton screens and progressive loading",
      "Optimistic update, but show failure and allow retry",
      "Decorative 600ms transitions feel sluggish",
      "Button states: hover, focus, pressed, loading, disabled; stop double submits",
      "Show persistent state: filters, online, draft saved, step",
      "Toasts readable, announced via live region"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "0.1 - 1 - 10: Blink, Breath, Bored",
    "expands": "Instant; thought flows; attention leaves, so give progress."
   },
   "mistakes": [
    "Infinite spinners with no timeout or error state",
    "Progress bars stalling at 99% or going backwards",
    "Silent failures, or blocking the whole screen for one region"
   ],
   "recall": [
    {
     "q": "Which heuristic is first?",
     "a": "Visibility of system status"
    },
    {
     "q": "What happens at about 10 seconds?",
     "a": "Attention limit; need progress and escape"
    },
    {
     "q": "Spinner or bar for a 40s task?",
     "a": "Determinate progress bar with estimate"
    },
    {
     "q": "What must follow a rejected optimistic update?",
     "a": "Visible failure and a retry"
    },
    {
     "q": "How stop duplicate orders?",
     "a": "Loading state and disable repeat clicks"
    }
   ]
  }
 },
 "18": {
  "visuals": [
   {
    "type": "hub",
    "title": "Four consistencies",
    "caption": "Protect all four layers, not just the visual one.",
    "after": 1,
    "center": "Consistency",
    "spokes": [
     {
      "t": "Internal",
      "d": "Same thing looks and acts the same inside"
     },
     {
      "t": "External",
      "d": "Matches platform and ecosystem conventions"
     },
     {
      "t": "Functional",
      "d": "Same action, same result everywhere"
     },
     {
      "t": "Linguistic",
      "d": "Same terms for same concepts"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Platform vs brand",
    "caption": "For cross-platform products, split by what each is best at.",
    "after": 3,
    "left": {
     "title": "Follow the platform",
     "items": [
      "Navigation",
      "Behaviours and gestures",
      "System back gesture"
     ]
    },
    "right": {
     "title": "Express the brand",
     "items": [
      "Visual identity",
      "Colour and styling"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "People bring expectations from other products, so familiar beats novel unless novelty clearly pays.",
   "sections": [
    {
     "h": "Why it matters",
     "items": [
      "Heuristic 4: consistency and standards",
      "Jakob's Law = users spend most time on other products",
      "Inconsistency → stop, notice, learn → drains working memory",
      "Each inconsistency is a small learning cost on every screen"
     ]
    },
    {
     "h": "Four layers",
     "items": [
      "Internal: Delete never also 'Remove'/'Discard'",
      "External: cart icon, magnifier = search, logo = home",
      "Functional: drag reorders in every list",
      "Linguistic: one term per concept (Workspace/Project/Space)",
      "Audits of every button or form often surprise teams with the count"
     ]
    },
    {
     "h": "Conventions",
     "items": [
      "Tested by millions; each is a tax not charged",
      "Good defaults, not laws",
      "Ask: what does the user gain from the difference?",
      "iOS and Android guidelines; web links, back button, URL state",
      "Test: is the difference worth the learning cost for the whole audience?"
     ]
    },
    {
     "h": "Systems and rule-breaking",
     "items": [
      "Design systems make consistent = easy",
      "Drift = many small reasonable decisions; audit screenshots",
      "Break only for real benefit; label odd icons, teach new gestures",
      "Respect convention for navigating, paying, signing in",
      "Break rules only deliberately, never by accident or taste"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "I-E-F-L: 'In Every Flow, Label'",
    "expands": "Internal, External, Functional, Linguistic consistency."
   },
   "mistakes": [
    "Redesigning a familiar pattern just for originality",
    "Terminology drifting between design, marketing and engineering",
    "Treating consistency as visual sameness only"
   ],
   "recall": [
    {
     "q": "What is Jakob's Law?",
     "a": "Users expect your product to work like others they know"
    },
    {
     "q": "Four kinds of consistency?",
     "a": "Internal, external, functional, linguistic"
    },
    {
     "q": "Cross-platform: platform or brand for behaviour?",
     "a": "Platform; brand for visuals"
    },
    {
     "q": "Why do design systems help?",
     "a": "They make the consistent choice the easy one"
    },
    {
     "q": "When break a convention?",
     "a": "Clear benefit, and signal the difference"
    }
   ]
  }
 },
 "19": {
  "visuals": [
   {
    "type": "hub",
    "title": "Biases in users",
    "caption": "Each shortcut can help users or be abused against them.",
    "after": 1,
    "center": "User biases",
    "spokes": [
     {
      "t": "Anchoring",
      "d": "First info seen sets the reference"
     },
     {
      "t": "Default effect",
      "d": "Pre-selected options tend to stay"
     },
     {
      "t": "Loss aversion",
      "d": "Losses loom larger than gains"
     },
     {
      "t": "Social proof",
      "d": "Look to others to decide"
     },
     {
      "t": "Peak-end rule",
      "d": "Judge by intense moment and ending"
     },
     {
      "t": "Present bias",
      "d": "Immediate rewards overvalued"
     }
    ]
   },
   {
    "type": "compare",
    "title": "User biases vs team biases",
    "caption": "Teams have blind spots too, especially in research.",
    "after": 2,
    "left": {
     "title": "Team biases",
     "items": [
      "Confirmation bias",
      "False consensus effect",
      "Curse of knowledge",
      "Survivorship bias",
      "Sunk cost fallacy"
     ]
    },
    "right": {
     "title": "Counter-moves",
     "items": [
      "Write expected result in advance",
      "Remember you are not the user",
      "Study those who left too"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "Predictable mental shortcuts shape both users' choices and your own research; use them only in ways users would endorse.",
   "sections": [
    {
     "h": "Background",
     "items": [
      "Biases = shortcuts that usually work, sometimes mislead",
      "Kahneman and Tversky; Thinking, Fast and Slow",
      "Two places: users and the design team",
      "Teams that know biases design better pricing and run better research"
     ]
    },
    {
     "h": "User biases",
     "items": [
      "Anchoring: crossed-out price; deceptive if invented",
      "Default effect: choose defaults for the user, not the business",
      "Loss aversion: 'don't lose progress'; easy to abuse",
      "Social proof; choice overload (context-dependent); framing",
      "Framing: '90 percent fat-free' feels better than '10 percent fat'"
     ]
    },
    {
     "h": "More user biases",
     "items": [
      "Peak-end rule: ending of a flow matters",
      "Present bias: small immediate rewards help",
      "Defaults: opt-in vs opt-out organ donation (Johnson, Goldstein)"
     ]
    },
    {
     "h": "Team biases",
     "items": [
      "Confirmation: leading questions, favoured quotes",
      "False consensus; curse of knowledge",
      "Survivorship: only active users",
      "Sunk cost; availability (last angry ticket)",
      "Would users endorse the nudge if fully informed?",
      "Auto pension enrolment passes; pre-ticked marketing box fails",
      "Treat findings as tendencies; verify with your own testing"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "ADL-SPP + CFCS",
    "expands": "Anchor, Default, Loss, Social, Peak-end, Present for users; Confirmation, False consensus, Curse, Survivorship for teams."
   },
   "mistakes": [
    "Treating a bias as a guaranteed trick",
    "Citing famous studies without checking replication",
    "Analysing user biases while ignoring the team's own"
   ],
   "recall": [
    {
     "q": "Who founded bias research?",
     "a": "Kahneman and Tversky"
    },
    {
     "q": "Why are defaults powerful?",
     "a": "Changing takes effort; they imply a recommendation"
    },
    {
     "q": "What does peak-end rule say?",
     "a": "Intense moment and ending dominate judgement"
    },
    {
     "q": "Only studying active users is?",
     "a": "Survivorship bias"
    },
    {
     "q": "Test for a nudge?",
     "a": "Would users endorse it if they understood it?"
    }
   ]
  }
 },
 "20": {
  "visuals": [
   {
    "type": "hub",
    "title": "Dark pattern types",
    "caption": "Recurring tricks worth recognising by name.",
    "after": 1,
    "center": "Dark patterns",
    "spokes": [
     {
      "t": "Roach motel",
      "d": "Easy in, hard out"
     },
     {
      "t": "Confirmshaming",
      "d": "Guilt-trip wording on decline"
     },
     {
      "t": "Hidden costs",
      "d": "Fees appear only at final step"
     },
     {
      "t": "Forced continuity",
      "d": "Free trial silently turns paid"
     },
     {
      "t": "Misdirection",
      "d": "Faint link for user's preferred option"
     },
     {
      "t": "Fake urgency",
      "d": "Resetting timers, untrue scarcity"
     }
    ]
   },
   {
    "type": "flow",
    "title": "How teams drift into it",
    "caption": "Nobody decides to deceive; metrics quietly do it.",
    "after": 3,
    "steps": [
     {
      "t": "Reward metrics",
      "d": "Sign-ups, conversion, churn rewarded"
     },
     {
      "t": "A/B test",
      "d": "Hidden cancel button reduces churn"
     },
     {
      "t": "Number goes up",
      "d": "The pattern ships"
     },
     {
      "t": "Costs appear later",
      "d": "Complaints, refunds, lost trust, regulation"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "When persuasion stops serving the user and works against them, it is a dark pattern, and designers build it.",
   "sections": [
    {
     "h": "Definition",
     "items": [
      "Coined 2010 by Harry Brignull; Deceptive Design",
      "Tricks that make you do things you did not mean to",
      "Exploits predictable behaviour against user interest",
      "Trust loss plus legal risk",
      "Many designers now prefer the broader phrase deceptive design"
     ]
    },
    {
     "h": "Taxonomy",
     "items": [
      "Roach motel; confirmshaming; hidden costs",
      "Sneak into basket; forced continuity",
      "Misdirection; privacy zuckering; disguised ads",
      "Nagging; fake urgency and scarcity",
      "Privacy zuckering = tricked into sharing more data than intended"
     ]
    },
    {
     "h": "Persuasion vs manipulation",
     "items": [
      "Transparency: works if user knew why?",
      "Symmetry: decline/cancel as easy as accept/sign-up",
      "Accuracy: every claim true",
      "Benefit: user better off by own standards",
      "A ten-step cancel after one-click sign-up fails symmetry however polished"
     ]
    },
    {
     "h": "Teams and law",
     "items": [
      "Emerges from short-term metrics, not villainy",
      "Use guardrails: complaints, refunds, cancellation contacts, retention",
      "DSA, GDPR, FTC: consent must be informed and free",
      "Name the pattern and risk, no accusation",
      "Offer alternative: pause, renewal reminder, honest exit survey",
      "Know your line in advance",
      "Ask aloud in meetings: who benefits from this change?"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "TSAB",
    "expands": "Transparency, Symmetry, Accuracy, Benefit: the four tests of honest persuasion."
   },
   "mistakes": [
    "Assuming a common pattern is acceptable",
    "Treating ethics as separate from craft",
    "Judging success only by short-term conversion"
   ],
   "recall": [
    {
     "q": "Who coined dark patterns?",
     "a": "Harry Brignull, 2010"
    },
    {
     "q": "Easy to join, call to cancel?",
     "a": "Roach motel"
    },
    {
     "q": "What does symmetry test?",
     "a": "Leaving is as easy as joining"
    },
    {
     "q": "Why do teams ship them?",
     "a": "Short-term metrics reward manipulation"
    },
    {
     "q": "What is a guardrail metric?",
     "a": "Watches for harm while optimising another goal"
    }
   ]
  }
 },
 "21": {
  "visuals": [
   {
    "type": "flow",
    "title": "Heuristic evaluation steps",
    "caption": "Individual work comes before consolidation.",
    "after": 2,
    "steps": [
     {
      "t": "Define scope",
      "d": "Pick critical tasks: sign-up, search, checkout"
     },
     {
      "t": "Choose heuristics",
      "d": "Nielsen's ten by default"
     },
     {
      "t": "Brief evaluators",
      "d": "Users, goals, scenarios"
     },
     {
      "t": "Individual passes",
      "d": "At least two passes each"
     },
     {
      "t": "Consolidate and rate",
      "d": "Merge duplicates, rate severity"
     },
     {
      "t": "Report",
      "d": "Actionable findings"
     }
    ]
   },
   {
    "type": "layers",
    "title": "Severity scale 0 to 4",
    "caption": "Rating combines frequency, impact and persistence.",
    "after": 4,
    "levels": [
     {
      "t": "4 Catastrophe",
      "d": "Must be fixed before release"
     },
     {
      "t": "3 Major",
      "d": "Serious usability problem"
     },
     {
      "t": "2 Minor",
      "d": "Smaller usability problem"
     },
     {
      "t": "1 Cosmetic",
      "d": "Appearance-level problem"
     },
     {
      "t": "0 Not a problem",
      "d": "Not a usability problem"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "A structured expert inspection against known principles: fast and cheap, best with several independent evaluators.",
   "sections": [
    {
     "h": "What and when",
     "items": [
      "Nielsen and Molich, 1990; judge UI against heuristics",
      "No participants or lab: cheap, fast",
      "Finds likely problems, not proven ones",
      "Use early, on competitors, before usability testing",
      "Best before usability testing so sessions can reveal subtler issues"
     ]
    },
    {
     "h": "Evaluators",
     "items": [
      "One finds a fraction; different people find different problems",
      "3-5 evaluators, diminishing returns after",
      "Work independently first, then compare",
      "Mix: usability, domain, tech",
      "Briefing evaluators with user context avoids judging on personal preference"
     ]
    },
    {
     "h": "Process",
     "items": [
      "Scope → heuristics → brief → two passes → consolidate → severity → report",
      "Note what works well too, so it survives future changes"
     ]
    },
    {
     "h": "Findings and severity",
     "items": [
      "Location, description, heuristic, consequence, severity, recommendation",
      "Severity = frequency + impact + persistence",
      "Scale 0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe",
      "Average ratings; they are noisy",
      "Expert opinion, false positives, misses real contexts",
      "Weak on needs and why",
      "Complements usability testing, never replaces it",
      "Hand over the report with a conversation so it is acted on"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Three-to-five independent pairs of eyes",
    "expands": "3-5 evaluators, working independently, catch what one misses."
   },
   "mistakes": [
    "Running it alone and calling it definitive",
    "Opinions with no heuristic or evidence",
    "Skipping severity, leaving an undifferentiated list of 80"
   ],
   "recall": [
    {
     "q": "Who developed it?",
     "a": "Nielsen and Molich, 1990"
    },
    {
     "q": "Why several evaluators?",
     "a": "Each finds different problems"
    },
    {
     "q": "Three severity factors?",
     "a": "Frequency, impact, persistence"
    },
    {
     "q": "What is rating 4?",
     "a": "Usability catastrophe, fix before release"
    },
    {
     "q": "Main limitation?",
     "a": "Expert judgement, not observed users; false positives"
    }
   ]
  }
 },
 "22": {
  "visuals": [
   {
    "type": "flow",
    "title": "Decision to method",
    "caption": "Work in this order; do not start with a favourite method.",
    "after": 0,
    "steps": [
     {
      "t": "Decision",
      "d": "What will we do differently?"
     },
     {
      "t": "Research question",
      "d": "Specific, answerable, not about your solution"
     },
     {
      "t": "Method",
      "d": "Match method to question and context"
     },
     {
      "t": "Plan",
      "d": "Participants, materials, sharing"
     }
    ]
   },
   {
    "type": "matrix",
    "title": "Rohrer's two axes",
    "caption": "Combine attitudinal and behavioural methods since say and do often differ.",
    "after": 3,
    "x": [
     "Qualitative: why and how",
     "Quantitative: how many"
    ],
    "y": [
     "Attitudinal: what people say",
     "Behavioural: what people do"
    ],
    "cells": [
     {
      "t": "Interviews",
      "d": "What people say, explained"
     },
     {
      "t": "Surveys",
      "d": "What people say, measured"
     },
     {
      "t": "Usability tests",
      "d": "What people do, observed"
     },
     {
      "t": "Analytics",
      "d": "What people do, measured"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Start with the decision the research informs, then the question, then the method.",
   "sections": [
    {
     "h": "Decision first",
     "items": [
      "What decision? What would we do differently?",
      "Nothing → do not run it",
      "Confirming a made decision = theatre",
      "Decision → question → method, never reverse",
      "Research that cannot change a decision is not worth running"
     ]
    },
    {
     "h": "Good questions",
     "items": [
      "Specific and answerable, not 'what do users think?'",
      "Frame around behaviour, needs, context",
      "Research question ≠ interview/survey questions",
      "Write assumptions and hypotheses",
      "Time, budget, participant access and risk also shape method choice"
     ]
    },
    {
     "h": "Types",
     "items": [
      "Generative = before solutions; interviews, field, diary",
      "Evaluative = tests a design; usability, A/B",
      "Skipping discovery → refine the wrong thing",
      "Small low-risk change → quick guerrilla test; big bet → deeper work"
     ]
    },
    {
     "h": "Axes and methods",
     "items": [
      "Attitudinal (say) vs behavioural (do)",
      "Qualitative = why; quantitative = how many",
      "Needs: interviews; usable: tests; how many: surveys",
      "Content: card sort; versions: A/B",
      "Background, questions, method, participants, materials, timeline, sharing",
      "Screener matters",
      "Five users per round for iterating problems",
      "Involve stakeholders early",
      "Ten questions in one study = answering none well"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "D-Q-M: Decide, Question, Method",
    "expands": "Order of planning: decision first, then question, then method."
   },
   "mistakes": [
    "Starting with the method instead of the question",
    "Asking users what they want instead of studying what they do",
    "Recruiting friends or only enthusiastic customers"
   ],
   "recall": [
    {
     "q": "First planning question?",
     "a": "What decision will this inform?"
    },
    {
     "q": "Generative vs evaluative?",
     "a": "Explore problems vs test a solution"
    },
    {
     "q": "Qualitative tells you what?",
     "a": "Why; quantitative tells how many"
    },
    {
     "q": "What is a screener?",
     "a": "Questions selecting suitable participants"
    },
    {
     "q": "What is five users a guide for?",
     "a": "Finding problems, not statistics"
    }
   ]
  }
 },
 "23": {
  "visuals": [
   {
    "type": "compare",
    "title": "Ask about the past",
    "caption": "Past events yield facts; hypotheticals yield polite guesses.",
    "after": 1,
    "left": {
     "title": "Do ask",
     "items": [
      "Tell me about the last time...",
      "What did you do first?",
      "Can you show me?",
      "How do you find things?"
     ]
    },
    "right": {
     "title": "Don't ask",
     "items": [
      "Would you use an app that...?",
      "Do you find search useful?",
      "Pitch your idea",
      "Ask them to design"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Interview flow",
    "caption": "Broad to narrow, with follow-up probes and silence.",
    "after": 3,
    "steps": [
     {
      "t": "Build rapport",
      "d": "Easy question; no wrong answers"
     },
     {
      "t": "Open questions",
      "d": "How, what, tell me about"
     },
     {
      "t": "Funnel",
      "d": "Start broad, narrow on what matters"
     },
     {
      "t": "Probe",
      "d": "What happened next? Why was that important?"
     },
     {
      "t": "Embrace silence",
      "d": "Wait; people fill the pause"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Ask about people's past lives, not your idea, then listen.",
   "sections": [
    {
     "h": "Purpose",
     "items": [
      "Experiences, motivations, context, language",
      "Not for predicting, counting or usability",
      "People forget, rationalise, please you",
      "Interviews = craft of getting around people's poor self-reporting",
      "Observing beats asking when evaluating usability"
     ]
    },
    {
     "h": "Past beats future",
     "items": [
      "Mom Test: ask about their life, not your idea",
      "'Would you use...' → polite, unreliable",
      "Specific past events reveal workarounds",
      "Warm-up, core topics, close: broad to specific",
      "Stories reveal frustrations people never mention abstractly"
     ]
    },
    {
     "h": "Prepare",
     "items": [
      "Discussion guide: topics, not a script",
      "Screener, consent, note-taker",
      "Pilot once",
      "30-60 minutes",
      "Probes: tell me more; what happened next; why was that important"
     ]
    },
    {
     "h": "Run it",
     "items": [
      "Open questions; no leading or loaded",
      "Funnel; follow up; embrace silence",
      "Participant talks most",
      "Trust actions over words; ask to be shown",
      "Hypotheticals, pitching, asking them to design",
      "Compliments are not data; commitments are",
      "Summarise within a day",
      "Consent, storage, skip any question, anonymise",
      "Record with permission; light notes; own observations marked separately",
      "Resist explaining or defending your design"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Last time, show me, then hush",
    "expands": "Ask about the last time, ask them to show, then stay silent."
   },
   "mistakes": [
    "Leading questions that suggest the answer",
    "Treating 'great idea' compliments as evidence of demand",
    "Interrupting or noting only what confirms your hypothesis"
   ],
   "recall": [
    {
     "q": "Best kind of question?",
     "a": "About specific past events"
    },
    {
     "q": "Why avoid hypotheticals?",
     "a": "People predict their behaviour badly"
    },
    {
     "q": "Stronger signal than praise?",
     "a": "Commitments: time, money, introductions"
    },
    {
     "q": "Words contradict actions: trust?",
     "a": "The actions"
    },
    {
     "q": "Typical session length?",
     "a": "30 to 60 minutes"
    }
   ]
  }
 },
 "24": {
  "visuals": [
   {
    "type": "flow",
    "title": "Explore then measure",
    "caption": "Interviews supply the questions and words; surveys size what you found.",
    "after": 0,
    "steps": [
     {
      "t": "Interview",
      "d": "Learn what to ask and in what words"
     },
     {
      "t": "Write survey",
      "d": "Each question tied to a decision"
     },
     {
      "t": "Pilot",
      "d": "Two or three people think aloud"
     },
     {
      "t": "Field and report",
      "d": "Report responses and how reached"
     }
    ]
   },
   {
    "type": "compare",
    "title": "Question wording",
    "caption": "Fix wording before fielding; wording effects are large.",
    "after": 2,
    "left": {
     "title": "Good",
     "items": [
      "One idea per question",
      "Neutral wording",
      "Specific time frame",
      "Other or None option"
     ]
    },
    "right": {
     "title": "Bad",
     "items": [
      "Speed and design, double-barrelled",
      "How much do you love...?",
      "Always and never",
      "Overlapping 18-25, 25-34"
     ]
    }
   }
  ],
  "notes": {
   "oneLiner": "Surveys measure how common something is; they cannot discover or explain, so write each question to earn its place.",
   "sections": [
    {
     "h": "Role",
     "items": [
      "Quantitative attitudinal, self-reported",
      "Good: how common, compare groups, track change, test hypotheses",
      "Poor: discover unknowns, explain why, measure actual behaviour",
      "Interviews first, survey second",
      "Long surveys lower completion and data quality"
     ]
    },
    {
     "h": "Objective",
     "items": [
      "If answers came back, what would we do differently?",
      "Nothing → cut it",
      "Long surveys → careless answers",
      "Primacy effects: people pick early options more often"
     ]
    },
    {
     "h": "Writing questions",
     "items": [
      "One idea, neutral, plain language",
      "Specific time frames; avoid absolutes",
      "Balanced, exhaustive, non-overlapping options",
      "Not applicable / Prefer not to say",
      "Test on mobile; many respond there"
     ]
    },
    {
     "h": "Types and order",
     "items": [
      "Closed easy; open sparingly at end",
      "Likert: label every point, consistent direction, neutral midpoint",
      "Acquiescence bias; order effects; randomise options",
      "Easy first, sensitive later; show progress; test mobile",
      "Self-selection and non-response bias",
      "Report responses and reach; be modest",
      "SUS (10 items, Brooke); NPS has critics",
      "Collecting data you never use is waste"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "One idea, no slant",
    "expands": "Single-barrelled and neutral questions."
   },
   "mistakes": [
    "Double-barrelled, leading or jargon-filled questions",
    "Treating a few hundred self-selected responses as representative",
    "Never piloting the survey"
   ],
   "recall": [
    {
     "q": "What are surveys good for?",
     "a": "Measuring how widespread attitudes or behaviours are"
    },
    {
     "q": "Double-barrelled means?",
     "a": "Two ideas in one question"
    },
    {
     "q": "What is acquiescence bias?",
     "a": "Favouring agreement"
    },
    {
     "q": "Self-selection bias?",
     "a": "Only the engaged and vocal respond"
    },
    {
     "q": "Who created SUS?",
     "a": "John Brooke"
    }
   ]
  }
 },
 "25": {
  "visuals": [
   {
    "type": "compare",
    "title": "Moderated vs unmoderated",
    "caption": "Choose depth or scale depending on the task and prototype.",
    "after": 3,
    "left": {
     "title": "Moderated",
     "items": [
      "Facilitator present",
      "Can probe follow-ups",
      "Early prototypes, sensitive topics",
      "Deeper insight"
     ]
    },
    "right": {
     "title": "Unmoderated",
     "items": [
      "Participants alone, recorded",
      "Quicker and cheaper",
      "Scales to more people",
      "Cannot probe; may give up"
     ]
    }
   },
   {
    "type": "flow",
    "title": "Planning a test",
    "caption": "Scenarios give motivation without revealing the route.",
    "after": 4,
    "steps": [
     {
      "t": "Set goals",
      "d": "What most needs learning?"
     },
     {
      "t": "Select tasks",
      "d": "Realistic scenarios, not instructions"
     },
     {
      "t": "Recruit",
      "d": "Match target users with a screener"
     },
     {
      "t": "Prepare prototype",
      "d": "Key paths work; run a pilot"
     },
     {
      "t": "Decide measures",
      "d": "Success, time, errors, satisfaction"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Watch real users attempt realistic tasks, early and often, in small rounds.",
   "sections": [
    {
     "h": "Core idea",
     "items": [
      "Observe representative users on realistic tasks",
      "Say vs do gap: the pause over a field label",
      "Test early, often, small (Nielsen, Krug)",
      "Seeing users struggle persuades teammates more than any report"
     ]
    },
    {
     "h": "Types",
     "items": [
      "Formative = find and fix, few participants",
      "Summative = benchmark numbers, larger samples",
      "Five users find most major problems in one group",
      "Small rounds with fixes between; not for statistics"
     ]
    },
    {
     "h": "Moderated/unmoderated",
     "items": [
      "Moderated = probing, deeper",
      "Unmoderated = cheap, scalable, clear tasks",
      "Unmoderated: confused participants may simply give up"
     ]
    },
    {
     "h": "Plan and run",
     "items": [
      "Goals, scenario tasks, recruit, prototype, measures",
      "Think aloud; test the design, not them",
      "Stay neutral: 'What would you do if I were not here?'",
      "Let them struggle; probe after; observe behaviour",
      "Group duplicates; severity = frequency, impact, persistence",
      "Problem, evidence, severity, fix; include what worked",
      "Prioritise a few fixes for next round",
      "Invite teammates to observe in room or remote stream"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Watch, don't help",
    "expands": "Observe behaviour, think aloud, stay neutral, small rounds."
   },
   "mistakes": [
    "Testing with colleagues or friends who know too much",
    "Leading tasks or helping participants too early",
    "Fixing everything instead of the most severe"
   ],
   "recall": [
    {
     "q": "Formative vs summative?",
     "a": "Find problems vs measure against benchmarks"
    },
    {
     "q": "How many users per round?",
     "a": "About five for one group, for problems"
    },
    {
     "q": "Why scenarios not instructions?",
     "a": "Motivation without revealing the route"
    },
    {
     "q": "Participant asks 'Should I click here?'",
     "a": "What would you do if I were not here?"
    },
    {
     "q": "What goes in a report?",
     "a": "Problem, evidence, severity, recommended fix"
    }
   ]
  }
 },
 "26": {
  "visuals": [
   {
    "type": "compare",
    "title": "Persona vs Job",
    "caption": "They answer different questions and work as complements.",
    "after": 3,
    "left": {
     "title": "Persona",
     "items": [
      "Who is involved",
      "Skills, constraints, attitude",
      "Shapes how it should feel",
      "Research-based, 3-5 of them"
     ]
    },
    "right": {
     "title": "Job To Be Done",
     "items": [
      "Why they act",
      "What success means",
      "Defines what to build",
      "Situation, motivation, outcome"
     ]
    }
   },
   {
    "type": "hub",
    "title": "Forces of progress",
    "caption": "Four forces explain why people adopt or ignore products.",
    "after": 2,
    "center": "Switching",
    "spokes": [
     {
      "t": "Push",
      "d": "Frustration with current situation"
     },
     {
      "t": "Pull",
      "d": "Attraction of new solution"
     },
     {
      "t": "Anxiety",
      "d": "Worry about the change"
     },
     {
      "t": "Habit",
      "d": "Comfort of the present way"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Personas show who you design for; jobs show what progress they want. Both must be grounded in research.",
   "sections": [
    {
     "h": "Why",
     "items": [
      "Without shared pictures, people fill gaps with themselves",
      "False consensus effect",
      "Make user understanding portable",
      "Persona revisit regularly; a drawer-bound persona helps nobody"
     ]
    },
    {
     "h": "Personas",
     "items": [
      "Fictional, research-based (Cooper, 1990s)",
      "Name, goals, frustrations, behaviours, context",
      "Not stereotypes or guesses; behaviour over demographics",
      "3-5, one primary, link claims to evidence, use in decisions",
      "Criticisms: stereotypes, pretty posters, hidden diversity; fair if weakly grounded"
     ]
    },
    {
     "h": "Jobs To Be Done",
     "items": [
      "Christensen: people hire products; milkshake commute",
      "Competition: bananas, bagels, boredom",
      "When [situation], I want [motivation], so I can [outcome]",
      "Includes functional, emotional, social parts",
      "Outcome-driven innovation (Ulwick); switching interviews (Moesta)"
     ]
    },
    {
     "h": "Forces and use",
     "items": [
      "Push, pull, anxiety, habit",
      "Persona = who; job = why and success",
      "Job for what to build and competition",
      "Too-broad jobs ('be happy') or too-narrow jobs hide alternatives"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Who and Why",
    "expands": "Persona = who; JTBD = why they hire the product."
   },
   "mistakes": [
    "Inventing personas without research",
    "Writing jobs that are really features, like 'I want a dashboard'",
    "Making the artefact and never using it in decisions"
   ],
   "recall": [
    {
     "q": "Who popularised personas?",
     "a": "Alan Cooper"
    },
    {
     "q": "Job statement format?",
     "a": "When [situation], I want [motivation], so I can [outcome]"
    },
    {
     "q": "Four forces of progress?",
     "a": "Push, pull, anxiety, habit"
    },
    {
     "q": "Why persona trivia is bad?",
     "a": "It cannot influence a design decision"
    },
    {
     "q": "Persona vs job?",
     "a": "Who is involved vs what progress they seek"
    }
   ]
  }
 },
 "27": {
  "visuals": [
   {
    "type": "layers",
    "title": "Journey map layers",
    "caption": "You need not use all layers; more layers need more evidence.",
    "after": 2,
    "levels": [
     {
      "t": "Actor and scenario",
      "d": "Who, situation, goal"
     },
     {
      "t": "Phases and actions",
      "d": "Stages and what they do"
     },
     {
      "t": "Touchpoints",
      "d": "Website, call centre, email, store, app"
     },
     {
      "t": "Thoughts and emotions",
      "d": "Emotion line shows highs and lows"
     },
     {
      "t": "Pain points, opportunities",
      "d": "Friction and ideas"
     },
     {
      "t": "Ownership",
      "d": "Who is responsible per stage"
     }
    ]
   },
   {
    "type": "flow",
    "title": "Building a map",
    "caption": "Start from research and validate with people who lived it.",
    "after": 3,
    "steps": [
     {
      "t": "Start from research",
      "d": "Interviews, diaries, tickets, analytics"
     },
     {
      "t": "Scope persona",
      "d": "One journey, one actor"
     },
     {
      "t": "List steps",
      "d": "User's words, grouped into phases"
     },
     {
      "t": "Add layers",
      "d": "Attach quotes and data"
     },
     {
      "t": "Mark moments",
      "d": "Peaks, troughs, moments of truth"
     },
     {
      "t": "Validate",
      "d": "Users and other departments"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "A journey map shows one person's experience over time, from evidence, to align the team on where it breaks.",
   "sections": [
    {
     "h": "Purpose",
     "items": [
      "Experience = moments across channels over time",
      "Reveals gaps and breakdowns; Adaptive Path",
      "Journey map: one persona, one goal",
      "Experience map: broader; blueprint adds backstage",
      "Map without a clear actor degenerates into a process diagram"
     ]
    },
    {
     "h": "Anatomy",
     "items": [
      "Actor and scenario; phases; actions",
      "Touchpoints; thoughts; emotion line",
      "Pain points and opportunities; ownership",
      "Choose by scope: journey map is the usual product starting point"
     ]
    },
    {
     "h": "Building",
     "items": [
      "Research, not workshop guesses (that is a hypothesis map)",
      "One journey, one actor",
      "Peaks, troughs, moments of truth; peak-end rule",
      "Validate with lived experience and other departments",
      "Include before and after: comparing alternatives, asking a friend"
     ]
    },
    {
     "h": "Making it used",
     "items": [
      "Readable size; tell it as a story",
      "Cross-functional co-creation",
      "Each opportunity → backlog, experiment or question",
      "Update; current-state vs future-state",
      "Too many layers and too much text turns a map into decoration"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "Actor, Phase, Act, Touch, Think, Feel, Fix",
    "expands": "Layers from actor through phases, actions, touchpoints, thoughts, emotions, to fixes."
   },
   "mistakes": [
    "Mapping what the business does, not what the user experiences",
    "Omitting evidence so the map is opinion",
    "Averaging several personas into one bland journey"
   ],
   "recall": [
    {
     "q": "What does a journey map show?",
     "a": "One user's experience through a goal over time"
    },
    {
     "q": "Hypothesis map?",
     "a": "Built from team assumptions, not evidence"
    },
    {
     "q": "Why one persona per map?",
     "a": "Combining several muddles the story"
    },
    {
     "q": "What does the emotion line reveal?",
     "a": "High and low points"
    },
    {
     "q": "How keep it useful?",
     "a": "Link opportunities to action; update it"
    }
   ]
  }
 },
 "28": {
  "visuals": [
   {
    "type": "layers",
    "title": "From data to insight",
    "caption": "Each level adds interpretation; insights explain why and imply action.",
    "after": 0,
    "levels": [
     {
      "t": "Insight",
      "d": "Explains why, with implications"
     },
     {
      "t": "Pattern",
      "d": "What recurs across observations"
     },
     {
      "t": "Observation",
      "d": "What you saw or heard"
     }
    ]
   },
   {
    "type": "flow",
    "title": "Affinity diagramming",
    "caption": "Cluster silently and name clusters by meaning, not topic.",
    "after": 1,
    "steps": [
     {
      "t": "Capture notes",
      "d": "One factual observation per sticky, with ID"
     },
     {
      "t": "Display all",
      "d": "Wall or board; read everything"
     },
     {
      "t": "Cluster silently",
      "d": "Move related notes, no discussion"
     },
     {
      "t": "Name clusters",
      "d": "Meaning phrase, not topic"
     },
     {
      "t": "Group themes",
      "d": "Look for relationships and tensions"
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Synthesis turns raw observations into insights that explain why and point to action.",
   "sections": [
    {
     "h": "Levels",
     "items": [
      "Observation = saw or heard",
      "Pattern = recurs",
      "Insight = why plus implication",
      "Good insight: surprising, evidence-based, tied to need",
      "Insight should change a decision"
     ]
    },
    {
     "h": "Affinity (KJ)",
     "items": [
      "Kawakita, 1960s; bottom-up",
      "Factual notes with participant ID",
      "Silent clustering reduces loudest-voice effect",
      "Name by meaning: 'unsure what happens after paying' not 'Checkout'",
      "Duplicate notes that fit several clusters"
     ]
    },
    {
     "h": "Other tools",
     "items": [
      "Thematic analysis (Braun and Clarke); empathy maps",
      "Rainbow spreadsheets for tests",
      "Counts like 5 of 7, not percentages",
      "Empathy map = say, think, do, feel"
     ]
    },
    {
     "h": "Insight and HMW",
     "items": [
      "[Group] needs [need] because [reason], which means [implication]",
      "Check: multiple evidence, why, new, no prescribed solution",
      "How Might We: not too broad or narrow",
      "Separate observation from interpretation",
      "Several clusterers; seek contradictions and outliers",
      "Lead with few insights, quotes, clips, next steps",
      "Findings in a deck rarely change anything; involve stakeholders in synthesis"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "See, Spot, Say why",
    "expands": "Observation, pattern, insight."
   },
   "mistakes": [
    "Insights that restate observations, like 'navigation was confusing'",
    "Labelling clusters by topic so nothing is learned",
    "Letting the loudest or most senior person shape clusters"
   ],
   "recall": [
    {
     "q": "Observation vs insight?",
     "a": "What you saw vs why it happens, with implication"
    },
    {
     "q": "Why cluster silently?",
     "a": "Reduces influence of the loudest voice"
    },
    {
     "q": "Insight template?",
     "a": "[Person] needs [need] because [reason], which means [implication]"
    },
    {
     "q": "Where is confirmation bias worst?",
     "a": "Synthesis, deciding what to notice"
    },
    {
     "q": "What is HMW?",
     "a": "Question bridging insight to ideation"
    }
   ]
  }
 },
 "29": {
  "visuals": [
   {
    "type": "hub",
    "title": "Four IA systems",
    "caption": "They interlock: a change to one affects the others.",
    "after": 1,
    "center": "IA",
    "spokes": [
     {
      "t": "Organisation",
      "d": "How content is grouped"
     },
     {
      "t": "Labelling",
      "d": "Names of categories and links"
     },
     {
      "t": "Navigation",
      "d": "Menus, breadcrumbs, filters"
     },
     {
      "t": "Search",
      "d": "How people query and retrieve"
     }
    ]
   },
   {
    "type": "spectrum",
    "title": "Organisation schemes",
    "caption": "Exact schemes suit known targets; ambiguous suit browsing.",
    "after": 2,
    "left": "Exact",
    "right": "Ambiguous",
    "marks": [
     {
      "t": "Alphabetical",
      "pos": 5
     },
     {
      "t": "Chronological",
      "pos": 20
     },
     {
      "t": "Task",
      "pos": 65
     },
     {
      "t": "Topic",
      "pos": 80
     },
     {
      "t": "Audience",
      "pos": 92
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "IA is the thinking under navigation: organising, labelling and structuring content so people find it.",
   "sections": [
    {
     "h": "What IA is",
     "items": [
      "Morville and Rosenfeld, polar bear book; Wurman coined information architect",
      "Not visual nav design; the structure beneath",
      "Fails show as 'cannot find it' despite content existing",
      "Morville and Rosenfeld's book remains the standard reference"
     ]
    },
    {
     "h": "Four systems",
     "items": [
      "Organisation, labelling, navigation, search",
      "Poor labels undermine navigation",
      "Deep hierarchy → more reliance on search",
      "Avoid the miscellaneous bucket: it becomes a dumping ground"
     ]
    },
    {
     "h": "Schemes",
     "items": [
      "Exact: alphabetical, chronological, geographical",
      "Ambiguous: topic, task, audience, metaphor",
      "Structures: hierarchy, sequence, matrix, database-driven",
      "Audience vs topic can clash; test with users",
      "Mixing structures is normal; most real systems combine them"
     ]
    },
    {
     "h": "Labels and shape",
     "items": [
      "User language: Pricing beats Commercial Packages",
      "Distinctive; information scent predicts what is behind",
      "Breadth tends to beat depth up to a point",
      "Every page is a potential front door",
      "Inventory and audit; research",
      "Card sort and tree testing",
      "Sitemaps, taxonomies, metadata",
      "Governance, else IA decays",
      "Content inventory: cannot structure what you do not know"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "OLNS: Organise, Label, Navigate, Search",
    "expands": "The four IA systems."
   },
   "mistakes": [
    "Mirroring the organisational chart",
    "Internal jargon or overlapping categories",
    "Treating IA as a one-time project instead of ongoing governance"
   ],
   "recall": [
    {
     "q": "Four IA systems?",
     "a": "Organisation, labelling, navigation, search"
    },
    {
     "q": "What is information scent?",
     "a": "Label's power to predict what lies behind it"
    },
    {
     "q": "Exact vs ambiguous scheme?",
     "a": "Clear right answer vs topic/task/audience grouping"
    },
    {
     "q": "Breadth or depth?",
     "a": "Breadth tends to work better, up to a point"
    },
    {
     "q": "Why governance?",
     "a": "Without owners, structure decays as content is added"
    }
   ]
  }
 },
 "30": {
  "visuals": [
   {
    "type": "layers",
    "title": "Navigation types",
    "caption": "From stable and global to in-content.",
    "after": 1,
    "levels": [
     {
      "t": "Global",
      "d": "Consistent main menu across the product"
     },
     {
      "t": "Local",
      "d": "Pages within a section"
     },
     {
      "t": "Supplementary",
      "d": "Breadcrumbs, related links, footer, search"
     },
     {
      "t": "Contextual",
      "d": "In-text links and next steps"
     }
    ]
   },
   {
    "type": "spectrum",
    "title": "Visibility of patterns",
    "caption": "Hidden navigation is used less than visible navigation.",
    "after": 2,
    "left": "Hidden",
    "right": "Visible",
    "marks": [
     {
      "t": "Hamburger menu",
      "pos": 10
     },
     {
      "t": "Navigation drawer",
      "pos": 35
     },
     {
      "t": "Sidebar",
      "pos": 75
     },
     {
      "t": "Bottom tab bar",
      "pos": 90
     }
    ]
   }
  ],
  "notes": {
   "oneLiner": "Navigation answers where am I, where can I go, how do I get back, and visible options beat remembered ones.",
   "sections": [
    {
     "h": "Role",
     "items": [
      "Three questions: where, where to, back",
      "Visible expression of the IA",
      "Visible easier than remembered or discovered"
     ]
    },
    {
     "h": "Types",
     "items": [
      "Global stable; local within section",
      "Supplementary: breadcrumbs, footers, search, contents",
      "Contextual: in-text links"
     ]
    },
    {
     "h": "Patterns",
     "items": [
      "Top bar: about 5-7 items; mega menus need good organisation",
      "Sidebar: many items, nesting",
      "Bottom tab bar: 3-5 destinations, not actions",
      "Hamburger hides; reduces use and success on desktop",
      "Breadcrumbs orient; tabs are exclusive peers"
     ]
    },
    {
     "h": "Principles",
     "items": [
      "Show where you are, not colour only",
      "Familiar labels; icons with text",
      "Consistent; limit choices (Hick); prioritise first and last",
      "Plan for scale, 30% longer translations, touch, keyboard",
      "Count destinations, frequency, platform, task style",
      "Four-area mobile app → tab bar",
      "Enterprise: top bar + sidebar + tabs"
     ]
    }
   ],
   "mnemonic": {
    "phrase": "WGB: Where, Go, Back",
    "expands": "The three questions navigation must answer."
   },
   "mistakes": [
    "Hiding primary destinations in a hamburger on desktop",
    "Clever labels that do not describe the destination",
    "Breaking back button or deep links; mixing actions with destinations"
   ],
   "recall": [
    {
     "q": "Three questions navigation answers?",
     "a": "Where am I, where can I go, how do I get back"
    },
    {
     "q": "How many bottom tab items?",
     "a": "Three to five"
    },
    {
     "q": "Hamburger downside?",
     "a": "Lower discoverability and task success"
    },
    {
     "q": "Breadcrumbs role?",
     "a": "Orientation and jumping up levels; supplementary"
    },
    {
     "q": "Why not put Create in tab bar?",
     "a": "It is an action, not a destination"
    }
   ]
  }
 }
});
