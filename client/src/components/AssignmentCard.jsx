import { useEffect, useState } from 'react';
import { CircleCheck, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { fmtDate } from '../lib/progress.js';

/** Assignment or practical task with an evidence field. Marking complete needs ≥20 characters (validated on the server too). */
export default function AssignmentCard({ item, levelLabel, practical }) {
  const { learner, saveAssignment, toast } = useApp();
  const saved = learner.assignments?.[item.id];
  const [text, setText] = useState(saved?.evidence || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => setText(saved?.evidence || ''), [saved?.evidence]);
  const done = !!saved?.done;
  const dirty = text !== (saved?.evidence || '');

  const save = async (markDone) => {
    if (markDone && text.trim().length < 20) {
      setErr('Describe your result or paste a link (at least 20 characters) before marking this complete.');
      return;
    }
    setErr('');
    setBusy(true);
    try {
      await saveAssignment(item.id, markDone, text);
      toast(markDone ? 'Marked complete' : 'Saved', markDone ? 'success' : 'info');
    } catch {
      /* toast shown by context */
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className={`card pad assignment${done ? ' is-done' : ''}`}>
      <div className="row-between">
        <span className="eyebrow">{levelLabel || (practical ? 'Practical task' : 'Assignment')}</span>
        {done ? (
          <span className="badge success">
            <CircleCheck size={14} aria-hidden="true" /> Complete{saved.at ? ` · ${fmtDate(saved.at)}` : ''}
          </span>
        ) : (
          <span className="badge">Open</span>
        )}
      </div>
      <h3>{item.title}</h3>
      <p className="muted small">{item.brief}</p>
      {item.deliverable && (
        <p className="small">
          <strong>Deliverable:</strong> {item.deliverable}
        </p>
      )}
      {item.criteria && (
        <div>
          <p className="small strong">Success criteria</p>
          <ul className="bullets small muted">
            {item.criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="field">
        <label htmlFor={`ev-${item.id}`}>Your evidence (result summary or link)</label>
        <textarea id={`ev-${item.id}`} className="textarea" value={text} onChange={(e) => setText(e.target.value)} aria-describedby={`ev-h-${item.id}`} aria-invalid={!!err} />
        <span className="hint" id={`ev-h-${item.id}`}>
          Required to mark complete. Be specific: what you found, made or decided.
        </span>
        {err && (
          <span className="error-text" role="alert">
            {err}
          </span>
        )}
      </div>
      <div className="row">
        {!done ? (
          <button type="button" className="btn primary" disabled={busy} onClick={() => save(true)}>
            Mark complete
          </button>
        ) : (
          <button type="button" className="btn" disabled={busy} onClick={() => save(false)}>
            <RotateCcw size={16} aria-hidden="true" /> Reopen
          </button>
        )}
        {!done && (
          <button type="button" className="btn ghost" disabled={busy || !dirty} onClick={() => save(false)}>
            Save draft
          </button>
        )}
        {done && dirty && (
          <button type="button" className="btn ghost" disabled={busy} onClick={() => save(true)}>
            Update evidence
          </button>
        )}
      </div>
    </article>
  );
}
