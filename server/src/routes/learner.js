import express from 'express';
import { Learner, Level, Project, Resource } from '../models.js';
import { wrap, bad, str, checkKey, DAY_RE, HttpError } from '../util.js';

export const learnerRouter = express.Router();

/* ------------------------------ helpers ------------------------------ */
export async function getLearner() {
  let l = await Learner.findOne({ key: 'default' });
  if (!l) l = await Learner.create({ key: 'default' });
  return l;
}

export function log(l, type, ref, label = '') {
  l.activity.push({ at: new Date(), type, ref, label });
  if (l.activity.length > 3000) l.activity.splice(0, l.activity.length - 3000);
}

/** Immutable update of a Mixed map field so Mongoose detects the change. */
const setIn = (l, field, key, value) => {
  l[field] = { ...(l[field] || {}), [key]: value };
};
const delIn = (l, field, key) => {
  const copy = { ...(l[field] || {}) };
  delete copy[key];
  l[field] = copy;
};

async function findLesson(lessonId) {
  checkKey(lessonId, 'lesson id');
  const level = await Level.findOne({ 'lessons.id': lessonId }).lean();
  const lesson = level?.lessons?.find((x) => x.id === lessonId);
  if (!lesson) throw new HttpError(404, 'Lesson not found');
  return { level, lesson };
}

/** A lesson is complete only when every checklist item is ticked AND the quick check was passed. */
function evaluateLesson(l, lesson) {
  const total = lesson.points.length + 1;
  const list = l.checklist?.[lesson.id] || [];
  const itemsDone = Array.from({ length: total }).every((_, i) => !!list[i]);
  const passed = !!l.quickChecks?.[lesson.id]?.passed;
  const complete = itemsDone && passed;
  const was = !!l.completedAt?.[lesson.id];
  if (complete && !was) {
    setIn(l, 'completedAt', lesson.id, new Date().toISOString());
    log(l, 'lesson', lesson.id, lesson.title);
  } else if (!complete && was) {
    delIn(l, 'completedAt', lesson.id);
    delIn(l, 'reviewedAt', lesson.id);
  }
}

const respond = async (l, res, extra = {}) => {
  await l.save();
  res.json({ learner: l.toObject(), ...extra });
};

/* ------------------------------- routes ------------------------------- */
learnerRouter.get('/', wrap(async (_req, res) => res.json((await getLearner()).toObject())));

learnerRouter.post(
  '/checklist',
  wrap(async (req, res) => {
    const { lessonId, index, done } = req.body || {};
    const { lesson } = await findLesson(lessonId);
    if (!Number.isInteger(index) || index < 0 || index > lesson.points.length) bad('Invalid checklist item');
    const l = await getLearner();
    const list = Array.from({ length: lesson.points.length + 1 }, (_, i) => !!l.checklist?.[lessonId]?.[i]);
    const next = !!done;
    if (next && !list[index]) log(l, 'item', lessonId, lesson.title);
    list[index] = next;
    setIn(l, 'checklist', lessonId, list);
    evaluateLesson(l, lesson);
    await respond(l, res);
  })
);

learnerRouter.post(
  '/checklist/reset',
  wrap(async (req, res) => {
    const { lessonId } = req.body || {};
    const { lesson } = await findLesson(lessonId);
    const l = await getLearner();
    delIn(l, 'checklist', lesson.id);
    delIn(l, 'quickChecks', lesson.id);
    delIn(l, 'completedAt', lesson.id);
    delIn(l, 'reviewedAt', lesson.id);
    await respond(l, res);
  })
);

learnerRouter.post(
  '/quick-check',
  wrap(async (req, res) => {
    const { lessonId, choice } = req.body || {};
    const { lesson } = await findLesson(lessonId);
    if (!Number.isInteger(choice) || choice < 0 || choice >= lesson.check.options.length) bad('Invalid answer');
    const l = await getLearner();
    const prev = l.quickChecks?.[lessonId] || { attempts: 0, passed: false };
    const correct = choice === lesson.check.answer;
    setIn(l, 'quickChecks', lessonId, { attempts: prev.attempts + 1, passed: prev.passed || correct });
    if (correct && !prev.passed) log(l, 'quickcheck', lessonId, lesson.title);
    evaluateLesson(l, lesson);
    await respond(l, res, { correct, explanation: lesson.check.why });
  })
);

