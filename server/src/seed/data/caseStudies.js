/**
 * Worked examples. All four are FICTIONAL teaching cases written for this academy — not real client work.
 * Test numbers are illustrative of how to report results; they are not real data.
 */
const cs = (o) => ({ fictional: true, ...o });

export const caseStudies = [
  cs({
    id: 'cs-casa-verde',
    title: 'Casa Verde: making table booking findable',
    industry: 'Restaurant',
    level: 'Beginner',
    summary: 'A neighbourhood restaurant moves bookings from phone to web by fixing discoverability, not by redesigning the look.',
    role: 'UX designer (solo)',
    sections: [
      { h: 'Problem', p: 'Guests phoned during service because the website showed booking only as a text link in the footer. Staff missed calls; guests gave up.' },
      { h: 'Research', p: 'Four of five local competitors also hid booking (observed, URLs and dates recorded). Five interviewees all described checking the menu first on their phone, then looking for a booking option. Assumption (to verify): group organisers need a separate path.' },
      { h: 'Key insight', p: 'People decide with the menu in view, so booking has to be reachable from menu pages, not only from the homepage.' },
      { h: 'Decisions', p: 'Sticky "Book a table" button on mobile; booking in the header and hero; menu pages end with a booking prompt. Alternative rejected: a pop-up booking widget on load — it interrupted menu browsing in a quick paper test.' },
      { h: 'Validation', p: 'In a five-person clickable-wireframe test (illustrative result): booking success rose from 2/5 on the old structure to 5/5, and median time to start booking fell from about 40s to 12s. These were prototype tests, not live conversion data.' },
      { h: 'Reflection', p: 'Group bookings still needed a separate enquiry form; we only tested the standard flow. Next step: test the group path and measure live conversion after launch.' },
    ],
    takeaways: ['Observe where people actually look for the action', 'Report prototype results honestly', 'Treat unverified needs as hypotheses'],
  }),
  cs({
    id: 'cs-oak-ember',
    title: 'Oak & Ember: filters that match how people shop',
    industry: 'E-commerce',
    level: 'Intermediate',
    summary: 'A furniture store reorganises category navigation and filters around room and material rather than internal product codes.',
    role: 'UX researcher and designer',
    sections: [
      { h: 'Problem', p: 'Visitors landed on category pages from search but could not narrow quickly; filters used internal terms like "Collection C".' },
      { h: 'Research', p: 'A card sort with eight participants grouped products by room and type, then by material. Heuristic review found inconsistent filter labels and no indication of how many results remained.' },
      { h: 'Key insight', p: 'People shop by room first, then size and material; delivery time was a deciding factor but hidden until checkout.' },
      { h: 'Decisions', p: 'Category tree: Room → Type. Filters: size, colour, material, price, availability, with result counts. Delivery estimate shown on listing and product pages. Alternative rejected: a single mega-menu with 60 links — too many choices (Hick’s Law).' },
      { h: 'Validation', p: 'A tree test (illustrative result) showed 7/8 participants finding "corner sofa under 200 cm" in the new structure versus 3/8 in the old. This tests findability only, not purchase behaviour.' },
      { h: 'Reflection', p: 'We would add live analytics for filter usage after launch and run a basket-abandonment study before claiming any improvement in completion rate.' },
    ],
    takeaways: ['Use card sorting and tree testing to validate structure', 'Hide complexity behind clear defaults', 'Do not claim business impact from a findability test'],
  }),
  cs({
    id: 'cs-northfield',
    title: 'Northfield Studio: qualifying leads without friction',
    industry: 'Branding agency',
    level: 'Intermediate',
    summary: 'A small agency turns a logo grid into a story-led site with a short enquiry flow.',
    role: 'UX and content strategist',
    sections: [
      { h: 'Problem', p: 'The agency received enquiries it could not take on (wrong budget or timeline) and lost good prospects who found no explanation of process or outcomes.' },
      { h: 'Research', p: 'Reviewed five agency sites and interviewed three recent clients about what convinced them. Clients said they wanted to see how the agency thinks, not only final logos.' },
      { h: 'Key insight', p: 'Process and outcome evidence builds trust before a prospect will share budget information.' },
      { h: 'Decisions', p: 'Case studies follow challenge → approach → outcome with a quote; a three-question enquiry (project type, timeline, budget range) appears after a case study with reassurance copy. Alternative rejected: long briefing form up-front — drop-off risk.' },
      { h: 'Validation', p: 'Five-person test (illustrative result): 4/5 completed the enquiry; two hesitated on the budget field, so we added ranges and a "not sure yet" option.' },
      { h: 'Reflection', p: 'Whether lead quality improves can only be judged from real enquiries after launch; define the metric (qualified enquiries per month) with the client now.' },
    ],
    takeaways: ['Earn trust before asking for sensitive information', 'Offer ranges and an escape option on sensitive questions', 'Define success measures before launch'],
  }),
  cs({
    id: 'cs-maison-aurelle',
    title: 'Maison Aurelle: premium feel with clear booking paths',
    industry: 'Luxury hospitality',
    level: 'Advanced',
    summary: 'A boutique hotel balances editorial imagery with three distinct booking journeys.',
    role: 'UX lead',
    sections: [
      { h: 'Problem', p: 'Guests admired the imagery but struggled to tell the difference between room, restaurant and event booking paths; some booked through third parties.' },
      { h: 'Research', p: 'Reviewed six hospitality sites and ran five guest interviews. Observed that the strongest sites used large imagery with very restrained navigation and persistent, quiet booking actions.' },
      { h: 'Key insight', p: 'Luxury does not mean hiding function: calm layouts work when actions are always findable and labels are plain.' },
      { h: 'Decisions', p: 'Editorial visual direction (generous space, serif display type, muted palette) paired with a persistent "Reserve" menu offering Room, Table, Event. Contrast and focus states were specified from the start. Alternative rejected: full-screen video with overlaid text — low legibility and heavy on mobile.' },
      { h: 'Validation', p: 'A clickable prototype test with five participants (illustrative result): 5/5 completed a room search; 3/5 hesitated at "Event enquiry", so wording changed to "Plan an event".' },
      { h: 'Reflection', p: 'The visual direction was approved by the client before high fidelity, which prevented subjective revisions. Real booking rates are not yet measured.' },
    ],
    takeaways: ['Premium style and plain labels can coexist', 'Specify accessibility from the start', 'Get the visual direction approved before high fidelity'],
  }),
];
