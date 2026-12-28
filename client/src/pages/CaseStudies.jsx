import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { Notice, PageHeader } from '../components/ui.jsx';
import Accordion from '../components/Accordion.jsx';
import { Info } from 'lucide-react';

export default function CaseStudies() {
  const { content } = useApp();
  const [sel, setSel] = useState(content.caseStudies[0]?.id);
  const ref = useReveal([sel]);
  const cs = content.caseStudies.find((c) => c.id === sel);
  return (
    <div ref={ref} className="stack-lg">
      <PageHeader eyebrow="UX Case Studies" title="Learn from worked examples" lead="Short, structured case studies that show a problem, the process, the decision and what to take away." />
      <Notice icon={Info}>These cases are fictional teaching examples written for this course. They contain no real companies, results or statistics.</Notice>
      <div className="chips" role="group" aria-label="Choose a case study">
        {content.caseStudies.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={sel === c.id} onClick={() => setSel(c.id)}>
            {c.title}
          </button>
        ))}
      </div>
      {cs && (
        <article className="stack" key={cs.id}>
          <header className="card pad stack-sm" data-reveal>
            <div className="row" style={{ gap: 8 }}>
              <span className="badge accent">{cs.industry}</span>
              <span className="badge">Level {cs.level}+</span>
              <span className="badge warn">Fictional</span>
            </div>
            <h2>{cs.title}</h2>
            <p className="muted">{cs.summary}</p>
            <p className="small">
              <strong>Your role:</strong> {cs.role}
            </p>
          </header>
          <Accordion
            multiple
            defaultOpen={[cs.sections[0]?.h]}
            items={cs.sections.map((s) => ({
              id: s.h,
              title: s.h,
              content: (Array.isArray(s.p) ? s.p : [s.p]).map((p, i) => <p key={i} style={{ marginBottom: 8 }}>{p}</p>),
            }))}
          />
          <section className="card accent pad" data-reveal>
            <h3 style={{ marginBottom: 8 }}>Key takeaways</h3>
            <ul className="bullets">
              {cs.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
