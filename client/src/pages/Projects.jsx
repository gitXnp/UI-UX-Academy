import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { projectStats } from '../lib/progress.js';
import { Lift, PageHeader, ProgressBar } from '../components/ui.jsx';

export default function Projects() {
  const { content, learner } = useApp();
  const ref = useReveal([]);
  return (
    <div ref={ref}>
      <PageHeader eyebrow="Practical Projects" title="Build a full website UX" lead="Each project is a realistic client brief with tasks, documentation prompts, a testing checklist and a presentation checklist." />
      <div className="grid grid-2">
        {content.projects.map((p) => {
          const s = projectStats(learner, p);
          return (
            <Lift key={p.id} className="card pad stack" data-reveal>
              <div className="row-between">
                <span className="badge">{p.difficulty}</span>
                {s.complete && <span className="badge success">Complete</span>}
              </div>
              <h2 style={{ fontSize: '1.2rem' }}>{p.title}</h2>
              <p className="muted small">{p.summary}</p>
              <div>
                <div className="row-between xs muted" style={{ marginBottom: 6 }}>
                  <span>
                    {s.done}/{s.total} checklist items
                  </span>
                  <span className="mono">{s.pct}%</span>
                </div>
                <ProgressBar value={s.pct} label={`${p.title} progress`} tone={s.complete ? 'success' : ''} />
              </div>
              <Link className="btn" to={`/projects/${p.id}`}>
                {s.done ? 'Continue project' : 'Open project'} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Lift>
          );
        })}
      </div>
    </div>
  );
}
