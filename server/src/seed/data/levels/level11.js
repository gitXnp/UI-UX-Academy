export default {
  n: 11,
  slug: 'portfolio-professional-practice',
  title: 'Portfolio and Professional Practice',
  tagline: 'Present your work honestly, estimate and scope projects, and communicate like a professional.',
  objectives: [
    'Structure a UX portfolio and write case studies that show process and decisions',
    'Present before-and-after results without exaggeration',
    'Communicate with clients, manage scope and revisions',
    'Estimate projects and understand freelance and agency workflows',
  ],
  useCases: [
    'A hiring manager reads one case study for two minutes — yours shows the problem, your role, your decisions and what you learned.',
    'A prospective client asks "how long and how much?" — you give an estimate based on phases, assumptions and exclusions.',
  ],
  lessons: [
    {
      id: 'L11-01',
      title: 'Portfolio structure and UX case studies',
      minutes: 35,
      summary: 'Show your thinking, not just your screens.',
      sections: [
        {
          h: 'What makes a strong portfolio',
          p: [
            'A strong portfolio is selective (3–5 projects), clear about your role, and shows depth in a few places rather than breadth everywhere. Make it quick to scan: a clear introduction, project cards with one-line outcomes, and straightforward contact details. Make it accessible, fast and responsive — it demonstrates your own standards.',
          ],
        },
        {
          h: 'Writing a UX case study',
          p: [
            'A good structure: Overview (context, role, timeline, tools), Problem (who struggled with what, and why it mattered), Research (methods, evidence, key insights), Strategy (goals, IA, flows), Design (wireframes, visual direction, key decisions and alternatives rejected), Validation (testing and results), Outcome (measured results or honest learnings), Reflection. Explain why you decided things, not only what you made.',
          ],
        },
        {
          h: 'Honest storytelling',
          p: [
            'Be accurate. Say what was a learning project versus client work, what you did versus a team, and which results are measured versus expected. Use before-and-after comparisons with the problem they solved. Never invent metrics or testimonials. Include mistakes and what changed because of them — it builds credibility.',
          ],
        },
      ],
      points: [
        'Choose a few projects and show depth, with a clear role',
        'Case studies follow problem, research, strategy, design, validation, outcome and reflection',
        'Explain decisions and alternatives, not only final screens',
        'Be honest about role, evidence and results — never invent metrics',
      ],
      example: {
        title: 'Honest outcome statement',
        text: '"In a five-person test, booking completion rose from 2/5 to 5/5 after the changes. This was a prototype test, not live traffic, so real conversion impact is unmeasured." Credible and specific.',
      },
      useCase: 'Use the same case-study template for every project so you can complete them faster and compare them easily.',
      exercise: 'Using the Portfolio page, create a draft case study for your restaurant project: summary, problem, process, outcome. Then write a 100-word "what I would do differently" reflection.',
      mistakes: [
        'Only showing final screens',
        'Overstating results or role',
        'Too many projects, none in depth',
      ],
      visual: { type: 'steps', data: ['Overview', 'Problem', 'Research', 'Strategy', 'Design', 'Validation', 'Outcome', 'Reflection'] },
      check: {
        q: 'What is the most credible way to report a project result?',
        options: ['Round up for impact', 'State what was measured, how, and its limits', 'Omit numbers', 'Quote a friend'],
        answer: 1,
        why: 'Honesty about method and limits builds trust.',
      },
      resources: ['behance', 'dribbble', 'uxcollective'],
    },
    {
      id: 'L11-02',
      title: 'Client communication, scope and revision management',
      minutes: 30,
      summary: 'Keep projects healthy through clear writing, written agreements and boundaries that are kind but firm.',
      sections: [
        {
          h: 'Client communication',
          p: [
            'Set expectations early: how you will communicate, response times, who gives feedback, and what you need from them. Summarise meetings in writing with decisions and next steps. Present work with context ("here is what we tested and why") and ask for specific feedback ("does this match the goal of increasing group bookings?").',
          ],
        },
        {
          h: 'Scope management',
          p: [
            'Scope defines what is included, excluded and assumed. Write deliverables, number of pages/templates, revision rounds, content responsibilities and timelines. When requests exceed scope, acknowledge, explain the impact on time and cost, and offer options. Record agreed changes in writing.',
          ],
        },
        {
          h: 'Revision management',
          p: [
            'Define revision rounds in the agreement and what counts as a revision versus a change in direction. Collect consolidated feedback from one decision-maker, review it against goals, and respond with what you will do and what you recommend against (with reasons). Keep a log of changes and approvals.',
          ],
        },
      ],
      points: [
        'Set communication expectations and write up decisions',
        'Scope states inclusions, exclusions, assumptions and revision rounds',
        'Handle out-of-scope requests with options and written agreement',
        'Collect consolidated feedback and log revisions and approvals',
      ],
      example: {
        title: 'Scope change message',
        text: '"Thanks — a members’ area is a great idea. It wasn’t part of the agreed scope (pages listed in section 2). Adding it would add about 12 days and require a login system decision. We could (a) add it now with a revised timeline, (b) launch without it and plan phase two. Which do you prefer?"',
      },
      useCase: 'A standard "change request" template lets you respond quickly and consistently.',
      exercise: 'Write a scope section for the restaurant project (deliverables, pages, revision rounds, exclusions, assumptions) and a response to an out-of-scope request.',
      mistakes: [
        'Verbal agreements only',
        'Unlimited revisions',
        'Collecting feedback from many people at once with no decision-maker',
      ],
      visual: { type: 'steps', data: ['Agree scope', 'Deliver phase', 'Consolidated feedback', 'Revise within scope', 'Approve', 'Change request if new'] },
      check: {
        q: 'What is the best response to an out-of-scope request?',
        options: ['Do it free', 'Acknowledge it, explain the impact and agree options in writing', 'Ignore it', 'Refuse rudely'],
        answer: 1,
        why: 'A calm, written change process protects the project and the relationship.',
      },
      resources: ['nngroup'],
    },
    {
      id: 'L11-03',
      title: 'Estimation, freelancing, agency workflow and presenting design',
      minutes: 35,
      summary: 'Estimate responsibly, understand how freelancers and agencies work and present with confidence.',
      sections: [
        {
          h: 'Project estimation',
          p: [
            'Break the project into phases and deliverables, estimate each (with ranges), add time for meetings, feedback rounds and project management, and include a contingency buffer. Record assumptions (for example "client supplies final content by week 3"). Estimates are not promises: state what could change them. Track actual time to improve future estimates.',
          ],
        },
        {
          h: 'Freelancing fundamentals',
          p: [
            'Freelancers manage the whole business: finding clients, proposals, contracts, deposits, invoicing, time tracking, taxes and professional development. Use written agreements including scope, payment schedule, ownership and approvals. Specialise enough to be memorable, and ask for testimonials and referrals.',
          ],
        },
        {
          h: 'Agency workflow and presenting',
          p: [
            'Agencies divide work: strategy, project management, design, development, QA. Handoffs, documentation and consistent processes matter more. Whether freelance or agency, present design as a story: context, problem, insights, solution and next steps, tailoring depth to the audience and rehearsing for questions.',
          ],
        },
      ],
      points: [
        'Estimate by phase with ranges, assumptions and a buffer',
        'Use written agreements covering scope, payment and approvals',
        'Agency work depends on clear handoffs and documentation',
        'Present as a story tailored to the audience',
      ],
      example: {
        title: 'Estimate fragment',
        text: 'Discovery & brief: 2–3 days. Research: 4–6 days. UX strategy: 4–5 days. Wireframes (6 templates, 2 rounds): 8–10 days. Visual design: 10–14 days. Prototype & testing: 5–7 days. Handover: 2–3 days. Buffer 15%. Assumes final content by day 20.',
      },
      useCase: 'Reuse the estimate structure on every proposal and update the ranges with the time you actually spend.',
      exercise: 'Write a proposal outline for the restaurant project: phases, estimate ranges, assumptions, exclusions, payment schedule and approval checkpoints. Then prepare a 5-minute presentation outline.',
      mistakes: [
        'Single-number estimates with no assumptions',
        'No deposit or payment schedule',
        'Presentations made of screens with no story',
      ],
      visual: { type: 'workflow', data: { current: 0 } },
      check: {
        q: 'Why record assumptions in an estimate?',
        options: ['To make documents longer', 'Because changes to those assumptions legitimately change time and cost', 'Clients expect it', 'It is decoration'],
        answer: 1,
        why: 'Assumptions define the conditions under which the estimate holds.',
      },
      resources: ['uxcollective', 'ixdf'],
    },
  ],
  assignments: [
    { id: 'L11-A1', title: 'Complete a full restaurant website UX case study', brief: 'Write a full case study for Project 01 using the template: overview, problem, research, strategy, design, validation, outcome, reflection.', deliverable: 'Restaurant case study' },
    { id: 'L11-A2', title: 'Complete a furniture e-commerce project', brief: 'Complete Project 02 and document the research, flow, wireframes and test plan.', deliverable: 'E-commerce project documentation' },
    { id: 'L11-A3', title: 'Create a portfolio case study', brief: 'Create and mark as ready at least one case study entry in the Portfolio page.', deliverable: 'Portfolio entry' },
    { id: 'L11-A4', title: 'Present a project as if to a real client', brief: 'Record or rehearse a 10-minute presentation of a project including problem, insights, solution and next steps. Note feedback you received.', deliverable: 'Presentation outline + feedback notes' },
  ],
  completion: [
    'Complete all three lesson checklists, including each quick check',
    'Pass the Level 11 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'Which best describes a strong UX case study?', options: ['Only final screens', 'Problem, process, decisions, validation and reflection', 'A list of tools', 'A long biography'], answer: 1, why: 'Hiring managers want to see how you think and decide.' },
      { type: 'mcq', q: 'What should a scope agreement include?', options: ['Deliverables, exclusions, revision rounds, responsibilities and timeline', 'Only a price', 'Only a logo', 'Nothing'], answer: 0, why: 'Clear boundaries prevent misunderstandings.' },
      { type: 'mcq', q: 'Why include a buffer in an estimate?', options: ['To overcharge', 'Because unknowns, feedback rounds and delays are normal', 'It is required', 'To shorten the project'], answer: 1, why: 'Projects rarely run with zero friction.' },
      { type: 'scenario', q: 'You completed a learning project with fictional data. How should it appear in your portfolio?', options: ['Claim it was a client project', 'Label it clearly as a self-initiated learning project and describe real results honestly', 'Omit all details', 'Invent metrics'], answer: 1, why: 'Honesty builds trust; labelled learning projects are valid.' },
      { type: 'scenario', q: 'Three stakeholders send conflicting feedback. What is the best approach?', options: ['Apply all', 'Ask for a single decision-maker and consolidated feedback, then respond against goals', 'Ignore all', 'Pick randomly'], answer: 1, why: 'Consolidation prevents contradictory changes.' },
      { type: 'problem', q: 'A client asks for a fourth revision round when the agreement included two. What should you do?', options: ['Do it silently', 'Refer to the agreement, explain, and offer extra rounds at an agreed cost/time', 'Quit', 'Ignore'], answer: 1, why: 'Respect boundaries and offer options.' },
    ],
    practical: {
      id: 'L11-P',
      title: 'Practical: portfolio case study + client presentation',
      brief: 'Publish one complete case study in your Portfolio page and prepare a 10-minute presentation outline for it, including how you would respond to one critical question from a client.',
      criteria: ['Honest about role and evidence', 'Shows decisions and alternatives', 'Includes reflection', 'Presentation tells a story'],
    },
  },
};
