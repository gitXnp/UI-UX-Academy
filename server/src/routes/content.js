import express from 'express';
import { Level, Resource, GlossaryTerm, Project, CaseStudy, Skill } from '../models.js';
import { wrap, bad, str, isHttpUrl } from '../util.js';

export const contentRouter = express.Router();

const CATEGORIES = [
  'UI Inspiration',
  'UX Learning',
  'UI Design Learning',
  'Typography and Color',
  'Accessibility',
  'Wireframing and UX Tools',
  'Motion and Interaction',
  'My Resources',
];
const DIFFICULTY = ['Beginner', 'Intermediate', 'Advanced'];

const strip = (d) => {
  const { _id, ...rest } = d;
  return rest;
};

export async function loadContent() {
  const [levels, resources, glossary, projects, caseStudies, skills] = await Promise.all([
    Level.find().sort({ n: 1 }).lean(),
    Resource.find().sort({ order: 1, createdAt: 1 }).lean(),
    GlossaryTerm.find().sort({ term: 1 }).lean(),
    Project.find().sort({ order: 1 }).lean(),
    CaseStudy.find().sort({ order: 1 }).lean(),
    Skill.find().sort({ order: 1 }).lean(),
  ]);
  return {
    levels: levels.map(strip),
    resources: resources.map(strip),
    glossary: glossary.map(strip),
    projects: projects.map(strip),
    caseStudies: caseStudies.map(strip),
    skills: skills.map(strip),
  };
}

contentRouter.get('/content', wrap(async (_req, res) => res.json(await loadContent())));

/* Custom resources added by the learner */
contentRouter.post(
  '/resources',
  wrap(async (req, res) => {
    const b = req.body || {};
    const title = str(b.title, 120);
    const url = str(b.url, 600);
    if (!title) bad('Title is required');
    if (!isHttpUrl(url)) bad('Enter a valid http(s) URL');
    const category = CATEGORIES.includes(b.category) ? b.category : 'My Resources';
    const difficulty = DIFFICULTY.includes(b.difficulty) ? b.difficulty : 'Beginner';
    const why = str(b.why, 400);
    const supports = Array.isArray(b.supports) ? b.supports.filter((x) => typeof x === 'string').slice(0, 5) : [];
    const created = await Resource.create({
      id: `custom-${new Date().getTime().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      custom: true,
      title,
      url,
      category,
      difficulty,
      why: why || 'Added by you.',
      supports,
      order: 9999,
    });
    res.status(201).json(strip(created.toObject()));
  })
);

contentRouter.delete(
  '/resources/:id',
  wrap(async (req, res) => {
    const r = await Resource.findOneAndDelete({ id: req.params.id, custom: true });
    if (!r) bad('Only your own resources can be deleted');
    res.json({ ok: true });
  })
);
