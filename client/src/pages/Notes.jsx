import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Download, ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { download, relTime } from '../lib/progress.js';
import { Check, EmptyState, PageHeader, useDebounced } from '../components/ui.jsx';
import Tabs from '../components/Tabs.jsx';
import Modal, { ConfirmDialog } from '../components/Modal.jsx';

const KINDS = [
  ['note', 'Note'],
  ['checklist', 'Checklist'],
  ['link', 'Link'],
];

function NoteForm({ open, note, onClose }) {
  const { createNote, updateNote, content, toast } = useApp();
  const blank = { kind: 'note', title: '', body: '', url: '', lessonId: '', itemsText: '' };
  const init = note ? { kind: note.kind, title: note.title, body: note.body || '', url: note.url || '', lessonId: note.lessonId || '', itemsText: (note.items || []).map((i) => i.text).join('\n') } : blank;
  const [f, setF] = useState(init);
  const [err, setErr] = useState('');
  const [key, setKey] = useState(note?._id);
  if (key !== note?._id) {
    setKey(note?._id);
    setF(init);
    setErr('');
  }
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr('Give the note a title.');
    if (f.kind === 'link') {
      try {
        if (!/^https?:$/.test(new URL(f.url).protocol)) throw new Error();
      } catch {
        return setErr('Enter a full web address starting with https://');
      }
    }
    const body = { kind: f.kind, title: f.title.trim(), body: f.body, url: f.kind === 'link' ? f.url.trim() : '', lessonId: f.lessonId };
    if (f.kind === 'checklist') {
      const old = new Map((note?.items || []).map((i) => [i.text, i.done]));
      body.items = f.itemsText.split('\n').map((t) => t.trim()).filter(Boolean).map((text) => ({ text, done: !!old.get(text) }));
    }
    try {
      if (note) await updateNote(note._id, body);
      else await createNote(body);
      toast(note ? 'Note updated' : 'Note saved', 'success');
      setF(blank);
      setErr('');
      onClose();
    } catch {
      /* toast shown */
    }
  };
  return (
    <Modal open={open} onClose={onClose} title={note ? 'Edit note' : 'New note'} size="lg">
      <form onSubmit={submit} className="stack" noValidate>
        <div className="chips" role="group" aria-label="Note type">
          {KINDS.map(([k, l]) => (
            <button key={k} type="button" className="chip" aria-pressed={f.kind === k} onClick={() => setF((s) => ({ ...s, kind: k }))}>
              {l}
            </button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="n-title">Title</label>
          <input id="n-title" className="input" value={f.title} onChange={set('title')} maxLength={160} data-autofocus />
        </div>
        {f.kind === 'link' && (
          <div className="field">
            <label htmlFor="n-url">Web address</label>
            <input id="n-url" className="input" type="url" placeholder="https://" value={f.url} onChange={set('url')} />
          </div>
        )}
        {f.kind === 'checklist' && (
          <div className="field">
            <label htmlFor="n-items">Checklist items (one per line)</label>
            <textarea id="n-items" className="textarea" value={f.itemsText} onChange={set('itemsText')} />
          </div>
        )}
        <div className="field">
          <label htmlFor="n-body">{f.kind === 'note' ? 'Note' : 'Details (optional)'}</label>
          <textarea id="n-body" className="textarea" value={f.body} onChange={set('body')} />
        </div>
        <div className="field">
          <label htmlFor="n-lesson">Attach to a lesson (optional)</label>
          <select id="n-lesson" className="select" value={f.lessonId} onChange={set('lessonId')}>
            <option value="">No lesson</option>
            {content.levels.map((lv) => (
              <optgroup key={lv.n} label={`Level ${lv.n}: ${lv.title}`}>
                {lv.lessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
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

export default function Notes() {
  const { notes, learner, index, updateNote, deleteNote, toggleBookmark } = useApp();
  const [tab, setTab] = useState('notes');
  const [kind, setKind] = useState('all');
  const [q, setQ] = useState('');
  const [edit, setEdit] = useState(null); // null | 'new' | note
  const [del, setDel] = useState(null);
  const dq = useDebounced(q, 200).trim().toLowerCase();
  const ref = useReveal([tab, kind, dq, notes.length]);

  const shown = notes.filter((n) => (kind === 'all' || n.kind === kind) && (!dq || `${n.title} ${n.body} ${n.url} ${(n.items || []).map((i) => i.text).join(' ')}`.toLowerCase().includes(dq)));
  const marked = (learner.bookmarks || []).map((id) => index.byId[id]).filter(Boolean);

  const exportAll = () => {
    const md = ['# My notes', '', ...notes.flatMap((n) => {
      const l = n.lessonId && index.byId[n.lessonId];
      return [`## ${n.title}`, `_${n.kind}${l ? ` · ${l.title}` : ''} · ${new Date(n.updatedAt || n.createdAt).toLocaleDateString()}_`, '', n.url || '', ...(n.items || []).map((i) => `- [${i.done ? 'x' : ' '}] ${i.text}`), n.body || '', ''];
    })].join('\n');
    download('my-notes.md', md, 'text/markdown');
  };

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="My Notes"
        title="Notes and bookmarks"
        lead="Capture ideas, checklists and links. Attach them to a lesson to find them again."
        actions={
          <>
            <button type="button" className="btn" onClick={exportAll} disabled={!notes.length}>
              <Download size={16} aria-hidden="true" /> Export
            </button>
            <button type="button" className="btn primary" onClick={() => setEdit('new')}>
              <Plus size={16} aria-hidden="true" /> New note
            </button>
          </>
        }
      />
      <Tabs tabs={[{ id: 'notes', label: 'Notes', count: notes.length }, { id: 'bookmarks', label: 'Bookmarked lessons', count: marked.length }]} value={tab} onChange={setTab} label="Notes views">
        {tab === 'notes' && (
          <div className="stack">
            <div className="row">
              <div className="search grow" style={{ minWidth: 220 }}>
                <Search size={18} aria-hidden="true" />
                <input className="input" type="search" placeholder="Search notes…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notes" />
              </div>
              <div className="chips" role="group" aria-label="Filter by type">
                {[['all', 'All'], ...KINDS].map(([k, l]) => (
                  <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            {shown.length ? (
              <div className="grid grid-auto">
                {shown.map((n) => {
                  const l = n.lessonId && index.byId[n.lessonId];
                  return (
                    <article key={n._id} className="card pad stack-sm" data-reveal>
                      <div className="row-between">
                        <span className="badge accent">{n.kind}</span>
                        <span className="xs muted">{relTime(n.updatedAt || n.createdAt)}</span>
                      </div>
                      <h2 style={{ fontSize: '1.05rem' }}>{n.title}</h2>
                      {n.kind === 'link' && n.url && (
                        <a href={n.url} target="_blank" rel="noopener noreferrer" className="small" style={{ overflowWrap: 'anywhere' }}>
                          {n.url} <ExternalLink size={12} aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                      {n.kind === 'checklist' && (
                        <div>
                          {n.items.map((it, i) => (
                            <Check key={i} checked={it.done} onChange={(d) => updateNote(n._id, { items: n.items.map((x, j) => (j === i ? { ...x, done: d } : x)) }).catch(() => {})}>
                              {it.text}
                            </Check>
                          ))}
                        </div>
                      )}
                      {n.body && <p className="small muted" style={{ whiteSpace: 'pre-wrap' }}>{n.body}</p>}
                      {l && (
                        <Link className="xs" to={`/courses/${l.levelSlug}/lesson/${l.id}`}>
                          Lesson: {l.title}
                        </Link>
                      )}
                      <div className="row" style={{ marginTop: 'auto' }}>
                        <button type="button" className="btn sm" onClick={() => setEdit(n)}>
                          <Pencil size={14} aria-hidden="true" /> Edit
                        </button>
                        <button type="button" className="btn ghost sm" onClick={() => setDel(n)}>
                          <Trash2 size={14} aria-hidden="true" /> Delete
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyState title={notes.length ? 'No notes match' : 'No notes yet'} action={!notes.length && <button type="button" className="btn primary" onClick={() => setEdit('new')}>Write your first note</button>}>
                {notes.length ? 'Clear the search or type filter.' : 'Notes you add here, or from inside a lesson, are stored in your database.'}
              </EmptyState>
            )}
          </div>
        )}
        {tab === 'bookmarks' &&
          (marked.length ? (
            <ul className="card pad-sm list">
              {marked.map((l) => (
                <li key={l.id} className="row-between">
                  <Link to={`/courses/${l.levelSlug}/lesson/${l.id}`}>
                    <strong>{l.title}</strong> <span className="muted small">· Level {l.levelN}</span>
                  </Link>
                  <button type="button" className="btn ghost sm" onClick={() => toggleBookmark(l.id)}>
                    <Bookmark size={14} aria-hidden="true" /> Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Bookmark} title="No bookmarked lessons">Use the Bookmark button on any lesson to keep it here.</EmptyState>
          ))}
      </Tabs>
      <NoteForm open={!!edit} note={edit && edit !== 'new' ? edit : null} onClose={() => setEdit(null)} />
      <ConfirmDialog open={!!del} danger title="Delete note?" message={del ? `“${del.title}” will be removed.` : ''} confirmLabel="Delete" onCancel={() => setDel(null)} onConfirm={async () => { await deleteNote(del._id); setDel(null); }} />
    </div>
  );
}
