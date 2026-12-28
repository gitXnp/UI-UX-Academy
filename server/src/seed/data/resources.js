// Only URLs supplied in the project brief are used. `supports` lists lesson ids the resource helps with.
const r = (id, title, url, category, difficulty, why, supports) => ({ id, title, url, category, difficulty, why, supports });

export const resources = [
  // A. UI Inspiration
  r('mobbin', 'Mobbin', 'https://mobbin.com/', 'UI Inspiration', 'Beginner', 'Browse real app and web screens organised by pattern and flow — useful when you need to see how others solved onboarding, checkout or settings.', ['L05-02', 'L06-02']),
  r('dribbble', 'Dribbble', 'https://dribbble.com/', 'UI Inspiration', 'Beginner', 'Visual explorations from designers worldwide. Good for moodboards; remember shots are often concepts, not tested products.', ['L06-01']),
  r('behance', 'Behance', 'https://www.behance.net/', 'UI Inspiration', 'Beginner', 'Full project presentations, including case-study structure you can learn from when writing your own.', ['L06-01', 'L11-01']),
  r('awwwards', 'Awwwards', 'https://www.awwwards.com/', 'UI Inspiration', 'Intermediate', 'Showcases award-winning sites with strong editorial layout and motion. Analyse the principles, never copy.', ['L06-01', 'L06-03']),
  r('godly', 'Godly', 'https://godly.website/', 'UI Inspiration', 'Intermediate', 'A curated gallery of contemporary website design for layout and typography reference.', ['L06-01']),
  r('refero', 'Refero', 'https://refero.design/', 'UI Inspiration', 'Intermediate', 'Searchable library of real-world UI references — handy for checking section patterns before wireframing.', ['L05-02', 'L06-03']),
  r('landbook', 'Land-book', 'https://land-book.com/', 'UI Inspiration', 'Beginner', 'Landing-page gallery that helps you compare hero, pricing and CTA patterns.', ['L05-02', 'L06-03']),
  r('siteinspire', 'SiteInspire', 'https://www.siteinspire.com/', 'UI Inspiration', 'Beginner', 'Curated web design gallery filterable by type and style.', ['L06-01']),

  // B. UX Learning
  r('nngroup', 'Nielsen Norman Group', 'https://www.nngroup.com/', 'UX Learning', 'Beginner', 'Research-based articles on usability, heuristics, testing and IA. A primary reference for most of the curriculum.', ['L01-01', 'L01-04', 'L03-01', 'L03-02', 'L03-04', 'L04-03', 'L09-01']),
  r('lawsofux', 'Laws of UX', 'https://lawsofux.com/', 'UX Learning', 'Beginner', 'Concise explanations of the UX laws (Hick, Fitts, Jakob, Miller) with examples. Read each law’s limits too.', ['L01-03', 'L01-04', 'L01-05']),
  r('ixdf', 'Interaction Design Foundation', 'https://www.interaction-design.org/', 'UX Learning', 'Intermediate', 'Structured articles and courses on design thinking, research methods and more.', ['L01-01', 'L01-02', 'L03-01', 'L03-02', 'L04-01']),
  r('uxcollective', 'UX Collective', 'https://uxdesign.cc/', 'UX Learning', 'Intermediate', 'Community articles on practice, portfolios and career topics. Quality varies, so cross-check claims.', ['L11-01', 'L11-03']),
  r('baymard', 'Baymard Institute', 'https://baymard.com/', 'UX Learning', 'Advanced', 'Large-scale e-commerce usability research. Several guidelines are free to read; the full database is paid.', ['L03-04', 'L05-02', 'L05-03', 'L09-01']),

  // C. UI Design Learning
  r('figmalearn', 'Figma Learn', 'https://help.figma.com/hc/en-us/categories/360002051613-Learn-design', 'UI Design Learning', 'Beginner', 'Official Figma tutorials on frames, Auto Layout, components and prototyping.', ['L07-02', 'L10-07']),
  r('material', 'Material Design', 'https://m3.material.io/', 'UI Design Learning', 'Intermediate', 'A mature design system with guidance on components, layout, motion and accessibility — a model for documenting your own system.', ['L02-03', 'L02-05', 'L07-01', 'L07-03', 'L08-01', 'L08-02']),
  r('apple-hig', 'Apple Human Interface Guidelines', 'https://developer.apple.com/design/human-interface-guidelines/', 'UI Design Learning', 'Intermediate', 'Platform guidance on layout, touch targets, typography and interaction for Apple devices.', ['L02-05', 'L06-02', 'L07-03']),
  r('refactoringui', 'Refactoring UI', 'https://www.refactoringui.com/', 'UI Design Learning', 'Beginner', 'Practical tactics for hierarchy, spacing and polish aimed at people who are not natural visual designers.', ['L01-03', 'L02-03', 'L02-04', 'L02-05', 'L06-02', 'L07-01']),

  // D. Typography and Color
  r('gfonts', 'Google Fonts', 'https://fonts.google.com/', 'Typography and Color', 'Beginner', 'Free, openly licensed fonts you can preview with your own text and test as pairings.', ['L02-01', 'L10-05']),
  r('fontshare', 'Fontshare', 'https://www.fontshare.com/', 'Typography and Color', 'Beginner', 'Free quality typefaces from an independent foundry; check licence terms per font.', ['L02-01']),
  r('adobecolor', 'Adobe Color', 'https://color.adobe.com/', 'Typography and Color', 'Beginner', 'Explore colour harmonies and extract palettes from images. Always verify contrast separately.', ['L02-02']),
  r('coolors', 'Coolors', 'https://coolors.co/', 'Typography and Color', 'Beginner', 'Fast palette generation and shade exploration for building a working colour system.', ['L02-02', 'L10-05']),
  r('typescale', 'Type Scale', 'https://typescale.com/', 'Typography and Color', 'Beginner', 'Visualise a modular type scale from a base size and ratio.', ['L02-01']),

  // E. Accessibility
  r('webaim', 'WebAIM', 'https://webaim.org/', 'Accessibility', 'Beginner', 'Practical accessibility articles and a widely used contrast checker.', ['L02-02', 'L07-03', 'L08-03', 'L09-02', 'L09-03']),
  r('w3cwai', 'W3C WAI', 'https://www.w3.org/WAI/', 'Accessibility', 'Intermediate', 'The Web Accessibility Initiative: tutorials, guidance and standards explanations.', ['L01-02', 'L09-02']),
  r('wcag', 'WCAG', 'https://www.w3.org/WAI/standards-guidelines/wcag/', 'Accessibility', 'Advanced', 'The authoritative accessibility guidelines. Dense — read alongside the quick references.', ['L09-02']),

  // F. Wireframing and UX Tools
  r('figma', 'Figma', 'https://www.figma.com/', 'Wireframing and UX Tools', 'Beginner', 'Interface design, components and prototyping in the browser.', ['L05-01', 'L05-03', 'L07-01', 'L07-02', 'L08-01', 'L08-03']),
  r('figjam', 'FigJam', 'https://www.figma.com/figjam/', 'Wireframing and UX Tools', 'Beginner', 'Online whiteboard for sitemaps, flows, affinity maps and workshops.', ['L04-04', 'L10-04']),
  r('whimsical', 'Whimsical', 'https://whimsical.com/', 'Wireframing and UX Tools', 'Beginner', 'Quick wireframes, flowcharts and sitemaps.', ['L04-03', 'L05-01', 'L10-04']),
  r('miro', 'Miro', 'https://miro.com/', 'Wireframing and UX Tools', 'Intermediate', 'Collaborative whiteboard for research synthesis and workshops with clients.', ['L04-04']),

  // G. Motion and Interaction
  r('gsap', 'GSAP', 'https://gsap.com/', 'Motion and Interaction', 'Intermediate', 'The animation library used to build this platform; its docs are a good way to learn timing and easing in practice.', ['L08-02', 'L10-08']),
  r('awwwards-academy', 'Awwwards Academy', 'https://www.awwwards.com/academy/', 'Motion and Interaction', 'Intermediate', 'Courses on motion and interaction design.', ['L08-02']),
  r('codepen', 'CodePen', 'https://codepen.io/', 'Motion and Interaction', 'Intermediate', 'Browse and fork small interaction demos to study how they are built.', ['L08-02']),
];
