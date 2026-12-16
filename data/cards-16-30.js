// Card lessons, Days 16 to 30. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "16": {
  "mins": 3,
  "real": {
   "h": "Undo send in Gmail",
   "p": "Send an email and a bar offers Undo for a few seconds. No pop-up asks \"Are you sure?\".",
   "also": "Next time you delete a message, look for an Undo bar.",
   "v": {
    "type": "steps",
    "items": [
     "You send",
     "Undo bar appears",
     "One tap takes it back"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why did you tap Delete by mistake?",
    "p": "Everyone does it. Good screens make the slip hard and the fix easy.",
    "gain": [
     "Tell a slip from a mistake",
     "Prevent errors before they happen",
     "Write error messages that help"
    ]
   },
   {
    "k": "idea",
    "h": "Slips and mistakes need different fixes",
    "p": "A slip is the wrong tap. A mistake is a wrong plan.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Slip",
       "v": "Wrong action"
      },
      {
       "k": "Mistake",
       "v": "Wrong plan"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Prevent the error first",
    "p": "Space out risky buttons, pick safe defaults and show a preview.",
    "v": {
     "type": "chips",
     "items": [
      "Constraints",
      "Defaults",
      "Previews",
      "Distance",
      "Undo"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which protects you better after Delete?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "A pop-up that asks \"Are you sure?\""
     },
     {
      "t": "B",
      "text": "A warning icon next to the button"
     },
     {
      "t": "C",
      "text": "An Undo bar that stays for a few seconds"
     }
    ],
    "why": "C. People click through pop-ups out of habit. Undo lets them recover even when they did not notice."
   },
   {
    "k": "idea",
    "h": "A good error message has three jobs",
    "p": "Say what happened, how to fix it, and show it beside the problem.",
    "v": {
     "type": "steps",
     "items": [
      "What happened",
      "How to fix it",
      "Show it next to the field"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Never throw away what they typed",
    "p": "An error should not wipe the form. Keep every field filled in.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Clear the whole form",
       "Blame the user"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Keep their input",
       "Mark the one fix"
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
    "p": "Pick one delete or cancel button. Sketch an undo for it and rewrite its warning."
   },
   {
    "k": "done",
    "takeaways": [
     "Slips are execution errors; mistakes are planning errors.",
     "Prevent first, and prefer undo over confirmation pop-ups.",
     "Say what happened and how to fix it, and keep the input."
    ]
   }
  ]
 },
 "17": {
  "mins": 3,
  "real": {
   "h": "A lift button that lights up",
   "p": "You press it and it glows at once. That glow tells you the lift heard you.",
   "also": "Now picture a lift button with no light. You would press it again.",
   "v": {
    "type": "steps",
    "items": [
     "You press",
     "Button lights",
     "Lift is on its way"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Did that tap work, or not?",
    "p": "When nothing seems to happen, people tap again. Good screens answer fast.",
    "gain": [
     "Show what the system is doing",
     "Choose the right wait indicator",
     "Make waits feel shorter"
    ]
   },
   {
    "k": "idea",
    "h": "Always tell people what is happening",
    "p": "Visibility of system status is Nielsen's first heuristic. Silence feels like breakage.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Tap registered",
       "w": 100
      },
      {
       "t": "Work in progress",
       "w": 70
      },
      {
       "t": "Done or failed",
       "w": 40
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Three time limits guide your feedback",
    "p": "Each limit calls for a different kind of response.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "About",
       "v": "0.1 s"
      },
      {
       "k": "About",
       "v": "1 s"
      },
      {
       "k": "About",
       "v": "10 s"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "A task takes about 15 seconds. What fits?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "A progress bar that shows how far along it is"
     },
     {
      "t": "B",
      "text": "No indicator, to keep the screen clean"
     },
     {
      "t": "C",
      "text": "A spinner that never changes"
     }
    ],
    "why": "A. Long waits need determinate progress so people can see movement and decide whether to wait."
   },
   {
    "k": "idea",
    "h": "Spinners for short waits, bars for long",
    "p": "Use a spinner when the wait is short and unknown. Use a bar when it is long.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Spinner",
      "items": [
       "Short wait",
       "Length unknown"
      ]
     },
     "b": {
      "l": "Progress bar",
      "items": [
       "Long wait",
       "Shows how far"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Make waiting feel faster",
    "p": "Skeleton screens and instant updates improve how fast it feels. Always show failures.",
    "v": {
     "type": "chips",
     "items": [
      "Skeleton screen",
      "Instant update",
      "Visible states",
      "Show failures"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Slow your browser to 3G. Run one flow and note each moment you felt unsure."
   },
   {
    "k": "done",
    "takeaways": [
     "Always tell people what is happening, within about a second.",
     "Use spinners for short waits and progress bars for long ones.",
     "Show states for every control, and show failures too."
    ]
   }
  ]
 },
 "18": {
  "mins": 3,
  "real": {
   "h": "Car pedals",
   "p": "In most cars the brake and accelerator sit in the same order. You switch cars without relearning.",
   "also": "Light switches and plug sockets work the same way in a country.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Same pedals everywhere",
      "w": 100
     },
     {
      "t": "Skills carry over",
      "w": 70
     },
     {
      "t": "Little to relearn",
      "w": 40
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do new apps feel familiar?",
    "p": "You have used others like them. People expect yours to work the same way.",
    "gain": [
     "Use conventions to lower learning cost",
     "Keep words and styles consistent",
     "Judge when breaking a rule pays off"
    ]
   },
   {
    "k": "idea",
    "h": "People bring habits from other products",
    "p": "This is Jakob's Law: users prefer yours to work like the ones they know.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "What they know",
       "w": 100
      },
      {
       "t": "What yours does",
       "w": 70
      },
      {
       "t": "Gap to learn",
       "w": 30
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Consistency has four layers",
    "p": "Check each layer. Gaps in any one of them cause confusion.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Internal",
       "v": "Your product"
      },
      {
       "k": "External",
       "v": "Other products"
      },
      {
       "k": "Functional",
       "v": "Same action"
      },
      {
       "k": "Linguistic",
       "v": "Same words"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Same action, three labels. What do you do?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Vary the labels to keep it fresh"
     },
     {
      "t": "B",
      "text": "Let each team choose its own"
     },
     {
      "t": "C",
      "text": "Pick one label and use it everywhere"
     }
    ],
    "why": "C. One word for one thing. Varied labels make people wonder whether they mean different actions."
   },
   {
    "k": "idea",
    "h": "Follow the platform, brand the look",
    "p": "Let the platform decide behaviour. Use your brand for colour, type and tone.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Brand decides",
      "items": [
       "Odd back gestures",
       "Unusual controls"
      ]
     },
     "b": {
      "l": "Platform decides",
      "items": [
       "Familiar behaviour",
       "Brand in the visuals"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Break a rule only for a clear gain",
    "p": "If you do, signal the difference and test that people still manage.",
    "v": {
     "type": "steps",
     "items": [
      "Name the benefit",
      "Signal the change",
      "Test with people"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick one concept in a product. List every label used for it, then choose one."
   },
   {
    "k": "done",
    "takeaways": [
     "Conventions lower learning cost because people already know them.",
     "Keep consistent inside your product and with the platform.",
     "Break a convention only for a clear benefit, and signal it."
    ]
   }
  ]
 },
 "19": {
  "mins": 3,
  "real": {
   "h": "The next episode that starts itself",
   "p": "On many streaming apps the next episode begins unless you act. Doing nothing is the easy choice.",
   "also": "Notice which options are already ticked next time you sign up.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Do nothing",
     "items": [
      "Next episode plays",
      "Takes no effort"
     ]
    },
    "b": {
     "l": "Opt out",
     "items": [
      "Find the controls",
      "Takes effort"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you keep the pre-ticked box?",
    "p": "Most people do. Predictable shortcuts in thinking shape what you click.",
    "gain": [
     "Name common biases in user choices",
     "Spot biases inside your own team",
     "Nudge in ways people would accept"
    ]
   },
   {
    "k": "idea",
    "h": "Biases are predictable mental shortcuts",
    "p": "Kahneman and Tversky studied them. They affect everyone, including you.",
    "v": {
     "type": "chips",
     "items": [
      "Anchoring",
      "Defaults",
      "Loss aversion",
      "Social proof",
      "Peak-end rule"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Defaults and anchors steer choices",
    "p": "People keep the pre-selected option and lean on the first number they see.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Default effect",
       "v": "Keep it",
       "on": 1
      },
      {
       "k": "Anchoring",
       "v": "First number"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which nudge passes the fairness test?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Pre-selecting the plan most people need, with a clear reason"
     },
     {
      "t": "B",
      "text": "Pre-ticking a paid upgrade on checkout"
     },
     {
      "t": "C",
      "text": "Hiding the cheaper plan"
     }
    ],
    "why": "A. Users would still approve if you explained it out loud. The other two work against them."
   },
   {
    "k": "idea",
    "h": "Your team has biases too",
    "p": "You know your product too well to see it as a new user does.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Team bias",
      "items": [
       "Seek only agreeing evidence",
       "Assume users think like us"
      ]
     },
     "b": {
      "l": "Counter it",
      "items": [
       "Test with real users",
       "Look for disproof"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Treat bias findings as tendencies",
    "p": "They are not laws. Verify them with your own testing.",
    "v": {
     "type": "steps",
     "items": [
      "Spot the bias",
      "Design the nudge",
      "Test it"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Take a signup or checkout screen. List three biases, then rewrite one fairly."
   },
   {
    "k": "done",
    "takeaways": [
     "Biases are predictable shortcuts that shape choices.",
     "Defaults, anchoring, loss aversion and social proof strongly steer people.",
     "Nudge only if users would approve once fully informed."
    ]
   }
  ]
 },
 "20": {
  "mins": 3,
  "real": {
   "h": "A one-way turnstile",
   "p": "It lets you in with a push and will not let you back out. Some sign-up flows work like that.",
   "also": "Count the steps to join a service, then the steps to leave.",
   "v": {
    "type": "pair",
    "a": {
     "l": "Join",
     "bars": [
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
      },
      {
       "h": 25
      }
     ]
    },
    "b": {
     "l": "Leave",
     "bars": [
      {
       "h": 90,
       "on": 1
      },
      {
       "h": 80
      },
      {
       "h": 70
      },
      {
       "h": 60
      },
      {
       "h": 50
      }
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why was cancelling so hard?",
    "p": "Joining took one tap. Leaving took five screens. That gap is not an accident.",
    "gain": [
     "Spot the common dark patterns",
     "Tell persuasion from manipulation",
     "Push back on a shady request"
    ]
   },
   {
    "k": "idea",
    "h": "Dark patterns work against the user",
    "p": "Harry Brignull coined the term for designs that steer people against their own interests.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Business wins",
       "w": 100
      },
      {
       "t": "User loses",
       "w": 55
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Five tricks to learn to spot",
    "p": "Learn the names so you can see them at once.",
    "v": {
     "type": "chips",
     "items": [
      "Roach motel",
      "Confirmshaming",
      "Hidden costs",
      "Forced continuity",
      "Fake urgency"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which decline button is confirmshaming?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "No thanks"
     },
     {
      "t": "B",
      "text": "No, I don't want to save money"
     },
     {
      "t": "C",
      "text": "Maybe later"
     }
    ],
    "why": "B. It guilt-trips you for saying no. A plain \"No thanks\" treats both choices with equal respect."
   },
   {
    "k": "idea",
    "h": "Four tests separate persuasion from trickery",
    "p": "Ask each question about the design you are shipping.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Test 1",
       "v": "Symmetry"
      },
      {
       "k": "Test 2",
       "v": "Transparency"
      },
      {
       "k": "Test 3",
       "v": "Accuracy"
      },
      {
       "k": "Test 4",
       "v": "Benefit"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Teams drift into it through metrics",
    "p": "Chasing one short-term number leads there. Add guardrail metrics and offer an honest option.",
    "v": {
     "type": "steps",
     "items": [
      "Name the harm",
      "Add a guardrail metric",
      "Propose an honest option"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Count the steps to join and to cancel one subscription. Sketch a fair cancel flow."
   },
   {
    "k": "done",
    "takeaways": [
     "Dark patterns steer people against their own interests.",
     "Symmetry, transparency, accuracy and benefit separate persuasion from manipulation.",
     "Use guardrail metrics and offer an honest alternative when pushed."
    ]
   }
  ]
 },
 "21": {
  "mins": 3,
  "real": {
   "h": "A home inspector's checklist",
   "p": "An inspector walks through a house with a list and notes every fault. Experts, a list, a written report.",
   "also": "A heuristic review works the same way, with usability principles as the list.",
   "v": {
    "type": "steps",
    "items": [
     "Walk through",
     "Check against the list",
     "Write each fault down"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Can experts find problems without users?",
    "p": "Yes, many of them. You inspect the design against known principles.",
    "gain": [
     "Run an expert review step by step",
     "Write findings others can act on",
     "Rate how serious each problem is"
    ]
   },
   {
    "k": "idea",
    "h": "Experts inspect against recognised principles",
    "p": "Nielsen and Molich developed the method. You judge each screen against a list.",
    "v": {
     "type": "steps",
     "items": [
      "Pick a flow",
      "Review alone",
      "Merge the findings",
      "Rate severity"
     ]
    }
   },
   {
    "k": "idea",
    "h": "More evaluators find more problems",
    "p": "One person misses a lot. Three to five working alone find far more.",
    "v": {
     "type": "stat",
     "big": "3 to 5",
     "label": "Independent evaluators, per Nielsen"
    }
   },
   {
    "k": "guess",
    "h": "Which finding is the most useful?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Card field, no error text, users stall. Add a hint."
     },
     {
      "t": "B",
      "text": "The checkout is confusing."
     },
     {
      "t": "C",
      "text": "I do not like the colours."
     }
    ],
    "why": "A. It names the place, the effect and a fix. A vague finding gives the team nothing to act on."
   },
   {
    "k": "idea",
    "h": "A strong finding has five parts",
    "p": "Write each one down so your team can act on it.",
    "v": {
     "type": "chips",
     "items": [
      "Location",
      "Heuristic",
      "Consequence",
      "Severity",
      "Fix"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Rate severity from 0 to 4",
    "p": "Weigh how often it happens, how bad it is and whether it keeps happening.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "4 Catastrophe",
       "w": 100
      },
      {
       "t": "3 Major",
       "w": 75
      },
      {
       "t": "2 Minor",
       "w": 50
      },
      {
       "t": "1 Cosmetic",
       "w": 28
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
    "p": "Review one flow alone. Log eight findings with place, rule, effect, severity and fix."
   },
   {
    "k": "done",
    "takeaways": [
     "Heuristic evaluation is an expert inspection against recognised principles.",
     "Three to five independent evaluators find far more than one.",
     "It complements testing and cannot replace watching real users."
    ]
   }
  ]
 },
 "22": {
  "mins": 3,
  "real": {
   "h": "Planning a trip",
   "p": "You choose where you are going first, then how to get there. Research works the same way.",
   "also": "Picking the train before the destination would waste the whole journey.",
   "v": {
    "type": "steps",
    "items": [
     "Pick the destination",
     "Choose the route",
     "Then pack"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why run a study nobody uses?",
    "p": "Teams often pick a method first. Then the answer helps no decision.",
    "gain": [
     "Start from the decision to make",
     "Write sharp research questions",
     "Match a method to your question"
    ]
   },
   {
    "k": "idea",
    "h": "Start with the decision",
    "p": "Ask what the team will do differently once it has the answer.",
    "v": {
     "type": "steps",
     "items": [
      "Decision",
      "Question",
      "Method",
      "Share"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Good questions are specific and open",
    "p": "Leave room for surprise, and keep your solution out of them.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Weak",
      "items": [
       "Will people like our app?",
       "Does the new menu work?"
      ]
     },
     "b": {
      "l": "Strong",
      "items": [
       "How do people plan weekly meals?",
       "Where do they get stuck?"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "No design yet. Which study fits?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Generative: explore the problem first"
     },
     {
      "t": "B",
      "text": "Evaluative: test a design"
     }
    ],
    "why": "A. With no design to test yet, you explore people and their problems first. Testing comes later."
   },
   {
    "k": "idea",
    "h": "Two kinds of research, two jobs",
    "p": "Explore problems before you design. Test solutions after.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Generative",
       "v": "Explore"
      },
      {
       "k": "Evaluative",
       "v": "Test"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "A short plan prevents wasted studies",
    "p": "Write the scope, who you will recruit and how you will share results.",
    "v": {
     "type": "chips",
     "items": [
      "Decision",
      "Questions",
      "Method",
      "Participants",
      "Scope",
      "Sharing"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write a one-page plan: decision, two questions, a method and a three-point screener."
   },
   {
    "k": "done",
    "takeaways": [
     "Start with the decision the research will inform.",
     "Good questions are specific, open and free of your solution.",
     "Explore problems with generative research; test solutions with evaluative."
    ]
   }
  ]
 },
 "23": {
  "mins": 3,
  "real": {
   "h": "Gym resolutions each January",
   "p": "Many people say they will go every week. What they did last month is a better guide.",
   "also": "Ask a friend what they did last weekend, not what they will do.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Asks about future",
     "items": [
      "Would you use it?",
      "Would you go weekly?"
     ]
    },
    "b": {
     "l": "Asks about past",
     "items": [
      "When did you last go?",
      "What happened then?"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do people say one thing, do another?",
    "p": "Ask about your idea and they will say yes. Ask about their life instead.",
    "gain": [
     "Ask about real past events",
     "Write open, non-leading questions",
     "Use silence to get richer answers"
    ]
   },
   {
    "k": "idea",
    "h": "Ask about the past, not the future",
    "p": "Specific past events beat guesses about what people would do.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Would you use this?",
       "Do you like it?"
      ]
     },
     "b": {
      "l": "Ask",
      "items": [
       "Tell me about last time.",
       "What happened next?"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Interviews explain why, not how many",
    "p": "They show reasons and context. They cannot tell you how common something is.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Good for",
       "v": "Why and how",
       "on": 1
      },
      {
       "k": "Not for",
       "v": "How many"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which question is better?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Don't you find booking a hassle?"
     },
     {
      "t": "B",
      "text": "Tell me about the last time you booked."
     },
     {
      "t": "C",
      "text": "Would you pay for a faster booking app?"
     }
    ],
    "why": "B. It is open and about a real event. A and C lead the answer or ask for a guess about the future."
   },
   {
    "k": "idea",
    "h": "Follow up with probes",
    "p": "Short prompts draw out detail, such as \"Tell me more\" or \"What happened next?\".",
    "v": {
     "type": "steps",
     "items": [
      "Ask open",
      "Listen",
      "Probe",
      "Wait"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Silence gets the richest answers",
    "p": "Count to five before you speak. People fill the gap with the good part.",
    "v": {
     "type": "stat",
     "big": "5 sec",
     "label": "Wait before you fill a pause"
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Interview a friend for 15 minutes on a daily task. Count your interruptions."
   },
   {
    "k": "done",
    "takeaways": [
     "Ask about specific past events, not hypotheticals about your idea.",
     "Use open, non-leading questions and probe with follow-ups.",
     "Listen, leave silences, and get consent for recording and data."
    ]
   }
  ]
 },
 "24": {
  "mins": 3,
  "real": {
   "h": "Restaurant feedback cards",
   "p": "A tick-box card tells you how many guests rated the food good. It cannot tell you why.",
   "also": "Notice who fills them in. Often only the very happy or very annoyed.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Survey tells",
      "v": "How many",
      "on": 1
     },
     {
      "k": "Survey misses",
      "v": "Why"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Can eight questions mislead you?",
    "p": "Yes. Wording can quietly push every answer the same way.",
    "gain": [
     "Know what a survey can answer",
     "Write fair, single-idea questions",
     "Spot who your sample leaves out"
    ]
   },
   {
    "k": "idea",
    "h": "Surveys count; they do not explain",
    "p": "They measure how common something is. They miss why and what people actually do.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Survey",
       "v": "How many",
       "on": 1
      },
      {
       "k": "Interview",
       "v": "Why"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Explore first, then count",
    "p": "Interview people to learn what matters. Then survey to see how common it is.",
    "v": {
     "type": "steps",
     "items": [
      "Interview",
      "Find themes",
      "Survey",
      "Compare"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which question is the fairest?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "How easy and fast was checkout?"
     },
     {
      "t": "B",
      "text": "Didn't you love our new checkout?"
     },
     {
      "t": "C",
      "text": "How easy was checkout? Very hard to very easy"
     }
    ],
    "why": "C. It asks one thing, stays neutral and labels the scale. A mixes two ideas; C pushes you to agree."
   },
   {
    "k": "idea",
    "h": "Good questions ask one thing, fairly",
    "p": "Use plain words, neutral wording and balanced options.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Fast and easy?",
       "Loaded wording"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "One idea per question",
       "Balanced options"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Your sample may be lopsided",
    "p": "People choose to reply, and many never do. That skews what you learn.",
    "v": {
     "type": "chips",
     "items": [
      "Self-selection",
      "Non-response",
      "Acquiescence",
      "Scale labels"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write eight questions and fix any double-barrelled ones. Pilot with two people."
   },
   {
    "k": "done",
    "takeaways": [
     "Surveys measure prevalence and attitudes, not reasons or behaviour.",
     "Ask one neutral idea at a time with balanced, labelled options.",
     "Self-selection and non-response limit what a sample can tell you."
    ]
   }
  ]
 },
 "25": {
  "mins": 3,
  "real": {
   "h": "A door that needs a push",
   "p": "Watch people pull a door that must be pushed. You see the problem in seconds.",
   "also": "Nobody had to tell you it was confusing. You watched it happen.",
   "v": {
    "type": "steps",
    "items": [
     "Watch someone try",
     "See them pull",
     "Spot the fix"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why watch people use your design?",
    "p": "What they say and what they do can differ. Watching shows the gap.",
    "gain": [
     "Plan tasks that feel real",
     "Run a session without helping",
     "Report problems with evidence"
    ]
   },
   {
    "k": "idea",
    "h": "Observe real users doing real tasks",
    "p": "Give them a goal, not instructions. Then watch what they try.",
    "v": {
     "type": "steps",
     "items": [
      "Give a scenario",
      "Watch",
      "Note problems",
      "Fix and retest"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Small rounds beat one big study",
    "p": "About five users per round uncover most major problems. Fix, then test again.",
    "v": {
     "type": "stat",
     "big": "5",
     "label": "Users per round finds most major problems"
    }
   },
   {
    "k": "guess",
    "h": "A participant is stuck. What do you do?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Point to the right button"
     },
     {
      "t": "B",
      "text": "Explain how the design works"
     },
     {
      "t": "C",
      "text": "Stay neutral and ask what they are thinking"
     }
    ],
    "why": "C. Helping hides the problem. A neutral prompt keeps their thoughts coming and the problem visible."
   },
   {
    "k": "idea",
    "h": "Ask them to think aloud",
    "p": "Say what you are looking at, doing and expecting. It shows their reasoning.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Silent clicking",
       "Leading hints"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Think aloud",
       "Neutral facilitator"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Two kinds of test, two goals",
    "p": "Formative tests find problems. Summative tests measure and need more people.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Formative",
       "v": "Find problems",
       "on": 1
      },
      {
       "k": "Summative",
       "v": "Measure"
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
    "p": "Write three task scenarios. Test two people with think-aloud and list the top three problems."
   },
   {
    "k": "done",
    "takeaways": [
     "Usability testing observes representative users doing realistic tasks.",
     "Run small rounds of about five users, fix, and test again.",
     "Stay neutral, use think-aloud, and report problems with evidence and severity."
    ]
   }
  ]
 },
 "26": {
  "mins": 3,
  "real": {
   "h": "A bus stop timetable",
   "p": "At the stop you want one thing: when is the next bus. The board answers that and little else.",
   "also": "Your age and job matter less than that moment at the stop.",
   "v": {
    "type": "steps",
    "items": [
     "When I am at the stop",
     "I want the next bus time",
     "So I can decide to wait"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Does your user really have a dog?",
    "p": "A made-up profile feels real. Without evidence, it only hides the truth.",
    "gain": [
     "Build a persona from evidence",
     "Write a job statement",
     "Choose between personas and jobs"
    ]
   },
   {
    "k": "idea",
    "h": "Personas summarise real user groups",
    "p": "Alan Cooper popularised them. Each profile comes from research, not imagination.",
    "v": {
     "type": "chips",
     "items": [
      "Goals",
      "Behaviours",
      "Pain points",
      "Context",
      "Quotes"
     ]
    }
   },
   {
    "k": "idea",
    "h": "No evidence, no persona",
    "p": "A persona without research is a stereotype with a face.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Invented traits",
       "Stock photo and a name"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Patterns from interviews",
       "Assumptions marked"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which is a proper job statement?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "I want a train timetable with filters."
     },
     {
      "t": "B",
      "text": "When late, I want the next train, so I arrive on time."
     },
     {
      "t": "C",
      "text": "Commuter Chris, 34, likes coffee."
     }
    ],
    "why": "B. It gives a situation, a motivation and an outcome. A is a feature; C is a profile with no situation."
   },
   {
    "k": "idea",
    "h": "Jobs focus on progress, not people",
    "p": "Write them as: When, I want, so I can.",
    "v": {
     "type": "steps",
     "items": [
      "When (situation)",
      "I want (motivation)",
      "So I can (outcome)"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Use each for a different question",
    "p": "Personas show who and how it should feel. Jobs show what to build and why.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Persona",
       "v": "Who"
      },
      {
       "k": "Job",
       "v": "What and why",
       "on": 1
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
    "p": "From five user comments, write two job statements and list what you still must verify."
   },
   {
    "k": "done",
    "takeaways": [
     "Personas are research-based profiles; without evidence they are stereotypes.",
     "Jobs To Be Done follow When, I want, so I can.",
     "Use personas for who, and jobs for what to build."
    ]
   }
  ]
 },
 "27": {
  "mins": 3,
  "real": {
   "h": "A trip through an airport",
   "p": "Check-in, security, the gate, boarding. Each step has its own feeling.",
   "also": "Where did your last trip feel worst? That is your lowest point.",
   "v": {
    "type": "steps",
    "items": [
     "Check-in",
     "Security queue",
     "Gate",
     "Boarding"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Where does the experience actually break?",
    "p": "Single screens look fine. The trouble hides between steps and across channels.",
    "gain": [
     "Map one person's experience over time",
     "Pick the layers that matter",
     "Turn a map into action"
    ]
   },
   {
    "k": "idea",
    "h": "A journey map follows one person over time",
    "p": "It shows steps, touchpoints, thoughts and feelings in their own words.",
    "v": {
     "type": "steps",
     "items": [
      "Actor",
      "Phases",
      "Actions",
      "Feelings",
      "Opportunities"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Three maps, three scopes",
    "p": "They differ in how wide they look and how much backstage they show.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Journey map",
       "v": "One actor"
      },
      {
       "k": "Experience map",
       "v": "Wider"
      },
      {
       "k": "Blueprint",
       "v": "Backstage"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "What should a journey map rest on?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Research evidence, or a label saying hypothesis"
     },
     {
      "t": "B",
      "text": "The team's best guess"
     },
     {
      "t": "C",
      "text": "A brainstorm in a workshop"
     }
    ],
    "why": "A. Evidence keeps it honest. If you have none, call it a hypothesis and plan to check it."
   },
   {
    "k": "idea",
    "h": "You do not need every layer",
    "p": "Pick the few that serve your goal. Too many layers bury the story.",
    "v": {
     "type": "chips",
     "items": [
      "Actions",
      "Thoughts",
      "Emotions",
      "Touchpoints",
      "Pain points",
      "Opportunities"
     ]
    }
   },
   {
    "k": "idea",
    "h": "A map is a tool, not a poster",
    "p": "Find the lowest point and agree the next action. Then use it.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Poster",
      "bars": [
       {
        "h": 50
       },
       {
        "h": 50
       },
       {
        "h": 50
       },
       {
        "h": 50
       },
       {
        "h": 50
       }
      ]
     },
     "b": {
      "l": "Tool",
      "bars": [
       {
        "h": 70
       },
       {
        "h": 55
       },
       {
        "h": 15,
        "on": 1
       },
       {
        "h": 45
       },
       {
        "h": 80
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
    "p": "Interview one person about a recent experience. Map six to eight steps and mark the lowest point."
   },
   {
    "k": "done",
    "takeaways": [
     "A journey map shows one person's experience over time, in their terms.",
     "Ground it in research evidence, or label it a hypothesis.",
     "Use it for alignment and action, not as a poster."
    ]
   }
  ]
 },
 "28": {
  "mins": 3,
  "real": {
   "h": "Sorting a pile of laundry",
   "p": "You do not decide the piles first. You group things that belong together and name each pile after.",
   "also": "Affinity diagramming sorts sticky notes the same way.",
   "v": {
    "type": "steps",
    "items": [
     "Spread it all out",
     "Group what belongs",
     "Name each pile"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What do you do with 200 sticky notes?",
    "p": "Raw notes pile up fast. Synthesis turns them into something a team can act on.",
    "gain": [
     "Cluster notes into patterns",
     "Name clusters with meaning",
     "Write an insight and a question"
    ]
   },
   {
    "k": "idea",
    "h": "Data becomes patterns, then insights",
    "p": "An insight explains why people act as they do and hints at what to do.",
    "v": {
     "type": "steps",
     "items": [
      "Observations",
      "Patterns",
      "Insights",
      "Ideas"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Cluster notes from the bottom up",
    "p": "Group by natural fit, not by headings you set in advance. Do it as a team.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Decide topics first",
       "One person sorts"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Sort in silence",
       "Let groups emerge"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which is the best cluster name?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Payments"
     },
     {
      "t": "B",
      "text": "People worry they will be charged twice"
     },
     {
      "t": "C",
      "text": "Misc"
     }
    ],
    "why": "B. A full sentence states the meaning. A topic label like \"Payments\" says nothing about what people think."
   },
   {
    "k": "idea",
    "h": "An insight links need, reason, implication",
    "p": "A How Might We question then turns it into an open invitation for ideas.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Need",
       "w": 100
      },
      {
       "t": "Reason",
       "w": 70
      },
      {
       "t": "Implication",
       "w": 45
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Keep facts apart from your opinions",
    "p": "Write observations as facts. Trace every insight back to the data.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Observation",
       "v": "What happened",
       "on": 1
      },
      {
       "k": "Interpretation",
       "v": "What it means"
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
    "p": "Write 20 notes, cluster them silently and name each with a sentence. Add one insight."
   },
   {
    "k": "done",
    "takeaways": [
     "Observations become patterns, and patterns become insights that imply action.",
     "Cluster bottom-up, and name clusters with meaning, not topics.",
     "Separate observation from interpretation, and trace insights to data."
    ]
   }
  ]
 },
 "29": {
  "mins": 3,
  "real": {
   "h": "A supermarket",
   "p": "Aisles group food, signs name each aisle and staff answer questions. You find milk without a map.",
   "also": "Next time, notice which sign led you to the shelf.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Aisles",
      "v": "Organise"
     },
     {
      "k": "Signs",
      "v": "Label"
     },
     {
      "k": "Floor plan",
      "v": "Navigate"
     },
     {
      "k": "Staff",
      "v": "Search"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why can't you find what you need?",
    "p": "The content exists but the structure hides it. That is a design problem.",
    "gain": [
     "Name the four parts of IA",
     "Label by how users think",
     "Balance breadth against depth"
    ]
   },
   {
    "k": "idea",
    "h": "IA is how content is organised and labelled",
    "p": "It is more than a menu. It decides whether people can find things.",
    "v": {
     "type": "steps",
     "items": [
      "Inventory content",
      "Research users",
      "Test structure",
      "Keep governing"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Four systems work together",
    "p": "If one is weak, the others have to carry it.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Organisation",
       "v": "Group"
      },
      {
       "k": "Labelling",
       "v": "Name"
      },
      {
       "k": "Navigation",
       "v": "Move"
      },
      {
       "k": "Search",
       "v": "Look up"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which menu label do users understand?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Our Solutions"
     },
     {
      "t": "B",
      "text": "Synergy hub"
     },
     {
      "t": "C",
      "text": "Pricing and plans"
     }
    ],
    "why": "C. It uses the words visitors already use. A and B reflect how the company sees itself, and give weak information scent."
   },
   {
    "k": "idea",
    "h": "Labels should follow the user's words",
    "p": "Information scent is how well a link predicts what is behind it.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Internal jargon",
       "Org chart groups"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Users' own words",
       "Tasks, not teams"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Wide and shallow usually beats deep",
    "p": "Each extra click adds cost. A well-grouped list stays easy to scan.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Moderate breadth",
       "w": 100
      },
      {
       "t": "Deep levels",
       "w": 45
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
    "p": "List ten visitor tasks on one site. Try each and count clicks and wrong turns."
   },
   {
    "k": "done",
    "takeaways": [
     "IA organises, structures and labels content so people can find it.",
     "Organisation, labelling, navigation and search work together.",
     "Match structure and labels to users' words, and prefer breadth to depth."
    ]
   }
  ]
 },
 "30": {
  "mins": 3,
  "real": {
   "h": "A shopping mall directory",
   "p": "A map with a \"You are here\" dot answers where you are, where you can go and the way.",
   "also": "Look for the same job in a breadcrumb trail on a website.",
   "v": {
    "type": "steps",
    "items": [
     "Where am I?",
     "Where can I go?",
     "How do I get back?"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Where am I, and how do I leave?",
    "p": "Lost users give up. Navigation answers three questions on every screen.",
    "gain": [
     "Choose a pattern for your app",
     "Show where the user is",
     "Test navigation with a friend"
    ]
   },
   {
    "k": "idea",
    "h": "Navigation answers three questions",
    "p": "If a screen does not answer them, people feel lost.",
    "v": {
     "type": "steps",
     "items": [
      "Where am I?",
      "Where can I go?",
      "How do I get back?"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Three layers of navigation",
    "p": "Global is everywhere. Local is within a section. Supplementary is extra shortcuts.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Global",
       "v": "Everywhere"
      },
      {
       "k": "Local",
       "v": "In section"
      },
      {
       "k": "Extra",
       "v": "Shortcuts"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which is usually easiest to use?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Everything hidden behind a menu icon"
     },
     {
      "t": "B",
      "text": "Visible tabs along the bottom"
     }
    ],
    "why": "B. Visible navigation shows what exists and where you are. Hidden menus ask people to open them first."
   },
   {
    "k": "idea",
    "h": "Match the pattern to the context",
    "p": "Each pattern fits a different size and shape of product.",
    "v": {
     "type": "chips",
     "items": [
      "Top bar",
      "Sidebar",
      "Bottom tabs",
      "Breadcrumbs",
      "Tabs",
      "Search"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Four habits make navigation clear",
    "p": "Show location, label plainly, stay consistent and limit choices.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "No current marker",
       "Changing labels"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Highlight where you are",
       "Few clear choices"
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
    "p": "Map an app you use as global, local and extra. Ask a friend to find three things."
   },
   {
    "k": "done",
    "takeaways": [
     "Navigation answers: where am I, where can I go, how do I return.",
     "Visible navigation is usually easier than hidden navigation.",
     "Show location, use clear labels, stay consistent, and limit choices."
    ]
   }
  ]
 }
});
