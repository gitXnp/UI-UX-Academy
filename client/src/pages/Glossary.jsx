import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { EmptyState, PageHeader, useDebounced } from '../components/ui.jsx';

export default function Glossary() {
  const { content } = useApp();
  const [q, setQ] = useState('');
  const [letter, setLetter] = useState('All');
  const [open, setOpen] = useState(null);
  const dq = useDebounced(q, 200).trim().toLowerCase();
  const terms = useMemo(() => [...content.glossary].sort((a, b) => a.term.localeCompare(b.term)), [content.glossary]);
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  const shown = terms.filter((t) => (letter === 'All' || t.term[0].toUpperCase() === letter) && (!dq || `${t.term} ${t.simple} ${t.professional}`.toLowerCase().includes(dq)));
  const byTerm = Object.fromEntries(terms.map((t) => [t.term.toLowerCase(), t]));
  const ref = useReveal([shown.length, letter, dq]);

  return (
    <div ref={ref} className="stack-lg">
      <PageHeader eyebrow="Design Glossary" title={`${terms.length} terms, explained twice`} lead="Each term has a plain-language meaning and a professional one." />
      <div className="stack">
        <div className="search">
          <Search size={18} aria-hidden="true" />
          <input className="input" type="search" placeholder="Search terms…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search glossary" />
        </div>
        <div className="chips" role="group" aria-label="Filter by first letter">
          {['All', ...letters].map((l) => (
            <button key={l} type="button" className="chip" aria-pressed={letter === l} onClick={() => setLetter(l)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div className="grid grid-2">
          {shown.map((t) => (
            <article key={t.id} className="card pad stack-sm" data-reveal id={`term-${t.id}`}>
              <h2 style={{ fontSize: '1.1rem' }}>{t.term}</h2>
              <p>
                <span className="eyebrow">Simple</span>
                <br />
                {t.simple}
              </p>
              <p className="small muted">
                <span className="eyebrow">Professional</span>
                <br />
                {t.professional}
              </p>
              <button type="button" className="linklike small" aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? null : t.id)} style={{ alignSelf: 'flex-start' }}>
                {open === t.id ? 'Hide example' : 'Show example'}
              </button>
              {open === t.id && <p className="small example">{t.example}</p>}
              {t.related?.length > 0 && (
                <p className="xs muted">
                  Related:{' '}
                  {t.related.map((r, i) => {
                    const target = byTerm[r.toLowerCase()];
                    return (
                      <span key={r}>
                        {i > 0 && ', '}
                        {target ? (
                          <button type="button" className="linklike" onClick={() => { setQ(''); setLetter('All'); setTimeout(() => document.getElementById(`term-${target.id}`)?.scrollIntoView({ block: 'center' }), 50); }}>
                            {r}
                          </button>
                        ) : (
                          r
                        )}
                      </span>
                    );
                  })}
                </p>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No terms found">Try a different word or clear the letter filter.</EmptyState>
      )}
    </div>
  );
}
