import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { Flip, gsap, reducedMotion, useReveal } from '../lib/motion.js';
import { levelStats, lessonStatus } from '../lib/progress.js';
import { EmptyState, Lift, PageHeader, ProgressBar, StatusBadge, useDebounced } from '../components/ui.jsx';

const FILTERS = [
  ['all', 'All'],
  ['not-started', 'Not started'],
  ['in-progress', 'In progress'],
  ['complete', 'Complete'],
];

export default function Courses() {
  const { content, learner, index } = useApp();
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const dq = useDebounced(q, 200).trim().toLowerCase();
  const reveal = useReveal([]);
  const grid = useRef(null);

  const rows = content.levels.map((l) => ({ level: l, ...levelStats(learner, l) }));
  const shown = rows.filter((r) => filter === 'all' || r.status === filter);
  const hits = dq
    ? index.lessons
        .filter((l) => `${l.title} ${l.summary} ${l.points.join(' ')}`.toLowerCase().includes(dq))
        .slice(0, 12)
    : [];

  // Flip animation when the filter changes the visible cards.
  const changeFilter = (f) => {
    if (reducedMotion() || !grid.current) return setFilter(f);
    const state = Flip.getState(grid.current.children);
    setFilter(f);
    requestAnimationFrame(() => {
      Flip.from(state, { duration: 0.5, ease: 'power2.inOut', absolute: true, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.35 }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.2 }) });
    });
  };

  return (
    <div ref={reveal} className="stack-lg">
      <PageHeader eyebrow="Courses" title="All levels" lead="Each level has lessons, practical examples, exercises, assignments, a checklist and an assessment." />
      <div className="row-between">
        <div className="chips" role="group" aria-label="Filter levels by status">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => changeFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="search" style={{ minWidth: 260, flex: '0 1 340px' }}>
          <Search size={18} aria-hidden="true" />
          <input className="input" type="search" placeholder="Search lessons…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search lessons" />
        </div>
      </div>

      {dq && (
        <section className="card pad" aria-live="polite">
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>
            {hits.length} lesson{hits.length === 1 ? '' : 's'} match “{q}”
          </h2>
          {hits.length ? (
            <ul className="list">
              {hits.map((l) => (
                <li key={l.id} className="row-between">
                  <Link to={`/courses/${l.levelSlug}/lesson/${l.id}`}>
                    <strong>{l.title}</strong> <span className="muted small">· Level {l.levelN}</span>
                  </Link>
                  <StatusBadge status={lessonStatus(learner, l).complete ? 'complete' : lessonStatus(learner, l).started ? 'in-progress' : 'not-started'} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small">Try a broader word, such as “contrast” or “wireframe”.</p>
          )}
        </section>
      )}

      {shown.length ? (
        <div className="grid grid-auto course-grid" ref={grid}>
          {shown.map(({ level, status, pct, lessonsDone, lessonsTotal, assignmentsDone, assignmentsTotal, minutes }) => (
            <Lift key={level.n} as="div" className="card level-card" data-flip-id={level.n} data-reveal>
              <Link to={`/courses/${level.slug}`} className="level-card-link">
                <div className="row-between">
                  <span className="level-num">{String(level.n).padStart(2, '0')}</span>
                  <StatusBadge status={status} />
                </div>
                <h2 style={{ fontSize: '1.15rem' }}>{level.title}</h2>
                <p className="muted small">{level.tagline}</p>
                <ProgressBar value={pct} label={`Level ${level.n} progress`} tone={status === 'complete' ? 'success' : ''} />
                <p className="xs muted">
                  {lessonsDone}/{lessonsTotal} lessons · {assignmentsDone}/{assignmentsTotal} assignments · ~{Math.max(1, Math.round(minutes / 60 * 10) / 10)} h
                </p>
              </Link>
            </Lift>
          ))}
        </div>
      ) : (
        <EmptyState title="No levels match this filter">Try “All” to see every level.</EmptyState>
      )}
    </div>
  );
}
