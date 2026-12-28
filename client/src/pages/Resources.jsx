import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ExternalLink, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { Flip, gsap, reducedMotion, useReveal } from '../lib/motion.js';
import { Check, EmptyState, PageHeader, useDebounced } from '../components/ui.jsx';
import Modal, { ConfirmDialog } from '../components/Modal.jsx';

const CATS = ['UI Inspiration', 'UX Learning', 'UI Design Learning', 'Typography and Color', 'Accessibility', 'Wireframing and UX Tools', 'Motion and Interaction', 'My Resources'];
const DIFFS = ['Beginner', 'Intermediate', 'Advanced'];

function AddResource({ open, onClose }) {
  const { addResource, toast } = useApp();
  const empty = { title: '', url: '', category: 'My Resources', difficulty: 'Beginner', why: '' };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr('Add a title.');
    try {
      const u = new URL(f.url);
      if (!/^https?:$/.test(u.protocol)) throw new Error();
    } catch {
      return setErr('Enter a full web address starting with https://');
    }
    try {
      await addResource(f);
      toast('Resource added to your library', 'success');
      setF(empty);
      setErr('');
      onClose();
    } catch {
      /* toast shown */
    }
  };
  return (
    <Modal open={open} onClose={onClose} title="Add your own resource">
      <form onSubmit={submit} className="stack" noValidate>
        <div className="field">
          <label htmlFor="r-title">Title</label>
          <input id="r-title" className="input" value={f.title} onChange={set('title')} data-autofocus maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="r-url">Web address</label>
          <input id="r-url" className="input" type="url" inputMode="url" placeholder="https://" value={f.url} onChange={set('url')} aria-invalid={!!err} />
        </div>
        <div className="grid grid-2">
          <div className="field">
            <label htmlFor="r-cat">Category</label>
            <select id="r-cat" className="select" value={f.category} onChange={set('category')}>
              {CATS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="r-diff">Difficulty</label>
            <select id="r-diff" className="select" value={f.difficulty} onChange={set('difficulty')}>
              {DIFFS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="r-why">Why is it useful? (optional)</label>
          <textarea id="r-why" className="textarea" style={{ minHeight: 70 }} value={f.why} onChange={set('why')} maxLength={400} />
        </div>
        {err && <p className="error-text" role="alert">{err}</p>}
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">Add resource</button>
        </div>
      </form>
    </Modal>
  );
}

function ResourceNote({ r, state }) {
  const { patchResource } = useApp();
  const [v, setV] = useState(state.note || '');
  return (
    <details className="res-note">
      <summary className="small">{state.note ? 'Your note' : 'Add a note'}</summary>
      <div className="stack-sm" style={{ marginTop: 8 }}>
        <label htmlFor={`rn-${r.id}`} className="sr-only">
          Note on {r.title}
        </label>
        <textarea id={`rn-${r.id}`} className="textarea" style={{ minHeight: 70 }} value={v} onChange={(e) => setV(e.target.value)} maxLength={1000} />
        <div>
          <button type="button" className="btn sm" disabled={v === (state.note || '')} onClick={() => patchResource(r.id, { note: v }).catch(() => {})}>
            Save note
          </button>
        </div>
      </div>
    </details>
  );
}

export default function Resources() {
  const { content, learner, index, patchResource, deleteResource } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [diff, setDiff] = useState('All');
  const [saved, setSaved] = useState(false);
  const [adding, setAdding] = useState(false);
  const [del, setDel] = useState(null);
  const dq = useDebounced(q, 200).trim().toLowerCase();
  const grid = useRef(null);
  const ref = useReveal([]);
  const rs = learner.resourceState || {};

  const shown = content.resources.filter(
    (r) =>
      (cat === 'All' || r.category === cat) &&
      (diff === 'All' || r.difficulty === diff) &&
      (!saved || rs[r.id]?.bookmarked) &&
      (!dq || `${r.title} ${r.why} ${r.category}`.toLowerCase().includes(dq))
  );
  const explored = content.resources.filter((r) => rs[r.id]?.explored).length;

  const withFlip = (fn) => () => {
    if (reducedMotion() || !grid.current) return fn();
    const state = Flip.getState(grid.current.children);
    fn();
    requestAnimationFrame(() => Flip.from(state, { duration: 0.45, ease: 'power2.inOut', absolute: true, onEnter: (e) => gsap.fromTo(e, { autoAlpha: 0, scale: 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.3 }), onLeave: (e) => gsap.to(e, { autoAlpha: 0, duration: 0.15 }) }));
  };

  return (
    <div ref={ref} className="stack-lg">
      <PageHeader
        eyebrow="Resource Library"
        title="Curated learning resources"
        lead={`${content.resources.length} resources. ${explored} marked as explored — you decide when you’ve actually used one.`}
        actions={
          <button type="button" className="btn primary" onClick={() => setAdding(true)}>
            <Plus size={16} aria-hidden="true" /> Add resource
          </button>
        }
      />
      <div className="stack">
        <div className="row">
          <div className="search grow" style={{ minWidth: 220 }}>
            <Search size={18} aria-hidden="true" />
            <input className="input" type="search" placeholder="Search resources…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search resources" />
          </div>
          <label className="sr-only" htmlFor="res-diff">Difficulty</label>
          <select id="res-diff" className="select" style={{ width: 'auto' }} value={diff} onChange={(e) => withFlip(() => setDiff(e.target.value))()}>
            <option>All</option>
            {DIFFS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <button type="button" className="chip" aria-pressed={saved} onClick={withFlip(() => setSaved((s) => !s))}>
            <Bookmark size={14} aria-hidden="true" /> Bookmarked
          </button>
        </div>
        <div className="chips" role="group" aria-label="Filter by category">
          {['All', ...CATS.filter((c) => c !== 'My Resources' || content.resources.some((r) => r.category === 'My Resources'))].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={withFlip(() => setCat(c))}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="small muted" aria-live="polite">
        Showing {shown.length} of {content.resources.length}
      </p>
      {shown.length ? (
        <div className="grid grid-auto res-grid" ref={grid}>
          {shown.map((r) => {
            const st = rs[r.id] || {};
            return (
              <article key={r.id} className="card pad res-card" data-flip-id={r.id}>
                <div className="row-between">
                  <span className="badge accent">{r.category}</span>
                  <span className="badge">{r.difficulty}</span>
                </div>
                <h2 style={{ fontSize: '1.05rem' }}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.title} <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h2>
                <p className="small muted">{r.why}</p>
                {r.supports?.length > 0 && (
                  <p className="xs muted">
                    Supports:{' '}
                    {r.supports.slice(0, 3).map((id, i) => {
                      const l = index.byId[id];
                      return l ? (
                        <span key={id}>
                          {i > 0 && ', '}
                          <Link to={`/courses/${l.levelSlug}/lesson/${l.id}`}>{l.title}</Link>
                        </span>
                      ) : null;
                    })}
                  </p>
                )}
                <div className="row-between" style={{ marginTop: 'auto' }}>
                  <Check checked={!!st.explored} onChange={(v) => patchResource(r.id, { explored: v }).catch(() => {})}>
                    Explored
                  </Check>
                  <div className="row" style={{ gap: 4 }}>
                    <button type="button" className="btn ghost icon sm" aria-pressed={!!st.bookmarked} aria-label={st.bookmarked ? `Remove bookmark: ${r.title}` : `Bookmark ${r.title}`} onClick={() => patchResource(r.id, { bookmarked: !st.bookmarked }).catch(() => {})}>
                      {st.bookmarked ? <BookmarkCheck size={18} color="var(--accent-text)" aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
                    </button>
                    {r.custom && (
                      <button type="button" className="btn ghost icon sm" aria-label={`Delete ${r.title}`} onClick={() => setDel(r)}>
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
                <ResourceNote r={r} state={st} />
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState title="No resources match">Clear a filter or search for something else.</EmptyState>
      )}
      <AddResource open={adding} onClose={() => setAdding(false)} />
      <ConfirmDialog open={!!del} danger title="Delete this resource?" message={del ? `“${del.title}” will be removed from your library.` : ''} confirmLabel="Delete" onCancel={() => setDel(null)} onConfirm={async () => { await deleteResource(del.id); setDel(null); }} />
    </div>
  );
}
