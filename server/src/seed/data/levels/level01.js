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
          h: "Design thinking in five steps",
          p: [
            "Empathise: learn about the people. Define: write down the real problem. Ideate: think of several solutions. Prototype: make a quick, cheap version. Test: watch people use it.",
            "You rarely go through these once. A test often shows that you misunderstood the problem, so you go back and try again.",
          ],
        },
        {
          h: "Human-centred design",
          p: [
            "Design for the people who will actually use it, in the places and on the devices they use. Involve them early and test often. Your own taste, or the client’s, is not proof that something works.",
          ],
        },
        {
          h: "Usability and accessibility",
          p: [
            "Usability asks: can people finish their task easily? Check how fast they learn it, how quickly they work, whether they remember it next time, how many mistakes they make and how satisfied they feel.",
            "Accessibility asks: can everyone use it? Think about people who have low vision, cannot hear, or cannot use a mouse, and people who are using one hand, standing in bright sunlight or on a slow connection. Build it in from the start.",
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
        title: "Helping visitors find museum opening hours",
        text: 'Empathise: visitors say they check opening hours on their phone while walking there. Define: "Visitors cannot find the hours quickly on a phone outdoors." Ideate: put them in the header, in a top bar or on a button. Prototype: mock up the top bar. Test: ask five people to find the hours on a phone in daylight, then improve what confused them.',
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
          h: "Design sends messages",
          p: [
            "Before reading a word, people pick up clues. Big things look important. The same colour suggests things are related. Things at the top seem to come first. Space shows what belongs together. Make these clues match your content.",
          ],
        },
        {
          h: "Six Gestalt principles",
          p: [
            "Proximity: things that are close look related. Keep a label right next to its field.",
            "Similarity: things that look alike seem to work alike. Style all links the same way.",
            "Common region: things inside one box look like a group, as on a product card.",
            "Continuity: our eyes follow lines and straight edges. Aligned text is easier to scan.",
            "Closure: our brain fills small gaps, so a simple icon can still be recognised.",
            "Figure and ground: we separate the front from the back. Dimming the page makes a popup stand out.",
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
        title: "Making a pricing card easier to read",
        text: 'The plan name, price, "billed monthly", features and button all have the same gap between them, so they read as one long list. Move "billed monthly" close to the price and add more space above the features and the button. The card now has clear groups, with no extra lines or boxes.',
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
          h: "Hick’s Law: more choices, slower decisions",
          p: [
            "The more options there are, and the harder they are to compare, the longer people take to choose. Group them, show extras only when needed and suggest a sensible default. A long list can still work if it is well organised.",
          ],
        },
        {
          h: "Fitts’s Law: big and near is easy to tap",
          p: [
            "Small or far-away targets take longer to hit. Make main buttons large, put them where thumbs can reach on phones, and give small icons a tap area of about 44×44 CSS pixels.",
          ],
        },
        {
          h: "Jakob’s Law: people expect what they know",
          p: [
            "Visitors spend most of their time on other websites. Follow familiar habits, such as a logo at the top left that goes home and a cart at the top right. Change a habit only if the benefit is clear.",
          ],
        },
        {
          h: "Miller’s Law: memory is limited",
          p: [
            "People can hold only a few things in mind at once. This does not mean menus must stop at seven items. Do not make people remember details from one screen to the next, and split long numbers into groups.",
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
        title: "A better mobile checkout",
        text: '"Pay now" is a tiny link at the top of the phone screen. Make it a full-width, 48px-high button at the bottom, where a thumb reaches easily (Fitts). Show the total just above it, so nobody has to remember it from the previous screen (Miller).',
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
          h: "Cognitive load: how hard people must think",
          p: [
            "Some effort comes from the task itself. Booking a flight involves real decisions. This is called intrinsic load.",
            "Extra effort comes from poor design, such as clutter, unclear labels or buttons that behave differently on each page. This is extraneous load, and it is the part you can remove.",
          ],
        },
        {
          h: "Affordances and signifiers",
          p: [
            "An affordance is what you can do with something. A signifier is the clue that tells you. You can press a button (affordance), and its colour, shape and label show that you can (signifiers). Without clues, people hesitate or miss it.",
          ],
        },
        {
          h: "Expectations and common mistakes",
          p: [
            'People expect things to be where they usually are and to behave as they usually do. Common mistakes are icons without labels, links that only say "click here", faint text, a hidden main button, no message after an action and long blocks of text.',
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
        title: "The button nobody noticed",
        text: 'The only way to send an enquiry is the word "Submit" in pale grey on a white card. It has no border or background, so people think it is just text. Turn it into a filled button labelled "Send enquiry", with a visible change on hover and keyboard focus, and show "Thanks, we received your message" after sending.',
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