learnerRouter.post(
  '/assignment',
  wrap(async (req, res) => {
    const { assignmentId, done, evidence } = req.body || {};
    checkKey(assignmentId, 'assignment id');
    const m = /^L(\d{2})-(A\d+|P)$/.exec(assignmentId);
    if (!m) bad('Unknown assignment');
    const level = await Level.findOne({ n: Number(m[1]) }).lean();
    const found =
      level?.assignments?.find((a) => a.id === assignmentId) ||
      (level?.assessment?.practical?.id === assignmentId ? level.assessment.practical : null);
    if (!found) throw new HttpError(404, 'Assignment not found');
    const text = str(evidence, 3000);
    const l = await getLearner();
    const prev = l.assignments?.[assignmentId];
    if (done) {
      if (text.length < 20) bad('Describe your result or paste a link (at least 20 characters) before marking this complete.');
      if (!prev?.done) log(l, 'assignment', assignmentId, found.title);
      setIn(l, 'assignments', assignmentId, { done: true, evidence: text, at: new Date().toISOString() });
    } else {
      setIn(l, 'assignments', assignmentId, { done: false, evidence: text, at: prev?.at || null });
    }
    await respond(l, res);
  })
);

learnerRouter.post(
  '/assessment',
  wrap(async (req, res) => {
    const { levelN, answers } = req.body || {};
    const level = await Level.findOne({ n: Number(levelN) }).lean();
    if (!level) throw new HttpError(404, 'Level not found');
    const qs = level.assessment.questions;
    if (!Array.isArray(answers) || answers.length !== qs.length) bad('Answer every question before submitting');
    const l = await getLearner();
    const review = qs.map((q, i) => ({ correct: answers[i] === q.answer, answer: q.answer, why: q.why }));
    const score = review.filter((r) => r.correct).length;
    const pct = Math.round((score / qs.length) * 100);
    const passMark = l.settings.passMark;
    const prev = l.assessments?.[levelN] || { best: 0, passed: false, attempts: [] };
    const passedNow = pct >= passMark;
    setIn(l, 'assessments', String(levelN), {
      best: Math.max(prev.best, pct),
      passed: prev.passed || passedNow,
      attempts: [...prev.attempts, { pct, at: new Date().toISOString() }].slice(-20),
    });
    log(l, 'assessment', `L${String(levelN).padStart(2, '0')}`, `${level.title} — ${pct}%`);
    await respond(l, res, { result: { pct, score, total: qs.length, passed: passedNow, passMark, review } });
  })
);

learnerRouter.post(
  '/bookmark',
  wrap(async (req, res) => {
    const { lessonId } = req.body || {};
    await findLesson(lessonId);
    const l = await getLearner();
    const set = new Set(l.bookmarks);
    set.has(lessonId) ? set.delete(lessonId) : set.add(lessonId);
    l.bookmarks = [...set];
    await respond(l, res);
  })
);

learnerRouter.post(
  '/resource-state',
  wrap(async (req, res) => {
    const { resourceId, patch } = req.body || {};
    checkKey(resourceId, 'resource id');
    if (!(await Resource.exists({ id: resourceId }))) throw new HttpError(404, 'Resource not found');
    const l = await getLearner();
    const prev = l.resourceState?.[resourceId] || {};
    const next = { ...prev };
    if (patch && 'bookmarked' in patch) next.bookmarked = !!patch.bookmarked;
    if (patch && 'explored' in patch) next.explored = !!patch.explored;
    if (patch && 'note' in patch) next.note = str(patch.note, 1000);
    if (next.explored && !prev.explored) log(l, 'resource', resourceId, 'Explored resource');
    setIn(l, 'resourceState', resourceId, next);
    await respond(l, res);
  })
);

