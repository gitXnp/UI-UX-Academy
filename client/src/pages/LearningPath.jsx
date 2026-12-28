import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, Circle, Lock, PlayCircle } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { gsap, useGSAP, ScrollTrigger, reducedMotion, useReveal } from '../lib/motion.js';
import { levelStats, nextLesson } from '../lib/progress.js';
import { PageHeader, ProgressBar, StatusBadge } from '../components/ui.jsx';

export default function LearningPath() {
  const { content, learner, index } = useApp();
  const ref = useReveal([]);
  const line = useRef(null);
  const next = nextLesson(index, learner);
  const rows = content.levels.map((l) => ({ level: l, ...levelStats(learner, l) }));

  // Draw the connecting line as the learner scrolls.
  useGSAP(
    () => {
      if (reducedMotion() || !line.current) return;
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: line.current.parentElement, start: 'top 70%', end: 'bottom 80%', scrub: 0.4 } });
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Learning Path"
        title="Eleven levels, one step at a time"
        lead="Levels are recommended in order, but nothing is locked — revisit any level whenever you need it. A level completes only when its lessons are done, the assessment is passed and the practical is submitted."
      />
      <ol className="path">
        <span className="path-line" ref={line} aria-hidden="true" />
        {rows.map(({ level, status, pct, lessonsDone, lessonsTotal, assessmentPassed, practicalDone, minutes }) => {
          const current = next && next.levelN === level.n;
          return (
            <li key={level.n} className={`path-item ${status}${current ? ' current' : ''}`} data-reveal>
              <span className="path-dot" aria-hidden="true">
                {status === 'complete' ? <Check size={16} /> : current ? <PlayCircle size={16} /> : <Circle size={12} />}
              </span>
              <div className="card pad-sm path-card">
                <div className="row-between">
                  <span className="eyebrow">Level {String(level.n).padStart(2, '0')}</span>
                  <span className="row" style={{ gap: 8 }}>
                    {current && <span className="badge accent">You are here</span>}
                    <StatusBadge status={status} />
                  </span>
                </div>
                <h2 style={{ fontSize: '1.2rem' }}>{level.title}</h2>
                <p className="muted small">{level.tagline}</p>
                <ProgressBar value={pct} label={`Level ${level.n} progress`} tone={status === 'complete' ? 'success' : ''} />
                <ul className="path-meta small muted">
                  <li>
                    {lessonsDone}/{lessonsTotal} lessons
                  </li>
                  <li>About {Math.round(minutes / 6) / 10} h of reading</li>
                  <li>Assessment {assessmentPassed ? 'passed' : 'not passed'}</li>
                  <li>Practical {practicalDone ? 'submitted' : 'open'}</li>
                </ul>
                <Link className="btn sm" to={`/courses/${level.slug}`}>
                  {status === 'not-started' ? 'View level' : status === 'complete' ? 'Review level' : 'Continue level'}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="xs muted center" style={{ marginTop: 24 }}>
        <Lock size={12} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> No levels are locked. Study order is a recommendation.
      </p>
    </div>
  );
}
