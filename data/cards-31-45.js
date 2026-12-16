// Card lessons, Days 31 to 45. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "31": {
  "mins": 3,
  "real": {
   "h": "Where would you look for tinned tomatoes?",
   "p": "Ask five shoppers. Their answers may differ, and those differences should shape the layout.",
   "also": "Next time a shop confuses you, notice which sign misled you.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Tins aisle",
     "items": [
      "Soup",
      "Beans",
      "Tomatoes?"
     ]
    },
    "b": {
     "l": "Sauce aisle",
     "items": [
      "Pasta sauce",
      "Passata",
      "Tomatoes?"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Who decides where things go?",
    "p": "Teams argue over menus. Your users can settle it with evidence.",
    "gain": [
     "Find how people group your content",
     "Test if people can find things",
     "Write cards that do not leak answers"
    ]
   },
   {
    "k": "idea",
    "h": "Two methods, two different questions",
    "p": "Card sorting builds a structure. Tree testing checks whether people can use it.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Card sort",
       "v": "How to group"
      },
      {
       "k": "Tree test",
       "v": "Can they find"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Pick the right kind of card sort",
    "p": "Open sorts let people name groups. Closed sorts use your categories.",
    "v": {
     "type": "steps",
     "items": [
      "Open: early, no structure yet",
      "Closed: test existing categories",
      "Hybrid: your groups, plus theirs"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which card wording is safer?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Billing history, when your category is Billing"
     },
     {
      "t": "B",
      "text": "Past payments you have made"
     }
    ],
    "why": "B. Matching words plant the answer, so people group by keyword instead of meaning."
   },
   {
    "k": "idea",
    "h": "Tree tests measure three things",
    "p": "Test with a text-only outline of your labels, no visual design.",
    "v": {
     "type": "chips",
     "items": [
      "Success",
      "Directness",
      "First click",
      "Time"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Write tasks as real situations",
    "p": "Never echo your labels. Describe what the person wants to do.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Gives it away",
      "items": [
       "Find the Careers page"
      ]
     },
     "b": {
      "l": "Realistic",
      "items": [
       "Is the company hiring designers?"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write 30 cards from a product you know. Sort them, then have a friend sort the same cards."
   },
   {
    "k": "done",
    "takeaways": [
     "Card sorting builds structure; tree testing checks findability.",
     "Open sorts suit early work; closed sorts test existing categories.",
     "Use neutral cards and scenario tasks so you never leak the answer."
    ]
   }
  ]
 },
 "32": {
  "mins": 3,
  "real": {
   "h": "Ordering a pizza by phone",
   "p": "The person asks name, address, then toppings, one question at a time. Good forms copy that flow.",
   "also": "Notice how a paper form with boxes asks for less than you expect.",
   "v": {
    "type": "steps",
    "items": [
     "Name",
     "Address",
     "Toppings",
     "Payment",
     "Confirm"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you quit a sign-up form?",
    "p": "Every field asks you to pay with time. Some forms ask for too much.",
    "gain": [
     "Cut fields before polishing them",
     "Lay out a form for easy scanning",
     "Write errors that help people fix things"
    ]
   },
   {
    "k": "idea",
    "h": "Delete before you design",
    "p": "For each field ask what you will do with it. Remove or defer what you do not need.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Essential now",
       "w": 100
      },
      {
       "t": "Ask later",
       "w": 55
      },
      {
       "t": "Remove",
       "w": 25
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "One column, labels above",
    "p": "A single reading path is faster and has fewer errors. Placeholders are not labels.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Two columns",
       "Placeholder as label"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "One column",
       "Label above the field"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which error message helps most?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Enter a date like 24/12/2026"
     },
     {
      "t": "B",
      "text": "Invalid input"
     },
     {
      "t": "C",
      "text": "Wrong date. Try again."
     }
    ],
    "why": "A. It says what is wrong, where, and how to fix it. The others leave you guessing."
   },
   {
    "k": "idea",
    "h": "A good error does three jobs",
    "p": "Say it is wrong, say where, say how to fix it. Keep what they typed.",
    "v": {
     "type": "steps",
     "items": [
      "What is wrong",
      "Where it is",
      "How to fix it"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Name the button after the outcome",
    "p": "Make the main button specific. Skip Reset, which invites costly accidents.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Vague",
      "items": [
       "Submit"
      ]
     },
     "b": {
      "l": "Specific",
      "items": [
       "Create account"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick a form you used this week. Mark each field as keep, defer or remove. Rewrite its worst error."
   },
   {
    "k": "done",
    "takeaways": [
     "Delete or defer fields before you polish anything.",
     "Use one column and persistent labels above each field.",
     "Errors say what, where and how to fix, and keep typed input."
    ]
   }
  ]
 },
 "33": {
  "mins": 3,
  "real": {
   "h": "Google's \"Did you mean\" line",
   "p": "Type a misspelled word and Google still shows results, plus a suggested spelling. Typos never dead-end you.",
   "also": "Notice the filters on any online shop: price, size, colour.",
   "v": {
    "type": "compare",
    "a": {
     "l": "You typed",
     "items": [
      "recieve"
     ]
    },
    "b": {
     "l": "It suggests",
     "items": [
      "receive"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does search find nothing?",
    "p": "You typed a word. The site only knew another one.",
    "gain": [
     "Tell search, filter and sort apart",
     "Design a zero-results page that helps",
     "Show filters people can undo"
    ]
   },
   {
    "k": "idea",
    "h": "Three tools, three different jobs",
    "p": "Search names it. Filters narrow it. Sorting orders what is left.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Search",
       "v": "Name it"
      },
      {
       "k": "Filter",
       "v": "Narrow it"
      },
      {
       "k": "Sort",
       "v": "Order it"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "People do not type what you store",
    "p": "They misspell, use synonyms and write vague phrases. Good search copes.",
    "v": {
     "type": "chips",
     "items": [
      "Typos",
      "Synonyms",
      "Stemming",
      "Partial match",
      "Suggestions"
     ]
    }
   },
   {
    "k": "guess",
    "h": "A search finds nothing. What now?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Suggest a spelling, broader terms, popular items"
     },
     {
      "t": "B",
      "text": "Show \"No results found\""
     }
    ],
    "why": "A. A zero-results page should never be a dead end. Offer a way forward."
   },
   {
    "k": "idea",
    "h": "Good filters show their consequences",
    "p": "Show counts, hide options that give zero, and show active filters as removable chips.",
    "v": {
     "type": "steps",
     "items": [
      "Most used filters first",
      "Counts beside each option",
      "Active filters as chips",
      "One clear Reset all"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Within a filter OR, across filters AND",
    "p": "Red or blue, and medium. If your product differs, signal it.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Same facet",
       "v": "OR"
      },
      {
       "k": "Across facets",
       "v": "AND"
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Test five queries on a product: typo, synonym, vague, long, nonsense. Sketch a better zero-results page."
   },
   {
    "k": "done",
    "takeaways": [
     "Search, filtering and sorting answer naming, narrowing and ordering.",
     "Good search handles typos and synonyms and never dead-ends.",
     "Pick facets from real user criteria and make active filters removable."
    ]
   }
  ]
 },
 "34": {
  "mins": 3,
  "real": {
   "h": "A game's first level",
   "p": "Many games let you play at once. You learn to jump by jumping, not by reading.",
   "also": "Notice which apps ask you to do something before they explain.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Up front",
     "items": [
      "Five-screen tour",
      "Long profile"
     ]
    },
    "b": {
     "l": "In context",
     "items": [
      "Try the first action",
      "Hint when needed"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you skip app tours?",
    "p": "You want to start using it. Tours make you wait.",
    "gain": [
     "Find the aha moment of a product",
     "Teach by doing, not telling",
     "Pick the right onboarding pattern"
    ]
   },
   {
    "k": "idea",
    "h": "Aim for the aha moment",
    "p": "Onboarding gets people to the first real benefit fast, not to every feature.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Aha moment",
       "w": 100
      },
      {
       "t": "Quick setup",
       "w": 55
      },
      {
       "t": "Feature tour",
       "w": 25
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Value before setup",
    "p": "Ask for the minimum first. Let people try, then ask them to sign up.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Long profile first",
       "Sign-up wall"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Try first",
       "Sign up to save"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which teaches better?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "A five-screen carousel on first launch"
     },
     {
      "t": "B",
      "text": "A hint when the feature becomes relevant"
     }
    ],
    "why": "B. Hints tied to a real need are remembered. Carousels get swiped past with no context."
   },
   {
    "k": "idea",
    "h": "Six patterns you can mix",
    "p": "Pick what fits: not every product needs all of them.",
    "v": {
     "type": "chips",
     "items": [
      "Welcome",
      "Checklist",
      "Walkthrough",
      "Templates",
      "Sample data",
      "Empty states"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Measure with numbers and eyes",
    "p": "Find the biggest drop in your funnel. Then watch five new users try.",
    "v": {
     "type": "steps",
     "items": [
      "Define the activation event",
      "Build the funnel",
      "Find the biggest drop",
      "Watch five users"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Sign up for an app you have never used. Note each screen until your first success."
   },
   {
    "k": "done",
    "takeaways": [
     "Onboarding aims at early real value, not feature coverage.",
     "Learning by doing and just-in-time hints beat up-front carousels.",
     "Measure activation with funnels and watching real new users."
    ]
   }
  ]
 },
 "35": {
  "mins": 3,
  "real": {
   "h": "A \"Road closed\" sign with a diversion",
   "p": "It says what happened, where, and which way to go. A good error message does the same.",
   "also": "Next time an app says \"Something went wrong\", notice what is missing.",
   "v": {
    "type": "steps",
    "items": [
     "Road closed ahead",
     "Because of works",
     "Follow the arrow"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does \"Something went wrong\" annoy you?",
    "p": "It tells you nothing. No cause, no next step.",
    "gain": [
     "Design empty states that guide",
     "Write errors with a next step",
     "Choose clear, consistent button words"
    ]
   },
   {
    "k": "idea",
    "h": "Empty states come in four kinds",
    "p": "Each needs different words. First use should teach and invite.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "First use",
       "v": "Invite"
      },
      {
       "k": "Cleared",
       "v": "Celebrate"
      },
      {
       "k": "No results",
       "v": "Loosen"
      },
      {
       "k": "Error",
       "v": "Explain"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Every error answers three questions",
    "p": "Describe the problem without blame. Say why if it helps. Then offer a fix.",
    "v": {
     "type": "steps",
     "items": [
      "What happened",
      "Why, if useful",
      "What to do next"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which message avoids blame?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "That password does not match this account"
     },
     {
      "t": "B",
      "text": "Invalid password"
     }
    ],
    "why": "A. It describes the situation. \"Invalid\" points a finger at the user."
   },
   {
    "k": "idea",
    "h": "Put the verb on the button",
    "p": "The label should finish the sentence \"I want to...\".",
    "v": {
     "type": "compare",
     "a": {
      "l": "Vague",
      "items": [
       "OK",
       "Yes"
      ]
     },
     "b": {
      "l": "Specific",
      "items": [
       "Save draft",
       "Delete project"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Match the message to the severity",
    "p": "Small things get toasts. Persistent problems get banners. Decisions get dialogs.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Dialog: must decide",
       "w": 100
      },
      {
       "t": "Banner: ongoing problem",
       "w": 66
      },
      {
       "t": "Toast: quick confirmation",
       "w": 35
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "List every empty, loading, error and success message in one flow. Rewrite the five weakest."
   },
   {
    "k": "done",
    "takeaways": [
     "Empty states should teach, invite and offer a next action.",
     "Good errors say what happened, why, and what to do, without blame.",
     "Microcopy is specific, consistent and uses the user's own words."
    ]
   }
  ]
 },
 "36": {
  "mins": 3,
  "real": {
   "h": "Gmail's Undo after you send",
   "p": "Hit send and an Undo link appears for a few seconds. Mistakes become cheap, so you act with confidence.",
   "also": "Notice how Cmd+Z or Ctrl+Z makes you braver in any editor.",
   "v": {
    "type": "steps",
    "items": [
     "Send",
     "Undo link appears",
     "Tap Undo",
     "Message returns"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you hesitate before tapping?",
    "p": "You cannot tell what will happen. Or whether you can take it back.",
    "gain": [
     "Spot where an interaction breaks",
     "Give feedback for every action",
     "Prefer undo over confirmation dialogs"
    ]
   },
   {
    "k": "idea",
    "h": "Two gulfs where interactions fail",
    "p": "Don Norman names them. Check both for any task.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Execution",
       "v": "What can I do?"
      },
      {
       "k": "Evaluation",
       "v": "What happened?"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Every action needs a reaction",
    "p": "Change a button's state at once, even when the work takes longer.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Instant feel",
       "v": "0.1 sec"
      },
      {
       "k": "Keeps flow",
       "v": "1 sec"
      },
      {
       "k": "Holds attention",
       "v": "10 sec"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Deleting an email happens daily. Best design?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Delete at once, with an Undo option"
     },
     {
      "t": "B",
      "text": "Ask \"Are you sure?\" every time"
     }
    ],
    "why": "A. Frequent confirmations get ignored. Undo keeps people fast and still protects them."
   },
   {
    "k": "idea",
    "h": "Direct manipulation feels like the world",
    "p": "Drag a file into a folder. Typing a move command is harder to learn.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Indirect",
      "items": [
       "Type a command",
       "Wait, then see"
      ]
     },
     "b": {
      "l": "Direct",
      "items": [
       "Drag the object",
       "See it move now"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Make modes obvious",
    "p": "A mode makes the same input do different things. Show which one is active.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Risky",
      "items": [
       "Invisible mode",
       "Hard to leave"
      ]
     },
     "b": {
      "l": "Safer",
      "items": [
       "Active mode visible",
       "Easy to escape"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Walk one daily task through Norman's stages. Mark the widest gulf and sketch a fix."
   },
   {
    "k": "done",
    "takeaways": [
     "Gulfs of execution and evaluation show where interactions fail.",
     "Visible feedback and direct manipulation lower the cost of learning.",
     "Undo builds confidence better than confirmation dialogs."
    ]
   }
  ]
 },
 "37": {
  "mins": 3,
  "real": {
   "h": "A toggle switch sliding on your phone",
   "p": "It slides, changes colour, and you know it worked. One tiny moment, one single job.",
   "also": "Notice pull-to-refresh: it stretches, spins, then snaps back.",
   "v": {
    "type": "steps",
    "items": [
     "Tap",
     "Switch slides",
     "Colour changes",
     "Setting saved"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What makes a tiny detail feel great?",
    "p": "A toggle, a like, a refresh. Small moments you feel without noticing.",
    "gain": [
     "Break a microinteraction into four parts",
     "Keep animations purposeful and fast",
     "Add a reduced-motion fallback"
    ]
   },
   {
    "k": "idea",
    "h": "Four parts make a microinteraction",
    "p": "Use them as a checklist for any small moment.",
    "v": {
     "type": "steps",
     "items": [
      "Trigger: what starts it",
      "Rules: what is allowed",
      "Feedback: what you see",
      "Loops: what changes over time"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Each one earns its place",
    "p": "It should inform, confirm or guide. Otherwise it is decoration.",
    "v": {
     "type": "chips",
     "items": [
      "Inform",
      "Confirm",
      "Guide",
      "Decoration?"
     ]
    }
   },
   {
    "k": "guess",
    "h": "How long should feedback usually take?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "About 1 second, so it feels rich"
     },
     {
      "t": "B",
      "text": "Over 2 seconds"
     },
     {
      "t": "C",
      "text": "About 100 to 300 milliseconds"
     }
    ],
    "why": "C. Quick transitions feel responsive. Much longer starts to feel like waiting."
   },
   {
    "k": "idea",
    "h": "Quick feedback feels responsive",
    "p": "UI transitions commonly sit around 100 to 300 milliseconds.",
    "v": {
     "type": "stat",
     "big": "100-300",
     "label": "Common range for UI transitions, in ms"
    }
   },
   {
    "k": "idea",
    "h": "The hundredth tap matters most",
    "p": "Charming once can irritate daily. Let frequent users skip it.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Day 1",
      "bars": [
       {
        "h": 80
       },
       {
        "h": 80
       },
       {
        "h": 80
       },
       {
        "h": 80
       },
       {
        "h": 80
       }
      ]
     },
     "b": {
      "l": "Day 100",
      "bars": [
       {
        "h": 90,
        "on": 1
       },
       {
        "h": 25
       },
       {
        "h": 25
       },
       {
        "h": 25
       },
       {
        "h": 25
       }
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick one microinteraction on your phone. Write its four parts, then add a reduced-motion version."
   },
   {
    "k": "done",
    "takeaways": [
     "Microinteractions have four parts: trigger, rules, feedback, loops.",
     "Each should inform, confirm or guide, not merely decorate.",
     "Keep them fast, and offer a reduced-motion alternative."
    ]
   }
  ]
 },
 "38": {
  "mins": 3,
  "real": {
   "h": "An app opening from its icon",
   "p": "On most phones, the app grows from its icon and shrinks back on exit. Motion shows where it came from.",
   "also": "Notice how a back movement reverses the way a screen arrived.",
   "v": {
    "type": "steps",
    "items": [
     "Tap icon",
     "App grows from icon",
     "Use app",
     "App shrinks back"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do cuts between screens confuse?",
    "p": "Without motion, you must work out what just changed.",
    "gain": [
     "Know the jobs motion does",
     "Choose easing and duration",
     "Respect reduced-motion settings"
    ]
   },
   {
    "k": "idea",
    "h": "Motion has jobs before personality",
    "p": "Orient, focus, give feedback, show status, show relationships.",
    "v": {
     "type": "chips",
     "items": [
      "Orient",
      "Focus",
      "Feedback",
      "Status",
      "Hierarchy",
      "Personality"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Use easing, not straight lines",
    "p": "Ease out when entering, ease in when leaving. Linear motion feels mechanical.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Linear movement",
       "Abrupt stop"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Fast start, gentle stop",
       "Slow in, slow out"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "A small button animation should last about?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "200 ms or so"
     },
     {
      "t": "B",
      "text": "50 ms, so it is barely seen"
     },
     {
      "t": "C",
      "text": "1 second, so people notice"
     }
    ],
    "why": "A. UI motion works best between about 200 and 500 ms, with small elements near the short end."
   },
   {
    "k": "idea",
    "h": "Duration scales with size and distance",
    "p": "Small and near is quick. Large and far takes longer.",
    "v": {
     "type": "stat",
     "big": "200-500",
     "label": "Typical range for UI animation, in ms"
    }
   },
   {
    "k": "idea",
    "h": "Some people feel sick from motion",
    "p": "Offer fades or no animation when reduced motion is on.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Risky",
      "items": [
       "Parallax and spin",
       "Flashing content"
      ]
     },
     "b": {
      "l": "Safer",
      "items": [
       "Simple fade",
       "No movement option"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Prototype a modal opening at 150, 250 and 400 ms. Pick the best and say why."
   },
   {
    "k": "done",
    "takeaways": [
     "Motion should orient, focus or give feedback before expressing personality.",
     "Ease out for entering, ease in for leaving, about 200 to 500 ms.",
     "Honour reduced-motion settings and never flash content."
    ]
   }
  ]
 },
 "39": {
  "mins": 3,
  "real": {
   "h": "Hold your phone in one hand",
   "p": "Your thumb reaches the bottom centre easily. The top corner makes you stretch.",
   "also": "Notice that many apps put their main tabs at the bottom.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Bottom centre: easy",
      "w": 100
     },
     {
      "t": "Middle: okay",
      "w": 62
     },
     {
      "t": "Top corner: stretch",
      "w": 30
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do your fingers miss tiny buttons?",
    "p": "A finger is blunt, hides the target, and cannot hover.",
    "gain": [
     "Size touch targets properly",
     "Place actions within thumb reach",
     "Offer visible alternatives to gestures"
    ]
   },
   {
    "k": "idea",
    "h": "Touch targets need real size",
    "p": "The icon can be smaller. The tap area, with padding, counts.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Apple",
       "v": "44 x 44"
      },
      {
       "k": "Material",
       "v": "48 x 48"
      },
      {
       "k": "WCAG AA",
       "v": "24 x 24"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Thumbs reach the lower centre best",
    "p": "Put frequent actions there. Keep rare or risky ones out of easy reach.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Frequent actions",
       "w": 100
      },
      {
       "t": "Secondary actions",
       "w": 60
      },
      {
       "t": "Rare or destructive",
       "w": 30
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Swipe is the only way to delete. Fix?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Make the swipe faster"
     },
     {
      "t": "B",
      "text": "Add a visible button or menu item"
     }
    ],
    "why": "B. Gestures are invisible, and some people cannot perform them. Always give a visible alternative."
   },
   {
    "k": "idea",
    "h": "Gestures are invisible",
    "p": "Use standard gestures, hint at hidden ones, and provide undo.",
    "v": {
     "type": "steps",
     "items": [
      "Standard gesture",
      "Visible alternative",
      "Hint at it",
      "Allow undo"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Do not hide key info behind hover",
    "p": "Touch screens have no hover. Tooltips cannot carry critical information.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Hover-only menus",
       "Tooltip-only labels"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Visible labels",
       "Tap to open menu"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Map thumb reach on a screenshot of your top app. Move one key control."
   },
   {
    "k": "done",
    "takeaways": [
     "Aim for touch targets of about 44 to 48 units with spacing.",
     "Thumb reach favours the lower centre, but grips vary.",
     "Gestures are invisible, so add visible alternatives and undo."
    ]
   }
  ]
 },
 "40": {
  "mins": 3,
  "real": {
   "h": "Resize a news site's window",
   "p": "Drag the window narrower. Columns collapse to one and the menu folds away.",
   "also": "Water does the same: it fills whatever container it is given.",
   "v": {
    "type": "steps",
    "items": [
     "Wide: three columns",
     "Medium: two columns",
     "Narrow: one column"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does this page break on your phone?",
    "p": "It was built for a desktop screen and never adjusted.",
    "gain": [
     "Design the small screen first",
     "Let content set the breakpoints",
     "Look beyond screen width"
    ]
   },
   {
    "k": "idea",
    "h": "Three ingredients make a page responsive",
    "p": "Ethan Marcotte's recipe: fluid grids, flexible images and media queries.",
    "v": {
     "type": "chips",
     "items": [
      "Fluid grids",
      "Flexible images",
      "Media queries"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Start small, then grow",
    "p": "Mobile first forces you to rank content. Then add space for larger screens.",
    "v": {
     "type": "steps",
     "items": [
      "Rank the content",
      "Design the small screen",
      "Add space and extras"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Where should a breakpoint go?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Where the layout starts to look wrong"
     },
     {
      "t": "B",
      "text": "At the width of a popular phone"
     }
    ],
    "why": "A. Let the content decide. Popular device widths change; broken layouts are what you can see."
   },
   {
    "k": "idea",
    "h": "Width is only one variable",
    "p": "Input method, zoom, orientation and user preferences all matter too.",
    "v": {
     "type": "chips",
     "items": [
      "Input",
      "Zoom",
      "Orientation",
      "Connection",
      "Preferences"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Reflow at 320 pixels wide",
    "p": "Content should stay usable at 400 percent zoom without sideways scrolling.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "320px",
       "label": "Width to stay usable"
      },
      {
       "big": "400%",
       "label": "Zoom level"
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Resize a real page from 1400 to 320 pixels. Sketch the fix at each break."
   },
   {
    "k": "done",
    "takeaways": [
     "Responsive design flows fluidly; adaptive picks fixed layouts per breakpoint.",
     "Start from content and small screens, and let content set breakpoints.",
     "Test with real content, real devices, zoom and different inputs."
    ]
   }
  ]
 },
 "41": {
  "mins": 3,
  "real": {
   "h": "Driving on the left or the right",
   "p": "Countries differ, and visitors fumble. Phone platforms are like that: habits from one carry to your app.",
   "also": "Notice how plug sockets differ between countries too.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Ignore habits",
     "items": [
      "Surprise users",
      "Feel foreign"
     ]
    },
    "b": {
     "l": "Follow habits",
     "items": [
      "Feels familiar",
      "Less to learn"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does this app feel off on Android?",
    "p": "It might be an iPhone design, carried over unchanged.",
    "gain": [
     "Name key iOS and Android differences",
     "Decide where to follow conventions",
     "Respect system features"
    ]
   },
   {
    "k": "idea",
    "h": "Users arrive with habits",
    "p": "Jakob's Law: people expect your product to work like others they know.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Other apps",
       "v": "Set habits"
      },
      {
       "k": "Your app",
       "v": "Meets habits",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Two big design systems",
    "p": "Apple's Human Interface Guidelines and Google's Material Design. Check the current official versions.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Apple",
       "v": "HIG"
      },
      {
       "k": "Google",
       "v": "Material"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "What is worth breaking platform rules for?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "The back gesture"
     },
     {
      "t": "B",
      "text": "Your distinctive brand visuals"
     },
     {
      "t": "C",
      "text": "System share dialogs"
     }
    ],
    "why": "B. Brand and unique features earn the difference. Navigation mechanics and system dialogs rarely do."
   },
   {
    "k": "idea",
    "h": "Differences are durable, not fixed",
    "p": "Navigation, main action, controls and type differ. Versions change details.",
    "v": {
     "type": "compare",
     "a": {
      "l": "iOS often",
      "items": [
       "Bottom tab bar",
       "Back button or swipe"
      ]
     },
     "b": {
      "l": "Android often",
      "items": [
       "System back action",
       "Floating action button"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Spend difference where it pays",
    "p": "Deviate for brand. Keep basic mechanics familiar.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Brand and unique features",
       "w": 100
      },
      {
       "t": "Content presentation",
       "w": 60
      },
      {
       "t": "Navigation, dialogs, forms",
       "w": 25
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Compare one feature on iOS and Android. List differences that are justified versus accidental."
   },
   {
    "k": "done",
    "takeaways": [
     "Platform conventions lower learning cost and bring accessibility features.",
     "Apple HIG and Material differ in navigation, main actions and controls.",
     "Deviate only where it earns its cost, never in basic mechanics."
    ]
   }
  ]
 },
 "42": {
  "mins": 3,
  "real": {
   "h": "An architect's cardboard model",
   "p": "A model costs little and shows problems early. Walls are cheap to move before they are built.",
   "also": "Notice how people critique a rough sketch more freely than a polished one.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Sketch: minutes",
      "w": 30
     },
     {
      "t": "Clickable: hours",
      "w": 62
     },
     {
      "t": "Built: weeks",
      "w": 100
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why polish a design nobody has tested?",
    "p": "A prototype exists to answer one question cheaply.",
    "gain": [
     "Decide your question before fidelity",
     "Choose the cheapest useful prototype",
     "Test the riskiest assumption first"
    ]
   },
   {
    "k": "idea",
    "h": "Start with the question",
    "p": "What do you need to learn? Concept, flow, layout, details or performance?",
    "v": {
     "type": "steps",
     "items": [
      "What must I learn?",
      "Who is it for?",
      "Cheapest way to answer?",
      "How sure must I be?"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Fidelity is more than looks",
    "p": "Visuals, interaction, content, function and breadth can each be high or low.",
    "v": {
     "type": "chips",
     "items": [
      "Visual",
      "Interaction",
      "Content",
      "Function",
      "Breadth and depth"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Feedback needed on a new flow. Start with?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "A polished Figma prototype"
     },
     {
      "t": "B",
      "text": "Paper sketches with real content"
     }
    ],
    "why": "B. Low fidelity is quick and invites honest feedback on structure. Polish can wait until the concept holds."
   },
   {
    "k": "idea",
    "h": "Low and high fidelity trade off",
    "p": "Rough work invites honesty. Polished work tests detail and persuades.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Low fidelity",
      "items": [
       "Fast, cheap, honest",
       "Weak on timing"
      ]
     },
     "b": {
      "l": "High fidelity",
      "items": [
       "Tests motion and detail",
       "Slower, harder to discard"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Prototype the riskiest bet",
    "p": "Do not prototype everything. Pick the assumption that could sink you.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Riskiest assumption",
       "w": 100
      },
      {
       "t": "Likely true",
       "w": 50
      },
      {
       "t": "Safe detail",
       "w": 20
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write your riskiest assumption as a question. Build a 30-minute prototype and test it with one person."
   },
   {
    "k": "done",
    "takeaways": [
     "Decide the question you need answered before choosing fidelity.",
     "Fidelity has many dimensions; mix them to fit the question.",
     "Prototype the riskiest assumption first, and keep it disposable."
    ]
   }
  ]
 },
 "43": {
  "mins": 3,
  "real": {
   "h": "Lego bricks",
   "p": "Bricks share one stud size, so pieces from different sets fit. A design system aims for that.",
   "also": "Notice how road signs look alike across a whole country.",
   "v": {
    "type": "compare",
    "a": {
     "l": "No shared rules",
     "items": [
      "Pieces do not fit",
      "Every build starts over"
     ]
    },
    "b": {
     "l": "Shared rules",
     "items": [
      "Pieces click together",
      "Reuse across builds"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Is a design system just a Figma file?",
    "p": "A file of buttons is a UI kit. A system is much more.",
    "gain": [
     "Tell a UI kit from a design system",
     "List what a system contains",
     "Choose a governance model"
    ]
   },
   {
    "k": "idea",
    "h": "A system is a product",
    "p": "It serves other products and the people who build them.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "UI kit",
       "v": "One file"
      },
      {
       "k": "Design system",
       "v": "Ecosystem",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "A system contains many parts",
    "p": "Foundations, tokens, components and patterns. Plus code, docs and governance.",
    "v": {
     "type": "chips",
     "items": [
      "Foundations",
      "Tokens",
      "Components",
      "Patterns",
      "Code",
      "Docs",
      "Governance"
     ]
    }
   },
   {
    "k": "guess",
    "h": "A great library sits unused. Why?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "It does not fit how teams work"
     },
     {
      "t": "B",
      "text": "Too few components"
     },
     {
      "t": "C",
      "text": "The colours are wrong"
     }
    ],
    "why": "A. Benefits only arrive with adoption and upkeep. Many failed systems were technically fine."
   },
   {
    "k": "idea",
    "h": "Governance has three common shapes",
    "p": "Pick by organisation size, culture and how many products you ship.",
    "v": {
     "type": "steps",
     "items": [
      "Centralised: one owner team",
      "Federated: contributors from teams",
      "Hybrid: core plus contributions"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Start with an interface inventory",
    "p": "Screenshot every button and heading style. Count how many differ.",
    "v": {
     "type": "steps",
     "items": [
      "Screenshot each style",
      "Count the variations",
      "Compare with what you need"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Inventory one product: count its distinct buttons, text styles and input styles."
   },
   {
    "k": "done",
    "takeaways": [
     "A design system is a product covering principles, components, code and governance.",
     "Its value comes from adoption and upkeep, not from the library alone.",
     "An interface inventory shows real duplication and makes your case."
    ]
   }
  ]
 },
 "44": {
  "mins": 3,
  "real": {
   "h": "A contact saved as \"Mum\"",
   "p": "Her number changes once, in one place. Every call and chat that uses the name keeps working.",
   "also": "Notice that you tap a name, not digits. A token works like that.",
   "v": {
    "type": "steps",
    "items": [
     "Name: Mum",
     "Points to a number",
     "Change number once",
     "Every use updates"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What if the brand blue changes?",
    "p": "A raw colour in 400 places means 400 edits. You will miss some.",
    "gain": [
     "Explain what a design token is",
     "Layer primitive, semantic and component tokens",
     "Name tokens by role"
    ]
   },
   {
    "k": "idea",
    "h": "A token names a decision",
    "p": "A name like color.action.primary records why the value exists. Change it once, everywhere updates.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Raw value",
      "items": [
       "#1A73E8",
       "Repeated everywhere"
      ]
     },
     "b": {
      "l": "Token",
      "items": [
       "color.action.primary",
       "Defined once"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Three layers of tokens",
    "p": "Raw values, then roles, then components. Indirection gives you power.",
    "v": {
     "type": "steps",
     "items": [
      "Primitive: blue-500",
      "Semantic: color.action.primary",
      "Component: button.background"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which token name will survive a rebrand?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "color.red"
     },
     {
      "t": "B",
      "text": "color.text.danger"
     }
    ],
    "why": "B. It names a role. If danger turns orange, only the value changes, not the name."
   },
   {
    "k": "idea",
    "h": "Remap tokens for dark mode",
    "p": "Do not rewrite components. Point semantic tokens at different primitives.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Light",
      "items": [
       "surface: white",
       "text: gray-900"
      ]
     },
     "b": {
      "l": "Dark",
      "items": [
       "surface: gray-900",
       "text: gray-50"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Tokens help, but not magic",
    "p": "A bad palette stays bad. Create a token only for shared or changing decisions.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Shared decision",
       "w": 100
      },
      {
       "t": "Likely to change",
       "w": 70
      },
      {
       "t": "One-off edge case",
       "w": 25
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "List the colours on one screen. Sort them into primitives and roles, then test a dark remap."
   },
   {
    "k": "done",
    "takeaways": [
     "Tokens are named design values that record intent and change in one place.",
     "Use primitive, semantic and component layers, named by role.",
     "Keep design and code tokens in sync from one source of truth."
    ]
   }
  ]
 },
 "45": {
  "mins": 3,
  "real": {
   "h": "A lift call button",
   "p": "On most lifts, it looks one way idle and another once pressed. Every state is designed, not left to chance.",
   "also": "Notice how a washing machine shows running and finished.",
   "v": {
    "type": "steps",
    "items": [
     "Idle",
     "Pressed",
     "Lit, waiting",
     "Lift arrives"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does the button look broken?",
    "p": "Nobody designed it when focused, loading or disabled.",
    "gain": [
     "Name the parts of a component",
     "List every state in a matrix",
     "Choose properties, not endless variants"
    ]
   },
   {
    "k": "idea",
    "h": "A component is a contract",
    "p": "It promises how it looks and behaves in every situation it meets.",
    "v": {
     "type": "chips",
     "items": [
      "Anatomy",
      "States",
      "Variants",
      "Behaviour",
      "Usage guidance"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Anatomy names the parts",
    "p": "A text input has a label, container, helper text and error message. Mark each as required or optional.",
    "v": {
     "type": "steps",
     "items": [
      "Label",
      "Input container",
      "Helper text",
      "Error message"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which state is easiest to forget?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Default"
     },
     {
      "t": "B",
      "text": "Focus and error together"
     },
     {
      "t": "C",
      "text": "Hover"
     }
    ],
    "why": "B. Combined states are rarely designed. A matrix of every state exposes the missing ones."
   },
   {
    "k": "idea",
    "h": "Walk through a state matrix",
    "p": "List every state for every component. You will find ones you missed.",
    "v": {
     "type": "chips",
     "items": [
      "Default",
      "Hover",
      "Focus",
      "Pressed",
      "Disabled",
      "Loading",
      "Error",
      "Read-only"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Properties beat endless variant lists",
    "p": "Keep emphasis and size separate. Combinations stay manageable.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "One variant per combination",
       "Dozens of options"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Separate properties",
       "Few, strong options"
      ]
     }
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick a toggle or input. Draw its anatomy, list its states and find two you missed."
   },
   {
    "k": "done",
    "takeaways": [
     "A component is a contract: anatomy, states, variants, behaviour and guidance.",
     "Use a state matrix to find undesigned and combined states.",
     "Prefer orthogonal properties and composition to long variant lists."
    ]
   }
  ]
 }
});
