// Card lessons, Days 61 to 75. Format: data/SCHEMA.md ("Cards"). Brief: data/CARDS-BRIEF.md.
window.DW_CARDS = window.DW_CARDS || {};
Object.assign(window.DW_CARDS, {
 "61": {
  "mins": 3,
  "real": {
   "h": "Hospital emergency triage",
   "p": "Patients are seen by urgency, not arrival order. That is prioritisation under scarce capacity.",
   "also": "Your own to-do list needs the same honest ranking.",
   "v": {
    "type": "rank",
    "rows": [
     {
      "t": "Urgent",
      "w": 100
     },
     {
      "t": "Soon",
      "w": 64
     },
     {
      "t": "Can wait",
      "w": 34
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Which of your ten good ideas ships first?",
    "p": "Teams always have more ideas than time. Someone must rank them.",
    "gain": [
     "Score ideas with RICE",
     "Sort features with Kano",
     "Show a roadmap without false dates"
    ]
   },
   {
    "k": "idea",
    "h": "RICE turns opinions into a score",
    "p": "Reach times Impact times Confidence, divided by Effort.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Reach",
       "v": "People"
      },
      {
       "k": "Impact",
       "v": "Per person"
      },
      {
       "k": "Confidence",
       "v": "Percent"
      },
      {
       "k": "Effort",
       "v": "Person-months"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Kano sorts features by how they land",
    "p": "Basics prevent anger. Performance features raise satisfaction. Delighters surprise.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Basic",
       "v": "Expected"
      },
      {
       "k": "Performance",
       "v": "More is better"
      },
      {
       "k": "Delighter",
       "v": "Unexpected",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which backlog item do you do first?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Big redesign, huge effort, low confidence"
     },
     {
      "t": "B",
      "text": "Small fix on a screen every user sees"
     },
     {
      "t": "C",
      "text": "Rare edge case, medium effort"
     }
    ],
    "why": "B. High reach and low effort beat the others. A guess with low confidence scores poorly in RICE."
   },
   {
    "k": "idea",
    "h": "Roadmaps say now, next, later",
    "p": "Direction without date promises keeps plans honest when facts change.",
    "v": {
     "type": "steps",
     "items": [
      "Now",
      "Next",
      "Later"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Designers bring the evidence",
    "p": "Supply proof for severity, frequency and usability debt. A score only starts the talk.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Score decides",
      "items": [
       "One person scores alone",
       "The number ends the debate"
      ]
     },
     "b": {
      "l": "Score starts talk",
      "items": [
       "Design, tech and product score apart",
       "Disagreements show the gaps"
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
    "p": "Score five backlog items with RICE. Then plot them on an impact-effort grid and note where they disagree."
   },
   {
    "k": "done",
    "takeaways": [
     "Prioritising weighs uncertain benefit against cost; frameworks expose your assumptions.",
     "RICE rewards evidence; Kano shows how features affect satisfaction.",
     "A score starts a conversation. It should never end one."
    ]
   }
  ]
 },
 "62": {
  "mins": 3,
  "real": {
   "h": "A newspaper headline",
   "p": "Headlines state what happened. A section label only names a topic.",
   "also": "Write your slide titles like headlines.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Section label",
     "items": [
      "Sport",
      "Business"
     ]
    },
    "b": {
     "l": "Headline",
     "items": [
      "A full sentence",
      "The point, up front"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why did the weaker design win?",
    "p": "A clearly argued idea often beats a better one nobody understood.",
    "gain": [
     "Open with the decision you need",
     "Structure a clear design story",
     "Write slide titles as conclusions"
    ]
   },
   {
    "k": "idea",
    "h": "Start with the room, not the process",
    "p": "Ask who is listening and what they must decide.",
    "v": {
     "type": "steps",
     "items": [
      "Who is in the room",
      "What they must decide",
      "What they worry about",
      "Your ask"
     ]
    }
   },
   {
    "k": "idea",
    "h": "A story structure that works",
    "p": "Lead with the answer, then support it.",
    "v": {
     "type": "steps",
     "items": [
      "Context",
      "Problem",
      "Recommendation",
      "Rationale",
      "Risks and ask"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which slide title works best?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Users abandon checkout at the coupon box"
     },
     {
      "t": "B",
      "text": "User research summary"
     },
     {
      "t": "C",
      "text": "Interview findings"
     }
    ],
    "why": "A. A title that states the conclusion lets people get the point without reading the slide."
   },
   {
    "k": "idea",
    "h": "Argue with goals, not taste",
    "p": "Open with the problem. Tie every choice to a goal and evidence.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Process and method first",
       "'It feels cleaner'"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Problem first",
       "Goals and evidence"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Rehearse the opening and the ask",
    "p": "People remember the start and the request. The middle can flex.",
    "v": {
     "type": "chips",
     "items": [
      "Opening",
      "The ask",
      "Risks",
      "Questions"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write your last project as one paragraph: situation, problem, recommendation, reasons, ask. Then rewrite three slide titles."
   },
   {
    "k": "done",
    "takeaways": [
     "Start with your audience and the decision you need.",
     "Lead with the answer, then support it with evidence.",
     "Make titles conclusions, and state the risks and the ask."
    ]
   }
  ]
 },
 "63": {
  "mins": 3,
  "real": {
   "h": "A good coach",
   "p": "A good coach says what they saw, why it matters, and what to try.",
   "also": "When you hear 'it feels off', ask what they noticed.",
   "v": {
    "type": "steps",
    "items": [
     "Saw: your elbow drops",
     "Matters: the ball slices",
     "Try: keep it level"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does 'make it pop' help nobody?",
    "p": "Vague feedback leaves the designer guessing. Structured critique gives them something to act on.",
    "gain": [
     "Frame your work before showing it",
     "Give feedback in three steps",
     "Receive feedback without getting defensive"
    ]
   },
   {
    "k": "idea",
    "h": "Frame the work before showing it",
    "p": "Say the context, goals, stage and the feedback you want.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Context",
       "v": "Who it is for"
      },
      {
       "k": "Goals",
       "v": "Success"
      },
      {
       "k": "Stage",
       "v": "How finished"
      },
      {
       "k": "Ask",
       "v": "Feedback wanted"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Observe, connect, then ask",
    "p": "Say what you see, link it to the goal, end with a question.",
    "v": {
     "type": "steps",
     "items": [
      "Observe: both buttons look equally important",
      "Connect: people need the main action fast",
      "Ask: why give them equal weight?"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which feedback is most useful?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Make it pop."
     },
     {
      "t": "B",
      "text": "Both buttons look equal. Users need the main one fast. Why?"
     },
     {
      "t": "C",
      "text": "I don't like the blue."
     }
    ],
    "why": "B. It names what you see, ties it to the goal and asks a question that can reveal constraints."
   },
   {
    "k": "idea",
    "h": "Separate the problem from the fix",
    "p": "'Make the header bigger' may mean users cannot tell where they are.",
    "v": {
     "type": "steps",
     "items": [
      "Listen and take notes",
      "Find the real problem",
      "Choose your own fix"
     ]
    }
   },
   {
    "k": "idea",
    "h": "A healthy critique has structure",
    "p": "Someone other than the presenter keeps time and writes down actions.",
    "v": {
     "type": "chips",
     "items": [
      "Facilitator",
      "Timebox",
      "Written actions",
      "Small group",
      "Fresh eyes"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Rewrite three pieces of feedback, like 'make it pop', as observe, connect, ask. Note what each now tells you."
   },
   {
    "k": "done",
    "takeaways": [
     "Critique judges work against goals. It is not approval or brainstorming.",
     "Frame context, goals and stage; then give observe, connect, ask feedback.",
     "End with written actions and a facilitator who is not the presenter."
    ]
   }
  ]
 },
 "64": {
  "mins": 3,
  "real": {
   "h": "Phone autocomplete",
   "p": "You ignore a wrong suggestion by simply typing on. That is cheap correction.",
   "also": "Next time an AI guesses wrong, count the steps to fix it.",
   "v": {
    "type": "steps",
    "items": [
     "Wrong suggestion appears",
     "You keep typing",
     "No harm done"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What happens when the AI is wrong?",
    "p": "It will be. Good interfaces plan for that from the start.",
    "gain": [
     "Set honest expectations for AI",
     "Make correction take one tap",
     "Match automation to the stakes"
    ]
   },
   {
    "k": "idea",
    "h": "Four phases frame AI guidelines",
    "p": "Microsoft's guidelines (Amershi et al., 2019) group 18 guidelines into four phases.",
    "v": {
     "type": "steps",
     "items": [
      "Initially",
      "During interaction",
      "When wrong",
      "Over time"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Make being wrong cheap",
    "p": "If dismissing a suggestion takes one tap, a bad guess costs little.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Costly",
      "items": [
       "Dig into settings",
       "Every error hurts"
      ]
     },
     "b": {
      "l": "Cheap",
      "items": [
       "One tap to dismiss",
       "Undo and preview"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "What should a bank's AI do?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Cancel a likely duplicate payment automatically"
     },
     {
      "t": "B",
      "text": "Say nothing and log it"
     },
     {
      "t": "C",
      "text": "Suggest it, then ask you to confirm"
     }
    ],
    "why": "C. Money is high stakes. Suggest first, confirm next, and act alone only on low-risk, reversible tasks."
   },
   {
    "k": "idea",
    "h": "Match automation to the stakes",
    "p": "A wrong song costs nothing. A wrong transfer costs a lot.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Music pick",
       "v": "Just do it"
      },
      {
       "k": "Bank transfer",
       "v": "Ask first",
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
    "p": "Pick an AI feature you use. Note what happens when it is wrong and how many steps fixing takes."
   },
   {
    "k": "done",
    "takeaways": [
     "AI is probabilistic, so plan for it to be wrong.",
     "Make correction cheap and match automation to the stakes.",
     "Keep a manual path, announce changes, and give users global controls."
    ]
   }
  ]
 },
 "65": {
  "mins": 3,
  "real": {
   "h": "A shop's help chat",
   "p": "Many help chats offer buttons like 'Track my order' next to the text box.",
   "also": "Notice whether it offers a route to a real person.",
   "v": {
    "type": "steps",
    "items": [
     "Say what it can do",
     "Offer example buttons",
     "Offer a human route"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does the chatbot just say 'Sorry'?",
    "p": "A blank text box hides what is possible. Good chats show you.",
    "gain": [
     "Show what an assistant can do",
     "Design the fallback first",
     "Choose buttons or free text"
    ]
   },
   {
    "k": "idea",
    "h": "A text box hides what's possible",
    "p": "Open with what it can do and a few example prompts.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Blank box",
      "items": [
       "What can it do?",
       "Users guess"
      ]
     },
     "b": {
      "l": "Starter prompts",
      "items": [
       "Shows what it can do",
       "Teaches phrasing"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Four rules for good replies",
    "p": "Grice's maxims: say enough, say true things, stay relevant, be clear.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Quantity",
       "v": "Enough"
      },
      {
       "k": "Quality",
       "v": "True"
      },
      {
       "k": "Relation",
       "v": "Relevant"
      },
      {
       "k": "Manner",
       "v": "Clear"
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which fallback message helps most?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Sorry, I didn't get that."
     },
     {
      "t": "B",
      "text": "Please rephrase your question."
     },
     {
      "t": "C",
      "text": "I can't do that. Track an order, or talk to a person?"
     }
    ],
    "why": "C. A good fallback names what failed and offers concrete ways forward, including a human."
   },
   {
    "k": "idea",
    "h": "Confirm in proportion to risk",
    "p": "Low stakes: just act. Sending a payment: restate it and ask first.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Change theme",
       "v": "Just do it"
      },
      {
       "k": "Send payment",
       "v": "Confirm first",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Buttons beat typing for some tasks",
    "p": "Dates, choices and comparisons are quicker with structured controls inside the chat.",
    "v": {
     "type": "chips",
     "items": [
      "Buttons",
      "Date picker",
      "Cards",
      "Lists",
      "Free text"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Script a six-turn chat for one task. Add three misunderstandings and repairs. Mark which steps should be buttons."
   },
   {
    "k": "done",
    "takeaways": [
     "Say what the assistant can do and offer example prompts.",
     "Design repair paths first, with an easy route to a human.",
     "Mix buttons with free text; do not pass a bot off as a person."
    ]
   }
  ]
 },
 "66": {
  "mins": 3,
  "real": {
   "h": "A weather forecast",
   "p": "A forecast gives a chance of rain, not a promise. You decide about the umbrella.",
   "also": "A Wikipedia footnote puts the source one click away.",
   "v": {
    "type": "steps",
    "items": [
     "Forecast shows a chance",
     "You judge the risk",
     "You choose: umbrella or not"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Should users trust the AI more?",
    "p": "No. They should trust it exactly as much as it deserves.",
    "gain": [
     "Aim for calibrated trust",
     "Make checking an answer cheap",
     "Test whether explanations catch errors"
    ]
   },
   {
    "k": "idea",
    "h": "Calibrated trust beats maximum trust",
    "p": "Too little means disuse. Too much means missed errors, even for experts.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Too low",
       "v": "Disuse"
      },
      {
       "k": "Calibrated",
       "v": "Right reliance",
       "on": 1
      },
      {
       "k": "Too high",
       "v": "Overreliance"
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Make checking cheap",
    "p": "Show sources, confidence and limits where the decision happens.",
    "v": {
     "type": "chips",
     "items": [
      "Sources",
      "Confidence",
      "Visible limits",
      "Review step"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which AI answer helps you spot errors?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Just the answer"
     },
     {
      "t": "B",
      "text": "The answer, plus sources you can open"
     },
     {
      "t": "C",
      "text": "The answer in a warm, confident tone"
     }
    ],
    "why": "B. Sources make verification cheap. Warm, confident language raises perceived competence whatever the accuracy."
   },
   {
    "k": "idea",
    "h": "Explanations can persuade without informing",
    "p": "A plausible story can raise trust even when the output is wrong.",
    "v": {
     "type": "compare",
     "a": {
      "l": "The risk",
      "items": [
       "Sounds convincing",
       "Trust rises, errors missed"
      ]
     },
     "b": {
      "l": "The test",
      "items": [
       "Plant an error",
       "See if people catch it"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Four jobs for an explanation",
    "p": "Why it happened, whether to rely, how to change it, how to contest it.",
    "v": {
     "type": "steps",
     "items": [
      "Understand why",
      "Decide whether to rely",
      "Change the outcome",
      "Contest a decision"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write one AI output three ways: bare, with a reason, with sources. Plan a test that plants an error."
   },
   {
    "k": "done",
    "takeaways": [
     "Aim for calibrated trust, not maximum trust.",
     "Automation bias catches experts too, so make verification cheap.",
     "Judge explanations by whether people catch errors, not whether they like them."
    ]
   }
  ]
 },
 "67": {
  "mins": 3,
  "real": {
   "h": "Suggested email replies",
   "p": "Some email apps offer a few short replies. You tap one, edit it, or ignore them.",
   "also": "Notice how little typing the starting point saves you.",
   "v": {
    "type": "steps",
    "items": [
     "See suggestions",
     "Tap or edit one",
     "Or ignore them"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What do you type into a blank box?",
    "p": "Generative tools swap buttons for a prompt. Staring at it is hard.",
    "gain": [
     "Beat the blank-canvas problem",
     "Support steering and iteration",
     "Help people verify what is generated"
    ]
   },
   {
    "k": "idea",
    "h": "Your job becomes intent and judgement",
    "p": "Users stop operating controls. They state what they want and judge the result.",
    "v": {
     "type": "steps",
     "items": [
      "Specify intent",
      "Generate",
      "Judge",
      "Refine"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Beat the blank canvas",
    "p": "Offer starters, templates and structured inputs next to the text.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Blank box",
      "items": [
       "Empty prompt",
       "No hints"
      ]
     },
     "b": {
      "l": "Guided start",
      "items": [
       "Example prompts",
       "Templates with slots"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "One paragraph is off. What should you do?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Edit just that paragraph"
     },
     {
      "t": "B",
      "text": "Regenerate everything"
     },
     {
      "t": "C",
      "text": "Start a new chat"
     }
    ],
    "why": "A. Direct editing of one part beats regenerating everything and losing what already works."
   },
   {
    "k": "idea",
    "h": "Let people steer and go back",
    "p": "Variations, partial edits, parameters and history make exploring safe.",
    "v": {
     "type": "chips",
     "items": [
      "Variations",
      "Branching",
      "Partial edits",
      "Parameters",
      "History and undo"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Show where output came from",
    "p": "Add citations, AI labels and a preview before anything sends or deletes.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Claims",
       "v": "Sources"
      },
      {
       "k": "Content",
       "v": "AI label"
      },
      {
       "k": "Actions",
       "v": "Preview",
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
    "p": "Sketch one generative feature's loop: start, refine, verify, recover. Mark one step where a slider beats another prompt."
   },
   {
    "k": "done",
    "takeaways": [
     "Generative UIs shift effort from commands to stating intent and judging output.",
     "Beat the blank canvas, and support variations, partial edits and history.",
     "Show sources and previews; combine prompts with direct manipulation."
    ]
   }
  ]
 },
 "68": {
  "mins": 3,
  "real": {
   "h": "A lift announcing floors",
   "p": "Many lifts chime and announce the floor, so you need no screen.",
   "also": "Notice how short the spoken message is.",
   "v": {
    "type": "steps",
    "items": [
     "Chime",
     "Short voice message",
     "Doors open"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why is a voice menu so annoying?",
    "p": "Without a screen you cannot scan, skip or glance back.",
    "gain": [
     "Keep prompts short, question last",
     "Limit spoken options to two or three",
     "Plan for misheard words"
    ]
   },
   {
    "k": "idea",
    "h": "Put the key information last",
    "p": "Listeners remember the latest words best, so end with the question.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Avoid",
      "items": [
       "Question, then details",
       "Details buried mid-sentence"
      ]
     },
     "b": {
      "l": "Do this",
      "items": [
       "Details first",
       "Question as the last words"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Offer two or three options",
    "p": "More strains memory. Let people ask to hear more.",
    "v": {
     "type": "stat",
     "big": "2 or 3",
     "label": "Spoken choices at a time"
    }
   },
   {
    "k": "guess",
    "h": "The system mishears you twice. Next?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "Ask the same question again"
     },
     {
      "t": "B",
      "text": "Offer a screen or a person"
     },
     {
      "t": "C",
      "text": "Repeat it louder with all options"
     }
    ],
    "why": "B. After two failures, change route to a screen or a human. Never loop forever."
   },
   {
    "k": "idea",
    "h": "Say what it heard and did",
    "p": "Without a screen, use short sounds or a confirmation like 'Playing jazz'.",
    "v": {
     "type": "steps",
     "items": [
      "Heard: a short sound",
      "Working: a cue",
      "Done: a brief confirmation"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Give each job to the best mode",
    "p": "Voice for quick commands, screens for comparing, touch for picking visible things.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Voice",
       "v": "Commands"
      },
      {
       "k": "Screen",
       "v": "Compare"
      },
      {
       "k": "Touch",
       "v": "Select"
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
    "p": "Script a voice dialogue for ordering coffee. Count the turns and plan what happens after two misheard answers."
   },
   {
    "k": "done",
    "takeaways": [
     "Speech is linear: keep prompts short and put the question last.",
     "Limit spoken options, confirm actions, and make capabilities discoverable.",
     "Give each job to voice, screen or touch, and offer non-voice routes."
    ]
   }
  ]
 },
 "69": {
  "mins": 3,
  "real": {
   "h": "A car dashboard",
   "p": "The dials sit just below your line of sight, so you read them without turning your head.",
   "also": "Reading in a car can make you queasy: eyes see still, body feels motion.",
   "v": {
    "type": "steps",
    "items": [
     "Eyes on the road",
     "Glance slightly down",
     "Dials in view"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does VR make some people queasy?",
    "p": "Your eyes say you are moving. Your body says you are not.",
    "gain": [
     "Spot what causes motion discomfort",
     "Place content where bodies rest",
     "Size targets for gaze and pinch"
    ]
   },
   {
    "k": "idea",
    "h": "AR and VR sit on a continuum",
    "p": "Milgram and Kishino placed them on a range between real and virtual.",
    "v": {
     "type": "steps",
     "items": [
      "Real world",
      "Augmented reality",
      "Virtual reality"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Comfort comes first",
    "p": "Sensory conflict and lag cause sickness. Avoid camera moves the user does not control.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Risky",
      "items": [
       "Sudden camera spin",
       "Dropped frames"
      ]
     },
     "b": {
      "l": "Comfortable",
      "items": [
       "Teleport or short fades",
       "Stable ground in view"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Where should the main content sit?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Level with your eyes, close up"
     },
     {
      "t": "B",
      "text": "High above, far away"
     },
     {
      "t": "C",
      "text": "In front, slightly below eye level"
     }
    ],
    "why": "C. In front and slightly below eye level avoids constant head turning and keeps the body relaxed."
   },
   {
    "k": "idea",
    "h": "Make targets generous",
    "p": "Gaze and hand tracking are less precise than a mouse, so go bigger.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Mouse",
      "items": [
       "Precise pointing",
       "Small targets work"
      ]
     },
     "b": {
      "l": "Gaze and pinch",
      "items": [
       "Noisier pointing",
       "Larger, spaced targets"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Respect the room around you",
    "p": "Anchor content to surfaces, keep it legible on any background, never hide hazards.",
    "v": {
     "type": "chips",
     "items": [
      "Anchoring",
      "Contrast",
      "Occlusion",
      "Safety",
      "Recording signal"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Draw a side view of someone doing an AR task. Mark any pose held for seconds and redesign it."
   },
   {
    "k": "done",
    "takeaways": [
     "Presence breaks easily with lag, so keep tracking responsive.",
     "Avoid forced camera moves; give comfort options and easy exits.",
     "Put content in front and slightly low, with generous targets."
    ]
   }
  ]
 },
 "70": {
  "mins": 3,
  "real": {
   "h": "A map asking for your location",
   "p": "Phones ask for location permission when an app first needs it, such as 'near me'.",
   "also": "Notice you can usually change the choice later in settings.",
   "v": {
    "type": "steps",
    "items": [
     "Tap a map feature",
     "App asks, with a reason",
     "You choose"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why did that ad feel creepy?",
    "p": "Personalisation runs on data about you. Some uses feel helpful, others intrusive.",
    "gain": [
     "Apply five privacy principles",
     "Ask for consent at the right moment",
     "Spot creepy and risky inferences"
    ]
   },
   {
    "k": "idea",
    "h": "Privacy means the right flow",
    "p": "Contextual integrity: information should flow in ways that fit its context.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Breaks context",
      "items": [
       "Data used for unrelated targeting",
       "Inferences you never shared"
      ]
     },
     "b": {
      "l": "Fits context",
      "items": [
       "Location used for directions",
       "Name used on your receipt"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Five principles guide design",
    "p": "Collect little, use it for the stated purpose, explain it, give control.",
    "v": {
     "type": "chips",
     "items": [
      "Minimisation",
      "Purpose limits",
      "Transparency",
      "Control",
      "Private by default"
     ]
    }
   },
   {
    "k": "guess",
    "h": "When should an app ask for location?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "When you open the map feature"
     },
     {
      "t": "B",
      "text": "On first launch, before anything"
     },
     {
      "t": "C",
      "text": "Buried in the terms"
     }
    ],
    "why": "A. Just-in-time requests explain the benefit at the moment of need, so consent means something."
   },
   {
    "k": "idea",
    "h": "Make consent real",
    "p": "Plain language, least data by default, equal prominence for yes and no.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Weak consent",
      "items": [
       "Legal wording",
       "Big Accept, tiny Decline"
      ]
     },
     "b": {
      "l": "Real consent",
      "items": [
       "Plain language",
       "Equal Accept and Decline"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Personalise without overreach",
    "p": "Show why something is recommended, and let people edit what the system believes.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Creepiness",
       "v": "Explain why"
      },
      {
       "k": "Filter bubbles",
       "v": "Mix it up"
      },
      {
       "k": "Sensitive",
       "v": "Do not infer"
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
    "p": "Pick a data-collecting flow. For each field, note its purpose and what breaks without it. Then ask just-in-time."
   },
   {
    "k": "done",
    "takeaways": [
     "Privacy means information flowing appropriately for its context.",
     "Minimise data, limit purpose, explain, give control, default to private.",
     "Consent works when it is just-in-time, granular, plain and reversible."
    ]
   }
  ]
 },
 "71": {
  "mins": 3,
  "real": {
   "h": "A restaurant kitchen",
   "p": "The waiter is front stage. The kitchen and suppliers are back stage.",
   "also": "Next time food is late, guess which lane failed.",
   "v": {
    "type": "tiles",
    "items": [
     {
      "k": "Front stage",
      "v": "Waiter"
     },
     {
      "k": "Back stage",
      "v": "Kitchen",
      "on": 1
     },
     {
      "k": "Support",
      "v": "Suppliers"
     }
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why does a perfect app still fail?",
    "p": "Behind the screen, people and systems may let the customer down.",
    "gain": [
     "Separate front stage from back stage",
     "Draw the five blueprint layers",
     "Trace a failure to its cause"
    ]
   },
   {
    "k": "idea",
    "h": "Customers see only front stage",
    "p": "Staff and systems backstage decide whether the service really works.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Front stage",
      "items": [
       "Screens and emails",
       "Staff in view"
      ]
     },
     "b": {
      "l": "Back stage",
      "items": [
       "Staff out of view",
       "Systems and other teams"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "A blueprint has five layers",
    "p": "Each layer sits under the customer's step and shows what supports it.",
    "v": {
     "type": "steps",
     "items": [
      "Customer actions",
      "Physical evidence",
      "Front-stage actions",
      "Back-stage actions",
      "Support processes"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which map shows who fixes a late order?",
    "right": 2,
    "opts": [
     {
      "t": "A",
      "text": "Customer journey map"
     },
     {
      "t": "B",
      "text": "Persona poster"
     },
     {
      "t": "C",
      "text": "Service blueprint"
     }
    ],
    "why": "C. A blueprint adds back-stage actions and support processes, so you can trace a failure to its owner."
   },
   {
    "k": "idea",
    "h": "Build it from evidence",
    "p": "Interview customers and staff, observe, then review the draft with the people who run it.",
    "v": {
     "type": "steps",
     "items": [
      "Pick one persona and scenario",
      "Draw the customer journey",
      "Add lanes below each step",
      "Mark fail points",
      "Review with staff"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Blueprint an online return in five steps. Mark one fail point and its back-stage owner."
   },
   {
    "k": "done",
    "takeaways": [
     "Service design maps touchpoints, people and processes over time.",
     "A blueprint layers actions, evidence, front stage, back stage and support.",
     "Build it from observation, then review it with the staff."
    ]
   }
  ]
 },
 "72": {
  "mins": 3,
  "real": {
   "h": "A shower tap",
   "p": "You turn it, nothing changes, so you turn more. Then the heat arrives all at once.",
   "also": "That lag is a delay. Pause before the next change.",
   "v": {
    "type": "steps",
    "items": [
     "Turn the tap",
     "Nothing changes yet",
     "Turn again, then too hot"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Why did your fix make things worse?",
    "p": "Products sit inside loops. Pull one lever and others move later.",
    "gain": [
     "Spot reinforcing and balancing loops",
     "Allow for delays before overcorrecting",
     "Look for ways a metric gets gamed"
    ]
   },
   {
    "k": "idea",
    "h": "Stocks fill and drain",
    "p": "A stock is an accumulation, like active users. Flows such as sign-ups and churn change it.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Stock",
       "v": "Active users"
      },
      {
       "k": "Flow in",
       "v": "Sign-ups"
      },
      {
       "k": "Flow out",
       "v": "Churn",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Two loops drive most behaviour",
    "p": "Reinforcing loops amplify. Balancing loops resist and seek a target.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Reinforcing",
      "items": [
       "More users, more content",
       "More content, more users"
      ]
     },
     "b": {
      "l": "Balancing",
      "items": [
       "Queue grows, people leave",
       "Queue shrinks again"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "No change after a week. What now?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Wait and monitor, since effects lag"
     },
     {
      "t": "B",
      "text": "Make another change"
     },
     {
      "t": "C",
      "text": "Declare it failed"
     }
    ],
    "why": "A. Delays make effects arrive late. Changing again can make both effects land together and overcorrect."
   },
   {
    "k": "idea",
    "h": "Behaviour reveals real purpose",
    "p": "If a design rewards time on site, that is its working goal.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Says",
       "v": "Connect people"
      },
      {
       "k": "Does",
       "v": "Rewards time",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Draw it before you ship it",
    "p": "Loop diagrams and pre-mortems expose hidden assumptions and ways to game a metric.",
    "v": {
     "type": "steps",
     "items": [
      "Name the variables",
      "Draw plus and minus arrows",
      "Label each loop",
      "Ask who could game it"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Draw a causal loop with one reinforcing and one balancing loop. Name a metric people could game."
   },
   {
    "k": "done",
    "takeaways": [
     "Systems thinking looks at stocks, flows, loops, delays and purpose.",
     "Reinforcing loops amplify; balancing loops resist, and growth often stalls there.",
     "Allow for delays before declaring success or failure."
    ]
   }
  ]
 },
 "73": {
  "mins": 3,
  "real": {
   "h": "A recipe's numbered steps",
   "p": "Steps look tidy, but real cooking means tasting, adjusting and going back.",
   "also": "A design thinking diagram is the recipe, not the kitchen.",
   "v": {
    "type": "compare",
    "a": {
     "l": "On paper",
     "items": [
      "Step 1, 2, 3",
      "No going back"
     ]
    },
    "b": {
     "l": "In practice",
     "items": [
      "Taste and adjust",
      "Loop back"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Did a five-step poster solve it?",
    "p": "Design thinking spread widely and drew serious criticism. Both matter.",
    "gain": [
     "Name what design thinking gets right",
     "Spot its main criticisms",
     "Use it as a map, not a recipe"
    ]
   },
   {
    "k": "idea",
    "h": "Five things it gets right",
    "p": "Start with people, diverge first, prototype early, iterate, collaborate.",
    "v": {
     "type": "chips",
     "items": [
      "Human-centred",
      "Diverge first",
      "Prototype",
      "Iterate",
      "Collaborate"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Real design is messy, not linear",
    "p": "Stage diagrams suggest a tidy path. Real projects loop and reframe.",
    "v": {
     "type": "compare",
     "a": {
      "l": "The poster",
      "items": [
       "Five tidy stages",
       "One straight line"
      ]
     },
     "b": {
      "l": "The real thing",
      "items": [
       "Loops and reframing",
       "Messy and uncertain"
      ]
     }
    }
   },
   {
    "k": "guess",
    "h": "Which is a fair criticism?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "It involves too much sketching"
     },
     {
      "t": "B",
      "text": "A one-day workshop is not real research"
     },
     {
      "t": "C",
      "text": "It never involves users"
     }
    ],
    "why": "B. Short empathy exercises are not sustained research, so teams can confirm assumptions and mistake a few chats for understanding."
   },
   {
    "k": "idea",
    "h": "Critics also ask about power",
    "p": "Who decides, who benefits and who bears the risk can go unasked.",
    "v": {
     "type": "chips",
     "items": [
      "Who decides?",
      "Who benefits?",
      "Who bears risk?"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Use it as a map",
    "p": "Move between stages as evidence demands, keep real research, and measure outcomes.",
    "v": {
     "type": "steps",
     "items": [
      "Frame the problem carefully",
      "Move between stages",
      "Do real research",
      "Check what changed"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Draw a past project's real path, loops included. Compare it with the five-stage diagram."
   },
   {
    "k": "done",
    "takeaways": [
     "Design thinking has scholarly roots and a popular, commercial form.",
     "Strengths: people first, divergence, prototyping, iteration. Weaknesses: oversimplified process, shallow research.",
     "Treat it as a map, keep research rigorous, and measure outcomes."
    ]
   }
  ]
 },
 "74": {
  "mins": 3,
  "real": {
   "h": "A suggestion box versus a vote",
   "p": "A box only collects ideas. A residents' vote hands people the decision.",
   "also": "Next time you are asked for input, ask who decides.",
   "v": {
    "type": "compare",
    "a": {
     "l": "Suggestion box",
     "items": [
      "Ideas collected",
      "Others decide"
     ]
    },
    "b": {
     "l": "Residents vote",
     "items": [
      "Ideas collected",
      "People decide"
     ]
    }
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "Do users decide or just get asked?",
    "p": "Participatory design gives affected people real power over the design.",
    "gain": [
     "Tell input from real decision power",
     "Pick a co-design method",
     "Include and pay participants fairly"
    ]
   },
   {
    "k": "idea",
    "h": "Partners, not data sources",
    "p": "Sanders and Stappers describe a shift from designing for users to designing with them.",
    "v": {
     "type": "compare",
     "a": {
      "l": "For users",
      "items": [
       "Observe and interpret",
       "Decide privately"
      ]
     },
     "b": {
      "l": "With users",
      "items": [
       "Share the work",
       "Share decisions"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Arnstein's ladder tests real power",
    "p": "Higher rungs give people more of the decision. Consultation alone sits low.",
    "v": {
     "type": "rank",
     "rows": [
      {
       "t": "Citizen control",
       "w": 100
      },
      {
       "t": "Partnership",
       "w": 66
      },
      {
       "t": "Consultation",
       "w": 34
      }
     ]
    }
   },
   {
    "k": "guess",
    "h": "A workshop ends. What builds trust?",
    "right": 0,
    "opts": [
     {
      "t": "A",
      "text": "Report back what you did and why"
     },
     {
      "t": "B",
      "text": "Keep the ideas, decide privately"
     },
     {
      "t": "C",
      "text": "Send a thank-you email"
     }
    ],
    "why": "A. Share what was learned and what was done, and credit contributions. Trust takes longer than one workshop."
   },
   {
    "k": "idea",
    "h": "Use hands-on methods",
    "p": "Toolkits, paper prototypes, games and future workshops draw out what words cannot.",
    "v": {
     "type": "chips",
     "items": [
      "Toolkits",
      "Paper prototypes",
      "Design games",
      "Future workshops",
      "Role-play"
     ]
    }
   },
   {
    "k": "idea",
    "h": "Remove barriers to taking part",
    "p": "Pay people, choose accessible venues and formats, and include those at the margins.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Usual suspects",
      "items": [
       "Unpaid time",
       "Only the articulate and available"
      ]
     },
     "b": {
      "l": "Fair",
      "items": [
       "Paid for expertise",
       "Varied ways to contribute"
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
    "p": "List where users join your project. Place each on Arnstein's ladder and raise one. Plan to pay participants."
   },
   {
    "k": "done",
    "takeaways": [
     "Participatory design gives affected people real decision power.",
     "Arnstein's ladder tests whether participation is genuine or token.",
     "Pay participants, include the margins, and report back what changed."
    ]
   }
  ]
 },
 "75": {
  "mins": 3,
  "real": {
   "h": "A dystopian novel",
   "p": "Nineteen Eighty-Four gets readers debating surveillance through an invented world.",
   "also": "Next time a film shows a future gadget, ask: would I want it?",
   "v": {
    "type": "steps",
    "items": [
     "Invent a world",
     "Show its everyday rules",
     "Readers argue about it"
    ]
   }
  },
  "cards": [
   {
    "k": "hook",
    "h": "What if your feature caused a problem?",
    "p": "Speculative design builds fictional things to question futures, not predict them.",
    "gain": [
     "Tell speculation from prediction",
     "Make an artefact from a future world",
     "Spot the main criticisms"
    ]
   },
   {
    "k": "idea",
    "h": "Questions, not answers",
    "p": "Dunne and Raby contrast design that affirms with design that questions.",
    "v": {
     "type": "compare",
     "a": {
      "l": "Affirmative design",
      "items": [
       "Solves a problem",
       "Sells a product"
      ]
     },
     "b": {
      "l": "Critical design",
      "items": [
       "Asks a question",
       "Opens a debate"
      ]
     }
    }
   },
   {
    "k": "idea",
    "h": "Make a world, then an object",
    "p": "Extrapolate a trend, then craft an artefact from that world.",
    "v": {
     "type": "steps",
     "items": [
      "Pick a trend and its tensions",
      "Imagine it becoming ordinary",
      "Make an artefact from that world",
      "Show it, invite reaction",
      "Reflect on responses"
     ]
    }
   },
   {
    "k": "guess",
    "h": "Which is speculation, not prediction?",
    "right": 1,
    "opts": [
     {
      "t": "A",
      "text": "A forecast that this trend arrives by 2035"
     },
     {
      "t": "B",
      "text": "A fictional contract from a world where it has"
     },
     {
      "t": "C",
      "text": "A sales pitch for the product"
     }
    ],
    "why": "B. Speculation widens the futures we consider and invites debate. Predictions and pitches narrow them."
   },
   {
    "k": "idea",
    "h": "Futures come in a cone",
    "p": "Possible futures widen with distance. Probable, plausible and preferable sit inside.",
    "v": {
     "type": "tiles",
     "items": [
      {
       "k": "Probable",
       "v": "Likely"
      },
      {
       "k": "Plausible",
       "v": "Could happen"
      },
      {
       "k": "Preferable",
       "v": "Wanted",
       "on": 1
      }
     ]
    }
   },
   {
    "k": "idea",
    "h": "Ask whose futures these are",
    "p": "Critics say it centres privileged views, preaches to the converted, and lacks accountability.",
    "v": {
     "type": "chips",
     "items": [
      "Whose futures?",
      "Preaching to the converted",
      "Too oblique",
      "Lack of accountability"
     ]
    }
   },
   {
    "k": "real"
   },
   {
    "k": "try",
    "h": "Your 10-minute try",
    "p": "Write a news item from ten years ahead where your feature caused a problem. List its hidden assumptions."
   },
   {
    "k": "done",
    "takeaways": [
     "Speculative design uses fiction to question assumptions and debate futures.",
     "It widens the futures we consider; it does not predict or sell.",
     "Record audience reactions, and ask whose futures are imagined."
    ]
   }
  ]
 }
});
