export default {
  n: 1,
  slug: "ui-ux-fundamentals",
  title: "UI/UX Fundamentals",
  tagline:
    "What design is, who it serves, and the laws behind how people use screens.",
  objectives: [
    "Explain the difference between UI and UX with real examples",
    "Describe the role of a UI/UX designer on a website project",
    "Apply design thinking and human-centered design at a basic level",
    "Recognise Gestalt principles and the major UX laws in live interfaces",
    "Spot cognitive-load, affordance and expectation problems in a website",
  ],
  useCases: [
    'A restaurant owner asks why visitors leave the booking page — you can name the usability problem, not just "make it prettier".',
    'A developer asks for "a quick UI tweak" — you know when the real fix is UX (flow) and when it is UI (presentation).',
  ],
  lessons: [
    {
      id: "L01-01",
      title: "UI, UX and the designer’s role",
      minutes: 20,
      summary:
        "Separate what a product looks like from how it works for people, and see where a designer fits in a website project.",
      sections: [
        {
          h: "UI: what people see and touch",
          p: [
            "User Interface (UI) design is everything on the screen: layout, text, colour, buttons, forms, icons and images. It also covers how a control looks when you point at it, select it, make a mistake, or cannot use it yet.",
            "Good UI makes the next step obvious. The page looks consistent, so people feel they can trust it.",
          ],
        },
        {
          h: "UX: how it feels to get something done",
          p: [
            "User Experience (UX) design is about whether a person can reach their goal. It includes research, page structure, wording, the order of steps, speed and help when something goes wrong.",
            'Ask two questions. UI: "What does it look like, and how do I use it?" UX: "Does it solve my problem easily, and do I trust it?" A beautiful page with a confusing checkout still has bad UX.',
          ],
        },
        {
          h: "Website design and product design",
          p: [
            "A website usually has to explain and persuade. Visitors arrive from a search or an ad and decide quickly whether to stay, call, book or buy.",
            "A product is something people use again and again, such as a banking app or a dashboard. Here the focus is on making repeated tasks quick and easy. An online shop is a bit of both.",
            "On a website project, the designer usually asks the client questions, studies users, plans the pages, sketches layouts, designs the screens, tests them and hands them to the developer.",
          ],
        },
      ],
      points: [
        "UI is the visible, interactive surface; UX is the whole journey to a goal",
        "A good-looking interface can still have poor UX",
        "Website design prioritises communication and conversion; product design prioritises repeated tasks",
        "A designer works across research, structure, visuals, testing and handover",
      ],
      example: {
        title: "One button, two different problems",
        text: 'On a café website, you can barely see the "Book a table" button because it is light grey. That is a UI problem. You find it and click, and the form asks for 14 details, including your home address, just to reserve a table. That is a UX problem. A brighter button helps people start, but only a shorter form helps them finish.',
      },
      useCase:
        'When a client says "the site feels old", ask whether they mean the look (UI), the difficulty of finding things (UX), or both — each leads to different work.',
      exercise:
        "Open a local business website. Write two columns: three UI observations and three UX observations. For each UX observation, state the user goal it blocks.",
      mistakes: [
        'Using "UX" as a synonym for "wireframes" or "UI" as a synonym for "colours"',
        "Starting with visual design before understanding the user’s goal",
        "Assuming a redesign automatically improves usability",
      ],
      visual: {
        type: "steps",
        data: [
          "Understand people",
          "Structure the journey",
          "Design the interface",
          "Test with users",
          "Refine",
        ],
      },
      check: {
        q: "A booking form asks for far more information than needed and users abandon it. This is primarily…",
        options: [
          "A UI problem (colour and font)",
          "A UX problem (effort and flow)",
          "A branding problem",
          "A hosting problem",
        ],
        answer: 1,
        why: "The friction comes from what the experience demands of the person (fields and effort). Styling may help, but the root cause is the flow and content requirements.",
      },
      resources: ["nngroup", "ixdf"],
    },
    {
      id: "L01-02",
      title:
        "Design thinking, human-centered design, usability and accessibility",
      minutes: 25,
      summary:
        "A working process for solving user problems, and the two quality bars every interface must meet.",
      sections: [
        {
          h: "Design thinking in five moves",
          p: [
            "Design thinking is a repeatable loop: Empathise (learn about people), Define (state the problem), Ideate (generate options), Prototype (make cheap versions), Test (learn and repeat). It is a loop, not a straight line — testing often sends you back to Define.",
          ],
        },
        {
          h: "Human-centered design",
          p: [
            "Human-centered design keeps real people and their context at the centre of decisions. It asks you to involve users early, test with them often, and design for their abilities, environments and devices — not for your own preferences or the client’s.",
          ],
        },
        {
          h: "Usability and accessibility",
          p: [
            "Usability is how effectively, efficiently and satisfyingly people can complete tasks. Common measures: learnability, efficiency, memorability, error rate and satisfaction.",
            "Accessibility is making sure people with different abilities — vision, hearing, motor, cognitive — and in different situations (sunlight, one hand, slow connection) can perceive, operate and understand the interface. It is a requirement, and it improves usability for everyone.",
          ],
        },
      ],
      points: [
        "Design thinking is an iterative loop: empathise, define, ideate, prototype, test",
        "Human-centered design means designing from real user needs and contexts",
        "Usability measures how well people can complete tasks",
        "Accessibility makes interfaces usable by people with different abilities and situations",
      ],
      example: {
        title: "Empathise → Test on a museum site",
        text: 'You interview visitors and learn most check opening hours on their phone while walking. You define the problem ("visitors cannot find hours quickly outdoors"), sketch three header ideas, prototype one with hours in the top bar, then test it with five people on a phone in daylight.',
      },
      useCase:
        'A client wants to skip research "to save time". You can explain that testing a cheap prototype early costs far less than rebuilding a wrong page after launch.',
      exercise:
        "Choose a daily annoyance (for example finding a bus timetable). Write one sentence for each of the five design-thinking stages describing what you would do.",
      mistakes: [
        'Treating accessibility as a late "extra" instead of a baseline',
        "Skipping the Define step and jumping straight to ideas",
        "Asking only colleagues instead of real users",
      ],
      visual: {
        type: "steps",
        data: [
          "Empathise",
          "Define",
          "Ideate",
          "Prototype",
          "Test",
          "↺ Iterate",
        ],
      },
      check: {
        q: "Which statement best describes design thinking?",
        options: [
          "A single linear checklist you finish once",
          "An iterative loop of understanding, defining, ideating, prototyping and testing",
          "A set of visual styling rules",
          "A method used only after development",
        ],
        answer: 1,
        why: "Design thinking loops: test results frequently send you back to redefine the problem or try new ideas.",
      },
      resources: ["ixdf", "w3cwai"],
    },
    {
      id: "L01-03",
      title: "Visual communication and the Gestalt principles",
      minutes: 25,
      summary:
        "How the human visual system groups what it sees, and how to use that to make pages instantly understandable.",
      sections: [
        {
          h: "Visual communication",
          p: [
            "Every visual choice communicates something: size signals importance, colour signals relationship or status, position signals order, spacing signals grouping. Visual communication is designing these signals so the interface tells the same story as the content.",
          ],
        },
        {
          h: "Gestalt principles you will use daily",
          p: [
            "Proximity: elements close together are seen as related — put a label next to its field, not mid-way to the next one. Similarity: elements that look alike are read as the same type — all links share a style. Common region: a shared background or border groups content, as cards do. Continuity: the eye follows lines and aligned edges. Closure: we complete incomplete shapes, so icons can be simple. Figure/ground: we separate subject from background, which is why modals dim the page behind them.",
          ],
        },
      ],
      points: [
        "Visual properties (size, colour, position, spacing) carry meaning",
        "Proximity and common region show which items belong together",
        "Similarity tells users which elements behave the same way",
        "Continuity and alignment guide the eye through a layout",
      ],
      example: {
        title: "Fixing a pricing section with proximity",
        text: "A pricing card has equal gaps between the plan name, price, features and button, so everything looks like one list. Tightening the gap between price and billing note, and widening the space before the button, creates three clear groups without adding any lines or boxes.",
      },
      useCase:
        'When a form feels "messy" but nothing is technically wrong, check proximity first: labels, hints and errors must sit visibly closer to their own field than to any other.',
      exercise:
        "Screenshot a busy web page. Draw rectangles around the groups you perceive. Then note which Gestalt principle created each group.",
      mistakes: [
        "Equal spacing everywhere, so nothing groups",
        "Using different styles for identical actions (breaks similarity)",
        "Adding borders everywhere instead of using spacing",
      ],
      visual: { type: "gestalt" },
      check: {
        q: "A field label is placed halfway between two inputs, so users match it to the wrong one. Which principle was violated?",
        options: ["Closure", "Proximity", "Figure/ground", "Continuity"],
        answer: 1,
        why: "Proximity says nearness implies relationship. The label should sit closer to its own field than to the neighbouring one.",
      },
      resources: ["lawsofux", "refactoringui"],
    },
    {
      id: "L01-04",
      title: "UX laws: Hick, Fitts, Jakob and Miller",
      minutes: 30,
      summary:
        "Four well-known heuristics, what they actually say, and where they are over-applied.",
      sections: [
        {
          h: "Hick’s Law",
          p: [
            'Decision time increases as the number and complexity of choices increases. Practical use: group navigation, reveal options progressively, and highlight a recommended default. Limit: it does not mean "never exceed five items" — a well-organised list of 30 products is fine; an unorganised one of seven is not.',
          ],
        },
        {
          h: "Fitts’s Law",
          p: [
            "The time to reach a target depends on its distance and size. Practical use: make primary buttons large enough, put frequent controls within easy reach (especially thumbs on mobile), and give small icon buttons generous hit areas (a common guideline is roughly 44×44 CSS pixels).",
          ],
        },
        {
          h: "Jakob’s Law",
          p: [
            "People spend most of their time on other sites, so they expect yours to work like those. Practical use: logo top-left links home, cart icon top-right, search looks like search. Break conventions only when the benefit is clear and you can teach the new pattern instantly.",
          ],
        },
        {
          h: "Miller’s Law and its limits",
          p: [
            'Short-term memory holds a limited number of items (often quoted as "7±2"). The popular misuse is capping menus or lists at seven. The real lesson: do not force people to remember information across screens — show it, and chunk long strings (phone numbers, card numbers) into groups.',
          ],
        },
      ],
      points: [
        "Hick: more and harder choices slow decisions — organise and prioritise options",
        "Fitts: bigger, closer targets are faster and easier to hit",
        "Jakob: users expect your site to behave like the sites they already know",
        "Miller: reduce memory load and chunk information; do not treat 7 as a hard limit",
      ],
      example: {
        title: "Mobile checkout button",
        text: 'A "Pay now" button is a thin 28px-high link at the top of the screen. Moving it to a full-width 48px button within thumb reach at the bottom applies Fitts’s Law; keeping the order summary visible above it respects Miller’s Law.',
      },
      useCase:
        "A client wants all 40 menu dishes visible at once. Hick’s Law suggests categories and filters, while Jakob’s Law suggests using familiar menu structures (starters, mains, desserts).",
      exercise:
        "Pick one website. Find one example for each of the four laws — either followed well or broken — and write one sentence on the effect on a first-time visitor.",
      mistakes: [
        'Quoting "7±2" as a rule to limit all menus',
        "Reducing choices so far that users cannot find what they need",
        "Treating laws as rules instead of heuristics to test",
      ],
      visual: { type: "fitts" },
      check: {
        q: "Which is the most accurate practical reading of Miller’s Law?",
        options: [
          "Menus must never have more than seven items",
          "Avoid making people memorise things across screens and chunk long information",
          "Every page needs exactly seven sections",
          "Users can only read seven words at a time",
        ],
        answer: 1,
        why: "The useful takeaway is about memory load: show information when needed and group long strings. It is not a hard limit on list length.",
      },
      resources: ["lawsofux", "nngroup"],
    },
    {
      id: "L01-05",
      title: "Cognitive load, affordances, expectations and common mistakes",
      minutes: 25,
      summary:
        "Why some interfaces feel effortless and others tiring, and the classic mistakes that cause the difference.",
      sections: [
        {
          h: "Cognitive load",
          p: [
            "Cognitive load is the mental effort needed to use an interface. Intrinsic load comes from the task itself (booking a flight is complex). Extraneous load is added by poor design — clutter, unclear labels, inconsistent patterns — and it is the part designers can remove.",
          ],
        },
        {
          h: "Affordances and signifiers",
          p: [
            "An affordance is what an object allows you to do; a signifier is the cue that tells you so. A button affords clicking; its shadow, fill and label are signifiers. When flat design removes all signifiers, people hesitate or miss interactive elements.",
          ],
        },
        {
          h: "User expectations and common mistakes",
          p: [
            'Expectations come from past experience: where things usually are, what words usually mean, how feedback usually behaves. Frequent mistakes include mystery-meat navigation (icons without labels), vague link text like "click here", low-contrast text, hiding the primary action, inconsistent components, no feedback after an action, and dense walls of text.',
          ],
        },
      ],
      points: [
        "Reduce extraneous cognitive load: clutter, ambiguity and inconsistency",
        "Signifiers tell people what is interactive and what will happen",
        "Match expectations unless you have a strong reason not to",
        "Recognise the common mistakes: unlabeled icons, low contrast, no feedback, hidden primary action",
      ],
      example: {
        title: 'The "ghost" button',
        text: 'A pale-grey text label on a white card is the only way to submit a form. It has no border, fill, or hover change. People scan right past it. Adding a filled style, clear label ("Send enquiry") and a visible focus/hover state restores the signifier.',
      },
      useCase:
        'During any website review, run a 60-second "hesitation test": note every moment where you pause to figure out what something is or does — each pause is a candidate problem.',
      exercise:
        "Choose a page you find tiring. List five sources of extraneous cognitive load and write a one-line fix for each.",
      mistakes: [
        'Removing labels to look "clean"',
        "Using the same style for clickable and non-clickable items",
        "Adding more content instead of clarifying existing content",
      ],
      visual: {
        type: "steps",
        data: [
          "Notice hesitation",
          "Name the cause",
          "Remove or clarify",
          "Re-check",
        ],
      },
      check: {
        q: "A designer removes all borders, fills and underlines from links and buttons. What is the likely result?",
        options: [
          "Lower cognitive load for everyone",
          "Weaker signifiers so people may miss what is clickable",
          "Better accessibility",
          "Faster loading only",
        ],
        answer: 1,
        why: "Signifiers communicate interactivity. Removing them can make interfaces look minimal but harder to use.",
      },
      resources: ["nngroup", "lawsofux"],
    },
  ],
  assignments: [
    {
      id: "L01-A1",
      title: "Analyze five websites",
      brief:
        "Pick five sites from different industries. For each, write what the site wants you to do, how quickly that is clear (seconds), and one strength and one weakness.",
      deliverable: "A table or document with five entries",
    },
    {
      id: "L01-A2",
      title: "Identify UI and UX problems",
      brief:
        "On one site, list at least three UI problems and three UX problems. Label each with the principle or law involved.",
      deliverable: "A labelled list with screenshots or descriptions",
    },
    {
      id: "L01-A3",
      title: "Explain good and bad navigation",
      brief:
        "Find one site with navigation that works and one where it does not. Explain, using Hick’s and Jakob’s Laws, why.",
      deliverable: "Two short written analyses",
    },
    {
      id: "L01-A4",
      title: "Compare two different experiences",
      brief:
        "Compare how two competing sites help a visitor complete the same task (for example book a table). Count steps, fields and decisions.",
      deliverable: "Side-by-side comparison",
    },
    {
      id: "L01-A5",
      title: "Write a UX problem statement",
      brief:
        'Write one problem statement in the form: "[User] needs a way to [goal] because [insight], but [barrier]."',
      deliverable: "One statement plus 2 sentences of justification",
    },
  ],
  completion: [
    "Complete all five lesson checklists, including each quick check",
    "Pass the Level 1 assessment at your configured pass mark",
    "Submit the practical task with evidence",
  ],
  assessment: {
    questions: [
      {
        type: "mcq",
        q: "Which best describes UX?",
        options: [
          "The colours and fonts of a product",
          "The overall experience of using a product to reach a goal",
          "The code behind a website",
          "A wireframing tool",
        ],
        answer: 1,
        why: "UX covers the whole experience, including research, structure, content, interaction and visuals.",
      },
      {
        type: "mcq",
        q: "Which principle explains why a modal dims the page behind it?",
        options: [
          "Figure/ground",
          "Jakob’s Law",
          "Fitts’s Law",
          "Miller’s Law",
        ],
        answer: 0,
        why: "Figure/ground separates the focal element from its background.",
      },
      {
        type: "mcq",
        q: "Fitts’s Law most directly informs…",
        options: [
          "How many menu items to show",
          "The size and position of tappable targets",
          "Which colours to use",
          "The order of page sections",
        ],
        answer: 1,
        why: "Target size and distance determine how quickly and accurately people can reach a control.",
      },
      {
        type: "scenario",
        q: "Visitors to a clinic site keep calling to ask for opening hours that are already on the page, in a small grey footer link. What is the best first step?",
        options: [
          "Make the footer bigger",
          "Move the hours somewhere prominent and test whether people find them",
          "Remove the phone number",
          "Add an animation",
        ],
        answer: 1,
        why: "The finding shows a discoverability problem for a key task. Surface the information and verify with users.",
      },
      {
        type: "scenario",
        q: "A designer proposes a brand-new navigation pattern that no other site uses because it looks distinctive. Which law should make you cautious?",
        options: [
          "Hick’s Law",
          "Jakob’s Law",
          "Gestalt closure",
          "Parkinson’s Law",
        ],
        answer: 1,
        why: "Jakob’s Law: people expect your site to work like others. Novel patterns need a clear benefit and quick learnability.",
      },
      {
        type: "problem",
        q: "You find a checkout page with 18 fields, small grey buttons and no progress indicator. Which fix has the highest likely impact on completion?",
        options: [
          "Change the page background",
          "Cut unnecessary fields, enlarge the primary action and show progress",
          "Add a hero image",
          "Use a lighter font",
        ],
        answer: 1,
        why: "Reducing effort and adding clarity directly addresses cognitive load and task completion.",
      },
    ],
    practical: {
      id: "L01-P",
      title: "Practical: mini UX audit",
      brief:
        "Audit one real website’s homepage. Provide: 3 UX problems, 3 UI problems, which law or principle each relates to, a one-sentence UX problem statement, and a proposed fix for the two most serious issues.",
      criteria: [
        "Problems are specific and observable",
        "Each is linked to a principle",
        "Fixes address the cause, not only the appearance",
        "Problem statement names user, goal and barrier",
      ],
    },
  },
};
