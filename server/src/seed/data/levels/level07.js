export default {
  n: 7,
  slug: 'design-systems-responsive-design',
  title: 'Design Systems and Responsive Design',
  tagline: 'Make designs reusable, documented and adaptable from phone to large desktop.',
  objectives: [
    'Explain what a design system is and why teams use one',
    'Create design tokens for colour, type and spacing',
    'Build component variants with clear naming and documentation',
    'Plan desktop, tablet and mobile layouts with sensible breakpoints',
    'Hand over consistent, documented components to developers',
  ],
  useCases: [
    'A client adds a new landing page months later — with a component library, you assemble it in hours and it matches the rest of the site.',
    'A developer asks what changes at tablet width — your responsive spec answers without a meeting.',
  ],
  lessons: [
    {
      id: 'L07-01',
      title: 'Design systems and design tokens',
      minutes: 30,
      summary: 'Capture decisions once as tokens and components so a product stays consistent as it grows.',
      sections: [
        {
          h: 'What a design system is',
          p: [
            'A design system is a shared set of principles, tokens, components, patterns and documentation that designers and developers use to build consistently. It is a product that is maintained, not a one-off file. Benefits: speed, consistency, easier accessibility and fewer arguments about details.',
          ],
        },
        {
          h: 'Design tokens',
          p: [
            'Tokens are named values for design decisions: colour (color.primary.600), type (font.size.lg), spacing (space.4), radius, shadow, breakpoints. Use two layers: primitive tokens (the raw palette) and semantic tokens (color.action.primary → points to a primitive). Semantic naming lets you change themes (light/dark) without redesigning components.',
          ],
        },
        {
          h: 'Atomic thinking',
          p: [
            'Atomic design is a mental model: atoms (button, input, label), molecules (search field), organisms (header), templates and pages. You do not have to follow the vocabulary strictly — the value is building small, reusable pieces and combining them.',
          ],
        },
      ],
      points: [
        'A design system combines principles, tokens, components, patterns and documentation',
        'Tokens name decisions: colour, type, spacing, radius, shadow',
        'Use semantic tokens that point to primitive tokens for easy theming',
        'Build small reusable pieces and combine them',
      ],
      example: {
        title: 'Token layers',
        text: 'Primitive: purple.400 = #A78BFA. Semantic: color.action.primary = purple.400. Component: button.primary.background = color.action.primary. A dark/light theme changes only the semantic mapping.',
      },
      useCase: 'Export your tokens as a table or JSON so the developer can implement them as CSS variables or theme settings.',
      exercise: 'Define a token set: 10 colours (primitive + semantic), 6 type sizes, 7 spacing values, 2 radii and 2 shadows. Show how one component uses them.',
      mistakes: [
        'Naming tokens by value ("blue-1") rather than role',
        'A component library with no documentation',
        'Over-building a system before enough components exist',
      ],
      visual: { type: 'tokens' },
      check: {
        q: 'Why use semantic tokens (such as color.action.primary)?',
        options: ['They look nicer', 'They let you change themes or values in one place without redesigning each component', 'They replace components', 'They reduce image size'],
        answer: 1,
        why: 'Semantic tokens decouple role from raw value, enabling theming and easy updates.',
      },
      resources: ['material', 'figma', 'refactoringui'],
    },
    {
      id: 'L07-02',
      title: 'Components, variants, Auto Layout and documentation',
      minutes: 35,
      summary: 'Build reusable components with variants and flexible layout, and document how to use them.',
      sections: [
        {
          h: 'Reusable components and variants',
          p: [
            'Build a component once and reuse it. Variants express differences in one component: type (primary, secondary), size (S, M, L), state (default, hover, focus, disabled, loading) and optional parts (icon left/right). Use properties and booleans instead of copying components.',
          ],
        },
        {
          h: 'Auto Layout thinking',
          p: [
            'Auto Layout (in Figma) and CSS flexbox/grid share a mindset: elements are laid out by rules — direction, gap, padding, alignment and resizing (hug, fill, fixed) — not by manual positioning. Designing this way makes components that adapt to content length and match how developers build.',
          ],
        },
        {
          h: 'Naming and documentation',
          p: [
            'Use consistent naming (Button/Primary/Large/Hover or component / variant / state). Document each component: purpose, anatomy, variants, states, spacing, accessibility notes (focus, labels), do/don’t examples and content guidance. If it is not documented, it will be used wrongly.',
          ],
        },
      ],
      points: [
        'Variants capture type, size, state and optional parts within one component',
        'Auto Layout / flex thinking: direction, gap, padding, alignment and resizing rules',
        'Use consistent, structured names for components and variants',
        'Document purpose, anatomy, states, spacing, accessibility and do/don’t',
      ],
      example: {
        title: 'Button component properties',
        text: 'Type: primary | secondary | text. Size: S (32) | M (40) | L (48). State: default | hover | focus | active | disabled | loading. Icon: none | left | right. Padding and gap come from spacing tokens; the label can be 1–3 words and the button hugs its content.',
      },
      useCase: 'When a client wants a "Join waitlist" button style, you add a variant rather than creating a one-off.',
      exercise: 'Build a button component set (3 types × 3 sizes × 6 states) and a card with 3 variants (image top, image left, no image). Write a short usage note for each.',
      mistakes: [
        'Detaching instances to make small changes',
        'Different padding for the same component in different pages',
        'No focus or disabled states in the component set',
      ],
      visual: { type: 'tokens' },
      check: {
        q: 'What is a variant?',
        options: ['A copy of a component with different spacing', 'A defined version of a component (for example size or state) managed within one component set', 'A page template', 'A font weight'],
        answer: 1,
        why: 'Variants organise component differences in one structured set.',
      },
      resources: ['figmalearn', 'material'],
    },
    {
      id: 'L07-03',
      title: 'Responsive design: breakpoints, layouts and consistency',
      minutes: 30,
      summary: 'Design layouts that adapt to the space available, and describe the behaviour precisely.',
      sections: [
        {
          h: 'Breakpoints and layout behaviour',
          p: [
            'Breakpoints are widths where the layout changes. Common starting points: mobile (up to ~600px), tablet (~600–1024px), desktop (1024px+), large desktop (1440px+). Prefer content-driven breakpoints: change when the design breaks, not when a device appears. Define what changes at each: columns (4 → 8 → 12), navigation (menu button → inline), image ratios, type sizes and spacing.',
          ],
        },
        {
          h: 'Fluid and adaptive behaviour',
          p: [
            'Most responsiveness is fluid: percentage widths, max-width containers, flexible grids, relative units and responsive images. Limit line length with a max width, scale type within bounds, and ensure touch targets remain at least ~44px on small screens.',
          ],
        },
        {
          h: 'Consistency across sizes',
          p: [
            'Design three key viewports (mobile, tablet, desktop) for each template and annotate what changes. Reuse the same components and tokens at every size. Test with real devices or browser tools, including landscape orientation and text zoom.',
          ],
        },
      ],
      points: [
        'Define breakpoints from content and document what changes at each',
        'Use fluid grids, max widths and relative units',
        'Keep touch targets large enough and line lengths readable at every size',
        'Reuse components and tokens across viewports; test on real devices',
      ],
      example: {
        title: 'Responsive spec for a card grid',
        text: 'Mobile: 1 column, 16px side padding. Tablet: 2 columns, 24px gutters. Desktop: 3 columns in a 1200px max-width container. Large: 4 columns above 1440px. Image ratio 4:3 throughout; titles clamp to two lines.',
      },
      useCase: 'Hand developers a one-page responsive spec for each template: columns, breakpoints, what hides or collapses, and sticky elements.',
      exercise: 'Take one page and design it at mobile, tablet and desktop. Write a responsive spec listing what changes at each breakpoint.',
      mistakes: [
        'Designing only a desktop and a phone, ignoring tablet and in-between widths',
        'Hiding important content on mobile',
        'Different component styles per breakpoint without a reason',
      ],
      visual: { type: 'breakpoints' },
      check: {
        q: 'What is the best way to choose breakpoints?',
        options: ['Copy the screen sizes of the newest phones', 'Base them on where the content and layout start to break', 'Use a single breakpoint', 'Avoid breakpoints'],
        answer: 1,
        why: 'Content-driven breakpoints keep the design resilient as devices change.',
      },
      resources: ['material', 'apple-hig', 'webaim'],
    },
  ],
  assignments: [
    { id: 'L07-A1', title: 'Create a mini design system', brief: 'Define tokens (colour, type, spacing, radius, shadow) and at least five documented components.', deliverable: 'Mini design system' },
    { id: 'L07-A2', title: 'Build a reusable button component set', brief: 'Build a button set with types, sizes and states, with usage notes.', deliverable: 'Button set + notes' },
    { id: 'L07-A3', title: 'Create card variants', brief: 'Create at least three card variants and document when to use each.', deliverable: 'Card variants + guidance' },
    { id: 'L07-A4', title: 'Design desktop, tablet and mobile versions', brief: 'Design one page at three viewports using shared components and tokens.', deliverable: 'Three viewport designs' },
    { id: 'L07-A5', title: 'Document a complete page component library', brief: 'List every component on one page template with variants, states, spacing and accessibility notes.', deliverable: 'Component documentation' },
  ],
  completion: [
    'Complete all three lesson checklists, including each quick check',
    'Pass the Level 7 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'Which is an example of a semantic token?', options: ['blue-500', 'color.action.primary', '#A78BFA', '16px'], answer: 1, why: 'It names a role rather than a raw value.' },
      { type: 'mcq', q: 'What does Auto Layout (or flexbox) primarily define?', options: ['Brand colours', 'How elements are arranged and resized by rules', 'Copywriting', 'Image compression'], answer: 1, why: 'Direction, gap, padding, alignment and resizing rules determine layout.' },
      { type: 'mcq', q: 'A well-documented component includes…', options: ['Only a screenshot', 'Purpose, variants, states, spacing, accessibility notes and do/don’t', 'The designer’s name', 'A moodboard'], answer: 1, why: 'Documentation lets others use components correctly.' },
      { type: 'scenario', q: 'Developers say your design has 9 different card paddings. What is the right response?', options: ['Ignore them', 'Audit and unify using spacing tokens and a single card component with variants', 'Add more padding', 'Use images instead'], answer: 1, why: 'Consolidate with tokens and variants for consistency.' },
      { type: 'scenario', q: 'At tablet width, your three-column card grid becomes cramped. What is the best approach?', options: ['Shrink text', 'Add a breakpoint where the grid changes to two columns', 'Hide cards', 'Remove the grid'], answer: 1, why: 'Content-driven breakpoints solve layout breakage.' },
      { type: 'problem', q: 'A client wants dark mode later. Which setup makes this easiest?', options: ['Hard-coded hex values in every component', 'Primitive + semantic tokens that components reference', 'Separate files per page', 'Screenshots of each page'], answer: 1, why: 'Semantic tokens allow theme switching by changing mappings.' },
    ],
    practical: {
      id: 'L07-P',
      title: 'Practical: mini design system',
      brief: 'Deliver a mini design system for one fictional brand: token table, button set, card variants, form field, navigation, and a responsive spec for one template at three viewports.',
      criteria: ['Tokens are semantic and complete', 'Components have all states', 'Responsive behaviour is explicit', 'Documentation includes accessibility notes'],
    },
  },
};
