export default {
  n: 6,
  slug: 'professional-ui-design',
  title: 'Professional UI Design',
  tagline: 'Set a visual direction, then turn approved wireframes into polished, consistent high-fidelity pages.',
  objectives: [
    'Define brand personality and build a moodboard with a clear direction',
    'Analyse design references without copying them',
    'Design navigation, heroes, cards, forms and CTAs to a professional standard',
    'Use editorial layouts, imagery and storytelling purposefully',
    'Keep multiple pages visually consistent',
  ],
  useCases: [
    'A luxury hotel and a family café need different visual directions for the same structure — you can justify each from brand personality.',
    'A client shares five reference sites — you extract what they like (typography, spacing, photography) and apply it to their own brand.',
  ],
  lessons: [
    {
      id: 'L06-01',
      title: 'Visual direction: brand personality, moodboards and references',
      minutes: 30,
      summary: 'Translate a brand’s character into concrete visual decisions before opening a design tool.',
      sections: [
        {
          h: 'Brand personality and creative direction',
          p: [
            'Describe the brand as a person with 3–5 adjectives (warm, precise, playful, understated) and what it is not. Creative direction turns these into rules: typographic tone, colour mood, photography style, spacing density, shape language and motion character. "Calm and premium" implies generous space, restrained colour and slow, subtle motion.',
          ],
        },
        {
          h: 'Moodboards',
          p: [
            'A moodboard is a curated set of references — photography, typography, colour, layouts, textures — arranged to communicate a direction. Use it to align with the client before design starts. Limit it to a coherent set, annotate why each item is there, and propose two directions at most so decisions are real.',
          ],
        },
        {
          h: 'Analysing references responsibly',
          p: [
            'Study references to learn principles: how hierarchy is built, how type and image interact, how spacing creates calm. Document what you are borrowing as a principle, never copy layouts, assets, illustrations or branding. Inspiration libraries are for analysis, not tracing.',
          ],
        },
      ],
      points: [
        'Describe brand personality with 3–5 adjectives and translate them into visual rules',
        'A moodboard communicates a direction and should be annotated',
        'Analyse references for principles and never copy assets or layouts',
        'Offer limited options so the client makes a real decision',
      ],
      example: {
        title: 'From adjectives to decisions',
        text: '"Warm, rustic, honest" → serif display headings with a humanist sans body, earthy palette with one terracotta accent, natural light photography with visible texture, generous but slightly irregular spacing, simple hand-drawn dividers.',
      },
      useCase: 'Run a 30-minute moodboard review where the client reacts to references; record phrases like "too cold" or "love the type" as design rules.',
      exercise: 'Create a moodboard (6–9 items) for a luxury restaurant. Add a one-line note per item on the principle it demonstrates, and list five visual rules derived from it.',
      mistakes: [
        'Moodboards with unrelated references that mix many directions',
        'Copying a competitor’s look',
        'Skipping the rationale, so feedback becomes "I just don’t like it"',
      ],
      visual: { type: 'steps', data: ['Brand adjectives', 'References', 'Moodboard', 'Visual rules', 'Client alignment'] },
      check: {
        q: 'What is the best use of a reference website?',
        options: ['Trace its layout exactly', 'Extract principles (hierarchy, spacing, type use) and apply them to your own brand', 'Reuse its imagery', 'Copy its code'],
        answer: 1,
        why: 'References teach principles; copying risks legal and brand problems and ignores the client’s own identity.',
      },
      resources: ['awwwards', 'siteinspire', 'godly', 'dribbble', 'behance'],
    },
    {
      id: 'L06-02',
      title: 'High-fidelity components: navigation, heroes, cards, forms and layout',
      minutes: 35,
      summary: 'Design the core building blocks to a professional standard, with attention to hierarchy, states and consistency.',
      sections: [
        {
          h: 'Navigation and hero sections',
          p: [
            'Navigation should be clear, consistent and keyboard-accessible, with a visible current page and a distinct primary action. A hero states the value proposition with a strong headline, one supporting sentence, one primary and one secondary action, and imagery that supports (not hides) the message. Check text legibility across the image.',
          ],
        },
        {
          h: 'Cards, buttons and forms',
          p: [
            'Cards group related content: image, title, short description, meta, action. Keep a consistent image ratio, spacing and alignment, and make the whole card’s intent clear (one primary action). Build a button system with sizes, variants and states. Forms need clear labels, helpful hints and inline validation.',
          ],
        },
        {
          h: 'Editorial layouts and image placement',
          p: [
            'Editorial layouts use asymmetry, large type, overlapping or offset elements and deliberate white space to tell a story. They still follow a grid. Place images to guide attention — faces looking toward the content, consistent crops — and keep text on a readable measure.',
          ],
        },
      ],
      points: [
        'Hero: strong headline, one supporting sentence, one primary and one secondary action',
        'Cards need consistent image ratio, spacing, alignment and a single clear action',
        'Build buttons and forms as systems with variants and states',
        'Editorial layouts still follow a grid and readable measure',
      ],
      example: {
        title: 'Hero checklist',
        text: 'Headline ≤ 10 words; supporting sentence ≤ 20 words; primary button text starts with a verb; text over image has a ≥ 4.5:1 contrast overlay; visible focus style on both buttons; hero image has meaningful alt text.',
      },
      useCase: 'Before presenting a homepage, run a component checklist (nav, hero, cards, forms, footer) to catch inconsistent radii, shadows and spacing.',
      exercise: 'Design a high-fidelity hero, a three-card section and a contact form for one brand using your palette and type scale. Include hover and focus states.',
      mistakes: [
        'Text over busy images without an overlay',
        'Different corner radii and shadows across components',
        'Beautiful static layouts with no hover, focus or error states',
      ],
      visual: { type: 'tokens' },
      check: {
        q: 'Which is best practice for a hero section?',
        options: ['Five equal buttons', 'One clear primary action and one quieter secondary action', 'No headline', 'Small text over a busy image'],
        answer: 1,
        why: 'Clear hierarchy of actions reduces choice overload and guides the visitor.',
      },
      resources: ['refactoringui', 'material', 'apple-hig'],
    },
    {
      id: 'L06-03',
      title: 'Visual storytelling, CTA design and professional website patterns',
      minutes: 30,
      summary: 'Use sequence, imagery and calls to action to guide people through a page, and recognise patterns that experienced designers rely on.',
      sections: [
        {
          h: 'Visual storytelling',
          p: [
            'A page tells a story in sequence: promise, proof, detail, action. Use consistent imagery and rhythm — alternating dense and spacious sections, varied layouts that still share a system — to keep attention. Real people, real places and specific details are more persuasive than generic stock imagery.',
          ],
        },
        {
          h: 'CTA design',
          p: [
            'A call to action needs visibility (contrast and space), specific wording ("Reserve a table", not "Submit"), logical placement (hero, after proof, end of page) and a clear next step. Repeat the primary CTA down the page, keep secondary actions quieter, and make sure the destination matches the promise.',
          ],
        },
        {
          h: 'Patterns that work',
          p: [
            'Common professional patterns: split hero with image, benefits in three columns, featured work grid, testimonials with names and context, FAQ accordion, sticky header with primary action, and a practical footer (hours, address, contact, links). Use patterns for familiarity, then differentiate through content, typography and photography.',
          ],
        },
      ],
      points: [
        'Pages follow a story: promise, proof, detail, action',
        'CTAs need visibility, specific wording and logical placement',
        'Repeat the primary CTA; keep secondary actions visually quieter',
        'Use proven patterns and differentiate with content and craft',
      ],
      example: {
        title: 'CTA copy',
        text: 'Weak: "Submit". Better: "Send enquiry". Best, with context: "Request a private dining quote" followed by reassurance text "We reply within one working day".',
      },
      useCase: 'On conversion-focused pages, review CTA copy, contrast and position first — often the cheapest improvement you can make.',
      exercise: 'Redesign the CTA sections on one page (hero, mid-page, end) with specific copy, hierarchy and supporting reassurance. Explain each choice in one line.',
      mistakes: [
        'Generic CTA labels ("Click here", "Submit")',
        'A single CTA at the very bottom of a long page',
        'Decorative sections that do not move the story forward',
      ],
      visual: { type: 'wireframe' },
      check: {
        q: 'Which CTA label is most effective?',
        options: ['Click here', 'Submit', 'Reserve a table', 'Go'],
        answer: 2,
        why: 'It names the action and outcome, making the next step clear.',
      },
      resources: ['awwwards', 'refero', 'landbook'],
    },
  ],
  assignments: [
    { id: 'L06-A1', title: 'Design a complete homepage', brief: 'Take your approved homepage wireframe to high fidelity with your visual direction, including hover and focus states for key components.', deliverable: 'High-fidelity homepage' },
    { id: 'L06-A2', title: 'Create a luxury restaurant website', brief: 'Design a homepage and menu page for a luxury restaurant using an editorial visual direction (moodboard included).', deliverable: 'Homepage + menu + moodboard' },
    { id: 'L06-A3', title: 'Create a furniture e-commerce homepage', brief: 'Design a homepage with category navigation, featured products and trust elements for a furniture store.', deliverable: 'E-commerce homepage' },
    { id: 'L06-A4', title: 'Create a corporate services website', brief: 'Design a homepage and services page for a professional-services firm with a clear lead-generation path.', deliverable: 'Homepage + services page' },
    { id: 'L06-A5', title: 'Design multiple pages in one visual direction', brief: 'Design at least three pages (home, listing, detail) that clearly share one system of type, colour, spacing and components.', deliverable: 'Three consistent pages' },
  ],
  completion: [
    'Complete all three lesson checklists, including each quick check',
    'Pass the Level 6 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'A moodboard is primarily used to…', options: ['Replace wireframes', 'Align the team and client on a visual direction', 'Write code', 'Test accessibility'], answer: 1, why: 'It communicates direction so feedback is concrete before detailed design.' },
      { type: 'mcq', q: 'Which approach to references is appropriate?', options: ['Copy the layout for speed', 'Document the principle you borrow and apply it to your own brand', 'Reuse their photography', 'Copy their logo style'], answer: 1, why: 'Principles transfer; assets and branding do not.' },
      { type: 'mcq', q: 'In a card grid, what should stay consistent?', options: ['Image ratio, spacing and alignment', 'Nothing', 'Only colour', 'Only the title'], answer: 0, why: 'Consistency makes the grid scannable and professional.' },
      { type: 'scenario', q: 'White hero text sits on a bright photograph and is hard to read. What is the best fix?', options: ['Make the text bolder only', 'Add an overlay/gradient or reposition the text to meet contrast', 'Remove the image and text', 'Make the text smaller'], answer: 1, why: 'Ensure legible contrast, for example with an overlay or placement on a calmer area.' },
      { type: 'scenario', q: 'A client likes five very different reference sites and wants all of them. What do you do?', options: ['Combine everything', 'Ask what they like about each, find the shared qualities and propose one direction', 'Choose randomly', 'Ignore them'], answer: 1, why: 'Extract the shared principles and turn them into a coherent direction.' },
      { type: 'problem', q: 'Your page has a different corner radius on buttons, cards and inputs. What do you introduce?', options: ['More colours', 'A shared radius/shape token and component system', 'More shadows', 'A longer page'], answer: 1, why: 'Shared tokens keep shape language consistent.' },
    ],
    practical: {
      id: 'L06-P',
      title: 'Practical: visual direction + homepage',
      brief: 'For one fictional brand, deliver a moodboard with rationale, five visual rules, a high-fidelity homepage and one secondary page that follows the same direction.',
      criteria: ['Rules connect to brand personality', 'Contrast passes AA', 'Components are consistent', 'Second page shares the system'],
    },
  },
};
