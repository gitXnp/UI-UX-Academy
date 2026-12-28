export default {
  n: 2,
  slug: 'design-foundations',
  title: 'Design Foundations',
  tagline: 'Typography, colour, spacing, grids and hierarchy — the visual grammar of every interface.',
  objectives: [
    'Build a type scale and pair fonts with purpose',
    'Choose colours with sufficient contrast and a clear role for each',
    'Use a consistent spacing system and layout grid',
    'Create clear visual hierarchy on a page',
    'Design consistent buttons, forms and components',
  ],
  useCases: [
    'A client sends a brand logo and says "make the website match" — you derive a usable palette, type scale and spacing from it.',
    'A page "looks off" but the content is right — you can diagnose hierarchy, spacing or alignment as the cause.',
  ],
  lessons: [
    {
      id: 'L02-01',
      title: 'Typography, font pairing and type scales',
      minutes: 30,
      summary: 'Pick readable typefaces, build a modular scale and set text so it reads comfortably on every screen.',
      sections: [
        {
          h: 'The parts of readable type',
          p: [
            'Choose a typeface by purpose. Body text needs open shapes, generous x-height and several weights. Headlines can carry more personality. Set body copy at 16–18px on the web, line height around 1.4–1.6, and line length of roughly 45–75 characters — long lines tire the eye, very short ones break rhythm.',
          ],
        },
        {
          h: 'Font pairing',
          p: [
            'Most sites need one or two families. Pair by contrast with a shared logic: a serif headline with a neutral sans body, or a single family used in different weights. Avoid two fonts that are similar-but-different — it reads as a mistake. Check that every weight you need exists and that the family supports your languages.',
          ],
        },
        {
          h: 'Type scales and hierarchy',
          p: [
            'A type scale is a set of sizes related by a ratio (for example 1.25 "major third"). Starting from a 16px base, steps become 16, 20, 25, 31, 39, 49… Using only scale sizes makes hierarchy intentional and consistent. Use size, weight and colour — not all three at once — to separate levels.',
          ],
        },
      ],
      points: [
        'Body text: about 16–18px, line height 1.4–1.6, 45–75 characters per line',
        'Use one or two font families; pair by clear contrast',
        'A type scale (base size × ratio) makes hierarchy consistent',
        'Use size, weight and colour sparingly to signal levels',
      ],
      example: {
        title: 'A five-step scale',
        text: 'Base 16px, ratio 1.25: caption 13px, body 16px, h3 20px, h2 25px, h1 39px. Headlines at weight 600 with line height 1.2; body at weight 400 with line height 1.6.',
      },
      useCase: 'When a developer asks for "all the font sizes", you hand over a named scale (text-sm, text-base, text-lg, h3, h2, h1) instead of a list of arbitrary pixel values.',
      exercise: 'Use the type-scale tool above to generate a scale for your own project. Choose a font pairing and write the role of every size (for example "h2 — section titles").',
      mistakes: [
        'Using more than two or three typefaces',
        'Body text below 14px or lines wider than ~90 characters',
        'Making everything bold so nothing stands out',
      ],
      visual: { type: 'typescale' },
      check: {
        q: 'Why use a modular type scale?',
        options: ['It makes fonts load faster', 'It gives sizes a consistent relationship so hierarchy looks intentional', 'It removes the need for line height', 'It replaces font pairing'],
        answer: 1,
        why: 'A scale ties sizes together by a ratio, which keeps hierarchy consistent and decisions fast.',
      },
      resources: ['gfonts', 'fontshare', 'typescale'],
    },
    {
      id: 'L02-02',
      title: 'Colour theory, psychology and contrast',
      minutes: 30,
      summary: 'Build a purposeful palette and prove it is readable using real contrast ratios.',
      sections: [
        {
          h: 'Colour basics for interfaces',
          p: [
            'Describe colours by hue (which colour), saturation (intensity) and lightness (how light or dark). Most interfaces need: a neutral scale for backgrounds and text, one primary accent for key actions, and semantic colours for success, warning and error. A restrained palette is easier to keep consistent.',
          ],
        },
        {
          h: 'Colour psychology — and its limits',
          p: [
            'Colours carry cultural and contextual associations (red often signals danger or urgency; green often success), but there is no universal rule that "blue builds trust" or "orange drives sales". Meanings vary by culture, industry and context. Use associations as hypotheses to test, never as proof.',
          ],
        },
        {
          h: 'Contrast and accessibility',
          p: [
            'WCAG 2.x requires a contrast ratio of at least 4.5:1 for normal body text and 3:1 for large text (about 24px, or 19px bold) and for key UI component boundaries. Never use colour alone to convey meaning — pair it with an icon, label or pattern. Check contrast for hover, disabled and focus states as well.',
          ],
        },
      ],
      points: [
        'A working palette: neutrals, one primary accent and semantic colours',
        'Colour psychology gives hypotheses, not guarantees',
        'WCAG: 4.5:1 for normal text, 3:1 for large text and key UI boundaries',
        'Never rely on colour alone to communicate meaning',
      ],
      example: {
        title: 'Testing a brand colour',
        text: 'A brand uses light orange (#F4B860) buttons with white text. The ratio is under 2:1 — it fails. Switching to dark text (#101114) on the same orange passes comfortably, so the brand colour stays and the text colour changes.',
      },
      useCase: 'Before presenting any palette to a client, run every text/background pair through a contrast check and record the ratios in your style sheet.',
      exercise: 'Use the contrast checker above on your own palette. Make sure body text, secondary text, button text and link colour on each background meet WCAG AA. Note any failures and your fix.',
      mistakes: [
        'Light grey text on white because it "looks elegant"',
        'Using red and green alone to show error and success',
        'Adding extra accent colours instead of tints and shades of one',
      ],
      visual: { type: 'contrast' },
      check: {
        q: 'What is the minimum WCAG AA contrast ratio for normal-size body text?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        answer: 2,
        why: 'WCAG 2.x AA requires 4.5:1 for normal text; 3:1 applies to large text and UI component boundaries.',
      },
      resources: ['adobecolor', 'coolors', 'webaim'],
    },
    {
      id: 'L02-03',
      title: 'Spacing systems, grids, alignment and white space',
      minutes: 30,
      summary: 'Use a consistent spacing scale and column grid so layouts feel ordered rather than random.',
      sections: [
        {
          h: 'Spacing systems',
          p: [
            'A spacing system limits you to a small set of values — commonly multiples of 4 or 8px (4, 8, 12, 16, 24, 32, 48, 64, 96). Related items sit close together; separate groups get larger gaps. Consistency matters more than the specific numbers.',
          ],
        },
        {
          h: 'Grids and alignment',
          p: [
            'A grid divides the page into columns with gutters — 12 columns on desktop, 8 on tablet, 4 on mobile is common. Content snaps to the grid so edges line up. Alignment creates visible structure: pick left alignment for reading text and keep edges consistent.',
          ],
        },
        {
          h: 'White space and composition',
          p: [
            'White space (empty space) is a design element, not wasted space. Generous space around a heading or call to action focuses attention and signals quality. Composition is how the elements balance as a whole: use asymmetry for energy, symmetry for formality, and keep a clear entry point for the eye.',
          ],
        },
      ],
      points: [
        'Use a spacing scale (for example multiples of 4 or 8px) instead of arbitrary gaps',
        'Grids (12/8/4 columns) keep edges aligned and layouts adaptable',
        'Related items sit close; separate groups need more space',
        'White space is functional — it creates focus and rhythm',
      ],
      example: {
        title: 'Card spacing',
        text: 'Inside a card: 24px padding, 8px between title and meta, 16px before the body, 24px before the button. Between cards: 24px gutter. Every value comes from the same scale, so cards in any section feel related.',
      },
      useCase: 'A developer needs exact spacing — you give a token list (space-1 = 4px … space-8 = 64px) so they never guess.',
      exercise: 'Define your spacing tokens (at least 7 values). Apply them to a card and a section and write which token you used for each gap.',
      mistakes: [
        'Using 13px, 17px, 22px "because it looked right"',
        'Cramming content to avoid scrolling',
        'Centre-aligning long paragraphs',
      ],
      visual: { type: 'grid' },
      check: {
        q: 'Which statement about white space is correct?',
        options: ['It is unused space that should be minimised', 'It helps grouping and focus and is part of the design', 'It only matters on luxury sites', 'It replaces a grid'],
        answer: 1,
        why: 'Space communicates grouping and importance; removing it usually increases cognitive load.',
      },
      resources: ['refactoringui', 'material'],
    },
    {
      id: 'L02-04',
      title: 'Visual hierarchy, images, art direction and iconography',
      minutes: 30,
      summary: 'Direct the eye with size, contrast and position, and choose imagery and icons that support — not distract from — the message.',
      sections: [
        {
          h: 'Building visual hierarchy',
          p: [
            'Hierarchy decides what people see first, second and third. The main tools are size, weight, colour/contrast, position, spacing and isolation. A reliable method: squint at the page (or blur it) — the elements that still stand out should be the most important ones.',
          ],
        },
        {
          h: 'Images and art direction',
          p: [
            'Art direction is choosing imagery with consistent subject, lighting, crop and tone so the site feels intentional. Prefer real, specific photos over generic stock, crop consistently, and check text legibility over images (use overlay or placement). Always provide meaningful alt text.',
          ],
        },
        {
          h: 'Iconography',
          p: [
            'Use one icon style (outline or filled, same stroke width and corner treatment). Pair icons with labels unless the meaning is universal (search, close, home). Icons support recognition — they do not replace clear wording.',
          ],
        },
      ],
      points: [
        'Hierarchy uses size, contrast, position, spacing and isolation',
        'The squint test reveals what actually stands out',
        'Art direction means consistent subject, crop, light and tone',
        'Keep one icon style and label anything ambiguous',
      ],
      example: {
        title: 'Hero section hierarchy',
        text: 'Largest: headline (what you offer). Second: supporting sentence at half the size in secondary text colour. Third: one high-contrast primary button, with a quieter secondary link beside it. Everything else (navigation, badges) recedes.',
      },
      useCase: 'A client says "make the logo bigger". Instead of enlarging it, use the squint test to show that the primary action is already lost — hierarchy, not logo size, is the issue.',
      exercise: 'Choose one page. Blur or squint at it, list the top three elements you notice, and compare with what the business wants noticed. Write two changes that close the gap.',
      mistakes: [
        'Making many elements "important" so nothing stands out',
        'Mixing photo styles and filters across a site',
        'Icon-only navigation with ambiguous symbols',
      ],
      visual: { type: 'wireframe' },
      check: {
        q: 'What is the purpose of the squint test?',
        options: ['To test accessibility for blind users', 'To reveal which elements dominate visually', 'To check loading speed', 'To pick a colour palette'],
        answer: 1,
        why: 'Blurring removes detail and shows the real visual hierarchy.',
      },
      resources: ['refactoringui', 'awwwards'],
    },
    {
      id: 'L02-05',
      title: 'Layout principles, buttons, forms and component consistency',
      minutes: 30,
      summary: 'Design the most common interface building blocks so they behave and look the same everywhere.',
      sections: [
        {
          h: 'Buttons',
          p: [
            'Define a clear button hierarchy: primary (one per view where possible), secondary, tertiary/text. Use verbs that describe the outcome ("Reserve a table"), give targets at least ~44px, and design all states: default, hover, focus, active, disabled and loading.',
          ],
        },
        {
          h: 'Forms',
          p: [
            'Put labels above fields, always visible (placeholders are not labels). Ask only for what you need, group related fields, mark optional rather than required if most fields are required, validate inline with clear messages, and keep the error next to the field it concerns.',
          ],
        },
        {
          h: 'Consistency',
          p: [
            'Components that do the same thing should look and behave the same everywhere. Document each component once — its sizes, states, spacing and usage — and reuse it. Consistency lets users learn the interface once and trust it.',
          ],
        },
      ],
      points: [
        'One clear primary button; define secondary and tertiary styles',
        'Design every state: default, hover, focus, active, disabled, loading',
        'Visible labels, minimal fields and clear inline validation',
        'Document components once and reuse them consistently',
      ],
      example: {
        title: 'A better error message',
        text: 'Instead of "Invalid input" under a red field, write "Enter a phone number with area code, for example 020 7946 0000" next to the phone field, with an error icon and text colour that passes contrast.',
      },
      useCase: 'When two designers work on one site, a shared button and form spec prevents "three different blues" and inconsistent padding.',
      exercise: 'Design (on paper or in Figma) a primary, secondary and text button each with six states, then a four-field enquiry form with one error state. Note sizes and spacing tokens.',
      mistakes: [
        'Placeholders used as the only label',
        'Several equally prominent primary buttons',
        'Missing visible focus state',
      ],
      visual: { type: 'tokens' },
      check: {
        q: 'Why should form labels stay visible rather than only appearing as placeholders?',
        options: ['It looks better', 'Placeholders disappear when typing, hurting memory and accessibility', 'Placeholders cannot have colour', 'Labels load faster'],
        answer: 1,
        why: 'Placeholders vanish on input and often fail contrast, so users forget what the field wants. Persistent labels solve both.',
      },
      resources: ['material', 'apple-hig', 'refactoringui'],
    },
  ],
  assignments: [
    { id: 'L02-A1', title: 'Create a typography scale', brief: 'Choose a font pairing and a ratio, generate at least five sizes, and write the role, weight and line height for each.', deliverable: 'Type scale table' },
    { id: 'L02-A2', title: 'Build a colour palette', brief: 'Create neutrals, a primary accent and success/warning/error colours. Record contrast ratios for every text/background pair you intend to use.', deliverable: 'Palette with contrast ratios' },
    { id: 'L02-A3', title: 'Create a spacing system', brief: 'Define at least seven spacing tokens and apply them to one card and one section layout.', deliverable: 'Spacing token list + annotated layout' },
    { id: 'L02-A4', title: 'Analyze visual hierarchy', brief: 'Take a screenshot of a professional site, number the first five things you see, and explain how size, contrast and spacing created that order.', deliverable: 'Annotated screenshot or written analysis' },
    { id: 'L02-A5', title: 'Recreate a professional website section', brief: 'Recreate one section (hero, feature grid or pricing) of a site you admire using your own content, palette and type scale. Do not copy their assets.', deliverable: 'Your recreated section' },
    { id: 'L02-A6', title: 'Create a UI style reference sheet', brief: 'Combine your type scale, colours, spacing and button/form styles into a single one-page reference sheet.', deliverable: 'One-page style sheet' },
  ],
  completion: [
    'Complete all five lesson checklists, including each quick check',
    'Pass the Level 2 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'A 16px base with a 1.25 ratio gives which next size up?', options: ['17px', '20px', '24px', '32px'], answer: 1, why: '16 × 1.25 = 20.' },
      { type: 'mcq', q: 'Which text/background pair most clearly fails WCAG AA for normal text?', options: ['#101114 on #F5F5F5', '#A0A3AA on #FFFFFF', '#FFFFFF on #1A1A2E', '#000000 on #F4B860'], answer: 1, why: 'Mid-grey #A0A3AA on white is roughly 2.5:1, well below 4.5:1.' },
      { type: 'mcq', q: 'The best use of colour psychology in design is…', options: ['As a guaranteed way to raise conversions', 'As a hypothesis to test with your audience and culture', 'To avoid contrast checks', 'To replace brand guidelines'], answer: 1, why: 'Associations vary by context; treat them as hypotheses.' },
      { type: 'scenario', q: 'Every section on a landing page has a large bold headline, a bright button and a heavy image. The client says "nothing stands out". What is the issue?', options: ['The font is wrong', 'Too many elements compete — hierarchy is flat', 'The grid has too few columns', 'The page needs more icons'], answer: 1, why: 'When everything is emphasised, nothing is. Reduce emphasis to create a clear order.' },
      { type: 'scenario', q: 'A form uses placeholder text instead of labels and users keep entering the wrong data. What is the best fix?', options: ['Make placeholders bolder', 'Add visible labels above each field', 'Remove the form', 'Use smaller fields'], answer: 1, why: 'Persistent labels keep the field’s purpose visible while typing.' },
      { type: 'problem', q: 'A developer reports 14 different padding values across your design. What should you introduce?', options: ['More breakpoints', 'A spacing scale/tokens', 'A new font', 'An icon set'], answer: 1, why: 'A spacing scale limits choices and keeps layouts consistent.' },
    ],
    practical: {
      id: 'L02-P',
      title: 'Practical: style reference sheet',
      brief: 'Produce a one-page UI style reference sheet for a fictional café: type scale, colour palette with contrast ratios, spacing tokens, primary/secondary buttons with states, and a four-field form with one error state.',
      criteria: ['Contrast ratios recorded and passing AA', 'Type and spacing come from defined scales', 'Button states are complete', 'Consistent use of the palette'],
    },
  },
};
