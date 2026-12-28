import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Bookmark, CircleCheck, Circle, ClipboardCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { lessonStatus, levelStats, fmtDate } from '../lib/progress.js';
import { Notice, PageHeader, ProgressBar, StatusBadge } from '../components/ui.jsx';
import Tabs from '../components/Tabs.jsx';
import AssignmentCard from '../components/AssignmentCard.jsx';

export default function LevelPage() {
  const { slug } = useParams();
  const { index, learner } = useApp();
  const level = index.levelBySlug[slug];
  const [tab, setTab] = useState('lessons');
  const ref = useReveal([tab]);
  if (!level) return <Navigate to="/courses" replace />;
  const st = levelStats(learner, level);
  const asm = learner.assessments?.[level.n];
  const practical = level.assessment.practical;

  const tabs = [
    { id: 'lessons', label: 'Lessons', count: `${st.lessonsDone}/${st.lessonsTotal}` },
    { id: 'assignments', label: 'Assignments', count: `${st.assignmentsDone}/${st.assignmentsTotal}` },
    { id: 'assessment', label: 'Assessment' },
    { id: 'completion', label: 'Completion' },
  ];

  return (
    <div ref={ref} className="stack-lg">
      <PageHeader
        eyebrow={`Level ${String(level.n).padStart(2, '0')}`}
        title={level.title}
        lead={level.tagline}
        actions={<StatusBadge status={st.status} />}
      />
      <div className="grid grid-2">
        <section className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Objectives</h2>
          <ul className="bullets small">
            {level.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
        <section className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Real-world use cases</h2>
          <ul className="bullets small">
            {level.useCases.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <div style={{ marginTop: 16 }}>
            <div className="row-between small muted" style={{ marginBottom: 6 }}>
              <span>Level progress</span>
              <span className="mono">{st.pct}%</span>
            </div>
            <ProgressBar value={st.pct} label={`Level ${level.n} progress`} tone={st.complete ? 'success' : ''} />
          </div>
        </section>
      </div>

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Level sections">
        {tab === 'lessons' && (
          <ul className="lesson-list">
            {level.lessons.map((l, i) => {
              const s = lessonStatus(learner, l);
              return (
                <li key={l.id}>
                  <Link to={`/courses/${level.slug}/lesson/${l.id}`} className="card pad-sm lesson-row">
                    <span className="lesson-n mono">{i + 1}</span>
                    <span className="grow">
                      <strong>{l.title}</strong>
                      <span className="small muted" style={{ display: 'block' }}>
                        {l.summary}
                      </span>
                      {s.started && !s.complete && (
                        <span className="xs muted" style={{ display: 'block', marginTop: 4 }}>
                          {s.done}/{s.total} checklist items · knowledge check {s.passed ? 'passed' : 'not passed'}
                        </span>
                      )}
                    </span>
                    {learner.bookmarks?.includes(l.id) && <Bookmark size={16} className="muted" aria-label="Bookmarked" />}
                    <span className="xs muted nowrap">{l.minutes} min</span>
                    <StatusBadge status={s.complete ? 'complete' : s.started ? 'in-progress' : 'not-started'} />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {tab === 'assignments' && (
          <div className="stack">
            <p className="muted small">Submitting an assignment means you describe what you did. Marking complete needs written evidence.</p>
            {level.assignments.map((a) => (
              <AssignmentCard key={a.id} item={a} />
            ))}
          </div>
        )}

        {tab === 'assessment' && (
          <div className="stack">
            <section className="card pad">
              <div className="row-between">
                <h2 style={{ fontSize: '1.15rem' }}>Level {level.n} assessment</h2>
                {asm?.passed ? <span className="badge success">Passed</span> : <span className="badge">Not passed</span>}
              </div>
              <p className="muted small">
                {level.assessment.questions.length} questions (multiple choice, scenario and problem-solving). Pass mark: {learner.settings.passMark}%. You can retry as often as you like; your best score is kept.
              </p>
              {asm && (
                <p className="small">
                  Best score <strong className="mono">{asm.best}%</strong> · {asm.attempts.length} attempt{asm.attempts.length === 1 ? '' : 's'}
                  {asm.attempts.length > 0 && <> · last {fmtDate(asm.attempts[asm.attempts.length - 1].at)}</>}
                </p>
              )}
              <div className="row">
                <Link className="btn primary" to={`/courses/${level.slug}/assessment`}>
                  <ClipboardCheck size={16} aria-hidden="true" /> {asm ? 'Retake assessment' : 'Start assessment'}
                </Link>
              </div>
            </section>
            <AssignmentCard item={practical} practical levelLabel="Practical assessment" />
          </div>
        )}

        {tab === 'completion' && (
          <div className="stack">
            <section className="card pad">
              <h2 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Completion criteria</h2>
              <ul className="list">
                {[
                  [`All ${st.lessonsTotal} lessons complete (checklist and knowledge check)`, st.lessonsDone === st.lessonsTotal, `${st.lessonsDone}/${st.lessonsTotal}`],
                  [`Assessment passed at ${learner.settings.passMark}% or higher`, st.assessmentPassed, st.assessmentBest == null ? 'not attempted' : `best ${st.assessmentBest}%`],
                  ['Practical task submitted with evidence', st.practicalDone, st.practicalDone ? 'submitted' : 'open'],
                ].map(([t, ok, note]) => (
                  <li key={t} className="row-between">
                    <span className="row" style={{ gap: 10 }}>
                      {ok ? <CircleCheck size={20} color="var(--success)" aria-hidden="true" /> : <Circle size={20} className="muted" aria-hidden="true" />}
                      <span>
                        {t}
                        <span className="sr-only">{ok ? ' — done' : ' — not done'}</span>
                      </span>
                    </span>
                    <span className="xs muted">{note}</span>
                  </li>
                ))}
              </ul>
              <p className="xs muted" style={{ marginTop: 12 }}>
                Assignments are practice (not required for completion, but recommended): {st.assignmentsDone}/{st.assignmentsTotal} submitted.
              </p>
            </section>
            {st.complete ? (
              <Notice tone="success" icon={CircleCheck}>
                Level {level.n} is complete. This shows you finished the study and practice here — it isn’t a professional qualification.
              </Notice>
            ) : (
              <Notice icon={ClipboardCheck}>Complete all three requirements above to finish this level.</Notice>
            )}
          </div>
        )}
      </Tabs>
    </div>
  );
}
