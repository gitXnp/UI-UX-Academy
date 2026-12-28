export default {
  n: 3,
  slug: 'ux-research',
  title: 'UX Research',
  tagline: 'Learn what is true about users, competitors and the market — and label what you only assume.',
  objectives: [
    'Distinguish verified evidence, assumptions and hypotheses',
    'Plan and run user interviews and surveys',
    'Create personas and empathy maps grounded in evidence',
    'Analyse competitors and run a heuristic evaluation',
    'Synthesise findings into insights and design opportunities',
  ],
  useCases: [
    'A client insists "our customers are young professionals". You ask what evidence supports it and design a small interview round to check.',
    'A competitor review reveals nobody makes opening hours easy to find — you turn that into a clear opportunity.',
  ],
  lessons: [
    {
      id: 'L03-01',
      title: 'Why research matters: qualitative, quantitative and the evidence ladder',
      minutes: 25,
      summary: 'Understand what research can and cannot tell you, and keep verified facts separate from guesses.',
      sections: [
        {
          h: 'Why research',
          p: [
            'Research replaces opinion with evidence. It reduces the risk of building the wrong thing, settles internal debates, and gives you a basis for explaining design decisions to clients. Even a small round (five interviews, a competitor review) usually changes the plan.',
          ],
        },
        {
          h: 'Qualitative and quantitative',
          p: [
            'Qualitative research (interviews, observation, open-ended feedback) explains why people behave as they do, using small samples. Quantitative research (surveys, analytics, A/B tests) measures how many and how much, using larger samples. They complement each other: analytics shows where people drop off; interviews reveal why.',
          ],
        },
        {
          h: 'Evidence, assumptions and hypotheses',
          p: [
            'Verified evidence is something you observed or measured, with a source (for example "4 of 6 participants could not find the booking button"). An assumption is something you believe without proof ("our users prefer video"). A hypothesis is an assumption written so it can be tested ("If we move booking to the header, more visitors will start a booking"). Always label each in your reports and never present assumptions as findings.',
          ],
        },
      ],
      points: [
        'Research reduces risk and replaces opinion with evidence',
        'Qualitative explains why; quantitative measures how many',
        'Verified evidence has a source; assumptions are unproven beliefs',
        'A hypothesis is a testable statement — label every claim as evidence, assumption or hypothesis',
      ],
      example: {
        title: 'Labelling a statement',
        text: '"Most visitors use mobile" — assumption until you check analytics. "62% of sessions last month were on mobile (analytics, Oct)" — evidence. "Making the phone number tappable will increase calls" — hypothesis.',
      },
      useCase: 'When you write a research summary for a client, tag every finding E (evidence), A (assumption) or H (hypothesis) so they can see how solid each claim is.',
      exercise: 'Write ten statements about the users of a business you know (for example a local gym). Tag each as evidence, assumption or hypothesis and decide how you would verify the assumptions.',
      mistakes: [
        'Presenting personal opinion as a finding',
        'Relying on one method (only analytics or only interviews)',
        'Researching without a question to answer',
      ],
      visual: { type: 'evidence' },
      check: {
        q: '"If we add reviews to product pages, add-to-basket rate will rise." This is a…',
        options: ['Verified finding', 'Testable hypothesis', 'Persona', 'Heuristic'],
        answer: 1,
        why: 'It is a prediction that can be tested, so it is a hypothesis until measured.',
      },
      resources: ['nngroup', 'ixdf'],
    },
    {
      id: 'L03-02',
      title: 'User interviews, surveys and Jobs to Be Done',
      minutes: 30,
      summary: 'Ask questions that reveal real behaviour, without leading people to the answer you want.',
      sections: [
        {
          h: 'User interviews',
          p: [
            'Interviews are conversations focused on past behaviour, not opinions about the future. Ask "Tell me about the last time you booked a restaurant online" rather than "Would you use an online booking feature?". Use open questions, follow up with "why" and "can you show me", stay silent after answers, and avoid leading questions. Five to eight interviews per user group often reveals the main patterns.',
          ],
        },
        {
          h: 'Surveys',
          p: [
            'Surveys scale research and are good for measuring how common a problem is. Keep them short, use neutral wording, avoid double-barrelled questions ("Is the site fast and attractive?"), and include one open question. Piloting with two or three people catches unclear questions.',
          ],
        },
        {
          h: 'Jobs to Be Done',
          p: [
            'Jobs to Be Done frames needs as the progress someone wants to make: "When I [situation], I want to [motivation], so I can [outcome]." It focuses on the situation and goal rather than demographics. A diner’s job might be "When I plan a birthday dinner for 8, I want to confirm a table quickly, so I can stop worrying about it."',
          ],
        },
      ],
      points: [
        'Interviews focus on past behaviour using open, non-leading questions',
        'Surveys measure how common something is; keep them short and neutral',
        'Avoid double-barrelled and leading questions',
        'Jobs to Be Done: situation + motivation + outcome',
      ],
      example: {
        title: 'Rewriting a leading question',
        text: 'Leading: "Don’t you find our menu hard to read?" Neutral: "How do you usually decide what to order when you visit a restaurant website?" Follow-up: "Show me how you did that last time."',
      },
      useCase: 'Before a client kickoff, prepare six open interview questions about how their customers currently find and book — it turns a vague brief into evidence.',
      exercise: 'Write an interview guide: a short intro, eight open questions about past behaviour, and three follow-up probes. Then rewrite three leading questions neutrally.',
      mistakes: [
        'Asking people what they "would" do',
        'Interviewing only friends',
        'Survey questions that contain two questions',
      ],
      visual: { type: 'steps', data: ['Plan questions', 'Recruit the right people', 'Interview or survey', 'Record notes', 'Synthesise'] },
      check: {
        q: 'Which interview question is best?',
        options: ['Would you use online booking?', 'Tell me about the last time you booked a table. What did you do first?', 'Don’t you hate phoning restaurants?', 'Do you like our site and its speed?'],
        answer: 1,
        why: 'It asks about real past behaviour, is open-ended and does not lead.',
      },
      resources: ['nngroup', 'ixdf'],
    },
    {
      id: 'L03-03',
      title: 'Personas, empathy maps, pain points and behaviour analysis',
      minutes: 30,
      summary: 'Turn research into shared, usable pictures of your users — and keep them honest.',
      sections: [
        {
          h: 'Personas',
          p: [
            'A persona is a research-based archetype: goals, context, behaviours, frustrations and what success looks like. A useful persona is built from patterns in real data, not from stereotypes or invented demographics. Keep it to one page and focus on behaviours that affect design decisions.',
          ],
        },
        {
          h: 'Empathy maps',
          p: [
            'An empathy map organises what a user Says, Thinks, Does and Feels, plus Pains and Gains. It is a fast way to align a team and to spot contradictions (what people say vs what they do). Build it from observations and quotes, not guesses.',
          ],
        },
        {
          h: 'Pain points and behaviour analysis',
          p: [
            'A pain point is a specific obstacle or frustration in a journey. Describe it with evidence: where, what happened, how often. Behaviour analysis uses analytics, session recordings or observation to see what people actually do — the pages they visit, where they stop, what they search for.',
          ],
        },
      ],
      points: [
        'Personas summarise patterns from real research, not stereotypes',
        'An empathy map separates what users say, think, do and feel',
        'Pain points should state where, what and how often',
        'Behaviour data shows what people do; interviews show why',
      ],
      example: {
        title: 'A short persona',
        text: 'Priya, 34, books group dinners for her team. Goal: confirm a table for 8 in under two minutes. Behaviour: checks the menu on her phone at lunch. Frustration: sites that only offer a phone number or hide group booking. Evidence: 5 of 7 interviewees described the same process.',
      },
      useCase: 'When a stakeholder suggests a new feature, ask which persona need it serves and what evidence shows that need exists.',
      exercise: 'Build one persona and one empathy map for a restaurant guest using real interview notes or published research. Mark each statement as evidence or assumption.',
      mistakes: [
        'Personas made of invented details (hobbies, favourite brands) with no research',
        'Many personas nobody uses',
        'Empathy maps filled from imagination',
      ],
      visual: { type: 'steps', data: ['Says', 'Thinks', 'Does', 'Feels', 'Pains', 'Gains'] },
      check: {
        q: 'What makes a persona trustworthy?',
        options: ['A stock photo and a catchy name', 'Being based on patterns observed across real participants', 'Containing many demographic details', 'Being approved by the client'],
        answer: 1,
        why: 'A persona is useful only if it reflects real behaviour patterns.',
      },
      resources: ['nngroup', 'ixdf'],
    },
    {
      id: 'L03-04',
      title: 'Competitor and market research, heuristic evaluation and synthesis',
      minutes: 35,
      summary: 'Study the landscape, evaluate interfaces against heuristics, and turn raw notes into insights and opportunities.',
      sections: [
        {
          h: 'Competitor and market research',
          p: [
            'Identify direct competitors (same offer, same audience), indirect competitors (different offer, same need) and aspirational references. For each, record structure (navigation, key pages), key tasks (how a visitor books/buys/enquires), content approach, visual style, and strengths and weaknesses — with URLs and dates as evidence. Look for patterns across several sites, not just one.',
          ],
        },
        {
          h: 'Heuristic evaluation',
          p: [
            'A heuristic evaluation reviews an interface against recognised principles — the ten Nielsen usability heuristics are the most common: visibility of system status, match with the real world, user control and freedom, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency, minimalist design, help users recognise and recover from errors, and help and documentation. Rate each issue by severity.',
          ],
        },
        {
          h: 'Synthesis, affinity mapping and opportunities',
          p: [
            'Synthesis turns notes into meaning. Write each observation on its own note, group similar ones (affinity mapping), name each group as an insight ("People cannot tell if group bookings are possible"), then translate insights into opportunities ("Offer group booking as a visible option"). Keep a trail from every opportunity back to evidence.',
          ],
        },
      ],
      points: [
        'Compare direct, indirect and aspirational competitors with recorded evidence',
        'Heuristic evaluation checks an interface against usability principles and rates severity',
        'Affinity mapping groups observations into named insights',
        'Every opportunity should trace back to observed evidence',
      ],
      example: {
        title: 'From observation to opportunity',
        text: 'Observation (4 of 5 competitor sites): booking button is in the footer. Insight: booking is hard to find on mobile. Opportunity: place booking in the header and hero, test with 5 users. Label: evidence → insight → hypothesis.',
      },
      useCase: 'On every project, deliver a competitor table plus a one-page opportunity list that your wireframes can point back to.',
      exercise: 'Analyse three to five competitors in one category: record URL, navigation, main CTA, key strengths and weaknesses. Then list three opportunities and the evidence for each.',
      mistakes: [
        'Copying a competitor’s layout without knowing whether it works',
        'Recording opinions instead of observable facts',
        'Findings with no source or date',
      ],
      visual: { type: 'steps', data: ['Collect notes', 'Group (affinity map)', 'Name insights', 'Find opportunities', 'Prioritise'] },
      check: {
        q: 'What is the purpose of affinity mapping?',
        options: ['Choosing colours', 'Grouping similar observations to reveal themes and insights', 'Estimating cost', 'Writing code'],
        answer: 1,
        why: 'Grouping notes by similarity exposes patterns that you can name as insights.',
      },
      resources: ['nngroup', 'baymard'],
    },
  ],
  assignments: [
    { id: 'L03-A1', title: 'Research a business category', brief: 'Pick a category (for example independent cafés). Write what customers want, typical competitors and key tasks. Label each claim as evidence, assumption or hypothesis.', deliverable: 'One-page category overview' },
    { id: 'L03-A2', title: 'Analyze three to five competitors', brief: 'Record URL, navigation, primary CTA, key pages, strengths and weaknesses for 3–5 competitors. Add the date reviewed.', deliverable: 'Competitor table' },
    { id: 'L03-A3', title: 'Prepare a user interview questionnaire', brief: 'Create an interview guide with a short intro, 8+ open questions about past behaviour and follow-up probes.', deliverable: 'Interview guide' },
    { id: 'L03-A4', title: 'Create a persona', brief: 'Create one evidence-based persona with goals, context, behaviours and frustrations. Note the source of each claim.', deliverable: 'One-page persona' },
    { id: 'L03-A5', title: 'Build an empathy map', brief: 'Create an empathy map (says, thinks, does, feels, pains, gains) for one persona.', deliverable: 'Empathy map' },
    { id: 'L03-A6', title: 'Identify user problems', brief: 'List five user problems from your research, each with evidence, location in the journey, and severity.', deliverable: 'Problem list' },
    { id: 'L03-A7', title: 'Create a research summary', brief: 'Summarise your research in one page: question, method, key insights, opportunities and what still needs verifying.', deliverable: 'Research summary' },
  ],
  completion: [
    'Complete all four lesson checklists, including each quick check',
    'Pass the Level 3 assessment at your configured pass mark',
    'Submit the practical task with evidence',
  ],
  assessment: {
    questions: [
      { type: 'mcq', q: 'Which is an example of verified evidence?', options: ['"Users probably prefer video"', '"5 of 6 participants could not find the booking button in testing"', '"We should add reviews"', '"Competitors have better branding"'], answer: 1, why: 'It reports an observed result with numbers and a method.' },
      { type: 'mcq', q: 'Qualitative research is best used to…', options: ['Measure exactly how many users do something', 'Understand why people behave as they do', 'Replace analytics', 'Choose fonts'], answer: 1, why: 'It explores motivations and context with small samples.' },
      { type: 'mcq', q: 'Which question is double-barrelled?', options: ['How did you find the menu?', 'Is the site fast and attractive?', 'What did you do next?', 'Tell me about your last booking.'], answer: 1, why: 'It asks about two things at once, so answers are ambiguous.' },
      { type: 'scenario', q: 'A stakeholder says "everyone wants a mobile app". What should you do first?', options: ['Start designing the app', 'Ask what evidence supports the claim and plan a way to test it', 'Ignore the comment', 'Add it to the sitemap'], answer: 1, why: 'Treat it as an assumption and design a way to verify it.' },
      { type: 'scenario', q: 'Four of five competitors hide their booking button in the footer. What is the safest conclusion to present?', options: ['Booking buttons never work in headers', 'This is a pattern worth testing as an opportunity for differentiation', 'We should copy them', 'Booking is not important'], answer: 1, why: 'It is a pattern, not proof. Frame it as a hypothesis and validate it.' },
      { type: 'problem', q: 'Analytics show 70% of visitors leave the menu page without scrolling. What is the best next step?', options: ['Redesign the whole site', 'Run a few user sessions or recordings to learn why', 'Remove the menu page', 'Add animation'], answer: 1, why: 'Quantitative data told you what; qualitative methods explain why.' },
    ],
    practical: {
      id: 'L03-P',
      title: 'Practical: research summary with evidence labels',
      brief: 'Research a business category and deliver a one-page summary: research question, method, 3–5 competitors reviewed (with URLs and dates), a persona, five labelled findings (evidence/assumption/hypothesis), and three opportunities.',
      criteria: ['Every claim is labelled', 'Competitors include URLs and dates', 'Opportunities trace to evidence', 'Open questions are listed'],
    },
  },
};
