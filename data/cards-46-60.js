// Card lessons, Days 46 to 60. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "46": {
  "mins": 3,
  "real": {
   "h": "LEGO bricks are atoms",
   "p": "Bricks snap into walls, walls into rooms, rooms into a house. Small parts make big things.",
   "also": "Next time you build with bricks, notice the levels.",
   "v": {
    "type": "steps",
    "items": [
     "Brick",
     "Wall",
     "Room",
     "House"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why is your button blue in six places?",
    "p": "Screens built without a plan drift apart. Build from small parts instead.",
    "gain": [
     "Name the five levels of atomic design",
     "Change one part and update many",
     "Choose when to configure or compose"
    ]
   },
   {
    "k": "idea",
    "h": "Interfaces are parts inside bigger parts",
    "p": "Atoms become molecules, then organisms. Each level is easier to reason about.",
    "v": {
     "type": "steps",
     "items": [
      "Atom",
      "Molecule",
      "Organism",
      "Template",
      "Page"
     ]
    }
   },
   {
    "k": "idea",
    "h": "See the levels in a product tile",
    "p": "A rating is stars plus a count. The tile and grid build on it.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Atom",
       "v": "Star icon"
      },
      {
       "k": "Molecule",
       "v": "Rating",
       "on": 1
      },
      {
       "k": "Organism",
       "v": "Product tile"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which one is a molecule?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "A single button"
     },
     {
      "t": "B",
      "text": "A full site header"
     },
     {
      "t": "C",
      "text": "A label, input and hint line"
     }
    ],
    "why": "C. A molecule is a few atoms working as one unit, like a form field."
   },
   {
    "k": "idea",
    "h": "Change low, and it ripples up",
    "p": "Set the corner radius in the atoms. Every part above updates.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Fix per screen",
      "items": [
       "Edit every card",
       "Miss some",
       "Drift returns"
      ]
     },
     "b": {
      "l": "Fix at the atom",
      "items": [
       "Change once",
       "All parts follow",
       "Stays consistent"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Configure small, compose large",
    "p": "A card with ten options gets tangled. Give it slots instead.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Configure",
      "items": [
       "Props for everything",
       "Tangle of conditionals"
      ]
     },
     "b": {
      "l": "Compose",
      "items": [
       "Frame with slots",
       "Fill with existing parts"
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
    "p": "Pick one screen. List its atoms, molecules and organisms. Mark near-duplicates that should be one."
   },
   {
    "k": "done",
    "takeaways": [
     "Think in parts and wholes; the level names are a habit, not a rulebook.",
     "Change at the lowest sensible level and let it ripple up.",
     "Configure small parts, compose big ones, and test with real content."
    ]
   }
  ]
 },
 "47": {
  "mins": 3,
  "real": {
   "h": "A medicine leaflet",
   "p": "It says what the medicine is for and when not to take it. Good docs do both.",
   "also": "Next time you open a leaflet, find the \"do not use\" part.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Weak docs",
     "items": [
      "What it looks like",
      "Nothing on when not to use"
     ]
    },
    "b": {
     "l": "Good docs",
     "items": [
      "When to use it",
      "When not to, and what instead"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do teams ignore your design system?",
    "p": "A great library fails if nobody can find or trust it.",
    "gain": [
     "Write docs people can act on",
     "Pick a governance model that fits",
     "Treat adoption as a design problem"
    ]
   },
   {
    "k": "idea",
    "h": "Adoption is the real score",
    "p": "People route around a system they cannot find, trust or change.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Used in real screens",
       "w": 100
      },
      {
       "t": "Documented well",
       "w": 64
      },
      {
       "t": "Built",
       "w": 34
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Good docs answer in order",
    "p": "Answer the questions a busy person asks, in the order they ask them.",
    "v": {
     "type": "steps",
     "items": [
      "What and when to use",
      "What it looks like",
      "How to use it well",
      "How it behaves",
      "How to build it"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which doc opening helps most?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Use for the main action. One per page."
     },
     {
      "t": "B",
      "text": "Button: radius 8, height 40."
     }
    ],
    "why": "A. Guidance about decisions matters more than describing pixels."
   },
   {
    "k": "idea",
    "h": "Three ways to run a system",
    "p": "Many teams move through them as they grow.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Solitary",
       "v": "One team"
      },
      {
       "k": "Centralised",
       "v": "Core owns"
      },
      {
       "k": "Federated",
       "v": "Shared",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Make contributing easy and visible",
    "p": "A clear no with a reason beats a silent delay.",
    "v": {
     "type": "steps",
     "items": [
      "Propose need",
      "Check existing",
      "Review",
      "Build and document",
      "Release with changelog"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write the first paragraph of one component's docs. Say when to use it, when not, and what instead."
   },
   {
    "k": "done",
    "takeaways": [
     "Adoption is the real measure of a design system.",
     "Docs say when to use a part, not only how it looks.",
     "Make contribution predictable, and treat the system like a product."
    ]
   }
  ]
 },
 "48": {
  "mins": 3,
  "real": {
   "h": "Your phone's light and dark mode",
   "p": "Apps keep the same layout and only the colours change. Many phones can switch at night.",
   "also": "Check which of your apps look good in both.",
   "v": {
    "type": "pair",
    "a": {
     "l": "Light",
     "bars": [
      {
       "h": 90
      },
      {
       "h": 70
      },
      {
       "h": 50
      },
      {
       "h": 70
      },
      {
       "h": 90
      }
     ]
    },
    "b": {
     "l": "Dark",
     "bars": [
      {
       "h": 20,
       "on": 1
      },
      {
       "h": 30
      },
      {
       "h": 50
      },
      {
       "h": 30
      },
      {
       "h": 20
      }
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does dark mode look wrong?",
    "p": "Flipping colours rarely works. Text vanishes and bright colours glare.",
    "gain": [
     "Name tokens by role, not colour",
     "Avoid the dark mode traps",
     "Check contrast in every theme"
    ]
   },
   {
    "k": "idea",
    "h": "A theme is a mapping",
    "p": "Components use role names. The theme decides which colour each role gets.",
    "v": {
     "type": "steps",
     "items": [
      "Primitive: blue 600",
      "Role: action background",
      "Component uses the role"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which token name can be themed?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "blue-500"
     },
     {
      "t": "B",
      "text": "action-primary-background"
     }
    ],
    "why": "B. A role name can point at any colour. A colour name locks you to one theme."
   },
   {
    "k": "idea",
    "h": "Dark mode is not inversion",
    "p": "Four fixes make dark themes comfortable and readable.",
    "v": {
     "type": "chips",
     "items": [
      "Dark grey, not black",
      "Lighter = higher",
      "Softer colours",
      "Recheck contrast",
      "Fix logos"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Re-check contrast in each theme",
    "p": "Passing in light says nothing about dark. Test every pair.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "4.5:1",
       "label": "Normal text"
      },
      {
       "big": "3:1",
       "label": "Large text and UI parts"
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
    "p": "List one screen's colour roles. Fill in light and dark values. Test each text pair for 4.5:1."
   },
   {
    "k": "done",
    "takeaways": [
     "A theme maps role tokens to raw colour values.",
     "Name tokens by role so they can change per theme.",
     "Offer the choice and re-check contrast in each theme."
    ]
   }
  ]
 },
 "49": {
  "mins": 3,
  "real": {
   "h": "A builder's plans",
   "p": "A good plan lists materials, doors and wiring as well as the look. A pretty picture alone is not enough.",
   "also": "Imagine building a house from one nice drawing.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Picture only",
     "items": [
      "Front view",
      "Builder guesses the rest"
     ]
    },
    "b": {
     "l": "Full plans",
     "items": [
      "Sizes and materials",
      "Notes for every room"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does the build never match?",
    "p": "Throwing files over a wall leaves engineers guessing every missing state.",
    "gain": [
     "List what engineers really need",
     "Annotate what tools cannot show",
     "Run a focused design QA"
    ]
   },
   {
    "k": "idea",
    "h": "Handoff is a conversation",
    "p": "Work together from the start so the final handoff is small.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Baton pass",
      "items": [
       "Files at the end",
       "Surprises in build"
      ]
     },
     "b": {
      "l": "Continuous",
      "items": [
       "Engineers see early sketches",
       "Few surprises"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Show every state, not one",
    "p": "The happy path is one screen. Real products have many.",
    "v": {
     "type": "chips",
     "items": [
      "Default",
      "Hover",
      "Focus",
      "Loading",
      "Empty",
      "Error",
      "Long text"
     ]
    }
   },
   {
    "k": "guess",
    "h": "What should a spec use for spacing?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Pixel values"
     },
     {
      "t": "B",
      "text": "A screenshot"
     },
     {
      "t": "C",
      "text": "Token names"
     }
    ],
    "why": "C. Tokens let a change flow through the code. Raw values must be edited one by one."
   },
   {
    "k": "idea",
    "h": "Match design and code names",
    "p": "When both files say primary button, nobody guesses.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Name",
       "v": "Same"
      },
      {
       "k": "Variants",
       "v": "Same"
      },
      {
       "k": "Tokens",
       "v": "Same"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "QA behaviour, not single pixels",
    "p": "Check states, tokens, keyboard and responsive layout. File clear tickets.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Behaviour and access",
       "w": 100
      },
      {
       "t": "Tokens and spacing",
       "w": 64
      },
      {
       "t": "One-pixel gaps",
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
    "p": "Audit your last project against the eight needs. Pick one gap and add it to your template."
   },
   {
    "k": "done",
    "takeaways": [
     "Handoff works best as continuous collaboration.",
     "Engineers need states, behaviour, tokens, content rules and your reasons.",
     "Design QA should favour behaviour and accessibility over pixel trivia."
    ]
   }
  ]
 },
 "50": {
  "mins": 3,
  "real": {
   "h": "A pedestrian crossing",
   "p": "Many crossings give a light, a beep and a buzzing button. One message reaches several senses.",
   "also": "Next time you cross, count the ways it tells you.",
   "v": {
    "type": "chips",
    "items": [
     "Light",
     "Beep",
     "Buzz",
     "Raised studs"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Is your screen usable by everyone?",
    "p": "WCAG turns that question into checks you can pass or fail.",
    "gain": [
     "Name the four POUR principles",
     "Pick the right conformance level",
     "Spot failures in a mockup"
    ]
   },
   {
    "k": "idea",
    "h": "Four principles: POUR",
    "p": "Every WCAG success criterion sits under one of them.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "P",
       "v": "Perceivable"
      },
      {
       "k": "O",
       "v": "Operable"
      },
      {
       "k": "U",
       "v": "Understandable"
      },
      {
       "k": "R",
       "v": "Robust"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Three levels: A, AA, AAA",
    "p": "Most contracts and laws ask for level AA.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "AAA: highest",
       "w": 100
      },
      {
       "t": "AA: usual target",
       "w": 64,
       "on": 1
      },
      {
       "t": "A: minimum",
       "w": 34
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which one is an Operable fix?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Add captions to a video"
     },
     {
      "t": "B",
      "text": "Make every control work by keyboard"
     },
     {
      "t": "C",
      "text": "Declare the page language"
     }
    ],
    "why": "B. Keyboard use is about operating. Captions help perceiving, and page language helps understanding."
   },
   {
    "k": "idea",
    "h": "AA asks for real numbers",
    "p": "These contrast ratios are part of level AA.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "4.5:1",
       "label": "Normal text contrast"
      },
      {
       "big": "3:1",
       "label": "Large text and UI parts"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "WCAG is a floor, not a ceiling",
    "p": "You can pass every check and still be tiring to use.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Paper compliance",
      "items": [
       "Ticks every box",
       "Real tasks still hard"
      ]
     },
     "b": {
      "l": "Real access",
      "items": [
       "Pass the criteria",
       "Test real tasks too"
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
    "p": "Run one screen through POUR. List your three worst failures, each with a design fix."
   },
   {
    "k": "done",
    "takeaways": [
     "WCAG gives testable criteria, and is a floor, not a ceiling.",
     "POUR: Perceivable, Operable, Understandable, Robust.",
     "Level AA is the usual target, and designers decide much of it early."
    ]
   }
  ]
 },
 "51": {
  "mins": 3,
  "real": {
   "h": "A lift's button panel",
   "p": "Many panels pair each number with raised dots. Every button has a name you can feel.",
   "also": "A screen reader needs the same: a name for every control.",
   "v": {
    "type": "steps",
    "items": [
     "See it",
     "Feel the dots",
     "Know its name",
     "Press"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What does a screen reader hear?",
    "p": "It reads your page's structure, not its looks. Poor structure means a poor experience.",
    "gain": [
     "Explain role, name, state and value",
     "Prefer native HTML over ARIA",
     "Plan announcements for changing content"
    ]
   },
   {
    "k": "idea",
    "h": "Screen readers read a tree",
    "p": "The browser lists each element's role, name, state and value.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Role",
       "v": "Button"
      },
      {
       "k": "Name",
       "v": "Search"
      },
      {
       "k": "State",
       "v": "Expanded"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Native HTML gives it free",
    "p": "Real buttons, headings and labels bring roles and keyboard support.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Styled div",
      "items": [
       "No role",
       "Cannot be focused"
      ]
     },
     "b": {
      "l": "Real button",
      "items": [
       "Role built in",
       "Enter and Space work"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which button name works for an icon?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Search"
     },
     {
      "t": "B",
      "text": "icon-17"
     },
     {
      "t": "C",
      "text": "Click here"
     }
    ],
    "why": "A. An icon-only button needs a plain text name that says what it does."
   },
   {
    "k": "idea",
    "h": "ARIA adds words, not behaviour",
    "p": "First rule: if a native element does the job, use it.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Native HTML element",
       "w": 100
      },
      {
       "t": "ARIA when needed",
       "w": 55
      },
      {
       "t": "ARIA to patch a div",
       "w": 20
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Plan what happens on change",
    "p": "Saved messages, new results and errors need an announcement and a focus plan.",
    "v": {
     "type": "chips",
     "items": [
      "Announce",
      "Focus after modal",
      "Focus after delete",
      "Error summary"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Turn on VoiceOver or NVDA. Move through one page by headings only. Note every moment you are lost."
   },
   {
    "k": "done",
    "takeaways": [
     "Screen readers use role, name, state and value.",
     "Native HTML first; ARIA adds semantics but not behaviour.",
     "Name every control, and plan announcements and focus for changes."
    ]
   }
  ]
 },
 "52": {
  "mins": 3,
  "real": {
   "h": "A TV remote's arrow keys",
   "p": "Arrows move a highlight, OK selects and Back leaves. A keyboard user needs the same clear focus.",
   "also": "Notice how lost you feel if the highlight disappears.",
   "v": {
    "type": "steps",
    "items": [
     "Arrows move focus",
     "OK selects",
     "Back leaves"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Can you finish this without a mouse?",
    "p": "Many people use keyboards, switches or voice tools that act like one.",
    "gain": [
     "Know the basic keyboard keys",
     "Design a visible focus ring",
     "Plan where focus goes next"
    ]
   },
   {
    "k": "idea",
    "h": "Five keys do the work",
    "p": "Native elements follow these. Custom ones must copy them.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Tab",
       "v": "Move on"
      },
      {
       "k": "Enter",
       "v": "Activate"
      },
      {
       "k": "Arrows",
       "v": "Inside widgets"
      },
      {
       "k": "Esc",
       "v": "Close"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Keep focus visible",
    "p": "Removing the outline with no replacement is a very common failure.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "outline: none",
       "Focus hidden under bars"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "A branded 2px ring",
       "At least 3:1 contrast"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "A modal closes. Where should focus go?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Top of the page"
     },
     {
      "t": "B",
      "text": "Back to the button that opened it"
     },
     {
      "t": "C",
      "text": "Nowhere"
     }
    ],
    "why": "B. Returning focus to the opener keeps the user's place. Dropping to the top loses it."
   },
   {
    "k": "idea",
    "h": "Focus order follows reading order",
    "p": "Moving things with CSS can make Tab jump around.",
    "v": {
     "type": "steps",
     "items": [
      "Logo",
      "Navigation",
      "Search",
      "Main content",
      "Footer"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Skip the repeated menu",
    "p": "A skip link lets keyboard users jump past long navigation.",
    "v": {
     "type": "pair",
     "a": {
      "l": "No skip link",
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
      "l": "Skip link",
      "bars": [
       {
        "h": 92,
        "on": 1
       },
       {
        "h": 20
       },
       {
        "h": 20
       },
       {
        "h": 20
       },
       {
        "h": 20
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
    "p": "Unplug your mouse and finish one core task. Note where focus is invisible, out of order or stuck."
   },
   {
    "k": "done",
    "takeaways": [
     "Everything must work by keyboard, with no traps.",
     "Never remove the focus outline without a visible replacement.",
     "Plan focus for modals, menus, deletions and page changes."
    ]
   }
  ]
 },
 "53": {
  "mins": 3,
  "real": {
   "h": "Airport signs",
   "p": "Good ones use short words and clear arrows, repeated along the way. You rarely need to remember the route.",
   "also": "Notice how little a good sign asks you to recall.",
   "v": {
    "type": "steps",
    "items": [
     "Arrow",
     "Short word",
     "Repeat at each turn"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do some forms exhaust you?",
    "p": "Too many choices, timers and things to remember wear people down.",
    "gain": [
     "Spot cognitive barriers in a flow",
     "Apply five short design rules",
     "Cut load without cutting features"
    ]
   },
   {
    "k": "idea",
    "h": "Needs differ, so offer flexibility",
    "p": "Dyslexia, ADHD, autism, anxiety and ageing affect people in different ways.",
    "v": {
     "type": "chips",
     "items": [
      "Overload",
      "Memory",
      "Language",
      "Distraction",
      "Time",
      "Anxiety"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Five short rules travel far",
    "p": "They cover most of what the guidance asks.",
    "v": {
     "type": "steps",
     "items": [
      "Make the next step obvious",
      "Say it plainly, once",
      "Keep things where expected",
      "Let the screen hold memory",
      "Give time, control, a way back"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which cuts memory load most?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Ask for the code from step 1 again"
     },
     {
      "t": "B",
      "text": "Hide the summary"
     },
     {
      "t": "C",
      "text": "Show a summary before submit"
     }
    ],
    "why": "C. Show information where it is needed. Never rely on memory when the screen can hold it."
   },
   {
    "k": "idea",
    "h": "Give time and a way back",
    "p": "Warn before timeouts, save progress and offer undo.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Silent timeouts",
       "Puzzle-only login"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Warn and allow extra time",
       "Save progress, offer undo"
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
    "p": "Audit one flow. Count what users must remember and decide per screen. Redesign one screen to cut both."
   },
   {
    "k": "done",
    "takeaways": [
     "Cognitive needs vary, so reduce effort and offer flexibility.",
     "Plain words, clear next steps, and no reliance on memory.",
     "Research with people who have cognitive disabilities, with care."
    ]
   }
  ]
 },
 "54": {
  "mins": 3,
  "real": {
   "h": "The dropped kerb",
   "p": "Built for wheelchair users, it also helps prams, suitcases and bikes. Designing for edges helps the middle.",
   "also": "Captions work the same way.",
   "v": {
    "type": "chips",
    "items": [
     "Wheelchair",
     "Pram",
     "Suitcase",
     "Bike",
     "Trolley"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Who does your design leave out?",
    "p": "Most designs fit the people who made them. Mismatches create exclusion.",
    "gain": [
     "Tell accessibility from inclusive design",
     "Use the persona spectrum",
     "Design from the edges outward"
    ]
   },
   {
    "k": "idea",
    "h": "Three ideas, three jobs",
    "p": "Accessibility is the outcome. Universal design is a goal. Inclusive design is a method.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Accessibility",
       "v": "Outcome"
      },
      {
       "k": "Universal",
       "v": "Goal"
      },
      {
       "k": "Inclusive",
       "v": "Method",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Disability is a mismatch",
    "p": "Kat Holmes argues it arises between a person and their environment.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Person problem",
      "items": [
       "Fix the person",
       "Blame the user"
      ]
     },
     "b": {
      "l": "Mismatch",
      "items": [
       "Fix the design",
       "Every gap is an opening"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Limits are permanent, temporary or situational",
    "p": "One arm, an arm in a cast, a parent holding a baby.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Permanent",
       "v": "One arm"
      },
      {
       "k": "Temporary",
       "v": "Arm in cast"
      },
      {
       "k": "Situational",
       "v": "Holding baby"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which design serves all three?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "A one-handed way to do it"
     },
     {
      "t": "B",
      "text": "A faster two-handed gesture"
     },
     {
      "t": "C",
      "text": "A separate lite site"
     }
    ],
    "why": "A. One solution for one constraint often helps many people. A separate site is usually worse."
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick a task. Write permanent, temporary and situational versions of one limit. Sketch one change for all."
   },
   {
    "k": "done",
    "takeaways": [
     "Disability is a mismatch between people and environments.",
     "The persona spectrum shows limits can be permanent, temporary or situational.",
     "Involve people at the edges early, and pay them fairly."
    ]
   }
  ]
 },
 "55": {
  "mins": 3,
  "real": {
   "h": "The date 03/04/2025",
   "p": "It reads as March 4 in the United States and 3 April in much of the world.",
   "also": "Notice dates on tickets and receipts when you travel.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "United States",
      "v": "March 4",
      "on": 1
     },
     {
      "k": "Much of the world",
      "v": "3 April"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Does your layout survive German?",
    "p": "Translated words run longer, and some languages read right to left.",
    "gain": [
     "Leave room for longer text",
     "Mirror layouts for right to left",
     "Avoid hard-coded local assumptions"
    ]
   },
   {
    "k": "idea",
    "h": "Prepare once, adapt per locale",
    "p": "Internationalisation is the groundwork. Localisation adapts to one place.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "i18n",
       "v": "Groundwork"
      },
      {
       "k": "l10n",
       "v": "Per locale",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Allow 30 percent extra space",
    "p": "A common rule of thumb. Very short labels need even more.",
    "v": {
     "type": "pair",
     "a": {
      "l": "English",
      "bars": [
       {
        "h": 60
       },
       {
        "h": 60
       },
       {
        "h": 60
       },
       {
        "h": 60
       },
       {
        "h": 60
       }
      ]
     },
     "b": {
      "l": "Longer text",
      "bars": [
       {
        "h": 92,
        "on": 1
       },
       {
        "h": 80
       },
       {
        "h": 78
       },
       {
        "h": 80
       },
       {
        "h": 92
       }
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which button survives translation?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "A button that grows with its text"
     },
     {
      "t": "B",
      "text": "A fixed 80px button"
     }
    ],
    "why": "A. Flexible containers absorb longer words. Fixed widths truncate or overflow."
   },
   {
    "k": "idea",
    "h": "Right to left is more than a flip",
    "p": "Flow and back arrows mirror. Media controls and most logos do not.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Mirrors",
      "items": [
       "Layout and navigation",
       "Back arrows, progress"
      ]
     },
     "b": {
      "l": "Stays put",
      "items": [
       "Play controls",
       "Most logos and photos"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Whole sentences, not fragments",
    "p": "Glued strings break other languages' word order. Use placeholders.",
    "v": {
     "type": "chips",
     "items": [
      "Whole sentences",
      "Plural rules",
      "Context notes",
      "One full-name field",
      "No flags as languages"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Make every label on one screen 40 percent longer, then mirror it. List what breaks."
   },
   {
    "k": "done",
    "takeaways": [
     "Internationalisation prepares the product; localisation adapts it to a place.",
     "Test with longer text and right to left layouts early.",
     "Never hard-code dates, names, addresses or plurals."
    ]
   }
  ]
 },
 "56": {
  "mins": 3,
  "real": {
   "h": "An exit sign",
   "p": "One short word, in plain view, saying what to do. That is plain language.",
   "also": "Compare it with any sign full of long sentences.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Hard to read",
     "items": [
      "Long sentence",
      "Unusual words"
     ]
    },
    "b": {
     "l": "Plain",
     "items": [
      "One short word",
      "Clear action"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do people skip your instructions?",
    "p": "Long, vague text is a barrier, just like low contrast.",
    "gain": [
     "Lead with the point or action",
     "Write buttons and errors that help",
     "Test copy with real readers"
    ]
   },
   {
    "k": "idea",
    "h": "Know your reader first",
    "p": "Use the words your users use. If they say bill, write bill.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Internal words",
      "items": [
       "Invoice",
       "Utilise"
      ]
     },
     "b": {
      "l": "User words",
      "items": [
       "Bill",
       "Use"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Four habits do most of it",
    "p": "Lead with the point, keep sentences short, use active voice and common words.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Sentence",
       "v": "15 to 20 words"
      },
      {
       "k": "Voice",
       "v": "Active",
       "on": 1
      },
      {
       "k": "Words",
       "v": "Common"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which error message helps?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Enter a date as DD/MM/YYYY."
     },
     {
      "t": "B",
      "text": "Something went wrong."
     }
    ],
    "why": "A. It says what to fix and how. The first gives the person nothing to act on."
   },
   {
    "k": "idea",
    "h": "Buttons start with a verb",
    "p": "Say what will happen. Save changes beats Submit.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Vague",
      "items": [
       "Submit",
       "OK",
       "Click here"
      ]
     },
     "b": {
      "l": "Specific",
      "items": [
       "Save changes",
       "Send message"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Scores screen text, readers decide",
    "p": "Reading formulas flag problems. Ask someone to explain it back to you.",
    "v": {
     "type": "steps",
     "items": [
      "Run a readability score",
      "Fix flagged parts",
      "Ask a reader to paraphrase"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Rewrite one paragraph of help text. Lead with the action, then ask someone to explain it back."
   },
   {
    "k": "done",
    "takeaways": [
     "Plain language means your real audience gets it first time.",
     "Lead with the point, use short sentences and users' own words.",
     "Buttons start with verbs, and errors say how to fix it."
    ]
   }
  ]
 },
 "57": {
  "mins": 3,
  "real": {
   "h": "Opening a pop-up food stall",
   "p": "Will people buy it? Can they order it? Can you cook it? Does it make money?",
   "also": "Four questions, one stall. Products face the same four.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Value",
      "v": "Will they buy?"
     },
     {
      "k": "Usability",
      "v": "Can they order?"
     },
     {
      "k": "Feasibility",
      "v": "Can we cook?"
     },
     {
      "k": "Viability",
      "v": "Does it pay?"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Is a beautiful feature always a win?",
    "p": "Not if nobody needs it. Product thinking asks what changes for people.",
    "gain": [
     "Shift from outputs to outcomes",
     "Name the four product risks",
     "Plan the smallest useful experiment"
    ]
   },
   {
    "k": "idea",
    "h": "Outputs versus outcomes",
    "p": "Screens are outputs. Changed behaviour and results are outcomes.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Output",
      "items": [
       "Screens and specs",
       "Shipped on time"
      ]
     },
     "b": {
      "l": "Outcome",
      "items": [
       "People do something new",
       "A result worth building"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Four risks every idea carries",
    "p": "Marty Cagan names them. Designers cover usability, and can help with all four.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Value",
       "v": "Will they use it?"
      },
      {
       "k": "Usability",
       "v": "Can they?"
      },
      {
       "k": "Feasibility",
       "v": "Can we build?"
      },
      {
       "k": "Viability",
       "v": "Works for business?"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which problem statement is better?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "We need a new dashboard."
     },
     {
      "t": "B",
      "text": "New managers cannot see which jobs are late."
     }
    ],
    "why": "B. It names who and what hurts, with no solution baked in. A is a solution in disguise."
   },
   {
    "k": "idea",
    "h": "Frame the problem before the fix",
    "p": "Write who has it, how bad it is, and how they cope now.",
    "v": {
     "type": "steps",
     "items": [
      "Who has it",
      "How severe",
      "How they cope",
      "What success looks like"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Test the riskiest guess first",
    "p": "A minimum viable product is the smallest thing that lets you learn.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Smallest test of the risk",
       "w": 100
      },
      {
       "t": "Rough prototype",
       "w": 64
      },
      {
       "t": "Full build",
       "w": 34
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
    "p": "For one feature, write the problem, outcome, metric and top risk. Add the smallest experiment."
   },
   {
    "k": "done",
    "takeaways": [
     "Aim at outcomes, not just outputs.",
     "Check value, usability, feasibility and viability risks.",
     "Frame the problem first, then run the smallest experiment."
    ]
   }
  ]
 },
 "58": {
  "mins": 3,
  "real": {
   "h": "A car dashboard",
   "p": "A fuel gauge tells you when to stop. Each dial answers a decision, not just a curiosity.",
   "also": "Ask what you would do if a gauge moved.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Fuel gauge",
      "v": "Refuel?"
     },
     {
      "k": "Speedometer",
      "v": "Slow down?"
     },
     {
      "k": "Warning light",
      "v": "Stop?"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "How do you know the redesign worked?",
    "p": "Opinions are cheap. A few well-chosen measures are not.",
    "gain": [
     "Pair behaviour with attitude",
     "Use HEART and Goals-Signals-Metrics",
     "Read a SUS score correctly"
    ]
   },
   {
    "k": "idea",
    "h": "Measure what people do and say",
    "p": "Behaviour and attitude each have blind spots. Use both.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Behavioural",
      "items": [
       "Task completed",
       "Time and clicks"
      ]
     },
     "b": {
      "l": "Attitudinal",
      "items": [
       "Satisfaction",
       "Perceived ease"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "HEART has five categories",
    "p": "Pick the few that match your goal.",
    "v": {
     "type": "chips",
     "items": [
      "Happiness",
      "Engagement",
      "Adoption",
      "Retention",
      "Task success"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Work from goal to metric",
    "p": "Start with the goal, so you do not measure whatever is easy.",
    "v": {
     "type": "steps",
     "items": [
      "Goal",
      "Signals",
      "Metrics"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Your SUS score is 68. What is that?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "68 percent satisfied"
     },
     {
      "t": "B",
      "text": "A failing grade"
     },
     {
      "t": "C",
      "text": "About average"
     }
    ],
    "why": "C. SUS runs 0 to 100 but is not a percentage. The average across many studies is around 68."
   },
   {
    "k": "idea",
    "h": "Tie each metric to a decision",
    "p": "If no result would change what you do, skip it.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Vanity counts",
       "One number only"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Measure before and after",
       "Add a counter-metric"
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
    "p": "For one feature, write a goal, two signals and a metric each. Mark each behavioural or attitudinal."
   },
   {
    "k": "done",
    "takeaways": [
     "Combine behavioural and attitudinal measures.",
     "Task success, time on task and errors are core usability measures.",
     "SUS scores 0 to 100, averages about 68, and is not a percentage."
    ]
   }
  ]
 },
 "59": {
  "mins": 3,
  "real": {
   "h": "A medicine trial",
   "p": "People are randomly split into two groups and the results compared. A/B tests use the same idea.",
   "also": "Random splitting is why differences can be pinned on the change.",
   "v": {
    "type": "pair",
    "a": {
     "l": "Group A",
     "bars": [
      {
       "h": 50
      },
      {
       "h": 55
      },
      {
       "h": 50
      },
      {
       "h": 52
      },
      {
       "h": 50
      }
     ]
    },
    "b": {
     "l": "Group B",
     "bars": [
      {
       "h": 70,
       "on": 1
      },
      {
       "h": 65
      },
      {
       "h": 72
      },
      {
       "h": 68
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
    "h": "Did the new button really win?",
    "p": "Without a fair test you cannot tell luck from a real effect.",
    "gain": [
     "Write a testable hypothesis",
     "Pick a metric and guardrails",
     "Avoid peeking and other traps"
    ]
   },
   {
    "k": "idea",
    "h": "Random groups prove cause",
    "p": "Users see A or B by chance, so the change explains the gap.",
    "v": {
     "type": "steps",
     "items": [
      "Randomly assign",
      "Show A or B",
      "Compare one metric"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Plan before you launch",
    "p": "Decide these in advance, not after seeing results.",
    "v": {
     "type": "chips",
     "items": [
      "Hypothesis",
      "Primary metric",
      "Guardrails",
      "Sample size",
      "Duration"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Day 3 shows a win. What now?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Keep running to the planned size"
     },
     {
      "t": "B",
      "text": "Stop and ship it"
     }
    ],
    "why": "A. Stopping when significance first appears inflates false positives. Wait for the planned sample."
   },
   {
    "k": "idea",
    "h": "A p-value is easy to misread",
    "p": "It is not the chance that the variant is better.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Wrong reading",
      "items": [
       "95 percent sure B wins"
      ]
     },
     "b": {
      "l": "Closer",
      "items": [
       "Result unlikely if no real difference",
       "Check the confidence interval"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Tests show what, not why",
    "p": "Pair them with interviews and usability tests to learn the reason.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "A/B test",
       "v": "What"
      },
      {
       "k": "Interviews",
       "v": "Why",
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
    "p": "Write a test plan for one change. Include a hypothesis, primary metric, two guardrails and duration."
   },
   {
    "k": "done",
    "takeaways": [
     "Random assignment lets A/B tests show cause.",
     "Set the hypothesis, metric, guardrails and sample size before starting.",
     "Do not peek and stop early, and combine results with research."
    ]
   }
  ]
 },
 "60": {
  "mins": 3,
  "real": {
   "h": "A doctor's visit",
   "p": "A thermometer gives a number. Asking where it hurts gives the story. You need both.",
   "also": "Number alone, or story alone, can mislead.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Thermometer",
      "v": "How much"
     },
     {
      "k": "Conversation",
      "v": "Why",
      "on": 1
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Analytics say users quit. Now what?",
    "p": "Numbers show where. They rarely show why.",
    "gain": [
     "Pair numbers with stories",
     "Choose a mixed-methods sequence",
     "Present mixed evidence honestly"
    ]
   },
   {
    "k": "idea",
    "h": "Quant counts, qual explains",
    "p": "Each is strong where the other is weak.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Quantitative",
      "items": [
       "How many, how often",
       "Misses the why"
      ]
     },
     "b": {
      "l": "Qualitative",
      "items": [
       "Why and how it feels",
       "Small samples"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Three sequences to choose from",
    "p": "Pick by your question.",
    "v": {
     "type": "steps",
     "items": [
      "Quant then qual: explain",
      "Qual then quant: size",
      "Both together: compare"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Week-two retention dropped. Start with what?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Interview lapsed users"
     },
     {
      "t": "B",
      "text": "Redesign onboarding now"
     },
     {
      "t": "C",
      "text": "Run an A/B test"
     }
    ],
    "why": "A. You know what happened but not why. Qualitative work explains the drop before you design a fix."
   },
   {
    "k": "idea",
    "h": "Triangulate to build confidence",
    "p": "Three angles on one problem. Agreement helps, and disagreement tells you something.",
    "v": {
     "type": "steps",
     "items": [
      "Analytics find the drop",
      "Interviews explain it",
      "Survey sizes it"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Watch for each method's blind spot",
    "p": "Five interviews cannot say how common something is.",
    "v": {
     "type": "chips",
     "items": [
      "Cherry-picking",
      "Loud anecdotes",
      "Say versus do",
      "Hidden segments",
      "Different definitions"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Pick a live question. Plan two methods in order. Note how each could mislead you."
   },
   {
    "k": "done",
    "takeaways": [
     "Quant tells you what and how much; qual tells you why.",
     "Choose quant then qual, qual then quant, or both together.",
     "Share a number with a story, and say how sure you are."
    ]
   }
  ]
 }
});
