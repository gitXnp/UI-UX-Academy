const BASE = import.meta.env.VITE_API_URL || '/api';

async function req(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the API. Make sure the server is running (npm run dev in /server).');
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  return data;
}

const post = (p, b) => req(p, { method: 'POST', body: b });
const patch = (p, b) => req(p, { method: 'PATCH', body: b });
const put = (p, b) => req(p, { method: 'PUT', body: b });
const del = (p) => req(p, { method: 'DELETE' });

export const api = {
  content: () => req('/content'),
  learner: () => req('/learner'),
  setChecklist: (lessonId, index, done) => post('/learner/checklist', { lessonId, index, done }),
  resetChecklist: (lessonId) => post('/learner/checklist/reset', { lessonId }),
  quickCheck: (lessonId, choice) => post('/learner/quick-check', { lessonId, choice }),
  assignment: (assignmentId, done, evidence) => post('/learner/assignment', { assignmentId, done, evidence }),
  assessment: (levelN, answers) => post('/learner/assessment', { levelN, answers }),
  bookmark: (lessonId) => post('/learner/bookmark', { lessonId }),
  resourceState: (resourceId, patchObj) => post('/learner/resource-state', { resourceId, patch: patchObj }),
  project: (payload) => post('/learner/project', payload),
  review: (lessonId) => post('/learner/review', { lessonId }),
  position: (levelSlug, lessonId) => post('/learner/position', { levelSlug, lessonId }),
  time: (seconds, day) => post('/learner/time', { seconds, day }),
  settings: (s) => put('/learner/settings', s),
  reset: () => post('/learner/reset', { confirm: 'RESET' }),

  tasks: { list: () => req('/tasks'), create: (b) => post('/tasks', b), update: (id, b) => patch(`/tasks/${id}`, b), remove: (id) => del(`/tasks/${id}`) },
  notes: { list: () => req('/notes'), create: (b) => post('/notes', b), update: (id, b) => patch(`/notes/${id}`, b), remove: (id) => del(`/notes/${id}`) },
  portfolio: { list: () => req('/portfolio'), create: (b) => post('/portfolio', b), update: (id, b) => patch(`/portfolio/${id}`, b), remove: (id) => del(`/portfolio/${id}`) },

  addResource: (b) => post('/resources', b),
  deleteResource: (id) => del(`/resources/${id}`),

  exportData: (scope) => req(`/export${scope ? `?scope=${scope}` : ''}`),
  importData: (data) => post('/import', data),
  clearAll: () => post('/clear', { confirm: 'CLEAR' }),
};
