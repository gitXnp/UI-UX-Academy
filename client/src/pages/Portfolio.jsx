import { useState } from 'react';
import { Download, ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { download, relTime } from '../lib/progress.js';
import { EmptyState, Notice, PageHeader } from '../components/ui.jsx';
import Modal, { ConfirmDialog } from '../components/Modal.jsx';

const blank = { title: '', role: '', summary: '', problem: '', process: '', outcome: '', link: '', projectId: '', status: 'draft' };

function toMarkdown(p) {
  const head = [`# ${p.title}`, ''];
  if (p.role) head.push(`**Role:** ${p.role}  `);
  if (p.link) head.push(`**Link:** ${p.link}  `);
  if (p.summary) head.push('', `> ${p.summary}`);
  return [...head, '', '## Problem', p.problem || '_Not written yet._', '', '## Process', p.process || '_Not written yet._', '', '## Outcome', p.outcome || '_Not written yet._', ''].join('\n');
}

function Form({ open, entry, onClose }) {
  const { createPortfolio, updatePortfolio, content, toast } = useApp();
  const [f, setF] = useState(entry || blank);
  const [id, setId] = useState(entry?._id);
  const [err, setErr] = useState('');
  if (id !== entry?._id) {
    setId(entry?._id);
    setF(entry || blank);
    setErr('');
  }
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr('Give the case study a title.');
    if (f.link) {
      try {
        if (!/^https?:$/.test(new URL(f.link).protocol)) throw new Error();
      } catch {
        return setErr('The link must start with https://');
      }
    }
    const { _id, createdAt, updatedAt, ...body } = f;
    try {
      if (entry) await updatePortfolio(entry._id, body);
      else await createPortfolio(body);
      toast('Portfolio entry saved', 'success');
      setF(blank);
      setErr('');
      onClose();
    } catch {
      /* toast shown */
    }
  };
  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`p-${k}`}>{label}</label>
      {props.area ? <textarea id={`p-${k}`} className="textarea" value={f[k]} onChange={set(k)} /> : <input id={`p-${k}`} className="input" value={f[k]} onChange={set(k)} {...props} />}
    </div>
  );
  return (
    <Modal open={open} onClose={onClose} title={entry ? 'Edit case study' : 'New case study'} size="lg">
      <form onSubmit={submit} className="stack" noValidate>
        {field('title', 'Title', { maxLength: 160, 'data-autofocus': true })}
        <div className="grid grid-2">
          {field('role', 'Your role', { maxLength: 160 })}
          {field('link', 'Link (optional)', { type: 'url', placeholder: 'https://' })}
        </div>
        {field('summary', 'One-sentence summary', { maxLength: 1000 })}
        {field('problem', 'Problem', { area: true })}
        {field('process', 'Process', { area: true })}
        {field('outcome', 'Outcome and what you learned', { area: true })}
        <div className="grid grid-2">
          <div className="field">
            <label htmlFor="p-project">Based on project (optional)</label>
            <select id="p-project" className="select" value={f.projectId} onChange={set('projectId')}>
              <option value="">None</option>
              {content.projects.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="p-status">Status</label>
            <select id="p-status" className="select" value={f.status} onChange={set('status')}>
              <option value="draft">Draft</option>
              <option value="ready">Ready to show</option>
            </select>
          </div>
        </div>
        {err && <p className="error-text" role="alert">{err}</p>}
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">Save</button>
        </div>
      </form>
    </Modal>
  );
}

export default function Portfolio() {
  const { portfolio, content, deletePortfolio, updatePortfolio } = useApp();
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const ref = useReveal([portfolio.length]);
  const ready = portfolio.filter((p) => p.status === 'ready').length;

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Portfolio"
        title="Case studies you can show"
        lead="Turn practical projects into short case studies. Mark one ready only when it is written up and you would be happy to share it."
        actions={
          <>
            <button type="button" className="btn" disabled={!portfolio.length} onClick={() => download('portfolio.md', portfolio.map(toMarkdown).join('\n---\n\n'), 'text/markdown')}>
              <Download size={16} aria-hidden="true" /> Export all
            </button>
            <button type="button" className="btn primary" onClick={() => setEdit('new')}>
              <Plus size={16} aria-hidden="true" /> New case study
            </button>
          </>
        }
      />
      <Notice>{ready} of {portfolio.length} entries marked ready. Real client work and permissions are your responsibility — don’t publish confidential material.</Notice>
      <div style={{ height: 24 }} />
      {portfolio.length ? (
        <div className="grid grid-2">
          {portfolio.map((p) => {
            const proj = content.projects.find((x) => x.id === p.projectId);
            return (
              <article key={p._id} className="card pad stack-sm" data-reveal>
                <div className="row-between">
                  <span className={`badge ${p.status === 'ready' ? 'success' : ''}`}>{p.status === 'ready' ? 'Ready' : 'Draft'}</span>
                  <span className="xs muted">Updated {relTime(p.updatedAt || p.createdAt)}</span>
                </div>
                <h2 style={{ fontSize: '1.15rem' }}>{p.title}</h2>
                {p.role && <p className="small muted">{p.role}{proj ? ` · ${proj.title}` : ''}</p>}
                {p.summary && <p className="small">{p.summary}</p>}
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="small" style={{ overflowWrap: 'anywhere' }}>
                    {p.link} <ExternalLink size={12} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                <div className="row" style={{ marginTop: 'auto' }}>
                  <button type="button" className="btn sm" onClick={() => setEdit(p)}>
                    <Pencil size={14} aria-hidden="true" /> Edit
                  </button>
                  <button type="button" className="btn sm" onClick={() => updatePortfolio(p._id, { status: p.status === 'ready' ? 'draft' : 'ready' }).catch(() => {})}>
                    {p.status === 'ready' ? 'Move to draft' : 'Mark ready'}
                  </button>
                  <button type="button" className="btn sm ghost" onClick={() => download(`${p.title.replace(/\W+/g, '-').toLowerCase()}.md`, toMarkdown(p), 'text/markdown')}>
                    <Download size={14} aria-hidden="true" /> Markdown
                  </button>
                  <button type="button" className="btn sm ghost" onClick={() => setDel(p)} aria-label={`Delete ${p.title}`}>
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState title="No case studies yet" action={<button type="button" className="btn primary" onClick={() => setEdit('new')}>Start a case study</button>}>
          Finish a practical project, then describe the problem, your process and the outcome.
        </EmptyState>
      )}
      <Form open={!!edit} entry={edit && edit !== 'new' ? edit : null} onClose={() => setEdit(null)} />
      <ConfirmDialog open={!!del} danger title="Delete case study?" message={del ? `“${del.title}” will be removed.` : ''} confirmLabel="Delete" onCancel={() => setDel(null)} onConfirm={async () => { await deletePortfolio(del._id); setDel(null); }} />
    </div>
  );
}
