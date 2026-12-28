export default {
  n: 9,
  slug: 'usability-testing-accessibility',
  title: 'Usability Testing and Accessibility',
  tagline: 'Find out what really happens when people use your design, and make it work for everyone.',
  objectives: [
    'Plan and run task-based usability tests',
    'Record success rates, errors and observations and write a usability report',
    'Apply WCAG concepts: perceivable, operable, understandable, robust',
    'Check keyboard navigation, contrast, readability, focus and screen-reader support',
    'Run a final design audit and prioritise improvements',
  ],
  useCases: [
    'Before launch, five test sessions reveal that the booking button looks like a heading — you fix it in a day instead of after launch.',
    'A public-sector client must meet WCAG AA — you produce an accessibility audit with prioritised fixes.',
  ],
  lessons: [
    {
      id: 'L09-01',
      title: 'Usability testing: planning, running and reporting',
      minutes: 35,
      summary: 'Run small, focused tests that produce evidence you can act on.',
      sections: [
        {
          h: 'Planning a test',
          p: [
            'Define the goal (what decision will the results inform?), the tasks (realistic scenarios, written without hints), participants (people like your users — five per distinct group finds most major issues), the prototype or site, and the metrics: task success, time, errors, and satisfaction comments. Prepare a script and a consent note, and pilot it once.',
          ],
        },
        {
          h: 'Running a session',
          p: [
            'Give a scenario, not instructions: "You want to book a table for six this Friday. Show me how." Ask participants to think aloud. Stay quiet, do not help or defend the design, and note behaviour, quotes and where they hesitate. Ask neutral follow-ups afterwards: "What did you expect to happen?"',
          ],
        },
        {
          h: 'Analysing and reporting',
          p: [
            'Tabulate success per task (success, success with difficulty, failure). List issues with description, evidence (how many participants), severity (critical, serious, minor) and a recommendation. Report what worked as well as what failed. Prioritise by severity and frequency, then retest after changes.',
          ],
        },
      ],
      points: [
        'Define the decision the test will inform before planning tasks',
        'Use realistic scenarios without hints; participants should think aloud',
        'Record task success, errors, time and observations',
        'Report issues with evidence, severity and a recommendation',
      ],
      example: {
        title: 'Task result table',
        text: 'Task 1 "Find vegetarian dishes": 5/5 success. Task 2 "Book for six on Friday": 2/5 success, 3 clicked Contact first — serious issue: booking not visible on mobile. Recommendation: sticky "Book a table" button; retest.',
      },
      useCase: 'Include a half-page "test summary" in client presentations: what you tested, with how many people, what you learned and what changed.',
      exercise: 'Write a test plan: goal, three task scenarios, success criteria, participant profile and questions. Run it with at least two people and record results.',
      mistakes: [
        'Leading participants ("Click the Book button")',
        'Testing with colleagues only',
        'Reporting opinions instead of observed behaviour',
      ],
      visual: { type: 'steps', data: ['Goal & tasks', 'Recruit', 'Run & observe', 'Analyse', 'Report', 'Fix & retest'] },
      check: {
        q: 'Which task wording is best for a usability test?',
        options: ['Click the Book button', 'You want to book a table for six this Friday. Show me how you would do that.', 'Do you like the booking page?', 'Find the pretty button'],
        answer: 1,
        why: 'A scenario states the goal without telling participants how to complete it.',
      },
      resources: ['nngroup', 'baymard'],
    },
    {
      id: 'L09-02',
      title: 'Accessibility fundamentals and WCAG',
      minutes: 35,
      summary: 'Understand the four WCAG principles and the practical checks that catch most problems.',
      sections: [
        {
          h: 'The four principles',
          p: [
            'WCAG (Web Content Accessibility Guidelines) is organised under POUR: Perceivable (information can be perceived — text alternatives, captions, contrast), Operable (everything works with keyboard and other inputs, with enough time and no seizure-risk content), Understandable (readable, predictable, helps avoid and fix mistakes) and Robust (works with assistive technologies via valid, semantic code). Conformance levels are A, AA and AAA; AA is the usual target.',
          ],
        },
        {
          h: 'Practical checks designers can own',
          p: [
            'Contrast: 4.5:1 for normal text, 3:1 for large text and UI boundaries. Readable text: 16px+ body, adequate line height, resizable up to 200% without loss. Focus states: visible, with clear contrast. Colour not the sole indicator. Target size: aim for around 44px. Headings that reflect structure. Alt text that conveys purpose; empty alt for decorative images. Clear form labels, errors and instructions.',
          ],
        },
        {
          h: 'Keyboard and screen readers',
          p: [
            'Everything interactive should be reachable and operable by keyboard in a logical order, with a visible focus indicator and no traps. Screen readers rely on semantics: headings, landmarks, labels, button vs link roles, and announcements for dynamic changes. Designers should specify heading levels, labels and focus order in their annotations and test with real tools (keyboard only, VoiceOver, NVDA).',
          ],
        },
      ],
      points: [
        'WCAG POUR: perceivable, operable, understandable, robust — AA is the usual target',
        'Designers own contrast, focus states, target size, heading structure and labels',
        'Everything must work with a keyboard in a logical order with visible focus',
        'Screen readers rely on semantic structure and clear labels',
      ],
      example: {
        title: 'Focus indicator',
        text: 'A custom button removes the default outline for aesthetics. Keyboard users cannot see where they are. Fix: a 2px offset outline with at least 3:1 contrast against adjacent colours, applied to every interactive element.',
      },
      useCase: 'Include accessibility annotations in wireframes (heading level, focus order, labels, alt text) so developers do not retrofit them.',
      exercise: 'Audit one site with keyboard only: Tab through the first screen, note focus visibility, order and traps. Check five contrast pairs and write five prioritised fixes.',
      mistakes: [
        'Removing the focus outline without a replacement',
        'Using colour alone to indicate errors',
        'Treating automated tools as complete — they catch only part of the problems',
      ],
      visual: { type: 'contrast' },
      check: {
        q: 'What does the "Operable" WCAG principle require?',
        options: ['Pages must be printable', 'Interface components and navigation must be usable with a keyboard and other inputs', 'Text must be short', 'Sites must use dark mode'],
        answer: 1,
        why: 'Operable means people can use controls without requiring a specific input device, with enough time and no traps.',
      },
      resources: ['wcag', 'w3cwai', 'webaim'],
    },
    {
      id: 'L09-03',
      title: 'Responsive testing, heuristic evaluation and iterative improvement',
      minutes: 30,
      summary: 'Combine methods into a final design audit, and make changes in a way you can verify.',
      sections: [
        {
          h: 'Responsive testing',
          p: [
            'Test at your documented breakpoints and in between, in portrait and landscape, with browser zoom to 200%, and on at least one real iOS and one Android device if possible. Check touch target size, sticky elements overlapping content, text wrapping and image cropping.',
          ],
        },
        {
          h: 'Heuristic evaluation in practice',
          p: [
            'Evaluate screens with the ten Nielsen heuristics. Two evaluators finding issues independently find more problems than one. Record location, heuristic, severity and a suggested fix. Heuristics find likely problems quickly; usability tests confirm the real ones.',
          ],
        },
        {
          h: 'Iterating',
          p: [
            'Prioritise by severity and effort. Change a small number of things, retest, and record the result so you can show improvement. Keep a revision log: what changed, why, evidence and date.',
          ],
        },
      ],
      points: [
        'Test across breakpoints, orientations, 200% zoom and real devices',
        'Two independent evaluators find more heuristic issues than one',
        'Prioritise fixes by severity and effort, change few things at a time and retest',
        'Keep a revision log with the evidence behind each change',
      ],
      example: {
        title: 'Revision log entry',
        text: '14 Mar — Moved booking CTA into sticky header. Reason: 3/5 participants missed it (test 2). Retest 18 Mar: 5/5 completed. Severity before: serious; after: resolved.',
      },
      useCase: 'End a project with a final design audit table: issue, severity, status, owner. Share it at handover to show diligence.',
      exercise: 'Run a final audit on your prototype or design: five usability issues, five accessibility issues, five responsive issues; each with severity and fix.',
      mistakes: [
        'Testing at only one screen size',
        'Fixing everything at once with no verification',
        'No record of what changed and why',
      ],
      visual: { type: 'steps', data: ['Evaluate', 'Prioritise', 'Change a few things', 'Retest', 'Log results'] },
      check: {
        q: 'Why retest after making changes?',
        options: ['To make the project longer', 'To verify the change solved the problem without creating new ones', 'Clients require it', 'Tools need it'],
        answer: 1,
        why: 'Verification closes the loop between a problem and its solution.',
      },
      resources: ['nngroup', 'webaim'],
    },
  ],
  assignments: [
    { id: 'L09-A1', title: 'Test a prototype with users', brief: 'Run a task-based test with at least three people on a prototype and record success, errors and quotes.', deliverable: 'Raw test notes' },
    { id: 'L09-A2', title: 'Prepare a usability report', brief: 'Write a report with goals, participants, task success, issues with severity and recommendations.', deliverable: 'Usability report' },
    { id: 'L09-A3', title: 'Identify accessibility issues', brief: 'Audit a page for contrast, keyboard operation, focus, labels, headings and alt text.', deliverable: 'Accessibility issue list' },
    { id: 'L09-A4', title: 'Improve an existing design', brief: 'Redesign a flawed page addressing prioritised issues and explain each change.', deliverable: 'Before/after with rationale' },
    { id: 'L09-A5', title: 'Conduct a final design audit', brief: 'Audit your own design across usability, accessibility and responsive behaviour and prepare a status table.', deliverable: 'Final design audit' },
  ],
  completion: [
    'Complete all three lesson checklists, including each quick check',
    'Pass the Level 9 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'How many participants per user group usually uncover most major usability problems in a qualitative test?', options: ['1', 'About 5', '50', '500'], answer: 1, why: 'Small rounds of about five reveal most major issues; repeat after changes.' },
      { type: 'mcq', q: 'Which is NOT one of the four WCAG principles?', options: ['Perceivable', 'Operable', 'Attractive', 'Robust'], answer: 2, why: 'The principles are Perceivable, Operable, Understandable and Robust.' },
      { type: 'mcq', q: 'What is a keyboard trap?', options: ['A fast shortcut', 'A place where focus enters but cannot leave using the keyboard', 'A browser plugin', 'A hover effect'], answer: 1, why: 'Users must always be able to move focus away using the keyboard.' },
      { type: 'scenario', q: 'During testing you say "Click the big green button" to help a stuck participant. What is the problem?', options: ['Nothing', 'You influenced the result and hid the usability issue', 'The button is green', 'The test is too short'], answer: 1, why: 'Helping invalidates the observation of whether the design is understandable.' },
      { type: 'scenario', q: 'Automated testing reports no accessibility errors. Can you claim the site is accessible?', options: ['Yes', 'No — automated tools catch only some issues; manual and user testing are still needed', 'Yes if it was fast', 'Yes if it was pretty'], answer: 1, why: 'Many accessibility problems (focus order, meaning, labels) need manual testing.' },
      { type: 'problem', q: 'Three of five participants fail the checkout payment step. What is the best first action?', options: ['Ignore it', 'Review recordings/notes for the cause, fix the highest-severity issue and retest', 'Add a banner', 'Change the brand colour'], answer: 1, why: 'Diagnose, change, and verify with a retest.' },
    ],
    practical: {
      id: 'L09-P',
      title: 'Practical: usability report + accessibility audit',
      brief: 'Test a prototype with at least three people and deliver a usability report (tasks, success rates, severity-ranked issues, recommendations) plus an accessibility audit of one page with prioritised fixes.',
      criteria: ['Tasks are scenario-based', 'Evidence is stated for each issue', 'Accessibility checks include keyboard and contrast', 'Fixes are prioritised'],
    },
  },
};
