export default {
  n: 5,
  slug: 'wireframing',
  title: 'Wireframing',
  tagline: 'Turn structure and content priorities into page layouts you can test before any visual design.',
  objectives: [
    'Explain wireframes, mockups and prototypes and when to use each',
    'Plan page sections with a purpose and content priority',
    'Design above-the-fold areas that communicate and guide',
    'Create responsive wireframes with annotations and interaction states',
    'Evaluate wireframes before moving to high fidelity',
  ],
  useCases: [
    'A client keeps debating colours — wireframes move the conversation to structure, content and priorities first.',
    'A developer can estimate and build from annotated wireframes without waiting for final visuals.',
  ],
  lessons: [
    {
      id: 'L05-01',
      title: 'What wireframes are: fidelity levels, mockups and prototypes',
      minutes: 25,
      summary: 'Choose the right level of fidelity and the right artefact for the question you need answered.',
      sections: [
        {
          h: 'Wireframes',
          p: [
            'A wireframe is a simplified, mostly greyscale blueprint of a page that shows structure: which sections exist, their order, hierarchy, and the main elements inside them. It deliberately avoids final colours, imagery and typography so people discuss content and layout rather than decoration.',
          ],
        },
        {
          h: 'Low, mid and high fidelity',
          p: [
            'Low-fidelity wireframes (sketches or boxes) are fast and answer "what goes where?". Mid-fidelity wireframes add real headings, content lengths, grid and spacing, and answer "does this hierarchy work?". High-fidelity wireframes approach the final layout with near-real content, and are used to refine details or for developer handoff when no separate visual design exists.',
          ],
        },
        {
          h: 'Wireframe vs mockup vs prototype',
          p: [
            'A wireframe shows structure. A mockup applies visual design (colour, type, imagery) to that structure. A prototype adds interaction so people can click through and you can test flows. Choose the lowest fidelity that answers your question.',
          ],
        },
      ],
      points: [
        'Wireframes show structure and priority without final styling',
        'Fidelity should match the question being asked: low for layout, mid for hierarchy, high for detail',
        'A mockup adds visual design; a prototype adds interaction',
        'Use real content lengths as early as possible',
      ],
      example: {
        title: 'Three fidelities of a hero',
        text: 'Low: a box labelled "Headline + CTA + image". Mid: a 12-column layout with a real headline ("Seasonal Italian, a short walk from the station"), supporting sentence and "Book a table" button. High: final spacing, near-real photo ratio and states for the button.',
      },
      useCase: 'Use low-fidelity sketches in the first client workshop and mid-fidelity wireframes for approval — saving visual design effort until structure is agreed.',
      exercise: 'Sketch a homepage in three fidelities — a five-minute box sketch, a mid-fidelity version with real headings, and a note listing what each version helped you decide.',
      mistakes: [
        'Spending hours polishing low-fidelity wireframes',
        'Using lorem ipsum so layouts break with real copy',
        'Calling a styled mockup a wireframe, which invites visual feedback too early',
      ],
      visual: { type: 'fidelity' },
      check: {
        q: 'What does a prototype add compared with a wireframe?',
        options: ['Final copywriting', 'Interaction so flows can be clicked through and tested', 'Server code', 'A sitemap'],
        answer: 1,
        why: 'Prototypes simulate behaviour; wireframes show structure.',
      },
      resources: ['figma', 'whimsical'],
    },
    {
      id: 'L05-02',
      title: 'Section planning, hierarchy, above-the-fold and content priority',
      minutes: 35,
      summary: 'Decide which sections a page needs, in what order, and what must be visible immediately.',
      sections: [
        {
          h: 'Section planning',
          p: [
            'List the questions a visitor has in the order they have them, then give each a section: "What is this?" (hero), "Can I trust it?" (proof), "What do you offer?" (services/menu), "How do I take action?" (CTA), "What else should I know?" (FAQ/footer). Every section needs a purpose, a headline that states it, and a next step.',
          ],
        },
        {
          h: 'Above the fold',
          p: [
            '"Above the fold" is what is visible without scrolling. People do scroll, but the first screen should communicate what the site is, who it is for, and what to do next — with the primary action visible. Do not stuff everything in; make the top clear and give people a reason to continue (a visible hint of the next section).',
          ],
        },
        {
          h: 'Content prioritisation',
          p: [
            'Rank content as must-have, should-have and could-have for each page. Put must-haves earlier and larger. Use real data: what do analytics, interviews and stakeholder goals say matters? Balance business priorities with user needs rather than letting the loudest opinion decide.',
          ],
        },
      ],
      points: [
        'Plan sections from the questions a visitor asks in order',
        'The first screen should state what, for whom and what to do next',
        'Rank content as must, should and could — and place must-haves first',
        'Every section needs a purpose, headline and next step',
      ],
      example: {
        title: 'Restaurant homepage sections',
        text: '1 Header (logo, menu, Book a table). 2 Hero (value proposition + booking + menu link). 3 Signature dishes (3 cards). 4 Social proof (rating, press, 2 quotes). 5 Story (short chef intro). 6 Private dining teaser. 7 Visit (hours, map, parking). 8 Footer (contacts, links).',
      },
      useCase: 'When a client asks to add "Instagram feed, news, awards, team and careers" to the homepage, use must/should/could ranking to explain what goes lower or elsewhere.',
      exercise: 'Plan a homepage wireframe for a restaurant: list sections with purpose, content, and primary action; draw desktop layout including the first screen.',
      mistakes: [
        'A slider that pushes key content out of view',
        'Hero with no clear action',
        'Giving every section equal visual weight',
      ],
      visual: { type: 'wireframe' },
      check: {
        q: 'What should the first screen of a homepage communicate?',
        options: ['Every page of the site', 'What the site is, who it is for and what to do next', 'The full company history', 'Only decorative imagery'],
        answer: 1,
        why: 'The first screen sets understanding and direction; details come as the visitor continues.',
      },
      resources: ['refero', 'landbook', 'baymard'],
    },
    {
      id: 'L05-03',
      title: 'Responsive wireframes, annotations and interaction states',
      minutes: 30,
      summary: 'Plan how layouts adapt, and document behaviour so designers, clients and developers share the same understanding.',
      sections: [
        {
          h: 'Responsive wireframes',
          p: [
            'Design mobile-first or at least in parallel: mobile forces priorities. Plan how columns stack, which content collapses (accordions, tabs), what moves into a menu, and which actions stay visible (sticky "Book" button). Typical breakpoints: ~360–430px mobile, ~768px tablet, ~1024–1440px desktop; confirm against content rather than devices.',
          ],
        },
        {
          h: 'Annotations',
          p: [
            'Annotations are short numbered notes that explain behaviour and intent: purpose of the section, content source, validation rules, what happens on click, dependencies (booking system), and priority. They turn a picture into a specification.',
          ],
        },
        {
          h: 'Interaction states',
          p: [
            'Pages rarely have one state. Plan empty states (no results), loading, error, success, hover/focus, expanded/collapsed, and logged-in vs logged-out. Wireframing these early avoids surprises in development.',
          ],
        },
      ],
      points: [
        'Mobile-first thinking forces content priorities',
        'Plan how columns stack, collapse or move into menus at each breakpoint',
        'Annotations explain purpose, behaviour, validation and dependencies',
        'Wireframe empty, loading, error and success states, not just the ideal case',
      ],
      example: {
        title: 'Menu page on mobile',
        text: 'Desktop: category sidebar + dish grid. Mobile: sticky horizontal category chips, single-column dish list with price and dietary icons, a sticky "Book a table" button. Annotation 3: "Chips scroll horizontally and highlight the current category."',
      },
      useCase: 'An annotated wireframe becomes the basis for the developer’s estimate and the client’s sign-off — fewer misunderstandings later.',
      exercise: 'Create a mobile wireframe for your menu page with at least five annotations and one empty state (for example "no dishes match your filters").',
      mistakes: [
        'Designing only desktop and shrinking it afterwards',
        'Annotations that restate the label ("Button") instead of explaining behaviour',
        'Forgetting error and empty states',
      ],
      visual: { type: 'breakpoints' },
      check: {
        q: 'Why wireframe empty and error states?',
        options: ['Clients like extra pages', 'Real users will meet them and the layout must handle them', 'They are decorative', 'They replace annotations'],
        answer: 1,
        why: 'Real products show these states often; planning them early prevents broken experiences.',
      },
      resources: ['figma', 'baymard'],
    },
    {
      id: 'L05-04',
      title: 'Evaluating wireframes',
      minutes: 25,
      summary: 'Check wireframes against goals, heuristics and users before investing in visual design.',
      sections: [
        {
          h: 'Review against goals',
          p: [
            'For each page, ask: Does the first screen state the value? Is the primary action obvious and reachable? Does the order match the visitor’s questions? Are all requirements from the page inventory represented? Is every section justified by a user or business need?',
          ],
        },
        {
          h: 'Heuristic and consistency checks',
          p: [
            'Check labels and patterns for consistency across pages, visibility of status (loading, confirmation), recoverability (undo, back), and accessibility planning (heading order, focus order, touch target space, text length). A checklist keeps reviews repeatable.',
          ],
        },
        {
          h: 'Testing with people',
          p: [
            'Clickable wireframes can be tested with five users on key tasks: "Find the vegetarian options", "Book for six on Friday". Observe where they hesitate, note success and errors, and revise. Present changes with the evidence behind them.',
          ],
        },
      ],
      points: [
        'Review against goals, content priority and the page inventory',
        'Use a repeatable checklist for consistency and heuristics',
        'Test clickable wireframes on key tasks with real people',
        'Record the evidence behind each revision',
      ],
      example: {
        title: 'Quick wireframe test',
        text: 'Five participants try "Book for six on Friday". Three click "Contact" first. Insight: booking is not visible enough on mobile. Change: sticky "Book a table" button. Retest with three more participants.',
      },
      useCase: 'Include a "wireframe review" step before client presentation so you can show how the design addresses the original problem statement.',
      exercise: 'Evaluate your own homepage wireframe against a 10-point checklist (goals, hierarchy, actions, consistency, states, accessibility). List the three fixes you will make first.',
      mistakes: [
        'Moving to visual design before testing the structure',
        'Treating client preference as test evidence',
        'Changing many things at once so you cannot tell what helped',
      ],
      visual: { type: 'steps', data: ['Review vs goals', 'Heuristic checklist', 'Test with users', 'Revise', 'Approve structure'] },
      check: {
        q: 'When should wireframes be tested?',
        options: ['Only after development', 'Before visual design, when changes are cheap', 'Never', 'Only by the design team'],
        answer: 1,
        why: 'Early testing costs far less than changing a finished design or build.',
      },
      resources: ['nngroup', 'baymard'],
    },
  ],
  assignments: [
    { id: 'L05-A1', title: 'Create a homepage wireframe', brief: 'Create a desktop homepage wireframe for a restaurant with sections, real headings and a clear primary action.', deliverable: 'Homepage wireframe' },
    { id: 'L05-A2', title: 'Create an about page wireframe', brief: 'Plan an About page that builds trust: story, team, values and a next step. Include section purposes.', deliverable: 'About page wireframe' },
    { id: 'L05-A3', title: 'Create a detailed menu page wireframe', brief: 'Design a menu page with categories, dietary filters, dish items with price/description and an empty state.', deliverable: 'Menu page wireframe' },
    { id: 'L05-A4', title: 'Create an e-commerce product page', brief: 'Wireframe a product detail page with gallery, key info, price, options, add to basket, delivery information and reviews.', deliverable: 'Product page wireframe' },
    { id: 'L05-A5', title: 'Create a mobile wireframe', brief: 'Create a mobile version of your homepage or menu page with sticky actions and collapsed content.', deliverable: 'Mobile wireframe' },
    { id: 'L05-A6', title: 'Explain the purpose of each section', brief: 'For one wireframe, write a sentence per section: purpose, user question answered and next step.', deliverable: 'Section purpose notes' },
  ],
  completion: [
    'Complete all four lesson checklists, including each quick check',
    'Pass the Level 5 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'Which artefact adds interaction so flows can be tested?', options: ['Sitemap', 'Wireframe', 'Prototype', 'Style guide'], answer: 2, why: 'Prototypes simulate behaviour and navigation.' },
      { type: 'mcq', q: 'Why avoid lorem ipsum in mid-fidelity wireframes?', options: ['It is illegal', 'Real content lengths reveal layout problems and test hierarchy', 'It loads slowly', 'Clients dislike Latin'], answer: 1, why: 'Real content shows how headings and descriptions actually fit.' },
      { type: 'mcq', q: 'Annotations should mainly…', options: ['Decorate the wireframe', 'Explain behaviour, purpose and requirements', 'Replace the sitemap', 'List fonts'], answer: 1, why: 'They convert a picture into a usable specification.' },
      { type: 'scenario', q: 'A client wants an auto-rotating homepage slider with six messages. What do you do?', options: ['Add it', 'Explain the risk of hiding key content and propose one clear hero message with lower-priority content below', 'Add seven slides', 'Remove the hero'], answer: 1, why: 'Sliders can bury content and reduce clarity; prioritise the primary message.' },
      { type: 'scenario', q: 'You test a booking wireframe and 3 of 5 users click "Contact" first. What is the best conclusion?', options: ['Users are wrong', 'The primary action is not discoverable enough — revise and retest', 'Remove contact', 'Add more colour'], answer: 1, why: 'Observed behaviour shows a discoverability issue to fix and retest.' },
      { type: 'problem', q: 'Your mobile wireframe has a 10-item horizontal menu that does not fit. What is a sensible approach?', options: ['Shrink text to 8px', 'Prioritise items; use a menu button, and keep the primary action visible', 'Remove the menu', 'Make it scroll invisibly'], answer: 1, why: 'Prioritise and restructure rather than shrinking content.' },
    ],
    practical: {
      id: 'L05-P',
      title: 'Practical: restaurant wireframe set',
      brief: 'Deliver annotated desktop and mobile wireframes for the restaurant homepage, menu page and reservation page, with a section-purpose list and at least one empty/error state.',
      criteria: ['Each page has a clear primary action', 'Mobile and desktop both included', 'Annotations explain behaviour', 'States are covered'],
    },
  },
};