learnerRouter.post(
  '/project',
  wrap(async (req, res) => {
    const { projectId, op, index, done, key, text } = req.body || {};
    checkKey(projectId, 'project id');
    const project = await Project.findOne({ id: projectId }).lean();
    if (!project) throw new HttpError(404, 'Project not found');
    const lists = {
      task: project.tasks,
      testing: project.testingChecklist,
      presentation: project.presentationChecklist,
    };
    const l = await getLearner();
    const prev = l.projectProgress?.[projectId] || {};
    const cur = {
      task: Array.from({ length: project.tasks.length }, (_, i) => !!prev.task?.[i]),
      testing: Array.from({ length: project.testingChecklist.length }, (_, i) => !!prev.testing?.[i]),
      presentation: Array.from({ length: project.presentationChecklist.length }, (_, i) => !!prev.presentation?.[i]),
      docs: { ...(prev.docs || {}) },
      completedAt: prev.completedAt || null,
    };
    if (op === 'doc') {
      if (!project.docSections.some((d) => d.key === key)) bad('Unknown section');
      cur.docs[key] = str(text, 8000);
    } else if (lists[op]) {
      if (!Number.isInteger(index) || index < 0 || index >= lists[op].length) bad('Invalid item');
      if (done && !cur[op][index]) log(l, 'project-task', projectId, project.title);
      cur[op][index] = !!done;
    } else bad('Unknown operation');
    const all = ['task', 'testing', 'presentation'].every((k) => cur[k].every(Boolean));
    if (all && !cur.completedAt) {
      cur.completedAt = new Date().toISOString();
      log(l, 'project', projectId, project.title);
    } else if (!all) cur.completedAt = null;
    setIn(l, 'projectProgress', projectId, cur);
    await respond(l, res);
  })
);

learnerRouter.post(
  '/review',
  wrap(async (req, res) => {
    const { lessonId } = req.body || {};
    await findLesson(lessonId);
    const l = await getLearner();
    if (!l.completedAt?.[lessonId]) bad('Complete the lesson before reviewing it');
    setIn(l, 'reviewedAt', lessonId, new Date().toISOString());
    log(l, 'review', lessonId, 'Revised lesson');
    await respond(l, res);
  })
);

learnerRouter.post(
  '/position',
  wrap(async (req, res) => {
    const { levelSlug, lessonId } = req.body || {};
    await findLesson(lessonId);
    checkKey(levelSlug, 'level');
    const l = await getLearner();
    l.position = { levelSlug, lessonId, at: new Date() };
    await respond(l, res);
  })
);

learnerRouter.post(
  '/time',
  wrap(async (req, res) => {
    const { seconds, day } = req.body || {};
    if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 120) bad('Invalid duration');
    if (typeof day !== 'string' || !DAY_RE.test(day)) bad('Invalid day');
    const l = await getLearner();
    setIn(l, 'timeLog', day, Math.round((l.timeLog?.[day] || 0) + seconds));
    await respond(l, res);
  })
);

learnerRouter.put(
  '/settings',
  wrap(async (req, res) => {
    const b = req.body || {};
    const l = await getLearner();
    const s = l.settings;
    if ('displayName' in b) s.displayName = str(b.displayName, 40) || 'Learner';
    if ('theme' in b) s.theme = b.theme;
    if ('motion' in b) s.motion = b.motion;
    if ('dailyTargetMin' in b) s.dailyTargetMin = Number(b.dailyTargetMin);
    if ('passMark' in b) s.passMark = Number(b.passMark);
    if (b.notifications && typeof b.notifications === 'object') {
      for (const k of ['reminders', 'revision', 'weeklySummary']) if (k in b.notifications) s.notifications[k] = !!b.notifications[k];
      if ('reminderTime' in b.notifications) s.notifications.reminderTime = b.notifications.reminderTime;
    }
    try {
      await l.validate();
    } catch (e) {
      bad(Object.values(e.errors || {})[0]?.message || 'Invalid settings');
    }
    await respond(l, res);
  })
);

/** Reset learning progress but keep settings, notes, tasks, portfolio and custom resources. */
learnerRouter.post(
  '/reset',
  wrap(async (req, res) => {
    if (req.body?.confirm !== 'RESET') bad('Confirmation required');
    const l = await getLearner();
    for (const f of ['checklist', 'quickChecks', 'assignments', 'assessments', 'completedAt', 'reviewedAt', 'resourceState', 'projectProgress', 'timeLog']) l[f] = {};
    l.bookmarks = [];
    l.activity = [];
    l.position = undefined;
    await respond(l, res);
  })
);
