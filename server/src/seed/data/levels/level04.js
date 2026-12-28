export default {
  n: 4,
  slug: 'ux-strategy-information-architecture',
  title: 'UX Strategy and Information Architecture',
  tagline: 'Decide what the site is for, who it serves, and how pages, paths and content fit together.',
  objectives: [
    'Define product goals, user goals and problem statements',
    'Write a value proposition and map user journeys',
    'Create sitemaps, page inventories and navigation structures',
    'Draw user flows and task flows with decision points',
    'Plan content hierarchy, conversion paths and requirements',
  ],
  useCases: [
    'A restaurant client wants "everything on the homepage" — you use a sitemap and priority list to justify what belongs where.',
    'A shop owner reports many abandoned carts — you map the checkout flow and find the step where people stall.',
  ],
  lessons: [
    {
      id: 'L04-01',
      title: 'Goals, problem statements and value propositions',
      minutes: 25,
      summary: 'Connect business goals to user goals so every later decision has a purpose you can defend.',
      sections: [
        {
          h: 'Business goals and user goals',
          p: [
            'Business goals are outcomes the organisation needs: more reservations, fewer support calls, higher average order. User goals are what people want to achieve: find the menu, check allergens, book for six. A strong strategy shows where they overlap — a website succeeds when helping users also helps the business.',
          ],
        },
        {
          h: 'Problem statements',
          p: [
            'A problem statement keeps the team focused: "[Users] need a way to [goal] because [insight], but [barrier]. How might we [opportunity]?" It should be specific, based on evidence, and not contain the solution. Measurable success criteria (for example "booking completion within 2 minutes") make it testable.',
          ],
        },
        {
          h: 'Value propositions',
          p: [
            'A value proposition states clearly what you offer, for whom, and why it is better or different: "Neighbourhood Italian dining with a seasonal menu — book a table in under two minutes." It should be specific, believable and visible on the homepage within seconds.',
          ],
        },
      ],
      points: [
        'Strategy sits where business goals and user goals overlap',
        'A problem statement names users, goal, insight and barrier — not the solution',
        'Define measurable success criteria',
        'A value proposition says what, for whom and why it matters',
      ],
      example: {
        title: 'Restaurant strategy snapshot',
        text: 'Business goal: more weekday reservations. User goal: confirm a table quickly from a phone. Problem: "Diners need a fast way to book for groups because they plan on mobile, but the site only lists a phone number." Success: 30% more online bookings in three months (target, to be measured).',
      },
      useCase: 'Open every kickoff by writing the business goal, user goal and problem statement on one page and getting the client to confirm it.',
      exercise: 'Choose a small business. Write two business goals, two user goals, one problem statement and one value proposition. Note where goals conflict.',
      mistakes: [
        'Problem statements that already contain a solution ("We need a mobile app")',
        'Success measures like "make it better"',
        'Ignoring conflicts between stakeholder goals and user goals',
      ],
      visual: { type: 'steps', data: ['Business goal', 'User goal', 'Insight', 'Problem statement', 'Success measure'] },
      check: {
        q: 'Which is a well-formed problem statement?',
        options: ['We need a new homepage', 'Diners need a quick way to book for groups because they plan on mobile, but booking is phone-only', 'Make the site modern', 'Add a booking widget'],
        answer: 1,
        why: 'It names the user, goal, insight and barrier and leaves room for solutions.',
      },
      resources: ['nngroup', 'ixdf'],
    },
    {
      id: 'L04-02',
      title: 'User journeys, customer journeys and conversion paths',
      minutes: 25,
      summary: 'Map the steps people take from first need to completed goal, and design the path from interest to action.',
      sections: [
        {
          h: 'User and customer journeys',
          p: [
            'A user journey maps the steps a person takes to achieve a goal within a product. A customer journey is broader — it includes steps before and after the website (discovering the business, visiting, reviewing). Each journey lists stages, actions, thoughts, emotions, touchpoints and pain points, and highlights opportunities.',
          ],
        },
        {
          h: 'Building a journey map',
          p: [
            'Choose one persona and one goal. List stages (for a diner: discover → evaluate → book → visit → share). For each stage record what they do, what they need to know, and where they struggle. Base it on research, and mark assumptions.',
          ],
        },
        {
          h: 'Conversion paths',
          p: [
            'A conversion path is the shortest sensible route from a typical entry point to a goal (book, buy, enquire). Identify the primary action for each page, remove distractions that compete with it, and offer a lower-commitment secondary action (such as "View the menu") for visitors who are not ready.',
          ],
        },
      ],
      points: [
        'A journey map covers stages, actions, thoughts, emotions and pain points',
        'Customer journeys include steps before and after the website',
        'Each page needs one clear primary action',
        'Offer a lower-commitment secondary action for visitors who are not ready',
      ],
      example: {
        title: 'Diner journey (stages)',
        text: 'Discover (search "Italian near me") → Evaluate (menu, photos, reviews) → Book (date, time, party size) → Visit (directions, parking) → Share (review). Pain point at Evaluate: menu is a PDF that does not load well on phones.',
      },
      useCase: 'Journey maps help clients see pain points outside the website too — for example no confirmation email after booking.',
      exercise: 'Create a journey map for a first-time visitor to a local business website. Include five stages, one emotion per stage and two pain points with opportunities.',
      mistakes: [
        'Journey maps based on assumptions only',
        'Several competing primary actions on one page',
        'Ignoring what happens after the conversion',
      ],
      visual: { type: 'steps', data: ['Discover', 'Evaluate', 'Decide', 'Act', 'Return / Share'] },
      check: {
        q: 'What is the main difference between a user journey and a customer journey?',
        options: ['There is none', 'A customer journey covers the broader experience including steps outside the product', 'A user journey has no stages', 'A customer journey is only about payments'],
        answer: 1,
        why: 'Customer journeys span the whole relationship, including before and after the digital product.',
      },
      resources: ['nngroup'],
    },
    {
      id: 'L04-03',
      title: 'Information architecture: sitemaps, page inventories and navigation',
      minutes: 35,
      summary: 'Organise pages and content so people can predict where things are, then express it as a sitemap and navigation system.',
      sections: [
        {
          h: 'What IA is',
          p: [
            'Information architecture (IA) is the structured organisation, labelling and navigation of content. Good IA lets visitors predict where something will be before they click. It uses clear labels in the user’s language, logical grouping, and limited depth (important content within about three clicks).',
          ],
        },
        {
          h: 'Sitemaps and page inventories',
          p: [
            'A sitemap is a hierarchical diagram of pages. A page inventory is the list that sits behind it: for each page record name, URL slug, purpose, primary audience, primary action, content needed, and priority. Build the inventory from the requirements and research — not from the current site alone.',
          ],
        },
        {
          h: 'Navigation architecture',
          p: [
            'Plan the main navigation (five to seven top-level items is typical, but let content decide), utility links (account, cart, search), footer navigation, breadcrumbs for deep structures, and in-page links. Use card sorting with real users to test groupings and tree testing to test whether people can find things in your proposed structure.',
          ],
        },
      ],
      points: [
        'IA organises, labels and links content so users can predict where things are',
        'A page inventory records purpose, audience, action and content for each page',
        'Primary navigation should be shallow, labelled in users’ words and consistent',
        'Card sorting and tree testing validate structure with users',
      ],
      example: {
        title: 'Restaurant page inventory (excerpt)',
        text: 'Home (/) — introduce, drive to booking. Menu (/menu) — help people choose; sub-pages by course. Reservations (/reservations) — complete a booking. Private dining (/private-dining) — capture group enquiries. Contact (/contact) — hours, map, phone.',
      },
      useCase: 'A client asks to add "Gallery", "News", "Careers" and "Press". Using the inventory, you check which have an audience, owner and content before adding them to the main navigation.',
      exercise: 'Create a sitemap and page inventory for a restaurant: at least 8 pages, each with slug, purpose, primary action and priority. Propose main navigation and footer navigation.',
      mistakes: [
        'Organising pages by company structure instead of user tasks',
        'Internal jargon in labels ("Solutions", "Offerings")',
        'Burying primary tasks four or five levels deep',
      ],
      visual: { type: 'sitemap' },
      check: {
        q: 'What is tree testing used for?',
        options: ['Checking colour contrast', 'Testing whether users can find items in a proposed structure', 'Measuring page speed', 'Choosing fonts'],
        answer: 1,
        why: 'Tree testing evaluates findability within a text-only version of the hierarchy.',
      },
      resources: ['nngroup', 'whimsical'],
    },
    {
      id: 'L04-04',
      title: 'User flows, task flows, content hierarchy and requirements',
      minutes: 35,
      summary: 'Show how people move through a task, decide what content each page needs first, and capture functional requirements.',
      sections: [
        {
          h: 'User flows and task flows',
          p: [
            'A task flow follows one task from start to finish (book a table). A user flow shows possible paths from an entry point, including decisions and errors. Use simple shapes: start/end, steps, decisions (diamond). Include entry points (search, social, direct), error states and success confirmation.',
          ],
        },
        {
          h: 'Content hierarchy and planning',
          p: [
            'For every page list the content in priority order from the user’s perspective: what they need first, what supports the decision, and what is secondary. Plan real content: headings, copy, images, forms and who will provide each. Content planning prevents "lorem ipsum" designs that break when real content arrives.',
          ],
        },
        {
          h: 'Interaction and functional requirements',
          p: [
            'Requirements translate the strategy into what the site must do: "Visitors can filter the menu by dietary need", "A confirmation email is sent within one minute". Write them as testable statements and identify dependencies such as a booking system integration.',
          ],
        },
      ],
      points: [
        'Flows show steps, decisions, error states and success outcomes',
        'Content hierarchy lists what a page needs in order of user priority',
        'Plan real content before wireframes to avoid lorem-ipsum layouts',
        'Write requirements as testable statements',
      ],
      example: {
        title: 'Booking task flow',
        text: 'Start (hero button) → Choose date/party size → Time available? Yes → Enter details → Confirm → Confirmation + email. No → Suggest nearest times / waitlist → Back to time selection.',
      },
      useCase: 'A developer asks "what happens if the slot is already taken?" — your flow already includes that branch and the message to show.',
      exercise: 'Draw a user flow for buying a product from an e-commerce site, including search entry, filter, product, basket, checkout, and one error branch.',
      mistakes: [
        'Only drawing the "happy path"',
        'Flows with no entry points or end states',
        'Requirements like "fast" or "user-friendly" that cannot be tested',
      ],
      visual: { type: 'flow' },
      check: {
        q: 'Why include error states in a user flow?',
        options: ['To make the diagram longer', 'Because real users meet errors and the design must handle them', 'It is required by Figma', 'Errors never occur in good designs'],
        answer: 1,
        why: 'Planning errors early prevents dead ends and makes requirements complete.',
      },
      resources: ['figjam', 'miro'],
    },
  ],
  assignments: [
    { id: 'L04-A1', title: 'Create a sitemap for a restaurant', brief: 'Create a sitemap with at least 8 pages and a page inventory with slug, purpose, primary action and priority.', deliverable: 'Sitemap + inventory' },
    { id: 'L04-A2', title: 'Create an e-commerce user flow', brief: 'Draw a flow from landing to order confirmation, with search, filtering, product, basket, checkout and one error path.', deliverable: 'User flow diagram' },
    { id: 'L04-A3', title: 'Build a service business page inventory', brief: 'For a service business (for example a plumber), list pages with audience, primary action, content needed and priority.', deliverable: 'Page inventory' },
    { id: 'L04-A4', title: 'Design navigation structures', brief: 'Propose main, utility and footer navigation for two different sites and justify the labels.', deliverable: 'Navigation structures with rationale' },
    { id: 'L04-A5', title: 'Create user journey maps', brief: 'Map a journey with stages, actions, thoughts, emotions, pain points and opportunities for one persona.', deliverable: 'Journey map' },
    { id: 'L04-A6', title: 'Define primary and secondary user actions', brief: 'For five pages, state the primary and secondary action and why they were chosen.', deliverable: 'Action table' },
  ],
  completion: [
    'Complete all four lesson checklists, including each quick check',
    'Pass the Level 4 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'A page inventory should include…', options: ['Only page names', 'Purpose, audience, primary action, content needs and priority', 'Colour palettes', 'Server settings'], answer: 1, why: 'The inventory documents what each page is for and what it needs.' },
      { type: 'mcq', q: 'Which navigation label is generally clearest to visitors?', options: ['Offerings', 'Solutions', 'Menu', 'Experience hub'], answer: 2, why: 'Plain, familiar labels in the user’s language are easier to understand.' },
      { type: 'mcq', q: 'Which is a testable requirement?', options: ['The site should be easy to use', 'A booking confirmation email is sent within one minute', 'Make booking modern', 'Booking should be nice'], answer: 1, why: 'It states a measurable behaviour that can be checked.' },
      { type: 'scenario', q: 'The client wants six equal-weight buttons in the hero. What should you recommend?', options: ['Do it', 'Choose one primary action with one lower-commitment secondary action', 'Remove all buttons', 'Add more buttons'], answer: 1, why: 'Competing equal actions reduce clarity; give one clear primary action.' },
      { type: 'scenario', q: 'A booking flow has no step for when a time slot is unavailable. What is missing?', options: ['A colour palette', 'An error/alternative path', 'A new font', 'Another page'], answer: 1, why: 'Real flows need alternatives for unavailable slots, errors and edge cases.' },
      { type: 'problem', q: 'Users cannot find "Private dining" in a tree test; many look under "Contact". What is a sensible response?', options: ['Ignore it', 'Rename or relocate the item (for example into Reservations) and retest', 'Add a pop-up', 'Remove the page'], answer: 1, why: 'Tree test results show a labelling/placement problem to adjust and retest.' },
    ],
    practical: {
      id: 'L04-P',
      title: 'Practical: restaurant UX strategy pack',
      brief: 'Produce a strategy pack for a restaurant: business goals, user goals, problem statement, value proposition, journey map, sitemap with page inventory, one booking user flow including an error path, and main/footer navigation.',
      criteria: ['Goals and problem statement are specific', 'Sitemap and inventory are consistent', 'Flow includes decisions and errors', 'Navigation labels use user language'],
    },
  },
};
