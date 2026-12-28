import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, CircleCheck, ExternalLink, Lightbulb, RotateCcw, TriangleAlert } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { gsap, reducedMotion, useGSAP, useReveal } from '../lib/motion.js';
import { lessonStatus } from '../lib/progress.js';
import { Check, Notice, ProgressBar, StatusBadge } from '../components/ui.jsx';
import { ConfirmDialog } from '../components/Modal.jsx';
import Accordion from '../components/Accordion.jsx';
import Visual from '../components/Visuals.jsx';

const PHASE_ORDER = [
  ['why', 'Why this phase matters'],
  ['designerDoes', 'What the designer does'],
  ['clientQuestions', 'Questions to ask the client'],
  ['tools', 'Tools used'],
  ['documents', 'Documents to create'],
  ['steps', 'Step-by-step process'],
  ['example', 'Practical example'],
  ['mistakes', 'Common mistakes'],
  ['deliverables', 'Final deliverables'],
  ['approval', 'Client approval checkpoint'],
];
const Block = ({ v }) =>
  Array.isArray(v) ? (
    <ul className="bullets">
      {v.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  ) : (
    <p>{v}</p>
  );

function KnowledgeCheck({ lesson }) {
  const { learner, answerQuickCheck } = useApp();
  const qc = learner.quickChecks?.[lesson.id];
  const [pick, setPick] = useState(null);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const fb = useRef(null);

  const submit = async () => {
    setBusy(true);
    try {
      const r = await answerQuickCheck(lesson.id, pick);
      setRes({ correct: r.correct, explanation: r.explanation });
    } catch {
      /* toast shown */
    } finally {
      setBusy(false);
    }
  };
  useGSAP(
    () => {
      if (res && fb.current && !reducedMotion()) gsap.fromTo(fb.current, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3 });
    },
    { dependencies: [res] }
  );
  const name = `qc-${lesson.id}`;
  return (
    <section className="card pad" aria-labelledby="kc-h">
      <div className="row-between">
        <h2 id="kc-h" style={{ fontSize: '1.15rem' }}>
          Knowledge check
        </h2>
        {qc?.passed ? <span className="badge success">Passed</span> : <span className="badge">{qc?.attempts ? `${qc.attempts} attempt${qc.attempts > 1 ? 's' : ''}` : 'Not attempted'}</span>}
      </div>
      <fieldset className="stack-sm" style={{ border: 0, padding: 0, margin: '12px 0 0' }}>
        <legend className="strong" style={{ marginBottom: 8 }}>
          {lesson.check.q}
        </legend>
        {lesson.check.options.map((o, i) => (
          <label key={o} className={`option${pick === i ? ' picked' : ''}${res && pick === i ? (res.correct ? ' right' : ' wrong') : ''}`}>
            <input type="radio" name={name} checked={pick === i} onChange={() => { setPick(i); setRes(null); }} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
      <div className="row" style={{ marginTop: 14 }}>
        <button type="button" className="btn primary" disabled={pick === null || busy} onClick={submit}>
          Check answer
        </button>
      </div>
      <div aria-live="polite">
        {res && (
          <div ref={fb} className={`feedback ${res.correct ? 'ok' : 'no'}`}>
            <strong>{res.correct ? 'Correct.' : 'Not quite — try again.'}</strong> {res.correct ? res.explanation : 'Re-read the lesson sections and choose again. The explanation appears once you answer correctly.'}
          </div>
        )}
        {!res && qc?.passed && <p className="small muted" style={{ marginTop: 10 }}>You have already passed this check. Answering again won’t undo that.</p>}
      </div>
    </section>
  );
}

function LessonExtras({ lesson }) {
  const { tasks, notes, createTask, updateTask, createNote, deleteNote } = useApp();
  const myTasks = tasks.filter((t) => t.lessonId === lesson.id);
  const myNotes = notes.filter((n) => n.lessonId === lesson.id);
  const [task, setTask] = useState('');
  const [note, setNote] = useState('');
  const addTask = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    try {
      await createTask({ title: task.trim(), lessonId: lesson.id, priority: 'medium' });
      setTask('');
    } catch {
      /* toast */
    }
  };
  const addNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    try {
      await createNote({ title: `Note on ${lesson.title}`.slice(0, 160), body: note.trim(), kind: 'note', lessonId: lesson.id });
      setNote('');
    } catch {
      /* toast */
    }
  };
  return (
    <div className="grid grid-2">
      <section className="card pad" aria-labelledby="lt-h">
        <h2 id="lt-h" style={{ fontSize: '1.05rem', marginBottom: 12 }}>
          Tasks for this lesson
        </h2>
        <form onSubmit={addTask} className="row" style={{ flexWrap: 'nowrap' }}>
          <input className="input" value={task} onChange={(e) => setTask(e.target.value)} placeholder="e.g. Audit one more site" aria-label="New task" maxLength={200} />
          <button className="btn" type="submit" disabled={!task.trim()}>
            Add
          </button>
        </form>
        <ul className="list">
          {myTasks.map((t) => (
            <li key={t._id}>
              <Check checked={t.done} onChange={(d) => updateTask(t._id, { done: d })}>
                {t.title}
              </Check>
            </li>
          ))}
        </ul>
        {!myTasks.length && <p className="xs muted" style={{ marginTop: 10 }}>No tasks yet. They also appear in My Tasks.</p>}
      </section>
      <section className="card pad" aria-labelledby="ln-h">
        <h2 id="ln-h" style={{ fontSize: '1.05rem', marginBottom: 12 }}>
          Notes for this lesson
        </h2>
        <form onSubmit={addNote} className="stack-sm">
          <textarea className="textarea" style={{ minHeight: 80 }} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write what you want to remember…" aria-label="New note" />
          <div>
            <button className="btn" type="submit" disabled={!note.trim()}>
              Save note
            </button>
          </div>
        </form>
        <ul className="list">
          {myNotes.map((n) => (
            <li key={n._id} className="row-between" style={{ alignItems: 'flex-start' }}>
              <span className="small" style={{ whiteSpace: 'pre-wrap', minWidth: 0 }}>{n.body}</span>
              <button type="button" className="btn ghost sm" onClick={() => deleteNote(n._id)} aria-label="Delete note">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function LessonPage() {
  const { slug, lessonId } = useParams();
  const { index, content, learner, setChecklistItem, resetChecklist, toggleBookmark, markReviewed, savePosition, addTime, toast } = useApp();
  const lesson = index.byId[lessonId];
  const ref = useReveal([lessonId]);
  const [confirmReset, setConfirmReset] = useState(false);
  const valid = lesson && lesson.levelSlug === slug;

  // Remember where the learner is, and track time while the lesson is visible (30 s ticks).
  useEffect(() => {
    if (!valid) return undefined;
    savePosition(slug, lessonId);
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') addTime(30);
    }, 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lessonId, valid]);

  if (!valid) return <Navigate to={lesson ? `/courses/${lesson.levelSlug}/lesson/${lesson.id}` : '/courses'} replace />;

  const level = index.levelBySlug[slug];
  const s = lessonStatus(learner, lesson);
  const prev = index.lessons[lesson.order - 1];
  const next = index.lessons[lesson.order + 1];
  const lastInLevel = lesson.indexInLevel === level.lessons.length - 1;
  const bookmarked = learner.bookmarks?.includes(lesson.id);
  const resources = (lesson.resources || []).map((id) => content.resources.find((r) => r.id === id)).filter(Boolean);
  const reviewed = learner.reviewedAt?.[lesson.id];

  const tick = (i) => async (checked) => {
    try {
      await setChecklistItem(lesson.id, i, checked);
    } catch {
      /* toast */
    }
  };
  const items = [...lesson.points, `Exercise: ${lesson.exercise}`];

  return (
    <div ref={ref} className="stack-lg lesson">
      <nav aria-label="Breadcrumb" className="crumbs small">
        <Link to="/courses">Courses</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/courses/${level.slug}`}>
          Level {level.n}: {level.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{lesson.title}</span>
      </nav>

      <header className="stack-sm">
        <div className="row-between">
          <span className="eyebrow">
            Lesson {lesson.indexInLevel + 1} of {level.lessons.length} · {lesson.minutes} min
          </span>
          <div className="row">
            <StatusBadge status={s.complete ? 'complete' : s.started ? 'in-progress' : 'not-started'} />
            <button type="button" className="btn sm" aria-pressed={bookmarked} onClick={() => toggleBookmark(lesson.id)}>
              {bookmarked ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
          </div>
        </div>
        <h1>{lesson.title}</h1>
        <p className="lead muted">{lesson.summary}</p>
      </header>

      <div className="lesson-layout">
        <div className="stack-lg lesson-main">
          {lesson.sections.map((sec) => (
            <section key={sec.h} className="prose" data-reveal>
              <h2>{sec.h}</h2>
              {sec.p.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}

          <div data-reveal>
            <Visual visual={lesson.visual} />
          </div>

          <section className="card accent pad" data-reveal aria-labelledby="ex-h">
            <div className="row" style={{ gap: 10, marginBottom: 8 }}>
              <Lightbulb size={20} color="var(--accent-text)" aria-hidden="true" />
              <h2 id="ex-h" style={{ fontSize: '1.1rem' }}>
                Practical example: {lesson.example.title}
              </h2>
            </div>
            <p>{lesson.example.text}</p>
          </section>

          <section className="grid grid-2" data-reveal>
            <div className="card pad">
              <h2 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Real-world use case</h2>
              <p className="small muted">{lesson.useCase}</p>
            </div>
            <div className="card pad">
              <h2 className="row" style={{ fontSize: '1.05rem', marginBottom: 8, gap: 8, flexWrap: 'nowrap' }}>
                <TriangleAlert size={16} color="var(--warning)" aria-hidden="true" /> Common mistakes
              </h2>
              <ul className="bullets small muted">
                {lesson.mistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </section>

          {lesson.phase && (
            <section data-reveal aria-labelledby="ph-h">
              <h2 id="ph-h" style={{ fontSize: '1.2rem', marginBottom: 12 }}>
                Phase guide
              </h2>
              <Accordion items={PHASE_ORDER.map(([k, title]) => ({ id: k, title, content: <Block v={lesson.phase[k]} /> }))} defaultOpen={['why']} multiple />
            </section>
          )}

          <div data-reveal>
            <KnowledgeCheck lesson={lesson} />
          </div>

          <div data-reveal>
            <LessonExtras lesson={lesson} />
          </div>

          {resources.length > 0 && (
            <section className="card pad" data-reveal aria-labelledby="rs-h">
              <h2 id="rs-h" style={{ fontSize: '1.05rem', marginBottom: 12 }}>
                Recommended resources
              </h2>
              <ul className="list">
                {resources.map((r) => (
                  <li key={r.id}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="strong">
                      {r.title} <ExternalLink size={13} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <p className="small muted">{r.why}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className="row-between lesson-nav" aria-label="Lesson navigation">
            {prev ? (
              <Link className="btn" to={`/courses/${prev.levelSlug}/lesson/${prev.id}`}>
                <ArrowLeft size={16} aria-hidden="true" /> {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {lastInLevel ? (
              <Link className="btn primary" to={`/courses/${level.slug}`}>
                Level overview <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              next && (
                <Link className="btn primary" to={`/courses/${next.levelSlug}/lesson/${next.id}`}>
                  {next.title} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )
            )}
          </nav>
        </div>

        <aside className="lesson-side" aria-label="Lesson checklist">
          <div className="card pad stack sticky">
            <div className="row-between">
              <h2 style={{ fontSize: '1.05rem' }}>Completion checklist</h2>
              <span className="mono small muted">{s.pct}%</span>
            </div>
            <ProgressBar value={s.pct} label="Lesson progress" tone={s.complete ? 'success' : ''} />
            <div className="stack-sm">
              {items.map((t, i) => (
                <Check key={i} checked={s.items[i]} onChange={tick(i)}>
                  {t}
                </Check>
              ))}
              <Check checked={s.passed} readOnly>
                Pass the knowledge check
              </Check>
            </div>
            <p className="xs muted">The lesson completes only when every box is ticked and the knowledge check is passed. Opening this page alone does nothing.</p>
            {s.complete ? (
              <Notice tone="success" icon={CircleCheck}>
                Lesson complete.
                {!reviewed && (
                  <>
                    {' '}
                    <button type="button" className="linklike" onClick={() => markReviewed(lesson.id).then(() => toast('Marked as revised', 'success')).catch(() => {})}>
                      Mark as revised
                    </button>
                  </>
                )}
              </Notice>
            ) : (
              <p className="small muted">
                {s.done}/{s.total} items ticked · check {s.passed ? 'passed' : 'pending'}
              </p>
            )}
            {(s.started || s.complete) && (
              <button type="button" className="btn ghost sm" onClick={() => setConfirmReset(true)}>
                <RotateCcw size={14} aria-hidden="true" /> Reset this lesson
              </button>
            )}
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmReset}
        danger
        title="Reset this lesson?"
        message="This clears the checklist, knowledge-check result and completion for this lesson. Your notes and tasks stay."
        confirmLabel="Reset lesson"
        onCancel={() => setConfirmReset(false)}
        onConfirm={async () => {
          await resetChecklist(lesson.id);
          setConfirmReset(false);
          toast('Lesson reset', 'info');
        }}
      />
    </div>
  );
}
