// Card lessons, Days 76 to 90. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "76": {
  "mins": 3,
  "real": {
   "h": "A newspaper has a last page",
   "p": "You finish it and put it down. An endless feed never gives you that moment.",
   "also": "Next time a feed never ends, ask who chose that.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Endless feed",
     "items": [
      "No stopping point",
      "You decide to quit"
     ]
    },
    "b": {
     "l": "Newspaper",
     "items": [
      "Clear last page",
      "It tells you: done"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What does your screen really cost?",
    "p": "Every page uses power, and every feature shapes someone's habits.",
    "gain": [
     "Spot the data weight of a screen",
     "Name common dark patterns",
     "Ask if users would approve"
    ]
   },
   {
    "k": "idea",
    "h": "Energy use has three sources",
    "p": "Servers, networks and the device all draw power. You control how much data moves.",
    "v": {
     "type": "chips",
     "items": [
      "Servers",
      "Networks",
      "Devices",
      "Images",
      "Video",
      "Fonts"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Lighter by default",
    "p": "Make video opt-in and give feeds a clear stopping point.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Heavy",
      "items": [
       "Autoplay video",
       "Endless scroll",
       "Many fonts"
      ]
     },
     "b": {
      "l": "Light",
      "items": [
       "Video on request",
       "Clear end of feed",
       "Few fonts"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which news app change is humane?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Autoplay the next article"
     },
     {
      "t": "B",
      "text": "Send a push every hour"
     },
     {
      "t": "C",
      "text": "Show \"You are caught up\""
     }
    ],
    "why": "C. A clear end gives control back, and it also saves data. Autoplay and hourly pushes capture time."
   },
   {
    "k": "idea",
    "h": "Dark patterns push you into choices",
    "p": "Harry Brignull coined the term in 2010 for tricks like hidden unsubscribe links.",
    "v": {
     "type": "chips",
     "items": [
      "Hidden exit",
      "Pre-ticked box",
      "Fake urgency",
      "Confirmshaming",
      "Forced renewal"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Count the people who never log in",
    "p": "Indirect stakeholders are affected without ever using your product.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Direct",
       "v": "Users",
       "on": 1
      },
      {
       "k": "Indirect",
       "v": "Neighbours"
      },
      {
       "k": "Indirect",
       "v": "In a photo"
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
    "p": "Open one screen's network panel. Note its weight, list three removals, flag one hard-to-justify feature."
   },
   {
    "k": "done",
    "takeaways": [
     "Servers, networks and devices use energy; you control data weight.",
     "Dark patterns steer people toward choices they would not make.",
     "Ask: would users approve if they fully understood this feature?"
    ]
   }
  ]
 },
 "77": {
  "mins": 3,
  "real": {
   "h": "Tap to pay",
   "p": "Holding your card to a reader is often quicker than typing a PIN. Less effort.",
   "also": "Notice what you do without thinking each day.",
   "v": {
    "type": "steps",
    "items": [
     "Hold card near reader",
     "Beep",
     "Paid"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do users set goals and stall?",
    "p": "People say they want to save, then never deposit.",
    "gain": [
     "Diagnose why a behaviour is not happening",
     "Fix ability and prompt first",
     "Check a nudge serves the user"
    ]
   },
   {
    "k": "idea",
    "h": "Behaviour needs three things at once",
    "p": "BJ Fogg's model: motivation, ability and a prompt must meet. Miss one and nothing happens.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Motivation",
       "v": "Want"
      },
      {
       "k": "Ability",
       "v": "Easy"
      },
      {
       "k": "Prompt",
       "v": "Cue now"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Make it easier before persuading",
    "p": "You control ability and prompts far more than motivation.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Weak fix",
      "items": [
       "Badges and points",
       "Motivational quotes"
      ]
     },
     "b": {
      "l": "Strong fix",
      "items": [
       "Fewer taps",
       "Cue right after payday"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Keen users, few deposits. First fix?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Add a badge for goal setting"
     },
     {
      "t": "B",
      "text": "Send daily quotes"
     },
     {
      "t": "C",
      "text": "Add round-ups and a one-tap deposit"
     }
    ],
    "why": "C. Motivation is fine. Five taps and no cue are the barriers, so cut effort and add a timely prompt."
   },
   {
    "k": "idea",
    "h": "Defaults are the strongest nudge",
    "p": "A 2003 study found organ donation consent far higher where people opted out.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Opt in",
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
      "l": "Opt out",
      "bars": [
       {
        "h": 90,
        "on": 1
       },
       {
        "h": 90,
        "on": 1
       },
       {
        "h": 90,
        "on": 1
       },
       {
        "h": 90,
        "on": 1
       },
       {
        "h": 90,
        "on": 1
       }
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Ask if the person would approve",
    "p": "A reminder for a goal they set is fine. A guilt streak they cannot switch off is not.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Serves their goal",
       "w": 100
      },
      {
       "t": "Serves the business",
       "w": 55
      },
      {
       "t": "Works against them",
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
    "p": "Pick one behaviour. Rate motivation, ability and prompt low or high. Sketch a fix for the weakest."
   },
   {
    "k": "done",
    "takeaways": [
     "Behaviour needs motivation, ability and a prompt at the same moment.",
     "Cut effort and fix timing before adding persuasion.",
     "Choose defaults that serve the person, not only the business."
    ]
   }
  ]
 },
 "78": {
  "mins": 3,
  "real": {
   "h": "Pinch to zoom on a phone",
   "p": "The map moves under your fingers and stops when you let go. You act on the thing itself.",
   "also": "Dragging a file to the bin works the same way.",
   "v": {
    "type": "steps",
    "items": [
     "Touch the map",
     "It follows you",
     "Let go, it stops"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do we design and test this way?",
    "p": "Your toolkit was built to fix gaps in earlier ideas.",
    "gain": [
     "Name three HCI paradigms",
     "Match a question to a method",
     "Know why older ideas still matter"
    ]
   },
   {
    "k": "idea",
    "h": "Visions came before products",
    "p": "Vannevar Bush imagined linked documents in 1945. Engelbart showed a mouse and windows live in 1968.",
    "v": {
     "type": "steps",
     "items": [
      "1945 Memex idea",
      "1963 Sketchpad",
      "1968 Engelbart demo",
      "1984 Macintosh"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Three paradigms ask three questions",
    "p": "Each wave moved the focus from the person to the group to meaning.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "First",
       "v": "Processor"
      },
      {
       "k": "Second",
       "v": "Work"
      },
      {
       "k": "Third",
       "v": "Meaning"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Nurses struggle with a handover tool. Which method?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Time button clicks in a lab"
     },
     {
      "t": "B",
      "text": "Watch real practice, then co-design"
     },
     {
      "t": "C",
      "text": "Cultural probes only"
     }
    ],
    "why": "B. Suchman showed people improvise in context. Real coordination is best seen at work, not in a lab."
   },
   {
    "k": "idea",
    "h": "Plans do not run people",
    "p": "Lucy Suchman watched people use a photocopier. Plans were one resource, not a script.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Old view",
      "items": [
       "Plan, then execute"
      ]
     },
     "b": {
      "l": "Suchman",
      "items": [
       "Improvise in context",
       "Plans are one resource"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "New paradigms add, not replace",
    "p": "A checkout still needs efficiency thinking. A meditation app needs meaning.",
    "v": {
     "type": "chips",
     "items": [
      "Checkout",
      "Hospital handover",
      "Meditation app",
      "Efficiency",
      "Practice",
      "Meaning"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "List three recent design questions. Name each one's paradigm. Did your method match?"
   },
   {
    "k": "done",
    "takeaways": [
     "Bush, Sutherland and Engelbart gave the visions; PARC and Apple made products.",
     "Three paradigms: user as processor, situated work, culture and meaning.",
     "Pick the method that fits the question's paradigm."
    ]
   }
  ]
 },
 "79": {
  "mins": 3,
  "real": {
   "h": "Sorting laundry",
   "p": "Each sock is a code. Piles of whites and darks are themes. You build the piles yourself.",
   "also": "A theme says something. 'Socks' is only a topic.",
   "v": {
    "type": "steps",
    "items": [
     "Look at each item",
     "Label it",
     "Make piles",
     "Name each pile"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "How can ten interviews be trusted?",
    "p": "Qualitative work earns trust through process, not sample size.",
    "gain": [
     "Turn notes into themes that claim something",
     "Hunt for evidence that contradicts you",
     "Show how you reached a finding"
    ]
   },
   {
    "k": "idea",
    "h": "Four questions test your work",
    "p": "Lincoln and Guba's criteria ask if findings are believable, transferable, traceable and grounded.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Credibility",
       "v": "Believable"
      },
      {
       "k": "Transfer",
       "v": "Applies?"
      },
      {
       "k": "Dependability",
       "v": "Auditable"
      },
      {
       "k": "Confirmability",
       "v": "In the data"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Thematic analysis has six phases",
    "p": "Braun and Clarke's phases loop back. You often return to earlier steps.",
    "v": {
     "type": "steps",
     "items": [
      "Read the data",
      "Code segments",
      "Search themes",
      "Review themes",
      "Name and report"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which is a theme, not a topic?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "People quit setup when asked for missing info"
     },
     {
      "t": "B",
      "text": "Onboarding"
     },
     {
      "t": "C",
      "text": "Pricing page"
     }
    ],
    "why": "A. A theme makes a claim about a pattern. The others only name an area."
   },
   {
    "k": "idea",
    "h": "Look for the case that breaks it",
    "p": "Three freelancers liked invoicing software. That sharpened the theme: re-entering client details drives abandonment.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Weak theme",
      "items": [
       "Freelancers hate invoicing tools"
      ]
     },
     "b": {
      "l": "Sharper theme",
      "items": [
       "Re-entering known details drives quitting",
       "Tested against 3 contrary cases"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Twelve interviews is a guide, not a law",
    "p": "One 2006 study found most themes within twelve in a similar group. Your case may differ.",
    "v": {
     "type": "stat",
     "big": "12",
     "label": "Interviews where most themes appeared, in one similar sample"
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write five codes from old notes. Draft two claim themes. Find one contradicting piece of evidence for each."
   },
   {
    "k": "done",
    "takeaways": [
     "Rigour means a transparent, traceable process, not a big sample.",
     "A theme makes a claim; a topic only names an area.",
     "Seek contrary evidence and keep an audit trail of decisions."
    ]
   }
  ]
 },
 "80": {
  "mins": 3,
  "real": {
   "h": "A weather forecast",
   "p": "'70 percent chance of rain' gives a number and its uncertainty. Good reports do the same.",
   "also": "Opinion polls state a margin of error for the same reason.",
   "v": {
    "type": "stat",
    "big": "70%",
    "label": "Chance of rain: a number with doubt built in"
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Is 8 out of 10 good news?",
    "p": "Small samples make numbers wobble. Statistics tells you how much.",
    "gain": [
     "Report a range, not one number",
     "Read a p-value correctly",
     "Judge if a difference matters"
    ]
   },
   {
    "k": "idea",
    "h": "Report a range, not a point",
    "p": "With 8 of 10 completing, the true rate could be roughly 50 to 95 percent.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "80%",
       "label": "Observed, 8 of 10"
      },
      {
       "big": "50-95%",
       "label": "Plausible true rate"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Task times are skewed",
    "p": "A few slow people drag the mean up. Use the median or geometric mean.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Risky",
      "items": [
       "Mean of skewed times"
      ]
     },
     "b": {
      "l": "Safer",
      "items": [
       "Median",
       "Geometric mean"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "p = 0.18 on a 9-second gain. Conclusion?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "No difference at all"
     },
     {
      "t": "B",
      "text": "Inconclusive, but promising"
     },
     {
      "t": "C",
      "text": "B is worse"
     }
    ],
    "why": "B. With 20 per group the test had low power. A non-significant result is not proof of no effect."
   },
   {
    "k": "idea",
    "h": "A p-value is not 'chance it works'",
    "p": "It is the chance of data this extreme if there were truly no difference.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Data if no difference",
       "w": 100
      },
      {
       "t": "Design is better?",
       "w": 40
      },
      {
       "t": "Result is a fluke?",
       "w": 40
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Significant is not the same as big",
    "p": "A huge test can flag a 0.1 percent lift. Ask if it matters and what it costs.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Sig.",
       "v": "Real?"
      },
      {
       "k": "Size",
       "v": "How big?",
       "on": 1
      },
      {
       "k": "Power",
       "v": "Enough?"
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
    "p": "Take one metric you reported. Note the sample size and a plausible range. Rewrite the sentence with that doubt."
   },
   {
    "k": "done",
    "takeaways": [
     "Report an interval; a wide one means the study cannot decide yet.",
     "A p-value is about data under no difference, not about your design.",
     "Check effect size and power, and fix your main metric first."
    ]
   }
  ]
 },
 "81": {
  "mins": 3,
  "real": {
   "h": "A medicine trial",
   "p": "One group gets the medicine, another a dummy pill, assigned by chance. Only one thing differs.",
   "also": "That is the same logic as an A/B test.",
   "v": {
    "type": "pair",
    "a": {
     "l": "Medicine",
     "bars": [
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      }
     ]
    },
    "b": {
     "l": "Dummy pill",
     "bars": [
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      },
      {
       "h": 70
      }
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Did your new button really work?",
    "p": "Conversion rose, but it could be the weather, a campaign or new visitors.",
    "gain": [
     "Isolate one cause",
     "Pick between or within subjects",
     "Spot threats to a result"
    ]
   },
   {
    "k": "idea",
    "h": "Change one thing, measure one thing",
    "p": "State a prediction that could be wrong, before you collect data.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "You change",
       "v": "Layout"
      },
      {
       "k": "You measure",
       "v": "Time, errors"
      },
      {
       "k": "Confound",
       "v": "Anything else",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Randomise who sees what",
    "p": "Random assignment balances the confounds you thought of and those you missed.",
    "v": {
     "type": "steps",
     "items": [
      "Recruit people",
      "Assign by chance",
      "Same tasks",
      "Compare results"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Everyone tries both designs. Which order?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Everyone sees A first"
     },
     {
      "t": "B",
      "text": "Let them pick the order"
     },
     {
      "t": "C",
      "text": "Vary the order across people"
     }
    ],
    "why": "C. Counterbalancing cancels practice and fatigue. A fixed order or self-selection biases the result."
   },
   {
    "k": "idea",
    "h": "Validity asks four different questions",
    "p": "Each kind checks a different way your result could mislead you.",
    "v": {
     "type": "chips",
     "items": [
      "Internal",
      "External",
      "Construct",
      "Statistical",
      "Order effects",
      "Bias"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Do not peek and stop early",
    "p": "Stopping an A/B test when it first looks significant inflates false positives.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Stop at first win",
       "Ignore a skewed split"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Fix sample size first",
       "Check the split"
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
    "p": "Take a past test. Name the variable you changed, what you measured, how you assigned, and the biggest threat."
   },
   {
    "k": "done",
    "takeaways": [
     "Experiments isolate cause by changing one thing and randomising the rest.",
     "Counterbalance order in within-subjects tests.",
     "Check validity, and never stop an A/B test early on a win."
    ]
   }
  ]
 },
 "82": {
  "mins": 3,
  "real": {
   "h": "Reading a food label",
   "p": "The front of the pack makes claims. The ingredient list shows what is actually inside.",
   "also": "A paper's abstract is the front; its method is the ingredients.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Front of pack",
     "items": [
      "The claim"
     ]
    },
    "b": {
     "l": "Ingredients",
     "items": [
      "What is inside",
      "Check this first"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Who really said 'users do not read'?",
    "p": "Slogans lose conditions. The original paper tells you what was tested.",
    "gain": [
     "Read a paper in three passes",
     "Check sample, measure and baseline",
     "Treat one study as a lead"
    ]
   },
   {
    "k": "idea",
    "h": "Read in three passes",
    "p": "S. Keshav's method: scan first, then read with care, then rebuild the work.",
    "v": {
     "type": "steps",
     "items": [
      "Scan in 10 minutes",
      "Read with care",
      "Rebuild and question"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Start with method and results",
    "p": "The discussion is the authors' view. Form your own first.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Method",
       "w": 100
      },
      {
       "t": "Results",
       "w": 80
      },
      {
       "t": "Discussion",
       "w": 45
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "A 'faster' menu, 16 students. React?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Test it on your own users"
     },
     {
      "t": "B",
      "text": "Adopt it now"
     },
     {
      "t": "C",
      "text": "Ignore all HCI papers"
     }
    ],
    "why": "A. Small samples and a weak baseline lower confidence but do not make it useless. It is a lead."
   },
   {
    "k": "idea",
    "h": "Ask six questions of every paper",
    "p": "Each question exposes a weak spot before you trust the claim.",
    "v": {
     "type": "chips",
     "items": [
      "Claim",
      "Sample",
      "Measure",
      "Baseline",
      "Effect size",
      "Limits"
     ]
    }
   },
   {
    "k": "idea",
    "h": "One study is a lead, not a verdict",
    "p": "Several well-known findings proved weaker when others repeated them.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Preprint",
      "items": [
       "Not peer reviewed",
       "Read with more doubt"
      ]
     },
     "b": {
      "l": "Replicated",
      "items": [
       "Others got it too",
       "Trust it more"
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
    "p": "Pick one abstract. Do a first pass. Write the claim, the sample, and one reason to doubt it."
   },
   {
    "k": "done",
    "takeaways": [
     "Read in passes, not from page one to the end.",
     "Read method and results before the authors' interpretation.",
     "Check sample, measures, baseline, effect size and replication."
    ]
   }
  ]
 },
 "83": {
  "mins": 3,
  "real": {
   "h": "A doctor's diagnosis",
   "p": "A headache could be sleep, screens or stress. Each framing leads to a different treatment.",
   "also": "Naming the problem is the first design move.",
   "v": {
    "type": "chips",
    "items": [
     "Headache",
     "Sleep",
     "Screens",
     "Stress"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What if there is no right answer?",
    "p": "Reducing loneliness has no finish line. Neither do many design briefs.",
    "gain": [
     "Spot a wicked problem",
     "Reframe a brief",
     "Reflect while you work"
    ]
   },
   {
    "k": "idea",
    "h": "Some problems have no stopping rule",
    "p": "Rittel and Webber, 1973: solutions are better or worse, never simply true or false.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Tame problem",
      "items": [
       "Clear goal",
       "Known finish"
      ]
     },
     "b": {
      "l": "Wicked problem",
      "items": [
       "No agreed definition",
       "You stop when time ends"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Framing decides what you solve",
    "p": "Low adoption of a portal could be training, usability or trust.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Frame 1",
       "v": "Training"
      },
      {
       "k": "Frame 2",
       "v": "Usability"
      },
      {
       "k": "Frame 3",
       "v": "Trust",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "A cycling safety app brief. First move?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Build a route planner"
     },
     {
      "t": "B",
      "text": "Pick a colour scheme"
     },
     {
      "t": "C",
      "text": "Ask who feels unsafe, where, and why"
     }
    ],
    "why": "C. The brief is a hypothesis. Asking reveals the real frame, such as junctions and confidence."
   },
   {
    "k": "idea",
    "h": "Talk back and forth with the situation",
    "p": "Donald Schön: make a move, see what it tells you, then adjust.",
    "v": {
     "type": "steps",
     "items": [
      "Make a move",
      "See what talks back",
      "Adjust",
      "Repeat"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Reflect twice",
    "p": "Think while doing, and look back afterwards. Skipping the second loses the lessons.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "In action",
       "v": "While doing"
      },
      {
       "k": "On action",
       "v": "Afterwards"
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
    "p": "Write your project's problem three ways. Note the first design move each suggests."
   },
   {
    "k": "done",
    "takeaways": [
     "Wicked problems have no definitive formulation and no stopping rule.",
     "Framing decides which problem you solve, so reframe on purpose.",
     "Reflect in action and on action; problem and solution evolve together."
    ]
   }
  ]
 },
 "84": {
  "mins": 3,
  "real": {
   "h": "'This call may be recorded'",
   "p": "You hear what happens before you go on. You can hang up. That is consent in miniature.",
   "also": "Good research consent tells people more, in plain words.",
   "v": {
    "type": "steps",
    "items": [
     "Told what happens",
     "You choose",
     "You can leave"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What do you owe a participant?",
    "p": "They give you time, honesty and trust. Ethics is how you repay it.",
    "gain": [
     "Write consent in plain words",
     "Protect data from day one",
     "Spot risky research moves"
    ]
   },
   {
    "k": "idea",
    "h": "Three principles anchor research ethics",
    "p": "The 1979 Belmont Report set them out, and they still guide practice.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Respect",
       "v": "Persons"
      },
      {
       "k": "Beneficence",
       "v": "Do no harm"
      },
      {
       "k": "Justice",
       "v": "Fair burden"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Good consent is plain and ongoing",
    "p": "Say what you record, who sees it, and that they can stop any time.",
    "v": {
     "type": "chips",
     "items": [
      "Plain words",
      "Specific",
      "Freely given",
      "Ongoing",
      "Right to stop"
     ]
    }
   },
   {
    "k": "guess",
    "h": "A participant gets upset about debt. What now?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Pause, remind them they can stop, offer support"
     },
     {
      "t": "B",
      "text": "Finish the script"
     },
     {
      "t": "C",
      "text": "End the session silently"
     }
    ],
    "why": "A. Respect for persons means attending to distress and honouring the right to stop."
   },
   {
    "k": "idea",
    "h": "Collect less, guard it well",
    "p": "Use participant codes, restrict access and set a deletion date.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Risky",
      "items": [
       "Full names on notes",
       "Keep forever"
      ]
     },
     "b": {
      "l": "Safer",
      "items": [
       "Participant codes",
       "Deletion date set"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Online experiments need ethics too",
    "p": "A 2014 feed experiment drew public criticism over consent and oversight.",
    "v": {
     "type": "steps",
     "items": [
      "Could it harm?",
      "Would people expect it?",
      "Who reviews it?"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Draft a consent script under 150 words. Cover recording, viewers, storage time and the right to stop."
   },
   {
    "k": "done",
    "takeaways": [
     "Belmont's principles: respect for persons, beneficence and justice.",
     "Consent is plain, specific, freely given and revisitable.",
     "Minimise data, anonymise it, and justify any deception with a debrief."
    ]
   }
  ]
 },
 "85": {
  "mins": 3,
  "real": {
   "h": "A newspaper front page",
   "p": "The headline and first lines tell you the story. Details follow for those who keep reading.",
   "also": "Your case study top should work the same way.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Headline",
      "w": 100
     },
     {
      "t": "First lines",
      "w": 70
     },
     {
      "t": "Details",
      "w": 40
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do recruiters skip your project?",
    "p": "A gallery of screens does not say what you decided.",
    "gain": [
     "Write a scannable case study top",
     "Show decisions and trade-offs",
     "Report outcomes honestly"
    ]
   },
   {
    "k": "idea",
    "h": "Write in two layers",
    "p": "Readers skim first. Put problem, role and outcome on top, depth below.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Summary: problem, role, result",
       "w": 100
      },
      {
       "t": "Key decisions",
       "w": 70
      },
      {
       "t": "Process detail",
       "w": 40
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Decisions are the core",
    "p": "Show options, evidence, your choice and what you gave up.",
    "v": {
     "type": "steps",
     "items": [
      "Options",
      "Evidence",
      "Choice",
      "What you gave up"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which opening is stronger?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "I redesigned a bank app. Here are screens."
     },
     {
      "t": "B",
      "text": "Sole designer, team of five: I cut setup drop-off over ten weeks."
     }
    ],
    "why": "B. It names the problem, your role and the timeframe. A names only the task."
   },
   {
    "k": "idea",
    "h": "Be honest about results",
    "p": "No metrics? Use test results, adoption or support changes. Never invent numbers.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Made-up growth",
       "Vague claims"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Real test results",
       "Say what you measured"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Two or three projects beat eight",
    "p": "Depth shows judgement. Pick projects that show different strengths.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "2-3",
       "label": "Strong projects"
      },
      {
       "big": "8",
       "label": "Mediocre ones: skip"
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
    "p": "Write an under-80-word summary of one project. List the three decisions that shaped it."
   },
   {
    "k": "done",
    "takeaways": [
     "A case study argues for your thinking; it is not a screen gallery.",
     "Lead with a skimmable summary, then decisions and trade-offs.",
     "State your role and results honestly; credit the team."
    ]
   }
  ]
 },
 "86": {
  "mins": 3,
  "real": {
   "h": "Supermarket shelves",
   "p": "Even gaps, aligned labels, one product type per section. Nothing is added; everything is ordered.",
   "also": "Notice the messy shelf nobody tidied.",
   "v": {
    "type": "chips",
    "items": [
     "Even gaps",
     "Aligned labels",
     "Grouped",
     "Consistent"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does this card feel off?",
    "p": "Uneven padding and crowded borders make a screen feel careless.",
    "gain": [
     "Pick spacing from a scale",
     "Build hierarchy by quieting things",
     "Check states, not just the ideal"
    ]
   },
   {
    "k": "idea",
    "h": "Choose spacing from a scale",
    "p": "Pick a base unit of 4 or 8 pixels. Do not eyeball gaps.",
    "v": {
     "type": "steps",
     "items": [
      "4",
      "8",
      "12",
      "16",
      "24"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Related things sit closer",
    "p": "Space between groups should be larger than space inside them.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Even gaps",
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
      "l": "Grouped",
      "bars": [
       {
        "h": 80,
        "on": 1
       },
       {
        "h": 80,
        "on": 1
       },
       {
        "h": 30
       },
       {
        "h": 80,
        "on": 1
       },
       {
        "h": 80,
        "on": 1
       }
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Border and shadow compete. First fix?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Add a second border"
     },
     {
      "t": "B",
      "text": "Remove one of them"
     },
     {
      "t": "C",
      "text": "Add a gradient"
     }
    ],
    "why": "B. Two separators compete. Removing one calms the card without adding anything."
   },
   {
    "k": "idea",
    "h": "Quiet the support text",
    "p": "Lighten secondary text instead of only enlarging headings.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Louder",
      "items": [
       "Bigger title",
       "Dark description"
      ]
     },
     "b": {
      "l": "Calmer",
      "items": [
       "Lighter description",
       "Fewer sizes"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Polish lives in the states",
    "p": "Design empty, error, loading and focus, not just the happy screen.",
    "v": {
     "type": "chips",
     "items": [
      "Empty",
      "Error",
      "Loading",
      "Focus",
      "Disabled",
      "Long names"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Polish one screen: structure, spacing, alignment, hierarchy, contrast, states. Note five changes."
   },
   {
    "k": "done",
    "takeaways": [
     "Use a spacing scale and keep related items closer than unrelated ones.",
     "Build hierarchy with size, weight, colour and space; quiet the rest.",
     "Check contrast, corner radii and every state, not only the ideal one."
    ]
   }
  ]
 },
 "87": {
  "mins": 3,
  "real": {
   "h": "A restaurant kitchen",
   "p": "In many kitchens everyone has a role, orders are called out, and a dish needs every station.",
   "also": "Notice how a busy kitchen talks.",
   "v": {
    "type": "steps",
    "items": [
     "Order called",
     "Stations cook",
     "Plate checked",
     "Served"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do mobile and web feel different?",
    "p": "Often the teams barely talk. The product mirrors the org.",
    "gain": [
     "Diagnose a team problem",
     "Run critique that helps",
     "Influence without a title"
    ]
   },
   {
    "k": "idea",
    "h": "Products mirror how teams talk",
    "p": "Conway's law, 1968: systems copy the communication structure of their makers.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Teams rarely talk",
      "items": [
       "Inconsistent product"
      ]
     },
     "b": {
      "l": "Teams talk often",
      "items": [
       "Consistent product"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Safe teams speak up",
    "p": "Amy Edmondson's psychological safety: people admit mistakes and ask questions.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Speak up",
       "w": 100
      },
      {
       "t": "Ask questions",
       "w": 75
      },
      {
       "t": "Admit mistakes",
       "w": 55
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which critique comment helps most?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "First-timers may miss the main action"
     },
     {
      "t": "B",
      "text": "I do not like it"
     },
     {
      "t": "C",
      "text": "Make it blue"
     }
    ],
    "why": "A. It ties the feedback to a goal and describes an effect. It leaves the fix to the owner."
   },
   {
    "k": "idea",
    "h": "Ask for the constraint, not a fight",
    "p": "An engineer needed a legal field. Collecting it later solved both needs.",
    "v": {
     "type": "steps",
     "items": [
      "Hear the objection",
      "Find the real need",
      "Explore options",
      "Write it down"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Influence without authority",
    "p": "Frame the decision, show evidence, write decisions down, build trust early.",
    "v": {
     "type": "chips",
     "items": [
      "Frame it",
      "Show evidence",
      "Write it down",
      "Build trust",
      "Name decision owners"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick a team friction. Call it structure, safety or decision rights. Propose one small experiment."
   },
   {
    "k": "done",
    "takeaways": [
     "Conway's law: products mirror the way their teams communicate.",
     "Psychological safety makes honest critique and learning possible.",
     "Clarify who decides, and bring engineers in from discovery."
    ]
   }
  ]
 },
 "88": {
  "mins": 3,
  "real": {
   "h": "A home inspection report",
   "p": "An inspector walks every room and lists problems, often by how urgent they are.",
   "also": "Good critique also notes what is sound.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Urgent",
      "w": 100
     },
     {
      "t": "Soon",
      "w": 65
     },
     {
      "t": "Cosmetic",
      "w": 30
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Can you explain why a product works?",
    "p": "Finding faults is easy. Useful critique says why and what next.",
    "gain": [
     "Turn opinions into evidence",
     "Tag claims by strength",
     "Rank findings by impact"
    ]
   },
   {
    "k": "idea",
    "h": "Four steps make a critique",
    "p": "Move from what is there to what you would do.",
    "v": {
     "type": "steps",
     "items": [
      "Observe",
      "Interpret",
      "Evaluate",
      "Recommend"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Tag each claim's strength",
    "p": "Say whether you saw it, can back it, or are guessing.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Observed",
       "v": "Seen it"
      },
      {
       "k": "Supported",
       "v": "Backed"
      },
      {
       "k": "Conjecture",
       "v": "Test it"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Fee appears on the last screen. Which heuristic?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Aesthetic design"
     },
     {
      "t": "B",
      "text": "Visibility of system status"
     },
     {
      "t": "C",
      "text": "Flexibility and efficiency"
     }
    ],
    "why": "B. Hidden costs surprise users and can feel deceptive. Tag it supported, then suggest testing an earlier fee display."
   },
   {
    "k": "idea",
    "h": "Rank by impact and effort",
    "p": "Forty issues is not a critique. Present the top three to five.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Forty issues",
      "bars": [
       {
        "h": 40
       },
       {
        "h": 40
       },
       {
        "h": 40
       },
       {
        "h": 40
       },
       {
        "h": 40
       }
      ]
     },
     "b": {
      "l": "Top few",
      "bars": [
       {
        "h": 92,
        "on": 1
       },
       {
        "h": 80,
        "on": 1
       },
       {
        "h": 60,
        "on": 1
       },
       {
        "h": 20
       },
       {
        "h": 15
       }
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Name the strengths too",
    "p": "Praise what works so it survives the redesign. Remember you rarely know the constraints.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Only faults",
       "Taste as fact"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Strengths and issues",
       "Evidence for each"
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
    "p": "Pick one flow. Write five findings with evidence tags and fixes. Rank the top two."
   },
   {
    "k": "done",
    "takeaways": [
     "Critique links observation, interpretation, evaluation and recommendation.",
     "Tag claims observed, supported or conjecture to stay credible.",
     "Rank by impact and effort; present a few well-evidenced recommendations."
    ]
   }
  ]
 },
 "89": {
  "mins": 3,
  "real": {
   "h": "Flashcards",
   "p": "Covering the answer and recalling it beats re-reading. It feels harder because it works.",
   "also": "Feeling fluent is not the same as remembering.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Re-reading",
     "items": [
      "Feels easy",
      "Fades fast"
     ]
    },
    "b": {
     "l": "Recalling",
     "items": [
      "Feels hard",
      "Lasts longer"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you forget what you read?",
    "p": "Memory fades quickly unless you design a system to keep it.",
    "gain": [
     "Practise recall, not re-reading",
     "Space your reviews",
     "Build a simple learning system"
    ]
   },
   {
    "k": "idea",
    "h": "Memory drops fast, then levels off",
    "p": "Ebbinghaus described this forgetting curve in 1885.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Day 1",
      "bars": [
       {
        "h": 95,
        "on": 1
       },
       {
        "h": 60
       },
       {
        "h": 40
       },
       {
        "h": 30
       },
       {
        "h": 25
       }
      ]
     },
     "b": {
      "l": "With review",
      "bars": [
       {
        "h": 95,
        "on": 1
       },
       {
        "h": 85,
        "on": 1
       },
       {
        "h": 75,
        "on": 1
       },
       {
        "h": 70,
        "on": 1
       },
       {
        "h": 65,
        "on": 1
       }
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Test yourself, then space it out",
    "p": "Retrieval and spaced practice beat re-reading and cramming.",
    "v": {
     "type": "steps",
     "items": [
      "Close the notes",
      "Write what you recall",
      "Check",
      "Repeat later"
     ]
    }
   },
   {
    "k": "guess",
    "h": "A designer rereads and highlights all week. Better?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Use more highlight colours"
     },
     {
      "t": "B",
      "text": "Read faster"
     },
     {
      "t": "C",
      "text": "Recall without notes, then review on a schedule"
     }
    ],
    "why": "C. Self-testing with spacing beats passive re-reading, even though it feels harder."
   },
   {
    "k": "idea",
    "h": "Practise just beyond your level",
    "p": "Ericsson's deliberate practice: a narrow target, feedback, then try again.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Narrow target",
       "w": 100
      },
      {
       "t": "Feedback",
       "w": 80
      },
      {
       "t": "Repeat",
       "w": 60
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Four parts make a system",
    "p": "Add a weekly review so the routine fits your real life.",
    "v": {
     "type": "steps",
     "items": [
      "Capture",
      "Process",
      "Practise",
      "Produce"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Sketch your system on one page: capture, process, practise, feedback, review."
   },
   {
    "k": "done",
    "takeaways": [
     "Retrieval and spacing improve memory more than re-reading or cramming.",
     "Desirable difficulties feel harder but strengthen lasting learning.",
     "Capture, process, practise and produce, with feedback and a weekly review."
    ]
   }
  ]
 },
 "90": {
  "mins": 3,
  "real": {
   "h": "A trail map",
   "p": "You have seen the whole map. Now pick one trail and walk it properly.",
   "also": "Depth only starts when you say no to other trails.",
   "v": {
    "type": "steps",
    "items": [
     "See the map",
     "Pick one trail",
     "Walk it"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "You finished 90 days. What next?",
    "p": "Breadth is done. Expertise now needs depth in one place.",
    "gain": [
     "Review with evidence, not memory",
     "Separate energy from skill",
     "Plan a focused deep dive"
    ]
   },
   {
    "k": "idea",
    "h": "Review with evidence",
    "p": "Memory favours dramatic days. Check notes, quizzes, behaviour and reflections.",
    "v": {
     "type": "chips",
     "items": [
      "Notes",
      "Quizzes",
      "Behaviour",
      "Reflections"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Energy is not competence",
    "p": "Score each track 1 to 5 on both. High energy, low skill is your growth frontier.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Energy high",
       "v": "Skill low",
       "on": 1
      },
      {
       "k": "Energy high",
       "v": "Skill high"
      },
      {
       "k": "Energy low",
       "v": "Skill high"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Long research notes, extra reading. What hints?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Switch to visual polish"
     },
     {
      "t": "B",
      "text": "Nothing can be inferred"
     },
     {
      "t": "C",
      "text": "Real interest in evidence and evaluation"
     }
    ],
    "why": "C. Voluntary reading and depth of notes are behaviour signals. They show what pulls you forward."
   },
   {
    "k": "idea",
    "h": "Find the thread under the tracks",
    "p": "Write one guiding question, like 'How do we know a design decision is right?'",
    "v": {
     "type": "compare",
     "a": {
      "l": "Too broad",
      "items": [
       "Learn all ten tracks"
      ]
     },
     "b": {
      "l": "Guiding question",
      "items": [
       "Narrow but rich",
       "Sustains 12 weeks"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Plan 12 weeks around one theme",
    "p": "Add sources, a project, feedback, a rhythm, an output and boundaries.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "12",
       "label": "Weeks, one or two themes"
      },
      {
       "big": "5-8",
       "label": "Core sources"
      }
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 40-minute try",
    "p": "Score your ten tracks on energy and skill. Write one guiding question and a one-page plan."
   },
   {
    "k": "done",
    "takeaways": [
     "Review with evidence from notes, quizzes, behaviour and reflections.",
     "Separate energy from competence, and look for the thread across tracks.",
     "Plan a twelve-week deep dive with a question, project and feedback."
    ]
   }
  ]
 }
});
