/* All progress, streaks, skills and milestones are derived from saved learner data — nothing here is hard-coded. */

const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const daysBetween = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / 86400000);

export const fmtDate = (iso, opts = { day: 'numeric', month: 'short' }) => (iso ? new Date(iso).toLocaleDateString(undefined, opts) : '');
export const fmtDay = (day) => {
  // day is YYYY-MM-DD (local)
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
};
export function relTime(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} day${d === 1 ? '' : 's'} ago`;
  return fmtDate(iso, { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ------------------------------ indexing ------------------------------ */
export function buildIndex(content) {
  const lessons = [];
  const byId = {};
  const levelByN = {};
  const assignments = {};
  const levelBySlug = {};
  content.levels.forEach((level) => {
    levelByN[level.n] = level;
    levelBySlug[level.slug] = level;
    level.lessons.forEach((lesson, i) => {
      const item = { ...lesson, levelN: level.n, levelSlug: level.slug, levelTitle: level.title, order: lessons.length, indexInLevel: i };
      lessons.push(item);
      byId[lesson.id] = item;
    });
    level.assignments.forEach((a) => {
      assignments[a.id] = { ...a, levelN: level.n, levelSlug: level.slug };
    });
    const p = level.assessment.practical;
    assignments[p.id] = { ...p, levelN: level.n, levelSlug: level.slug, practical: true };
  });
  return { lessons, byId, levelByN, levelBySlug, assignments };
}

/* ------------------------------ lessons ------------------------------ */
export function lessonStatus(learner, lesson) {
  const total = lesson.points.length + 1; // key points + the exercise
  const list = learner.checklist?.[lesson.id] || [];
  const items = Array.from({ length: total }, (_, i) => !!list[i]);
  const done = items.filter(Boolean).length;
  const qc = learner.quickChecks?.[lesson.id];
  const passed = !!qc?.passed;
  const complete = !!learner.completedAt?.[lesson.id];
  const started = done > 0 || (qc?.attempts || 0) > 0;
  const pct = Math.round(((done + (passed ? 1 : 0)) / (total + 1)) * 100);
  return { total, done, items, passed, attempts: qc?.attempts || 0, complete, started, pct };
}

/* ------------------------------- levels ------------------------------- */
export function levelStats(learner, level) {
  const lessonsDone = level.lessons.filter((l) => learner.completedAt?.[l.id]).length;
  const assignmentsDone = level.assignments.filter((a) => learner.assignments?.[a.id]?.done).length;
  const assessmentPassed = !!learner.assessments?.[level.n]?.passed;
  const practicalDone = !!learner.assignments?.[level.assessment.practical.id]?.done;
  const units = level.lessons.length + level.assignments.length + 2;
  const doneUnits = lessonsDone + assignmentsDone + (assessmentPassed ? 1 : 0) + (practicalDone ? 1 : 0);
  const complete = lessonsDone === level.lessons.length && assessmentPassed && practicalDone;
  const started = doneUnits > 0 || level.lessons.some((l) => lessonStatus(learner, l).started) || !!learner.assessments?.[level.n];
  return {
    lessonsDone,
    lessonsTotal: level.lessons.length,
    assignmentsDone,
    assignmentsTotal: level.assignments.length,
    assessmentPassed,
    assessmentBest: learner.assessments?.[level.n]?.best ?? null,
    practicalDone,
    units,
    doneUnits,
    pct: units ? Math.round((doneUnits / units) * 100) : 0,
    complete,
    started,
    status: complete ? 'complete' : started ? 'in-progress' : 'not-started',
    minutes: level.lessons.reduce((n, l) => n + (l.minutes || 0), 0),
  };
}

export function overallStats(content, learner) {
  const perLevel = content.levels.map((lv) => ({ level: lv, ...levelStats(learner, lv) }));
  const units = perLevel.reduce((n, l) => n + l.units, 0);
  const doneUnits = perLevel.reduce((n, l) => n + l.doneUnits, 0);
  const lessonsTotal = perLevel.reduce((n, l) => n + l.lessonsTotal, 0);
  const lessonsDone = perLevel.reduce((n, l) => n + l.lessonsDone, 0);
  const assignmentsTotal = perLevel.reduce((n, l) => n + l.assignmentsTotal, 0);
  const assignmentsDone = perLevel.reduce((n, l) => n + l.assignmentsDone, 0);
  const projectsTotal = content.projects.length;
  const projectsDone = content.projects.filter((p) => learner.projectProgress?.[p.id]?.completedAt).length;
  const seconds = Object.values(learner.timeLog || {}).reduce((n, v) => n + v, 0);
  return {
    perLevel,
    pct: units ? Math.round((doneUnits / units) * 100) : 0,
    lessonsTotal,
    lessonsDone,
    assignmentsTotal,
    assignmentsDone,
    projectsTotal,
    projectsDone,
    seconds,
    hours: seconds / 3600,
    levelsComplete: perLevel.filter((l) => l.complete).length,
  };
}

export function projectStats(learner, project) {
  const p = learner.projectProgress?.[project.id] || {};
  const lists = [
    ['task', project.tasks],
    ['testing', project.testingChecklist],
    ['presentation', project.presentationChecklist],
  ];
  let total = 0;
  let done = 0;
  const detail = {};
  lists.forEach(([k, arr]) => {
    const d = arr.filter((_, i) => p[k]?.[i]).length;
    detail[k] = { done: d, total: arr.length };
    total += arr.length;
    done += d;
  });
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0, complete: !!p.completedAt, detail, docs: p.docs || {} };
}

/* ------------------------- where to continue --------------------------- */
export function nextLesson(index, learner) {
  const pos = learner.position?.lessonId && index.byId[learner.position.lessonId];
  if (pos && !learner.completedAt?.[pos.id]) return pos;
  const after = pos ? index.lessons.slice(pos.order + 1).find((l) => !learner.completedAt?.[l.id]) : null;
  return after || index.lessons.find((l) => !learner.completedAt?.[l.id]) || null;
}

/* ------------------------------ activity ------------------------------- */
const activityDaySet = (learner) => new Set((learner.activity || []).map((a) => ymd(new Date(a.at))));

export function currentStreak(learner) {
  const days = activityDaySet(learner);
  let d = new Date();
  if (!days.has(ymd(d))) d = addDays(d, -1);
  let n = 0;
  while (days.has(ymd(d))) {
    n += 1;
    d = addDays(d, -1);
  }
  return n;
}

export function perDay(learner, numDays, types) {
  const counts = {};
  (learner.activity || []).forEach((a) => {
    if (types && !types.includes(a.type)) return;
    const k = ymd(new Date(a.at));
    counts[k] = (counts[k] || 0) + 1;
  });
  const out = [];
  for (let i = numDays - 1; i >= 0; i -= 1) {
    const d = addDays(new Date(), -i);
    const k = ymd(d);
    out.push({ day: k, label: d.toLocaleDateString(undefined, { weekday: 'short' }), count: counts[k] || 0, minutes: Math.round((learner.timeLog?.[k] || 0) / 60) });
  }
  return out;
}

export const COMPLETION_TYPES = ['lesson', 'assignment', 'task', 'project-task', 'project'];

/* ------------------------------ planning ------------------------------- */
export function revisionsDue(learner, lessons, now = new Date()) {
  return lessons
    .filter((l) => learner.completedAt?.[l.id])
    .map((l) => {
      const reviewed = learner.reviewedAt?.[l.id];
      const last = new Date(reviewed || learner.completedAt[l.id]);
      const interval = reviewed ? 14 : 3;
      return { lesson: l, daysSince: daysBetween(last, now), interval, due: daysBetween(last, now) >= interval };
    })
    .filter((r) => r.due);
}

export function taskBuckets(tasks, now = new Date()) {
  const today = ymd(now);
  const pending = tasks.filter((t) => !t.done);
  return {
    pending,
    completed: tasks.filter((t) => t.done),
    overdue: pending.filter((t) => t.due && t.due < today),
    today: pending.filter((t) => t.due === today),
  };
}

const PRIORITY = { high: 0, medium: 1, low: 2 };
export const sortTasks = (arr) =>
  [...arr].sort((a, b) => (a.due || '9999') .localeCompare(b.due || '9999') || PRIORITY[a.priority] - PRIORITY[b.priority]);

export function pendingAssignments(content, learner) {
  const out = [];
  content.levels.forEach((lv) => {
    lv.assignments.forEach((a) => {
      if (!learner.assignments?.[a.id]?.done) out.push({ ...a, levelN: lv.n, levelSlug: lv.slug, levelTitle: lv.title, practical: false });
    });
    const p = lv.assessment.practical;
    if (!learner.assignments?.[p.id]?.done) out.push({ ...p, levelN: lv.n, levelSlug: lv.slug, levelTitle: lv.title, practical: true });
  });
  return out;
}

/* ------------------------------- skills -------------------------------- */
export const SKILL_STATES = ['not-started', 'learning', 'practicing', 'demonstrated'];
export const SKILL_LABEL = { 'not-started': 'Not started', learning: 'Learning', practicing: 'Practicing', demonstrated: 'Demonstrated' };

export function skillState(skill, learner, index) {
  const ls = skill.lessons.map((id) => index.byId[id]).filter(Boolean);
  const complete = ls.length > 0 && ls.every((l) => learner.completedAt?.[l.id]);
  const any = ls.some((l) => lessonStatus(learner, l).started);
  const practical = !!learner.assignments?.[skill.practical]?.done;
  if (complete && practical) return 'demonstrated';
  if (complete) return 'practicing';
  if (any || practical) return 'learning';
  return 'not-started';
}

/* ----------------------------- milestones ------------------------------ */
export function milestones(content, learner, index) {
  const d = (id) => !!learner.assignments?.[id]?.done;
  const lv1 = content.levels.find((l) => l.n === 1);
  const stats = overallStats(content, learner);
  return [
    { id: 'm1', title: 'Finish UX fundamentals', detail: 'Complete Level 1 (lessons, assessment and practical).', done: lv1 ? levelStats(learner, lv1).complete : false },
    { id: 'm2', title: 'Complete first research assignment', detail: 'Submit any Level 3 assignment.', done: Object.keys(learner.assignments || {}).some((k) => /^L03-A\d+$/.test(k) && d(k)) },
    { id: 'm3', title: 'Create first sitemap', detail: 'Submit the Level 4 restaurant sitemap assignment.', done: d('L04-A1') },
    { id: 'm4', title: 'Complete first wireframe', detail: 'Submit the Level 5 homepage wireframe assignment.', done: d('L05-A1') },
    { id: 'm5', title: 'Finish first full website UX project', detail: 'Complete all checklists in any practical project.', done: stats.projectsDone > 0 },
  ];
}

export function achievements(content, learner) {
  const s = overallStats(content, learner);
  const passed = Object.values(learner.assessments || {}).some((a) => a.passed);
  return [
    { id: 'a1', title: 'First lesson completed', done: s.lessonsDone >= 1 },
    { id: 'a2', title: 'Ten lessons completed', done: s.lessonsDone >= 10 },
    { id: 'a3', title: 'First assessment passed', done: passed },
    { id: 'a4', title: 'Three levels completed', done: s.levelsComplete >= 3 },
    { id: 'a5', title: 'Seven-day activity streak', done: currentStreak(learner) >= 7 },
    { id: 'a6', title: 'One portfolio-ready case study', done: false }, // set by caller (needs portfolio)
    { id: 'a7', title: 'All levels completed', done: s.levelsComplete === content.levels.length },
  ];
}

/* ------------------------------ reporting ------------------------------ */
export function buildReport({ content, learner, index, portfolio = [] }) {
  const s = overallStats(content, learner);
  const lines = [];
  const name = learner.settings?.displayName || 'Learner';
  lines.push(`# UI/UX Designer Academy — progress report`, '', `**Learner:** ${name}  `, `**Generated:** ${new Date().toLocaleString()}  `);
  lines.push(`**Overall completion:** ${s.pct}% · **Lessons:** ${s.lessonsDone}/${s.lessonsTotal} · **Assignments:** ${s.assignmentsDone}/${s.assignmentsTotal} · **Projects:** ${s.projectsDone}/${s.projectsTotal}  `);
  lines.push(`**Current streak:** ${currentStreak(learner)} day(s) · **Tracked learning time:** ${s.seconds ? `${s.hours.toFixed(1)} h` : 'not tracked yet'}`, '');
  lines.push('> Completing this curriculum does not make anyone a qualified professional. Treat this report as a record of study activity.', '');
  lines.push('## Levels', '', '| Level | Lessons | Assignments | Assessment (best) | Practical | Status |', '|---|---|---|---|---|---|');
  s.perLevel.forEach((l) => {
    lines.push(`| ${String(l.level.n).padStart(2, '0')} ${l.level.title} | ${l.lessonsDone}/${l.lessonsTotal} | ${l.assignmentsDone}/${l.assignmentsTotal} | ${l.assessmentBest == null ? '—' : `${l.assessmentBest}%${l.assessmentPassed ? ' ✓' : ''}`} | ${l.practicalDone ? 'Submitted' : '—'} | ${l.status.replace('-', ' ')} |`);
  });
  lines.push('', '## Skills', '', '| Skill | State |', '|---|---|');
  content.skills.forEach((sk) => lines.push(`| ${sk.name} | ${SKILL_LABEL[skillState(sk, learner, index)]} |`));
  lines.push('', '## Practical projects', '');
  content.projects.forEach((p) => {
    const ps = projectStats(learner, p);
    lines.push(`- **${p.title}** — ${ps.pct}% (${ps.done}/${ps.total} checklist items)${ps.complete ? ' · complete' : ''}`);
  });
  const ready = portfolio.filter((p) => p.status === 'ready');
  lines.push('', '## Portfolio', '', ready.length ? ready.map((p) => `- ${p.title}`).join('\n') : '_No case studies marked ready yet._');
  const recent = [...(learner.activity || [])].slice(-25).reverse();
  lines.push('', '## Recent activity', '', recent.length ? recent.map((a) => `- ${new Date(a.at).toLocaleString()} — ${a.type}${a.label ? `: ${a.label}` : ''}`).join('\n') : '_No activity yet._', '');
  return lines.join('\n');
}

export function download(filename, text, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
