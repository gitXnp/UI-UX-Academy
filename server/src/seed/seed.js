import 'dotenv/config';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { Level, Resource, GlossaryTerm, Project, CaseStudy, Skill } from '../models.js';
import { levels } from './data/levels/index.js';
import { resources } from './data/resources.js';
import { glossary } from './data/glossary.js';
import { projects } from './data/projects.js';
import { caseStudies } from './data/caseStudies.js';
import { skills } from './data/skills.js';

/** Replaces all curriculum content. Learner data and custom resources are never touched. */
export async function seedContent() {
  await Promise.all([
    Level.deleteMany({}),
    Resource.deleteMany({ custom: { $ne: true } }),
    GlossaryTerm.deleteMany({}),
    Project.deleteMany({}),
    CaseStudy.deleteMany({}),
    Skill.deleteMany({}),
  ]);
  await Level.insertMany(levels);
  await Resource.insertMany(resources.map((r, i) => ({ ...r, order: i })));
  await GlossaryTerm.insertMany(glossary);
  await Project.insertMany(projects.map((p, i) => ({ ...p, order: i })));
  await CaseStudy.insertMany(caseStudies.map((c, i) => ({ ...c, order: i })));
  await Skill.insertMany(skills.map((s, i) => ({ ...s, order: i })));
  const lessonCount = levels.reduce((n, l) => n + l.lessons.length, 0);
  console.log(`✔ Seeded ${levels.length} levels, ${lessonCount} lessons, ${resources.length} resources, ${glossary.length} glossary terms, ${projects.length} projects, ${caseStudies.length} case studies, ${skills.length} skills`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/';
  const DB = process.env.MONGODB_DB || 'ui_ux_academy';
  mongoose
    .connect(URI, { dbName: DB, serverSelectionTimeoutMS: 5000 })
    .then(seedContent)
    .then(() => mongoose.disconnect())
    .catch((e) => {
      console.error('Seed failed:', e.message);
      process.exit(1);
    });
}
