import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CircleCheck, CircleX, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { gsap, reducedMotion, useGSAP } from '../lib/motion.js';
import { Notice, PageHeader, ProgressBar } from '../components/ui.jsx';

const TYPE_LABEL = { mcq: 'Multiple choice', scenario: 'Scenario', problem: 'Problem solving' };

export default function AssessmentPage() {
  const { slug } = useParams();
  const { index, learner, submitAssessment } = useApp();
  const level = index.levelBySlug[slug];
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [pick, setPick] = useState(null);
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const box = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion() || !box.current) return;
      gsap.fromTo(box.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity,visibility' });
    },
    { dependencies: [i, !!result] }
  );

  if (!level) return <Navigate to="/courses" replace />;
  const qs = level.assessment.questions;
  const q = qs[i];
  const passMark = learner.settings.passMark;
  const last = i === qs.length - 1;

  const restart = () => {
    setI(0);
    setAnswers([]);
    setPick(null);
    setChecked(false);
    setResult(null);
  };
  const next = async () => {
    const all = [...answers];
    all[i] = pick;
    setAnswers(all);
    if (!last) {
      setI(i + 1);
      setPick(null);
      setChecked(false);
      return;
    }
    setBusy(true);
    try {
      const r = await submitAssessment(level.n, all);
      setResult(r.result);
    } catch {
      /* toast shown */
    } finally {
      setBusy(false);
    }
  };

  if (result) {
    return (
      <div className="stack-lg">
        <PageHeader eyebrow={`Level ${level.n} assessment`} title={result.passed ? 'You passed' : 'Not passed yet'} />
        <section className="card pad stack" ref={box} aria-live="polite">
          <div className="result-score">
            <strong className="mono">{result.pct}%</strong>
            <span className="muted">
              {result.score} of {result.total} correct · pass mark {result.passMark}%
            </span>
          </div>
          <ProgressBar value={result.pct} label="Assessment score" tone={result.passed ? 'success' : ''} />
          <Notice tone={result.passed ? 'success' : 'warn'} icon={result.passed ? CircleCheck : CircleX}>
            {result.passed
              ? 'Assessment passed. To complete the level you also need all lessons complete and the practical task submitted.'
              : 'Review the explanations below, revisit the lessons you found hard, then try again — your best score is kept.'}
          </Notice>
          <p className="xs muted">This assessment measures what you learned in this course. It is not a professional certification.</p>
          <div className="row">
            <Link className="btn primary" to={`/courses/${level.slug}`}>
              Back to level
            </Link>
            <button type="button" className="btn" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" /> Retake
            </button>
          </div>
        </section>
        <section className="stack">
          <h2 style={{ fontSize: '1.1rem' }}>Review</h2>
          {qs.map((qq, n) => {
            const r = result.review[n];
            return (
              <article key={n} className="card pad-sm review">
                <div className="row" style={{ gap: 8 }}>
                  {r.correct ? <CircleCheck size={18} color="var(--success)" aria-hidden="true" /> : <CircleX size={18} color="var(--danger)" aria-hidden="true" />}
                  <strong>
                    {n + 1}. {qq.q}
                  </strong>
                </div>
                <p className="small">
                  <span className="muted">Your answer:</span> {qq.options[answers[n]]}
                </p>
                {!r.correct && (
                  <p className="small">
                    <span className="muted">Correct answer:</span> {qq.options[r.answer]}
                  </p>
                )}
                <p className="small muted">{r.why}</p>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  const correct = pick === q.answer;
  return (
    <div className="stack-lg">
      <PageHeader eyebrow={`Level ${level.n} assessment`} title={level.title} lead={`Question ${i + 1} of ${qs.length}. Pass mark ${passMark}%. You see the explanation after each answer, and the score at the end.`} />
      <ProgressBar value={((i + (checked ? 1 : 0)) / qs.length) * 100} label="Assessment progress" />
      <section className="card pad stack" ref={box}>
        <span className="badge accent" style={{ alignSelf: 'flex-start' }}>
          {TYPE_LABEL[q.type] || 'Question'}
        </span>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-sm">
          <legend style={{ fontSize: '1.15rem', fontWeight: 650, marginBottom: 12, lineHeight: 1.4 }}>{q.q}</legend>
          {q.options.map((o, n) => (
            <label key={o} className={`option${pick === n ? ' picked' : ''}${checked && n === q.answer ? ' right' : ''}${checked && pick === n && n !== q.answer ? ' wrong' : ''}`}>
              <input type="radio" name={`q-${i}`} checked={pick === n} disabled={checked} onChange={() => setPick(n)} />
              <span>{o}</span>
            </label>
          ))}
        </fieldset>
        <div aria-live="polite">
          {checked && (
            <div className={`feedback ${correct ? 'ok' : 'no'}`}>
              <strong>{correct ? 'Correct.' : 'Not quite.'}</strong> {q.why}
            </div>
          )}
        </div>
        <div className="row">
          {!checked ? (
            <button type="button" className="btn primary" disabled={pick === null} onClick={() => setChecked(true)}>
              Check answer
            </button>
          ) : (
            <button type="button" className="btn primary" disabled={busy} onClick={next}>
              {last ? (busy ? 'Submitting…' : 'Submit assessment') : 'Next question'} <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
          <Link className="btn ghost" to={`/courses/${level.slug}`}>
            Leave
          </Link>
        </div>
      </section>
    </div>
  );
}
