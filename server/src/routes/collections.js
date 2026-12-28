import express from 'express';
import { Task, Note, PortfolioEntry } from '../models.js';
import { crudRouter } from './crud.js';
import { bad, str, DAY_RE, isHttpUrl } from '../util.js';
import { getLearner, log } from './learner.js';

export const collectionsRouter = express.Router();

/* ----------------------------- Tasks ----------------------------- */
const cleanTask = (b, partial) => {
  const o = {};
  if (!partial || 'title' in b) {
    const t = str(b.title, 200);
    if (!t) bad('Task title is required');
    o.title = t;
  }
  if ('notes' in b) o.notes = str(b.notes, 2000);
  if ('priority' in b) {
    if (!['low', 'medium', 'high'].includes(b.priority)) bad('Invalid priority');
    o.priority = b.priority;
  }
  if ('due' in b) {
    if (b.due === '' || b.due === null) o.due = null;
    else if (typeof b.due === 'string' && DAY_RE.test(b.due)) o.due = b.due;
    else bad('Invalid due date');
  }
  if ('done' in b) {
    o.done = !!b.done;
    o.doneAt = o.done ? new Date() : null;
  }
  if ('lessonId' in b) o.lessonId = str(b.lessonId, 64);
  return o;
};

collectionsRouter.use(
  '/tasks',
  crudRouter(Task, {
    clean: cleanTask,
    afterUpdate: async (prev, next) => {
      if (!prev.done && next.done) {
        const l = await getLearner();
        log(l, 'task', String(next._id), next.title);
        await l.save();
      }
    },
  })
);

/* ----------------------------- Notes ----------------------------- */
const cleanNote = (b, partial) => {
  const o = {};
  if (!partial || 'title' in b) {
    const t = str(b.title, 160);
    if (!t) bad('Title is required');
    o.title = t;
  }
  if ('kind' in b) {
    if (!['note', 'checklist', 'link'].includes(b.kind)) bad('Invalid note type');
    o.kind = b.kind;
  }
  if ('body' in b) o.body = str(b.body, 20000);
  if ('lessonId' in b) o.lessonId = str(b.lessonId, 64);
  if ('url' in b) {
    const u = str(b.url, 600);
    if (u && !isHttpUrl(u)) bad('Enter a valid http(s) URL');
    o.url = u;
  }
  if ('items' in b) {
    if (!Array.isArray(b.items) || b.items.length > 60) bad('Invalid checklist items');
    o.items = b.items.map((i) => ({ text: str(i?.text, 300), done: !!i?.done })).filter((i) => i.text);
  }
  return o;
};
collectionsRouter.use('/notes', crudRouter(Note, { clean: cleanNote }));

/* --------------------------- Portfolio --------------------------- */
const cleanPortfolio = (b, partial) => {
  const o = {};
  if (!partial || 'title' in b) {
    const t = str(b.title, 160);
    if (!t) bad('Title is required');
    o.title = t;
  }
  for (const [k, max] of [['role', 160], ['summary', 1000], ['problem', 4000], ['process', 6000], ['outcome', 4000], ['projectId', 64]]) {
    if (k in b) o[k] = str(b[k], max);
  }
  if ('link' in b) {
    const u = str(b.link, 600);
    if (u && !isHttpUrl(u)) bad('Enter a valid http(s) URL');
    o.link = u;
  }
  if ('status' in b) {
    if (!['draft', 'ready'].includes(b.status)) bad('Invalid status');
    o.status = b.status;
  }
  return o;
};
collectionsRouter.use('/portfolio', crudRouter(PortfolioEntry, { clean: cleanPortfolio }));
