import express from 'express';
import { Learner, Task, Note, PortfolioEntry, Resource } from '../models.js';
import { wrap, bad } from '../util.js';
import { getLearner } from './learner.js';

export const dataRouter = express.Router();

const MAP_FIELDS = ['checklist', 'quickChecks', 'assignments', 'assessments', 'completedAt', 'reviewedAt', 'resourceState', 'projectProgress', 'timeLog'];
const isPlain = (v) => v && typeof v === 'object' && !Array.isArray(v);
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));

dataRouter.get(
  '/export',
  wrap(async (req, res) => {
    const learner = (await getLearner()).toObject();
    delete learner._id;
    if (req.query.scope === 'projects') {
      return res.json({ app: 'ui-ux-academy', type: 'projects', version: 1, exportedAt: new Date().toISOString(), projectProgress: learner.projectProgress });
    }
    const [tasks, notes, portfolio, customResources] = await Promise.all([
      Task.find().lean(),
      Note.find().lean(),
      PortfolioEntry.find().lean(),
      Resource.find({ custom: true }).lean(),
    ]);
    res.json({ app: 'ui-ux-academy', type: 'full', version: 1, exportedAt: new Date().toISOString(), learner, tasks, notes, portfolio, customResources });
  })
);

dataRouter.post(
  '/import',
  wrap(async (req, res) => {
    const b = req.body || {};
    if (b.app !== 'ui-ux-academy') bad('This file is not a UI/UX Academy export');
    const l = await getLearner();

    if (b.type === 'projects') {
      if (!isPlain(b.projectProgress)) bad('Invalid project progress data');
      l.projectProgress = b.projectProgress;
      await l.save();
      return res.json({ ok: true, imported: 'projects' });
    }
    if (b.type !== 'full' || !isPlain(b.learner)) bad('Invalid export file');

    for (const f of MAP_FIELDS) if (isPlain(b.learner[f])) l[f] = b.learner[f];
    if (Array.isArray(b.learner.bookmarks)) l.bookmarks = b.learner.bookmarks.filter((x) => typeof x === 'string').slice(0, 500);
    if (Array.isArray(b.learner.activity)) {
      l.activity = b.learner.activity
        .filter((a) => a && typeof a.type === 'string' && !Number.isNaN(Date.parse(a.at)))
        .slice(-3000)
        .map((a) => ({ at: new Date(a.at), type: String(a.type).slice(0, 30), ref: String(a.ref || '').slice(0, 64), label: String(a.label || '').slice(0, 200) }));
    }
    if (isPlain(b.learner.settings)) {
      const s = b.learner.settings;
      Object.assign(l.settings, pick(s, ['displayName', 'theme', 'motion', 'dailyTargetMin', 'passMark']));
      if (isPlain(s.notifications)) Object.assign(l.settings.notifications, pick(s.notifications, ['reminders', 'reminderTime', 'revision', 'weeklySummary']));
    }
    try {
      await l.validate();
    } catch (e) {
      bad(`Import rejected: ${Object.values(e.errors || {})[0]?.message || 'invalid data'}`);
    }
    await l.save();

    const arr = (v) => (Array.isArray(v) ? v.slice(0, 1000) : []);
    const strip = (docs, keys) => arr(docs).filter(isPlain).map((d) => pick(d, keys));
    await Promise.all([Task.deleteMany({}), Note.deleteMany({}), PortfolioEntry.deleteMany({}), Resource.deleteMany({ custom: true })]);
    await Promise.all([
      Task.insertMany(strip(b.tasks, ['title', 'notes', 'priority', 'due', 'done', 'doneAt', 'lessonId'])),
      Note.insertMany(strip(b.notes, ['kind', 'title', 'body', 'url', 'items', 'lessonId'])),
      PortfolioEntry.insertMany(strip(b.portfolio, ['title', 'role', 'summary', 'problem', 'process', 'outcome', 'link', 'projectId', 'status'])),
      Resource.insertMany(
        strip(b.customResources, ['id', 'title', 'url', 'category', 'difficulty', 'why', 'supports']).map((r) => ({ ...r, custom: true, order: 9999 }))
      ),
    ]);
    res.json({ ok: true, imported: 'full' });
  })
);

/** Wipes every piece of user data (progress, settings, tasks, notes, portfolio, custom resources). Content stays. */
dataRouter.post(
  '/clear',
  wrap(async (req, res) => {
    if (req.body?.confirm !== 'CLEAR') bad('Confirmation required');
    await Promise.all([
      Learner.deleteMany({}),
      Task.deleteMany({}),
      Note.deleteMany({}),
      PortfolioEntry.deleteMany({}),
      Resource.deleteMany({ custom: true }),
    ]);
    res.json({ ok: true });
  })
);
