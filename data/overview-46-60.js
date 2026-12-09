window.DW_OVERVIEW = window.DW_OVERVIEW || {};
Object.assign(window.DW_OVERVIEW, {
 "46": {
  "scenes": [
   {
    "say": "Your app has forty slightly different cards and a button that is blue in six places. How did that happen? Nobody composed it on purpose.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Here you can see one search field built from atoms, grouped into a molecule, then placed in a header organism.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Atomic design has five levels. Atoms, molecules, organisms, templates and pages. Each level is built from the one below it.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here a card is a frame with named slots. You drop existing parts in, instead of adding yet another option.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Here is a good rule for building parts. Configure the small things, compose the large things, and always test pages with real content.",
    "show": {
     "t": "points",
     "h": "Configure small, compose large",
     "items": [
      "Configure buttons: size, variant",
      "Compose cards with slots",
      "Test pages with real content"
     ]
    }
   },
   {
    "say": "Do not waste hours arguing whether something is a molecule or an organism. It is a mental model, not a filing system.",
    "show": {
     "t": "quote",
     "text": "Think in parts and wholes, not in taxonomy."
    }
   },
   {
    "say": "Remember this. Change the smallest part and the whole system follows. Today, audit one screen and circle every repeated element.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "47": {
  "scenes": [
   {
    "say": "You built a great component library, and nobody uses it. People cannot find it, trust it, or understand it. That is a product problem.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Here is a good doc page. It has a live example, usage rules, properties and accessibility notes, all in one place.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Good docs answer seven questions a busy person asks, from when to use it, to how it looks, to what changed.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Governance spreads ownership from one person, to a central team, to many teams. Each model trades speed against consistency.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "This board shows every request with a visible stage and an owner. A clear no with a reason beats silent delay.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "A common mistake is leaving docs untouched. Stale docs are worse than none, so give every page an owner and a review date.",
    "show": {
     "t": "points",
     "h": "Fix stale docs",
     "items": [
      "Name an owner",
      "Add a review date",
      "Say no with reasons"
     ]
    }
   },
   {
    "say": "Remember, a design system is a product and its users are customers. Today, check the last review date on your most used doc.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "48": {
  "scenes": [
   {
    "say": "You flip a colour palette to dark, and suddenly the text glares and the colours vibrate. Dark mode is harder than inversion.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Here you can see the problem. Pure inversion gives harsh black and glare. A designed theme uses dark grey, softer text and a lighter accent.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Components use only role names. Swap the mapping from names to values, and the whole theme changes without editing any component.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "One token name per role, and the theme decides its value. Components never hard code a colour.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Check these things in every dark theme you design, before you ship it to people who use it at night.",
    "show": {
     "t": "points",
     "h": "Design dark deliberately",
     "items": [
      "Dark grey, not pure black",
      "Lighter surfaces show elevation",
      "Recheck contrast, four point five to one"
     ]
    }
   },
   {
    "say": "The myth is that dark mode is simply better for eyes. The evidence is mixed, so offer the choice and respect system settings.",
    "show": {
     "t": "quote",
     "text": "Offer the choice; do not assume dark is better."
    }
   },
   {
    "say": "Remember, dark mode is a second theme, made manageable by role named tokens. Today, check one screen of yours in dark mode.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "49": {
  "scenes": [
   {
    "say": "A designer throws a mockup over the wall. Engineers find missing states, no error copy and a surprise on mobile. Handoff has failed.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Engineers need numbers, tokens and states, not just a picture. Here you can see spacing, sizes, type styles and variants called out.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Here are eight things engineers need. A happy path frame covers almost none of them, so every other decision lands on someone with less context.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Better handoff is continuous. Here you see work shared before and after the build, so the final handoff is small and uneventful.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "When you check the build, compare it with the design and log each mismatch with a precise value, like in this picture.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "The mistake is treating handoff as a baton pass. The fix is to involve engineers early, when feasibility problems are cheap to fix.",
    "show": {
     "t": "points",
     "h": "Work together early",
     "items": [
      "Share words for states and tokens",
      "Define ready and done",
      "Skip single pixel nitpicks"
     ]
    }
   },
   {
    "say": "Remember, handoff is a conversation, not a moment. Today, invite an engineer to review your current design before it is finished.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "50": {
  "scenes": [
   {
    "say": "Your team says make it accessible, but nobody can say what done looks like. WCAG gives you testable criteria.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "WCAG organises every criterion into four principles, remembered as POUR. Perceivable, operable, understandable and robust.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here you can see POUR in four panels. Each principle asks a different question about the same interface.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Conformance has three levels. Most contracts target the middle one, AA, which asks for four point five to one contrast on normal text.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "Here are three real grey pairs on white. One fails, one just passes AA, and one passes the highest level.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "The myth is that meeting every criterion guarantees a good experience. It does not. WCAG is a floor, not a ceiling.",
    "show": {
     "t": "quote",
     "text": "WCAG is a floor, not a ceiling."
    }
   },
   {
    "say": "Remember, accessibility becomes testable with POUR and the AA level. Today, check one text colour in a contrast checker.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "51": {
  "scenes": [
   {
    "say": "A screen reader user opens your page, and your fancy styled button does not exist. It has no role and no focus. It is invisible.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Screen readers do not read pixels. Here you can see the page beside the accessibility tree of roles and names that they actually use.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Markup becomes a tree, and the tree becomes speech. So the right element matters more than the right look.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here an icon with no name is announced as just button. Add a name, and the same control makes sense.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Prefer native elements. ARIA adds meaning but no behaviour, so a native button beats a div with ARIA every time.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "A common mistake is using a placeholder as a label. The fix is a visible label on every form control.",
    "show": {
     "t": "points",
     "h": "Name everything",
     "items": [
      "Visible labels on inputs",
      "Text names for icon buttons",
      "Alt text states purpose"
     ]
    }
   },
   {
    "say": "Remember, use the right element for the job and name it. Today, tab through your page with a screen reader on for one minute.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "52": {
  "scenes": [
   {
    "say": "You unplug your mouse, and suddenly you cannot get past the menu. That is daily life for many people.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Native elements follow a basic key model. Tab moves, Enter activates, Space toggles, arrows move within widgets and Escape closes.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here you can see tab order following reading order, with a clearly visible focus ring on the current control.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "A skip link appears on the first Tab and jumps straight past repeated navigation to the content.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "When a modal opens, focus goes in and stays in. When it closes, focus returns to the trigger.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The classic mistake is removing the focus outline because it looks ugly. Replace it, never delete it.",
    "show": {
     "t": "points",
     "h": "A good focus ring",
     "items": [
      "Solid, about two pixels",
      "Three to one contrast",
      "Same everywhere"
     ]
    }
   },
   {
    "say": "Remember, if it cannot be used by keyboard alone, it excludes people. Today, put your mouse aside and tab through one flow.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "53": {
  "scenes": [
   {
    "say": "You rewrite a form three times, and users still get lost. The problem may not be the words. It may be the effort.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Plain labels, one task per step and visible help reduce effort for everyone. Here you can see a confusing form beside a clear one.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Cognitive accessibility covers many people, with very different needs. Six barriers each have a design response that reduces effort.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Designing with people matters. Here, what you hear in sessions becomes grouped notes that the team can act on.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Here you can see five short rules that compress most cognitive accessibility guidance into something you can remember.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is relying on memory when the screen could hold the information. Show it instead.",
    "show": {
     "t": "points",
     "h": "Never rely on memory",
     "items": [
      "Show the review summary",
      "Warn before timeouts",
      "Save progress"
     ]
    }
   },
   {
    "say": "Remember, make the next step obvious and give people time, control and a way back. Today, remove one thing from a form.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "54": {
  "scenes": [
   {
    "say": "You design for one hand because someone broke an arm. Then you realise a parent holding a baby needs exactly the same thing.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Here you can see one mismatch that can be permanent, temporary or situational. Solving it helps many people.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "This grid shows one arm use across permanent, temporary and situational limits. One need, one solution.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Ramps built for wheelchair users also serve strollers, suitcases, bikes and delivery carts. That is the curb cut effect.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Accessibility is the outcome, universal design is the goal, and inclusive design is the method.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is designing for the average user. Exclusion happens at the edges, so involve edge users early and pay them fairly.",
    "show": {
     "t": "quote",
     "text": "Exclusion happens when we design only for the default."
    }
   },
   {
    "say": "Remember, limits are permanent, temporary or situational, so solving for one helps many. Today, ask who your design leaves out.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "55": {
  "scenes": [
   {
    "say": "Your button says Submit in English and fits perfectly. In German it overflows. Translating the words was the easy part.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Internationalisation prepares the product. Localisation adapts it to one place. Do the first before the second.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here the same button label needs thirty to one hundred percent more room, so fixed width buttons break.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "In right to left languages the layout mirrors, but logos, numbers and media controls keep their direction.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Many things vary by place, so do not hard code your assumptions about any of these, whatever market you start in.",
    "show": {
     "t": "points",
     "h": "Do not hard code",
     "items": [
      "Dates, numbers, currency",
      "Names and plurals",
      "Colour meanings"
     ]
    }
   },
   {
    "say": "The mistake is gluing text together from pieces. Use whole sentences with placeholders, so translators can reorder words.",
    "show": {
     "t": "quote",
     "text": "Whole sentences with placeholders, never glued fragments."
    }
   },
   {
    "say": "Remember, plan for other places from the start, because retrofitting costs far more. Today, check where your layout would break with longer text.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "56": {
  "scenes": [
   {
    "say": "Your error message says Invalid input. The reader is stressed and has no idea what to do. Plain language fixes that.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Plain language is not dumbing down. It lets your actual reader find, understand and act the first time.",
    "show": {
     "t": "quote",
     "text": "Plain language is not dumbing down."
    }
   },
   {
    "say": "Here you see an inverted pyramid. Put the main point first, then support it with detail.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here a dialog says what happened, why, and what to do next, with a button that names the action.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Specific verbs and fixable errors beat vague labels. You can see the contrast in this comparison.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is using your own jargon. Research the words real users use. If they say bill, do not write invoice.",
    "show": {
     "t": "points",
     "h": "Write for real readers",
     "items": [
      "Short, active sentences",
      "Concrete words",
      "Test with real readers"
     ]
    }
   },
   {
    "say": "Remember, write so your reader can act the first time. Today, rewrite one error message to say what, why and how to fix.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "57": {
  "scenes": [
   {
    "say": "You ship a beautiful feature, and nobody uses it. You designed the thing right, but not the right thing.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Output is the screens you ship. Outcome is a change in behaviour that you can see in a metric.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Marty Cagan names four risks. Value, usability, feasibility and business viability. Designers own usability but should engage with all four.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here options sit on an impact and effort grid. The top left corner comes first.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "An opportunity solution tree stops you jumping from goal straight to feature. It leads you to the smallest experiment.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is thinking a minimum viable product means low quality. It means the smallest thing that lets you learn.",
    "show": {
     "t": "points",
     "h": "Match quality to risk",
     "items": [
      "MVP means smallest test",
      "Money and safety need care",
      "Speak in outcomes"
     ]
    }
   },
   {
    "say": "Remember, aim at outcomes, weigh four risks, test small. Today, write a problem statement without a solution in it.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "58": {
  "scenes": [
   {
    "say": "Your boss asks if the redesign worked. You say people seem to like it. That is not an answer.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Behavioural data shows what people do. Attitudinal data captures what they say and feel. The strongest measurement combines both.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "The HEART framework offers five categories, happiness, engagement, adoption, retention and task success. You rarely need all five.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Here is the System Usability Scale. It gives a zero to one hundred score. Sixty eight is the average, not a pass mark of fifty.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Remember what SUS is. Ten items, a score from zero to one hundred, and it is not a percentage.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The trap is chasing a number. When a measure becomes a target, it stops being a good measure. Tie each metric to a decision.",
    "show": {
     "t": "points",
     "h": "Use metrics well",
     "items": [
      "Tie to a decision",
      "Baseline first",
      "Add a counter metric"
     ]
    }
   },
   {
    "say": "Remember, turn experience into signals, and tie each one to a decision. Today, pick one goal and name its signal.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "59": {
  "scenes": [
   {
    "say": "Your team argues over a green button or a blue one. An A B test can settle it, if you run it fairly.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Here you see two variants and one random split. A fair test has one change and a stated hypothesis.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "Decide everything before you look at results. The plan covers hypothesis, primary metric, guardrails and sample size.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "Variant B looks higher, but the error bars overlap, so this result is not yet conclusive.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Stopping early inflates false positives. Fix the sample size and wait.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is peeking at results and stopping when they look good. A p value is not the chance that the variant is better.",
    "show": {
     "t": "points",
     "h": "Test with discipline",
     "items": [
      "Fix sample size first",
      "Do not peek",
      "Watch guardrail metrics"
     ]
    }
   },
   {
    "say": "Remember, an A B test shows what happened, not why. Today, write a hypothesis using the words because and cause.",
    "show": {
     "t": "recap"
    }
   }
  ]
 },
 "60": {
  "scenes": [
   {
    "say": "Analytics says half of your users leave checkout. It does not say why. You need numbers and people.",
    "show": {
     "t": "title"
    }
   },
   {
    "say": "Quantitative methods tell you how many and how much. Qualitative methods tell you why. Using one alone creates predictable errors.",
    "show": {
     "t": "points",
     "h": "Two kinds of evidence",
     "items": [
      "Numbers show what",
      "People show why",
      "One method misleads"
     ]
    }
   },
   {
    "say": "Here analytics shows where and how much, and interviews explain why. Together they point to a fix.",
    "show": {
     "t": "illus",
     "i": 0
    }
   },
   {
    "say": "This map places every method on two axes. Mixing methods covers more of it.",
    "show": {
     "t": "fig",
     "i": 0
    }
   },
   {
    "say": "In the checkout example, each method supplied what the others could not.",
    "show": {
     "t": "fig",
     "i": 1
    }
   },
   {
    "say": "The mistake is cherry picking. Pair every number with a story and state your confidence honestly. This slide shows the way.",
    "show": {
     "t": "illus",
     "i": 1
    }
   },
   {
    "say": "Remember, numbers show what, people show why. Today, pair one metric you track with one customer conversation.",
    "show": {
     "t": "recap"
    }
   }
  ]
 }
});
