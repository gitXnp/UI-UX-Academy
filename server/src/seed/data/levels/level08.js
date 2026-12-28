export default {
  n: 8,
  slug: 'prototyping-interaction-design',
  title: 'Prototyping and Interaction Design',
  tagline: 'Make designs behave: transitions, states, micro-interactions and motion that help people.',
  objectives: [
    'Explain what prototypes are for and choose the right type',
    'Design common interactions: navigation, dropdowns, tabs, accordions, modals, carousels and forms',
    'Apply motion principles, timing and easing purposefully',
    'Document interactive states and behaviour for developers',
  ],
  useCases: [
    'A client cannot imagine how a multi-step booking will feel — a clickable prototype lets them try it before development.',
    'A developer asks how the mobile menu should animate — your interaction spec states the trigger, duration, easing and reduced-motion behaviour.',
  ],
  lessons: [
    {
      id: 'L08-01',
      title: 'What prototyping is and the interactions you will design most',
      minutes: 30,
      summary: 'Use prototypes to learn, and design the standard interactive patterns clearly and accessibly.',
      sections: [
        {
          h: 'Why prototype',
          p: [
            'A prototype simulates how a product behaves so you can test it before building. Choose fidelity to match the question: a clickable wireframe tests flow; a high-fidelity prototype with transitions tests feel; coded prototypes test performance and real data. Prototype just enough to answer a specific question.',
          ],
        },
        {
          h: 'Core interaction patterns',
          p: [
            'Navigation and transitions: show where you are going and where you came from. Dropdowns and menus: open on click or tap (hover alone is not accessible on touch), close with Escape and outside click. Tabs: show related content in one place; the selected tab is clear. Accordions: reveal detail on demand; the header is a button with an expanded/collapsed state. Modals: focus moves into the modal, is trapped inside, and returns to the trigger on close. Carousels: provide pause, previous/next and visible position; avoid auto-advance for critical content.',
          ],
        },
        {
          h: 'Forms and feedback',
          p: [
            'Multi-step forms show progress, allow going back and preserve entries. Give immediate, specific feedback: loading indicator, success confirmation, inline errors. Every action needs a visible response within about 100 ms of input (a state change) so it feels connected.',
          ],
        },
      ],
      points: [
        'Prototype just enough fidelity to answer a specific question',
        'Menus, tabs, accordions and modals need defined open, close and keyboard behaviour',
        'Carousels need controls and should not hide critical content',
        'Every action needs timely, visible feedback',
      ],
      example: {
        title: 'Reservation prototype test',
        text: 'A clickable prototype of the 3-step booking is tested with five people. Two do not notice that "Party size" changes available times. You add inline text under the field ("Times update for your party size") and retest.',
      },
      useCase: 'Use a clickable prototype to settle disagreements about flow: watching people try it is more persuasive than opinions.',
      exercise: 'Prototype a mobile navigation (closed, open, current-page and close states) and a three-step reservation form with progress and back navigation.',
      mistakes: [
        'Hover-only menus that fail on touch devices',
        'Modals that trap keyboard users with no escape',
        'Prototyping everything instead of the flow being tested',
      ],
      visual: { type: 'steps', data: ['Trigger', 'State change', 'Feedback', 'Result', 'Return / close'] },
      check: {
        q: 'What should happen to keyboard focus when a modal closes?',
        options: ['It disappears', 'It returns to the element that opened the modal', 'It moves to the footer', 'It stays inside the closed modal'],
        answer: 1,
        why: 'Returning focus to the trigger keeps keyboard and screen-reader users oriented.',
      },
      resources: ['figma', 'material', 'nngroup'],
    },
    {
      id: 'L08-02',
      title: 'Motion design principles, timing and easing',
      minutes: 30,
      summary: 'Use motion to explain, guide and give feedback — and know when to hold back.',
      sections: [
        {
          h: 'Why motion',
          p: [
            'Purposeful motion shows relationships (where a menu came from), directs attention, confirms actions and smooths transitions. It should never be decoration for its own sake. Respect users who prefer reduced motion: provide a reduced or instant alternative.',
          ],
        },
        {
          h: 'Timing and easing',
          p: [
            'Typical durations: micro-interactions 100–200 ms, small UI transitions 200–300 ms, larger layout or page transitions 300–500 ms. Longer feels slow, shorter can feel abrupt. Use ease-out for elements entering (they decelerate into place), ease-in for leaving, and ease-in-out for moving between positions. Linear motion feels mechanical except for continuous loops such as spinners.',
          ],
        },
        {
          h: 'Micro-interactions and feedback',
          p: [
            'A micro-interaction is a small, single-purpose response: a button press state, a toggle sliding, a "saved" tick. Each has a trigger, a rule, feedback and loops/modes. Keep them subtle, consistent and quick; consider sound and haptics only where appropriate and optional.',
          ],
        },
      ],
      points: [
        'Motion should explain, guide or confirm — not decorate',
        'Typical timings: 100–200 ms micro, 200–300 ms UI, 300–500 ms larger transitions',
        'Ease-out for entering, ease-in for leaving, ease-in-out for moving',
        'Respect prefers-reduced-motion with a reduced alternative',
      ],
      example: {
        title: 'Menu drawer',
        text: 'Trigger: tap menu button. Drawer slides from the left over 250 ms with ease-out; page dims over 200 ms. Close: 200 ms ease-in. With reduced motion: instant fade of 100 ms, no slide. Focus moves to the first link and returns to the button on close.',
      },
      useCase: 'Create a small motion spec (durations, easings, properties) so developers implement consistent timing across the site.',
      exercise: 'Define a motion system: three durations, three easing curves and the situations where each applies. Describe how each changes when reduced motion is requested.',
      mistakes: [
        'Long animations (> 600 ms) for routine actions',
        'Animating many elements simultaneously',
        'Ignoring reduced-motion preferences',
      ],
      visual: { type: 'easing' },
      check: {
        q: 'Which easing generally suits elements entering the screen?',
        options: ['Linear', 'Ease-out (decelerate into place)', 'Ease-in only', 'Random'],
        answer: 1,
        why: 'Ease-out starts quickly and settles, which feels natural for entering elements.',
      },
      resources: ['gsap', 'awwwards-academy', 'codepen', 'material'],
    },
    {
      id: 'L08-03',
      title: 'Documenting interactions',
      minutes: 25,
      summary: 'Write interaction specifications that remove guesswork for developers and testers.',
      sections: [
        {
          h: 'What to document',
          p: [
            'For each interactive component document: trigger (click, tap, hover, focus, scroll), conditions, states (default, hover, focus, active, loading, success, error, disabled), transitions (property, duration, easing, delay), keyboard behaviour, screen-reader announcements, reduced-motion alternative, and edge cases (slow network, long content, no data).',
          ],
        },
        {
          h: 'Formats that work',
          p: [
            'Use a table per component, annotated frames showing each state, and short flow diagrams for multi-step behaviour. Link to the prototype. Keep documentation next to the component in your design system so it is found and updated.',
          ],
        },
      ],
      points: [
        'Document triggers, states, transitions and keyboard behaviour',
        'Include screen-reader behaviour and reduced-motion alternatives',
        'Cover edge cases: slow network, long content, empty data',
        'Keep documentation next to the component in the design system',
      ],
      example: {
        title: 'Accordion spec (excerpt)',
        text: 'Trigger: click/Enter/Space on header button. State: aria-expanded true/false. Transition: height 250 ms ease-in-out, chevron rotates 180° over 200 ms. Keyboard: Tab to header; Enter/Space toggle. Reduced motion: no height animation, instant change.',
      },
      useCase: 'A QA tester uses your spec to confirm that behaviour matches design — fewer back-and-forth messages.',
      exercise: 'Write an interaction spec for a dropdown menu including states, keyboard behaviour, transition values and reduced-motion behaviour.',
      mistakes: [
        'Specs that show only the default state',
        'No keyboard or screen-reader behaviour',
        'Documentation in a separate file nobody updates',
      ],
      visual: { type: 'steps', data: ['Trigger', 'Conditions', 'States', 'Transition values', 'Keyboard & screen reader', 'Edge cases'] },
      check: {
        q: 'Which belongs in an interaction spec?',
        options: ['Only a screenshot', 'Trigger, states, transitions, keyboard behaviour and reduced-motion alternative', 'Only brand colours', 'The project invoice'],
        answer: 1,
        why: 'A spec must describe behaviour fully so it can be built and tested.',
      },
      resources: ['figma', 'webaim'],
    },
  ],
  assignments: [
    { id: 'L08-A1', title: 'Build a clickable homepage prototype', brief: 'Create a prototype linking homepage, menu and booking with at least one transition and hover/focus states.', deliverable: 'Clickable prototype' },
    { id: 'L08-A2', title: 'Prototype a reservation flow', brief: 'Prototype a multi-step booking including success and one error state.', deliverable: 'Reservation prototype' },
    { id: 'L08-A3', title: 'Prototype a mobile navigation', brief: 'Prototype open, close and current-page states, including focus behaviour notes.', deliverable: 'Mobile nav prototype' },
    { id: 'L08-A4', title: 'Create a multi-step form', brief: 'Create a three-step form with progress, back navigation, validation and confirmation.', deliverable: 'Multi-step form' },
    { id: 'L08-A5', title: 'Document interactive states', brief: 'Document the states, transitions and keyboard behaviour of three components.', deliverable: 'Interaction documentation' },
  ],
  completion: [
    'Complete all three lesson checklists, including each quick check',
    'Pass the Level 8 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'Which duration is most appropriate for a small UI transition?', options: ['20 ms', '200–300 ms', '2 seconds', '5 seconds'], answer: 1, why: 'Around 200–300 ms feels responsive without being abrupt.' },
      { type: 'mcq', q: 'A hover-only dropdown menu is a problem because…', options: ['It is slow', 'Touch and keyboard users cannot reliably use it', 'It uses colour', 'It needs JavaScript'], answer: 1, why: 'Hover does not exist on touch and is not keyboard accessible.' },
      { type: 'mcq', q: 'What should reduced-motion users receive?', options: ['The same animation', 'A reduced or instant alternative', 'A broken page', 'A warning message'], answer: 1, why: 'Respect the system preference with minimal or no motion.' },
      { type: 'scenario', q: 'A carousel auto-advances every 3 seconds and contains key offers. What is wrong?', options: ['Nothing', 'Users cannot read or control it; add controls/pause and avoid hiding critical content', 'It needs more colour', 'It needs sound'], answer: 1, why: 'Auto-advancing content can be missed and is hard to control.' },
      { type: 'scenario', q: 'A developer asks what happens when booking fails. What should your prototype and spec include?', options: ['Nothing', 'An error state with message, recovery action and focus behaviour', 'Only the success state', 'A new logo'], answer: 1, why: 'Error states need to be designed and documented.' },
      { type: 'problem', q: 'Your page animates 20 elements at once on load and feels sluggish. What is the best fix?', options: ['Add more elements', 'Reduce to purposeful motion, stagger a few key items and shorten durations', 'Make it slower', 'Remove all content'], answer: 1, why: 'Restraint improves performance and clarity.' },
    ],
    practical: {
      id: 'L08-P',
      title: 'Practical: interactive prototype + spec',
      brief: 'Deliver a clickable prototype of a three-step reservation flow and an interaction spec for the menu, one form control and one modal (states, timings, keyboard and reduced-motion behaviour).',
      criteria: ['Flow works end to end', 'Error and success states exist', 'Spec includes timings and keyboard behaviour', 'Reduced-motion alternative documented'],
    },
  },
};
