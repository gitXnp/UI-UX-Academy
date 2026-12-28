import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { buildIndex, ymd } from '../lib/progress.js';
import { setMotionPref } from '../lib/motion.js';

const Ctx = createContext(null);
export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
};

export function AppProvider({ children }) {
  const [content, setContent] = useState(null);
  const [learner, setLearner] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const toast = useCallback((message, type = 'info') => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((t) => [...t.slice(-3), { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const load = useCallback(async () => {
    try {
      const [c, l, t, n, p] = await Promise.all([api.content(), api.learner(), api.tasks.list(), api.notes.list(), api.portfolio.list()]);
      if (!c.levels?.length) throw new Error('No curriculum found in the database. Run "npm run seed" in /server.');
      setContent(c);
      setLearner(l);
      setTasks(t);
      setNotes(n);
      setPortfolio(p);
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Theme + motion preferences follow the saved settings.
  const theme = learner?.settings?.theme;
  const motion = learner?.settings?.motion;
  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('uxa-theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);
  useEffect(() => {
    if (!motion) return;
    document.documentElement.dataset.motion = motion;
    setMotionPref(motion);
  }, [motion]);

  const index = useMemo(() => (content ? buildIndex(content) : null), [content]);

  // Runs an API call that returns { learner }, stores it, and surfaces errors as toasts.
  const run = useCallback(
    async (fn) => {
      try {
        const res = await fn();
        if (res?.learner) setLearner(res.learner);
        return res;
      } catch (e) {
        toast(e.message, 'error');
        throw e;
      }
    },
    [toast]
  );

  const actions = useMemo(() => {
    const replace = (setter) => (doc) => setter((list) => list.map((x) => (x._id === doc._id ? doc : x)));
    const remove = (setter, id) => setter((list) => list.filter((x) => x._id !== id));
    const guard = async (fn) => {
      try {
        return await fn();
      } catch (e) {
        toast(e.message, 'error');
        throw e;
      }
    };
    return {
      setChecklistItem: (lessonId, i, done) => run(() => api.setChecklist(lessonId, i, done)),
      resetChecklist: (lessonId) => run(() => api.resetChecklist(lessonId)),
      answerQuickCheck: (lessonId, choice) => run(() => api.quickCheck(lessonId, choice)),
      saveAssignment: (id, done, evidence) => run(() => api.assignment(id, done, evidence)),
      submitAssessment: (n, answers) => run(() => api.assessment(n, answers)),
      toggleBookmark: (lessonId) => run(() => api.bookmark(lessonId)),
      patchResource: (id, patch) => run(() => api.resourceState(id, patch)),
      updateProject: (payload) => run(() => api.project(payload)),
      markReviewed: (lessonId) => run(() => api.review(lessonId)),
      savePosition: (slug, lessonId) => api.position(slug, lessonId).then((r) => r?.learner && setLearner(r.learner)).catch(() => {}),
      addTime: (seconds) => api.time(seconds, ymd()).then((r) => r?.learner && setLearner(r.learner)).catch(() => {}),
      saveSettings: (s) => run(() => api.settings(s)),
      resetProgress: () => run(() => api.reset()),

      createTask: (b) => guard(async () => { const t = await api.tasks.create(b); setTasks((l) => [t, ...l]); return t; }),
      updateTask: (id, b) =>
        guard(async () => {
          const t = await api.tasks.update(id, b);
          replace(setTasks)(t);
          if (b.done === true) api.learner().then(setLearner).catch(() => {});
          return t;
        }),
      deleteTask: (id) => guard(async () => { await api.tasks.remove(id); remove(setTasks, id); }),

      createNote: (b) => guard(async () => { const n = await api.notes.create(b); setNotes((l) => [n, ...l]); return n; }),
      updateNote: (id, b) => guard(async () => { const n = await api.notes.update(id, b); replace(setNotes)(n); return n; }),
      deleteNote: (id) => guard(async () => { await api.notes.remove(id); remove(setNotes, id); }),

      createPortfolio: (b) => guard(async () => { const n = await api.portfolio.create(b); setPortfolio((l) => [n, ...l]); return n; }),
      updatePortfolio: (id, b) => guard(async () => { const n = await api.portfolio.update(id, b); replace(setPortfolio)(n); return n; }),
      deletePortfolio: (id) => guard(async () => { await api.portfolio.remove(id); remove(setPortfolio, id); }),

      addResource: (b) =>
        guard(async () => {
          const r = await api.addResource(b);
          setContent((c) => ({ ...c, resources: [...c.resources, r] }));
          return r;
        }),
      deleteResource: (id) =>
        guard(async () => {
          await api.deleteResource(id);
          setContent((c) => ({ ...c, resources: c.resources.filter((r) => r.id !== id) }));
        }),

      exportData: (scope) => guard(() => api.exportData(scope)),
      importData: (data) => guard(async () => { await api.importData(data); await load(); }),
      clearAll: () => guard(async () => { await api.clearAll(); try { localStorage.removeItem('uxa-theme'); localStorage.removeItem('uxa-sidebar'); localStorage.removeItem('uxa-reminder-day'); } catch { /* ignore */ } await load(); }),
      reload: load,
    };
  }, [run, toast, load]);

  const value = useMemo(
    () => ({ content, learner, index, tasks, notes, portfolio, error, toasts, toast, dismissToast, ...actions }),
    [content, learner, index, tasks, notes, portfolio, error, toasts, toast, dismissToast, actions]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
