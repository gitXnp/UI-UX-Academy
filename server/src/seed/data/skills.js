/**
 * Skill matrix. State is computed from saved activity:
 *   Not started → no checklist/quick-check progress in the skill’s lessons
 *   Learning    → some lesson progress
 *   Practicing  → all the skill’s lessons complete
 *   Demonstrated→ lessons complete AND the practical assessment (`practical`) is submitted with evidence
 */
const s = (id, name, level, lessons, practical, blurb) => ({ id, name, level, lessons, practical, blurb });

export const skills = [
  s('ux-fundamentals', 'UX fundamentals', 1, ['L01-01', 'L01-02', 'L01-03', 'L01-04', 'L01-05'], 'L01-P', 'Explain UI vs UX and apply the major laws and principles.'),
  s('research', 'Research', 3, ['L03-01', 'L03-02', 'L03-03', 'L03-04'], 'L03-P', 'Plan research and separate evidence from assumptions.'),
  s('ia', 'Information architecture', 4, ['L04-01', 'L04-03'], 'L04-A1', 'Create sitemaps, inventories and navigation structures.'),
  s('flows', 'User flows', 4, ['L04-02', 'L04-04'], 'L04-A2', 'Draw task and user flows including error paths.'),
  s('wireframing', 'Wireframing', 5, ['L05-01', 'L05-02', 'L05-03', 'L05-04'], 'L05-P', 'Plan annotated, responsive page layouts.'),
  s('typography', 'Typography', 2, ['L02-01'], 'L02-A1', 'Build a type scale and pair fonts purposefully.'),
  s('color', 'Color theory', 2, ['L02-02'], 'L02-A2', 'Create accessible palettes with checked contrast.'),
  s('hierarchy', 'Visual hierarchy', 2, ['L02-03', 'L02-04'], 'L02-A4', 'Direct attention with size, contrast, space and position.'),
  s('ui-components', 'UI components', 6, ['L06-01', 'L06-02', 'L06-03'], 'L06-P', 'Design consistent high-fidelity components and pages.'),
  s('design-systems', 'Design systems', 7, ['L07-01', 'L07-02'], 'L07-P', 'Create tokens, components and documentation.'),
  s('responsive', 'Responsive design', 7, ['L07-03'], 'L07-A4', 'Plan layouts across breakpoints.'),
  s('prototyping', 'Prototyping', 8, ['L08-01', 'L08-02', 'L08-03'], 'L08-P', 'Prototype flows and document interactions.'),
  s('accessibility', 'Accessibility', 9, ['L09-02'], 'L09-A3', 'Audit for contrast, keyboard use, focus and semantics.'),
  s('usability-testing', 'Usability testing', 9, ['L09-01', 'L09-03'], 'L09-P', 'Plan tests, report findings and iterate.'),
  s('client-communication', 'Client communication', 10, ['L10-01', 'L10-02', 'L11-02'], 'L10-P', 'Run discovery, manage scope and approvals.'),
  s('presentation', 'Design presentation', 11, ['L10-10', 'L11-03'], 'L11-P', 'Present decisions as a story and hand over cleanly.'),
];
