// Card lessons, Days 3 to 15. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "3": {
  "mins": 3,
  "real": {
   "h": "A newspaper front page",
   "p": "Headline, subheading and body text use three clearly different sizes. You always know which is which.",
   "also": "Next time you read a paper, count the sizes. There are few.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Headline",
      "w": 100
     },
     {
      "t": "Subheading",
      "w": 64
     },
     {
      "t": "Body text",
      "w": 34
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do your font sizes feel random?",
    "p": "Sizes picked by feel drift into 13, 14, 15 and 17.",
    "gain": [
     "Build a type scale from one ratio",
     "Name styles by role",
     "Pair two fonts with clear contrast"
    ]
   },
   {
    "k": "idea",
    "h": "A scale is a short list of sizes",
    "p": "Each size grows from the last by a fixed ratio.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Base",
       "v": "16px"
      },
      {
       "k": "Ratio",
       "v": "1.25"
      },
      {
       "k": "Styles",
       "v": "6 to 9"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Name styles by role, not size",
    "p": "Role names survive a later resize without renaming everything.",
    "v": {
     "type": "chips",
     "items": [
      "Display",
      "Headline",
      "Title",
      "Body",
      "Label",
      "Caption"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which pair reads as different levels?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "15px and 16px"
     },
     {
      "t": "B",
      "text": "16px and 24px"
     },
     {
      "t": "C",
      "text": "17px and 18px"
     }
    ],
    "why": "B. Steps must be clearly distinguishable. Sizes one pixel apart look like a mistake, not a level."
   },
   {
    "k": "idea",
    "h": "Pair fonts with clear contrast",
    "p": "Similar but not identical faces look like an error.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Two near-identical sans fonts",
       "Three or more families"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "A serif with a sans serif",
       "One family, varied weight"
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
    "p": "List every font size on one screen. Map them to a scale of eight styles or fewer."
   },
   {
    "k": "done",
    "takeaways": [
     "A type scale is a short list of related sizes.",
     "Name styles by role and keep size, weight and line height together.",
     "Pair fonts with clear contrast, or use one family."
    ]
   }
  ]
 },
 "4": {
  "mins": 3,
  "real": {
   "h": "Traffic lights",
   "p": "Red, amber and green each carry one meaning. You learned them without a manual.",
   "also": "Notice the order of the lights too, not only the colour.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Red",
      "v": "Stop"
     },
     {
      "k": "Amber",
      "v": "Get ready"
     },
     {
      "k": "Green",
      "v": "Go",
      "on": 1
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does your palette fail on real screens?",
    "p": "Pretty swatches break once forms, errors and tables arrive.",
    "gain": [
     "Split a palette into layers",
     "Use accent colour sparingly",
     "Check colour in greyscale"
    ]
   },
   {
    "k": "idea",
    "h": "Colour does jobs before decoration",
    "p": "It signals action, status, emphasis and brand.",
    "v": {
     "type": "chips",
     "items": [
      "Action",
      "Status",
      "Emphasis",
      "Brand",
      "Selected",
      "Recede"
     ]
    }
   },
   {
    "k": "idea",
    "h": "A palette has four layers",
    "p": "Neutrals fill most of any screen. Then come primary, accent and status colours.",
    "v": {
     "type": "chips",
     "items": [
      "Neutrals",
      "Primary",
      "Accent",
      "Success",
      "Warning",
      "Error",
      "Info"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which error state works best?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Red border only"
     },
     {
      "t": "B",
      "text": "Red text only"
     },
     {
      "t": "C",
      "text": "Red border, icon and message"
     }
    ],
    "why": "C. Never use colour as the only signal. An icon and a message still reach people with red-green colour blindness."
   },
   {
    "k": "idea",
    "h": "Accents work because they are rare",
    "p": "If the accent covers half the screen, it stops signalling.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Neutral",
       "v": "60%"
      },
      {
       "k": "Secondary",
       "v": "30%"
      },
      {
       "k": "Accent",
       "v": "10%",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Test it in greyscale",
    "p": "If the hierarchy survives without hue, colour is helping.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Colour carries it",
      "items": [
       "Meaning vanishes in grey",
       "Only red says error"
      ]
     },
     "b": {
      "l": "Colour supports it",
      "items": [
       "Hierarchy survives in grey",
       "Icons and labels back it up"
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
    "p": "Build nine steps for one brand colour. Mock a form's states, then view it in greyscale."
   },
   {
    "k": "done",
    "takeaways": [
     "Colour is functional: action, status, emphasis and brand.",
     "Build in layers: neutrals, primary, accent, then status colours.",
     "Accents work because they are rare, and colour is never the only signal."
    ]
   }
  ]
 },
 "5": {
  "mins": 3,
  "real": {
   "h": "Your phone in bright sun",
   "p": "Glare washes out pale grey text first. Dark text on a light screen still reads.",
   "also": "Black on white is the top score: 21:1.",
   "v": {
    "type": "stat",
    "items": [
     {
      "big": "21:1",
      "label": "Black on white"
     },
     {
      "big": "1:1",
      "label": "Identical colours"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Can you read this in daylight?",
    "p": "Pale grey text vanishes in glare, on old screens and for tired eyes.",
    "gain": [
     "Read a contrast ratio",
     "Meet the 4.5:1 and 3:1 limits",
     "Spot quiet elements that fail"
    ]
   },
   {
    "k": "idea",
    "h": "Contrast is a measurable ratio",
    "p": "It runs from 1:1 (identical) to 21:1 (black on white).",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "1:1",
       "label": "Identical colours"
      },
      {
       "big": "21:1",
       "label": "Black on white"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Know the three WCAG AA numbers",
    "p": "Design to these minimums, not just near them.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Normal text",
       "v": "4.5:1",
       "on": 1
      },
      {
       "k": "Large text",
       "v": "3:1"
      },
      {
       "k": "Icons, borders",
       "v": "3:1"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which one often fails contrast?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Pale grey placeholder text"
     },
     {
      "t": "B",
      "text": "Dark headline text"
     },
     {
      "t": "C",
      "text": "Black body text"
     }
    ],
    "why": "A. Placeholders, input borders and icons are quiet elements that people forget to check."
   },
   {
    "k": "idea",
    "h": "Check the quiet elements too",
    "p": "Everyone tests the headline. The small parts slip through.",
    "v": {
     "type": "chips",
     "items": [
      "Placeholders",
      "Input borders",
      "Icons",
      "Focus rings",
      "Text on images",
      "Chart lines"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Fix the palette, not one spot",
    "p": "Save passing pairs as tokens so the fix lasts.",
    "v": {
     "type": "steps",
     "items": [
      "Measure the pair",
      "Darken the text first",
      "Save it as a token"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Measure body text, secondary text, placeholder, input border and button label. Fix misses in the palette."
   },
   {
    "k": "done",
    "takeaways": [
     "Normal text needs 4.5:1, large text 3:1.",
     "Input borders and icons need 3:1 too.",
     "Never rely on colour alone, and fix failures in your tokens."
    ]
   }
  ]
 },
 "6": {
  "mins": 3,
  "real": {
   "h": "A wall calendar",
   "p": "Seven equal columns and same-sized boxes. Every date lines up without effort.",
   "also": "Brick walls repeat one unit the same way.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Columns",
      "v": "7"
     },
     {
      "k": "Boxes",
      "v": "Equal size"
     },
     {
      "k": "Gaps",
      "v": "Repeat",
      "on": 1
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does a tidy page feel calm?",
    "p": "Hidden columns and a repeating gap line everything up.",
    "gain": [
     "Name columns, gutters and margins",
     "Pick spacing from a 4 or 8 scale",
     "Group with space before borders"
    ]
   },
   {
    "k": "idea",
    "h": "A grid has three parts",
    "p": "Content spans whole columns, so edges align.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Columns",
       "v": "12"
      },
      {
       "k": "Gutters",
       "v": "16 to 32px"
      },
      {
       "k": "Margins",
       "v": "Edge space"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Pick gaps from one short scale",
    "p": "An 8px base gives these values, with 4 for fine tuning.",
    "v": {
     "type": "chips",
     "items": [
      "4",
      "8",
      "16",
      "24",
      "32",
      "48",
      "64"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which spacing groups a label with its field?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Equal gaps between every element"
     },
     {
      "t": "B",
      "text": "Label far from its own field"
     },
     {
      "t": "C",
      "text": "Label close to its field, far from the last one"
     }
    ],
    "why": "C. Less space inside a group than between groups shows what belongs together."
   },
   {
    "k": "idea",
    "h": "Less space inside, more between",
    "p": "Close things read as related.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Equal gaps everywhere",
       "Gaps of 13, 17 and 22px"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Tight inside a group",
       "Looser between groups"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Columns reflow on small screens",
    "p": "Side-by-side items stack into one column on a phone.",
    "v": {
     "type": "steps",
     "items": [
      "Desktop: 12 columns",
      "Tablet: often 8",
      "Phone: often 4"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Lay a 12-column grid over a messy screen. Snap elements to it and use 4 or 8 gaps."
   },
   {
    "k": "done",
    "takeaways": [
     "A grid is columns, gutters and margins.",
     "A spacing scale of 4 or 8 pixels gives rhythm and speed.",
     "Less space within a group than between groups shows relationships."
    ]
   }
  ]
 },
 "7": {
  "mins": 3,
  "real": {
   "h": "A restaurant menu",
   "p": "Starters, mains and desserts sit in separate blocks. Space tells you what belongs together.",
   "also": "No box is drawn around each section. Space does the work.",
   "v": {
    "type": "steps",
    "items": [
     "Starters",
     "Mains",
     "Desserts"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do some screens just make sense?",
    "p": "Your eyes group things before you think.",
    "gain": [
     "Group with space and alignment",
     "Spot accidental similarity",
     "Drop borders without losing structure"
    ]
   },
   {
    "k": "idea",
    "h": "Close things look related",
    "p": "Proximity is the strongest grouping cue in layout.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Equal gaps",
      "items": [
       "Label floats between fields",
       "Groups are hidden"
      ]
     },
     "b": {
      "l": "Grouped",
      "items": [
       "Label hugs its own field",
       "Bigger gap between groups"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Six principles do most UI work",
    "p": "Learn to see which one is working in each area.",
    "v": {
     "type": "chips",
     "items": [
      "Proximity",
      "Similarity",
      "Common region",
      "Continuity",
      "Closure",
      "Figure-ground"
     ]
    }
   },
   {
    "k": "guess",
    "h": "What best fixes a confusing form?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Bigger gaps between groups than within"
     },
     {
      "t": "B",
      "text": "A border around every field"
     },
     {
      "t": "C",
      "text": "Equal gaps between all fields"
     }
    ],
    "why": "A. Proximity does the grouping. Equal gaps hide the structure and heavy borders clutter it."
   },
   {
    "k": "idea",
    "h": "Try space before borders",
    "p": "Boxes around every group clutter a screen.",
    "v": {
     "type": "steps",
     "items": [
      "Remove all borders",
      "Regroup with space",
      "Add a border only if needed"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Strip borders from a settings screen. Rebuild groups with space, then add back two boundaries at most."
   },
   {
    "k": "done",
    "takeaways": [
     "Gestalt principles describe how eyes group things automatically.",
     "Use space and alignment before adding borders.",
     "Look-alike items imply a relationship, so style by job."
    ]
   }
  ]
 },
 "8": {
  "mins": 3,
  "real": {
   "h": "The space bar on a phone keyboard",
   "p": "It is the widest key and sits at the bottom. You hit it most, so it is easy to hit.",
   "also": "Notice which buttons are biggest on screens you use daily.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Space bar",
      "w": 100
     },
     {
      "t": "Letter keys",
      "w": 40
     },
     {
      "t": "Punctuation",
      "w": 30
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do some screens feel slow to use?",
    "p": "Too many choices and tiny, distant buttons both cost time.",
    "gain": [
     "Cut choice with groups and defaults",
     "Size and place key targets",
     "Avoid misusing either law"
    ]
   },
   {
    "k": "idea",
    "h": "More options slow the choice",
    "p": "Hick's Law: time grows with options, but not in a straight line.",
    "v": {
     "type": "pair",
     "a": {
      "l": "Twelve equal buttons",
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
      "l": "One main action",
      "bars": [
       {
        "h": 92,
        "on": 1
       },
       {
        "h": 30
       },
       {
        "h": 30
       },
       {
        "h": 30
       },
       {
        "h": 30
       }
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Tame choice three ways",
    "p": "Make the common case easy and park the rest.",
    "v": {
     "type": "chips",
     "items": [
      "Group",
      "Set a default",
      "Reveal later"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Where should the main checkout button go?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Small, in a top corner"
     },
     {
      "t": "B",
      "text": "Large, near the end of the path"
     },
     {
      "t": "C",
      "text": "Right next to Cancel, same size"
     }
    ],
    "why": "B. Big and predictable is quick to hit. Keep it apart from Cancel so a slip costs less."
   },
   {
    "k": "idea",
    "h": "Bigger, nearer targets are faster",
    "p": "Fitts's Law: time grows with distance and shrinks with width.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Distance",
       "v": "Shorter"
      },
      {
       "k": "Width",
       "v": "Wider"
      },
      {
       "k": "Touch size",
       "v": "44pt+",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Fewer is not always better",
    "p": "Hiding common actions can add both clicks and distance.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Misused",
      "items": [
       "Delete features to cut choice",
       "Bury common actions in menus"
      ]
     },
     "b": {
      "l": "Used well",
      "items": [
       "Group and set defaults",
       "Keep common actions visible"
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
    "p": "Count the actions on one busy screen. Keep one primary, group the rest, size it 44 points."
   },
   {
    "k": "done",
    "takeaways": [
     "Hick's Law: choice time grows with the number of options.",
     "Fitts's Law: pointing time grows with distance and shrinks with width.",
     "Group, default and disclose to cut choice; make key targets big and near."
    ]
   }
  ]
 },
 "9": {
  "mins": 3,
  "real": {
   "h": "A bank card number",
   "p": "Most print in groups of four, not one long string. Groups are easier to hold and check.",
   "also": "Phone numbers are grouped for the same reason.",
   "v": {
    "type": "compare",
    "a": {
     "l": "One string",
     "items": [
      "1234567890123456"
     ]
    },
    "b": {
     "l": "Four groups",
     "items": [
      "1234 5678 9012 3456"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you forget the code mid-task?",
    "p": "Working memory is small, and screens that ask you to remember make it worse.",
    "gain": [
     "Spot what a task makes people remember",
     "Chunk long strings",
     "Carry earlier answers forward"
    ]
   },
   {
    "k": "idea",
    "h": "Working memory holds very little",
    "p": "Miller said seven, plus or minus two. Later work says nearer four chunks.",
    "v": {
     "type": "stat",
     "items": [
      {
       "big": "7 ± 2",
       "label": "Miller, 1956"
      },
      {
       "big": "~4",
       "label": "Cowan, 2001"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "A chunk is a meaningful unit",
    "p": "Three familiar groups beat nine separate letters.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Nine letters",
      "items": [
       "F B I C I A I R S"
      ]
     },
     "b": {
      "l": "Three chunks",
      "items": [
       "FBI   CIA   IRS"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which review step lowers memory load?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Shows earlier answers in a summary"
     },
     {
      "t": "B",
      "text": "Asks you to recall earlier answers"
     },
     {
      "t": "C",
      "text": "Adds a pop-up of tips"
     }
    ],
    "why": "A. A visible summary moves memory onto the screen, so people do not have to hold it."
   },
   {
    "k": "idea",
    "h": "Your lever is the extra effort",
    "p": "You rarely change how hard a task is. You control what your design adds.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Intrinsic",
       "v": "The task"
      },
      {
       "k": "Extraneous",
       "v": "Your design",
       "on": 1
      },
      {
       "k": "Germane",
       "v": "Learning"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Lower load in four moves",
    "p": "Use these wherever a task asks too much of memory.",
    "v": {
     "type": "chips",
     "items": [
      "Chunk",
      "Disclose in steps",
      "Show, do not ask",
      "Cut extras",
      "Plain words"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Trace a checkout. List what people must remember between steps. Redesign two of them."
   },
   {
    "k": "done",
    "takeaways": [
     "Working memory is limited, and cognitive load is the demand on it.",
     "Chunk, disclose progressively and show information instead of requiring recall.",
     "Design mainly reduces extraneous load; experts feel less load than novices."
    ]
   }
  ]
 },
 "10": {
  "mins": 3,
  "real": {
   "h": "The bin on your computer",
   "p": "You drag a file to it like paper into a bin. The metaphor gives you a head start.",
   "also": "On older Macs, dragging a disk there to eject it broke the metaphor.",
   "v": {
    "type": "steps",
    "items": [
     "Drag the file",
     "Drop it in the bin",
     "Empty the bin"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why did you expect it to work differently?",
    "p": "You act on how you think it works, not how it does.",
    "gain": [
     "Tell design model from user model",
     "Close gaps through what users see",
     "Teach new ideas on purpose"
    ]
   },
   {
    "k": "idea",
    "h": "People act on their own mental model",
    "p": "It is a simple, personal and often wrong explanation.",
    "v": {
     "type": "compare",
     "a": {
      "l": "You may believe",
      "items": [
       "A cart reserves the item",
       "A folder is the one home"
      ]
     },
     "b": {
      "l": "The system may do",
      "items": [
       "The cart may not reserve it",
       "Tags put one file in many places"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Users only see the system image",
    "p": "The interface is your one channel to explain how it works.",
    "v": {
     "type": "steps",
     "items": [
      "Designer's model",
      "System image",
      "User's model"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Users never find Save. What is the cause?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "The users are careless"
     },
     {
      "t": "B",
      "text": "The interface did not show how it works"
     },
     {
      "t": "C",
      "text": "They need a longer manual"
     }
    ],
    "why": "B. A wrong mental model is evidence the interface communicated poorly, not that people are slow."
   },
   {
    "k": "idea",
    "h": "Find the gap, then close it",
    "p": "Ask five people to draw how they think it works.",
    "v": {
     "type": "steps",
     "items": [
      "Ask people to sketch it",
      "Compare with your model",
      "Fix labels, feedback or onboarding"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Ask three friends to sketch what the main button does. List two mismatches and fixes."
   },
   {
    "k": "done",
    "takeaways": [
     "A mental model is a person's inner explanation of how something works.",
     "The interface is the only channel between the design model and the user.",
     "Use familiar patterns and their words, and teach anything truly new."
    ]
   }
  ]
 },
 "11": {
  "mins": 3,
  "real": {
   "h": "A door's plate and handle",
   "p": "A flat plate says push. A handle says pull. No sign is needed.",
   "also": "Next time a door fools you, blame the door.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Flat plate",
      "v": "Push"
     },
     {
      "k": "Handle",
      "v": "Pull",
      "on": 1
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do you pull a door that pushes?",
    "p": "Norman says that is the door's fault, not yours.",
    "gain": [
     "Tell affordances from signifiers",
     "Add cues to important actions",
     "Remove false cues that mislead"
    ]
   },
   {
    "k": "idea",
    "h": "Signifiers are cues you can see",
    "p": "They show where to act and how.",
    "v": {
     "type": "chips",
     "items": [
      "Underline",
      "Chevron",
      "Filled button",
      "Grip dots",
      "Text cursor",
      "Placeholder"
     ]
    }
   },
   {
    "k": "idea",
    "h": "An affordance is what is possible",
    "p": "The signifier is the visible hint. On screens, design the hint.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Affordance",
      "items": [
       "What an object allows",
       "Exists even if unseen"
      ]
     },
     "b": {
      "l": "Signifier",
      "items": [
       "The cue you perceive",
       "Tells where and how"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which card looks tappable?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Plain text with no cues"
     },
     {
      "t": "B",
      "text": "Styled like a heading"
     },
     {
      "t": "C",
      "text": "A chevron and a hover change"
     }
    ],
    "why": "C. A chevron and consistent behaviour tell people the card opens. Plain text looks static."
   },
   {
    "k": "idea",
    "h": "Constraints steer people to valid actions",
    "p": "Four kinds, all useful.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Physical",
       "v": "Slider track"
      },
      {
       "k": "Cultural",
       "v": "Red is stop"
      },
      {
       "k": "Semantic",
       "v": "Past dates"
      },
      {
       "k": "Logical",
       "v": "One left"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Avoid false signifiers",
    "p": "Fake cues invite taps that do nothing.",
    "v": {
     "type": "compare",
     "a": {
      "l": "False cue",
      "items": [
       "Underlined text, not a link",
       "A label styled as a button"
      ]
     },
     "b": {
      "l": "Honest cue",
      "items": [
       "Underline only real links",
       "Buttons only for actions"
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
    "p": "Show a screen for five seconds. Ask a friend to point to everything tappable."
   },
   {
    "k": "done",
    "takeaways": [
     "Signifiers are the perceivable cues that reveal what you can do.",
     "Constraints guide people toward valid actions.",
     "Avoid hover-only cues, hidden gestures and false signifiers."
    ]
   }
  ]
 },
 "12": {
  "mins": 3,
  "real": {
   "h": "Orange road cones",
   "p": "One bright orange against grey road catches your eye in a split second.",
   "also": "Next time you pass roadworks, notice how fast the orange pulls you.",
   "v": {
    "type": "steps",
    "items": [
     "Grey road",
     "One orange cone",
     "Your eye goes there"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Did you miss the notification?",
    "p": "On screen does not mean seen.",
    "gain": [
     "Use one pop-out cue on purpose",
     "Place feedback near the user's focus",
     "Test what people actually noticed"
    ]
   },
   {
    "k": "idea",
    "h": "One different feature pops out",
    "p": "A single red badge among grey icons is spotted fast.",
    "v": {
     "type": "pair",
     "a": {
      "l": "All alike",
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
      "l": "One differs",
      "bars": [
       {
        "h": 92,
        "on": 1
       },
       {
        "h": 30
       },
       {
        "h": 30
       },
       {
        "h": 30
       },
       {
        "h": 30
       }
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "You miss what you do not expect",
    "p": "In a famous counting test, about half of viewers missed a gorilla.",
    "v": {
     "type": "stat",
     "big": "~1 in 2",
     "label": "Missed the gorilla (Simons and Chabris, 1999)"
    }
   },
   {
    "k": "guess",
    "h": "Where should an error message appear?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "At the top of the page only"
     },
     {
      "t": "B",
      "text": "In the footer"
     },
     {
      "t": "C",
      "text": "Next to the field"
     }
    ],
    "why": "C. Feedback near where people already look gets seen. Distant messages are often missed."
   },
   {
    "k": "idea",
    "h": "Relevance beats loudness",
    "p": "People find what they want and skip what looks like an ad.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Gets skipped",
      "items": [
       "Ad-style banners",
       "Messages far from the action"
      ]
     },
     "b": {
      "l": "Gets seen",
      "items": [
       "Near the point of focus",
       "Plain and task-related"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Use motion sparingly",
    "p": "A brief cue helps. A constant carousel beside text hurts.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Motion once",
       "v": "Helps",
       "on": 1
      },
      {
       "k": "Motion always",
       "v": "Distracts"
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
    "p": "Show a screen to three people for five seconds. Ask what they remember, then move one missed item."
   },
   {
    "k": "done",
    "takeaways": [
     "Attention is limited, and relevance matters as much as salience.",
     "On screen does not mean seen: place feedback near the user's focus.",
     "One distinct feature pops out, so use pop-out and motion sparingly."
    ]
   }
  ]
 },
 "13": {
  "mins": 3,
  "real": {
   "h": "Search suggestions as you type",
   "p": "You type a few letters and the name appears. You pick it instead of remembering it exactly.",
   "also": "Your phone's recent calls list works the same way.",
   "v": {
    "type": "steps",
    "items": [
     "Type a few letters",
     "See suggestions",
     "Tap the right one"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Which is the capital of Australia?",
    "p": "Pick from Sydney, Canberra or Melbourne. That is easier than remembering it cold.",
    "gain": [
     "Swap recall for visible cues",
     "Label icons and show state",
     "Know when recall is fine"
    ]
   },
   {
    "k": "idea",
    "h": "Recognition is easier than recall",
    "p": "A visible option cues your memory. A blank field does not.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Recall",
      "items": [
       "Fill in a blank",
       "Type the exact name"
      ]
     },
     "b": {
      "l": "Recognition",
      "items": [
       "Pick from a list",
       "See suggestions"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Show instead of asking",
    "p": "Each of these turns a memory demand into something visible.",
    "v": {
     "type": "chips",
     "items": [
      "Labels",
      "Autocomplete",
      "Recent items",
      "Previews",
      "Pickers",
      "Format hints"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which form field is easier to complete?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Placeholder as the only label"
     },
     {
      "t": "B",
      "text": "Label stays visible above the field"
     },
     {
      "t": "C",
      "text": "Label shown only on error"
     }
    ],
    "why": "B. A placeholder disappears when you type, so people must remember what the field was for."
   },
   {
    "k": "idea",
    "h": "Occasional users forget fast",
    "p": "Memory fades without reinforcement, so returning users need visible cues.",
    "v": {
     "type": "stat",
     "big": "1880s",
     "label": "Ebbinghaus described the forgetting curve"
    }
   },
   {
    "k": "idea",
    "h": "Recall still has a place",
    "p": "Shortcuts, passwords and learning apps use it on purpose.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Shortcuts",
       "v": "Speed"
      },
      {
       "k": "Passwords",
       "v": "Security"
      },
      {
       "k": "Quizzes",
       "v": "Learning"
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
    "p": "Audit one flow for steps that rely on memory. Replace two with labels, answers or suggestions."
   },
   {
    "k": "done",
    "takeaways": [
     "Recognition is easier than recall because the visible item cues memory.",
     "Show state, label icons, suggest and pre-fill instead of asking people to remember.",
     "Recall suits shortcuts, security and learning, not everyday tasks."
    ]
   }
  ]
 },
 "14": {
  "mins": 3,
  "real": {
   "h": "The screen after you buy",
   "p": "The confirmation is the last thing you see. It shapes how the whole purchase feels.",
   "also": "Notice which apps make that final moment feel good.",
   "v": {
    "type": "steps",
    "items": [
     "Browse",
     "Pay",
     "Confirmation"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why do pretty apps feel easier?",
    "p": "Looks change how usable something seems.",
    "gain": [
     "Explain the aesthetic-usability effect",
     "Check all three emotional levels",
     "Measure tasks, not just opinions"
    ]
   },
   {
    "k": "idea",
    "h": "Attractive designs seem easier to use",
    "p": "In a 1995 ATM study, nicer layouts were rated easier. Function was identical.",
    "v": {
     "type": "stat",
     "big": "1995",
     "label": "Kurosu and Kashimura, ATM interfaces"
    }
   },
   {
    "k": "idea",
    "h": "Beauty can hide real problems",
    "p": "People may rate a handsome prototype highly and still fail tasks.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Opinion",
      "items": [
       "Looks great",
       "Rated highly"
      ]
     },
     "b": {
      "l": "Measure",
      "items": [
       "Can people finish tasks?",
       "Compare completion rates"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Users love the look but fail checkout. Next?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Fix the usability problem first"
     },
     {
      "t": "B",
      "text": "Ship it, the ratings are high"
     },
     {
      "t": "C",
      "text": "Add more animation"
     }
    ],
    "why": "A. Foundations come first: functional, reliable, usable, then pleasurable. Delight cannot cover a failed payment."
   },
   {
    "k": "idea",
    "h": "Three levels shape every reaction",
    "p": "Great products succeed at all three.",
    "v": {
     "type": "steps",
     "items": [
      "Visceral: first look",
      "Behavioural: how it works",
      "Reflective: what it means"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Care about the ending",
    "p": "People judge an experience mostly by its peak and its end.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Peak",
       "v": "Best moment"
      },
      {
       "k": "End",
       "v": "Last moment",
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
    "p": "Rate one flow at all three levels in a sentence each. Sketch a fix for the weakest."
   },
   {
    "k": "done",
    "takeaways": [
     "Attractive designs are seen as more usable and forgiven more.",
     "Norman's levels are visceral, behavioural and reflective.",
     "Beauty can mask problems, so measure task performance separately."
    ]
   }
  ]
 },
 "15": {
  "mins": 3,
  "real": {
   "h": "Undo send in Gmail",
   "p": "After you hit send, an Undo link shows for a few seconds. That is a clear exit.",
   "also": "Look for Undo, Cancel and Back in apps you use.",
   "v": {
    "type": "steps",
    "items": [
     "Hit send",
     "Undo link appears",
     "Tap to cancel"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "How do pros name usability problems?",
    "p": "With ten short rules of thumb, not gut feeling.",
    "gain": [
     "Name problems with a heuristic",
     "Rate each problem by severity",
     "Know what heuristics cannot do"
    ]
   },
   {
    "k": "idea",
    "h": "Ten rules of thumb from Nielsen",
    "p": "Refined in 1994, each is a question to ask of any screen.",
    "v": {
     "type": "chips",
     "items": [
      "System status",
      "Real-world match",
      "User control",
      "Consistency",
      "Error prevention",
      "Recognition",
      "Flexibility",
      "Minimalism"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Good error messages fix, not blame",
    "p": "Use plain words, name the exact problem and suggest a fix.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Error 4012",
       "Something went wrong"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Account number needs 8 digits",
       "You entered 7"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which supports user control and freedom?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Hiding Back during checkout"
     },
     {
      "t": "B",
      "text": "A cancel link on every step"
     },
     {
      "t": "C",
      "text": "A confirm pop-up after every tap"
     }
    ],
    "why": "B. People need a clearly marked exit from an unwanted state. Undo, cancel and back all count."
   },
   {
    "k": "idea",
    "h": "They guide, they do not prove",
    "p": "Several reviewers find far more problems than one. Testing still matters.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Heuristic review",
      "items": [
       "Cheap and fast",
       "Can raise false alarms"
      ]
     },
     "b": {
      "l": "User testing",
      "items": [
       "Finds what reviewers miss",
       "Real people, real tasks"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Log each problem in three parts",
    "p": "A label and a rating turn opinion into evidence.",
    "v": {
     "type": "steps",
     "items": [
      "Write what happened",
      "Name the heuristic broken",
      "Rate severity 1 to 4"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Walk through one task in an app. List ten problems, each with a heuristic and severity."
   },
   {
    "k": "done",
    "takeaways": [
     "Nielsen's ten heuristics are broad rules of thumb for spotting problems.",
     "They can conflict and cannot replace testing with real users.",
     "Pair each finding with the heuristic broken and a severity."
    ]
   }
  ]
 }
});
