import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { fmtDay, pendingAssignments, revisionsDue, sortTasks, taskBuckets, ymd } from '../lib/progress.js';
import { Check, EmptyState, PageHeader } from '../components/ui.jsx';
import Tabs from '../components/Tabs.jsx';
import Modal, { ConfirmDialog } from '../components/Modal.jsx';
import AssignmentCard from '../components/AssignmentCard.jsx';

function TaskForm({ open, onClose }) {
  const { createTask, toast } = useApp();
  const [f, setF] = useState({ title: '', due: '', priority: 'medium', notes: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr('Give the task a title.');
    try {
      await createTask({ ...f, title: f.title.trim(), due: f.due || null });
      toast('Task added', 'success');
      setF({ title: '', due: '', priority: 'medium', notes: '' });
      setErr('');
      onClose();
    } catch {
      /* toast shown */
    }
  };
  return (
    <Modal open={open} onClose={onClose} title="Add a task">
      <form onSubmit={submit} className="stack" noValidate>
        <div className="field">
          <label htmlFor="t-title">Title</label>
          <input id="t-title" className="input" value={f.title} onChange={set('title')} maxLength={200} data-autofocus aria-invalid={!!err} />
          {err && <span className="error-text" role="alert">{err}</span>}
        </div>
        <div className="grid grid-2">
          <div className="field">
            <label htmlFor="t-due">Deadline (optional)</label>
            <input id="t-due" className="input" type="date" value={f.due} onChange={set('due')} />
          </div>
          <div className="field">
            <label htmlFor="t-pri">Priority</label>
            <select id="t-pri" className="select" value={f.priority} onChange={set('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="t-notes">Notes (optional)</label>
          <textarea id="t-notes" className="textarea" style={{ minHeight: 80 }} value={f.notes} onChange={set('notes')} />
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">Add task</button>
        </div>
      </form>
    </Modal>
  );
}

function TaskRow({ t, onDelete }) {
  const { updateTask, index } = useApp();
  const today = ymd();
  const lesson = t.lessonId && index.byId[t.lessonId];
  return (
    <li className="task-row">
      <Check checked={t.done} onChange={(d) => updateTask(t._id, { done: d }).catch(() => {})}>
        <span className={t.done ? 'done-text' : ''}>{t.title}</span>
        <span className="task-meta xs muted">
          {t.due && (
            <span className={!t.done && t.due < today ? 'overdue' : ''}>
              Due {fmtDay(t.due)}
              {!t.done && t.due < today ? ' · overdue' : ''}
            </span>
          )}
          {lesson && <Link to={`/courses/${lesson.levelSlug}/lesson/${lesson.id}`} onClick={(e) => e.stopPropagation()}>{lesson.title}</Link>}
          {t.notes && <span>{t.notes}</span>}
        </span>
      </Check>
      <span className={`badge ${t.priority === 'high' ? 'warn' : ''}`}>{t.priority}</span>
      <button type="button" className="btn ghost icon sm" aria-label={`Delete task ${t.title}`} onClick={() => onDelete(t)}>
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </li>
  );
}

export default function Tasks() {
  const { tasks, content, learner, index, deleteTask } = useApp();
  const [tab, setTab] = useState('today');
  const [adding, setAdding] = useState(false);
  const [del, setDel] = useState(null);
  const ref = useReveal([tab]);
  const b = useMemo(() => taskBuckets(tasks), [tasks]);
  const assignments = pendingAssignments(content, learner);
  const revs = revisionsDue(learner, index.lessons);

  const tabs = [
    { id: 'today', label: 'Today', count: b.today.length + b.overdue.length },
    { id: 'pending', label: 'Pending', count: b.pending.length },
    { id: 'completed', label: 'Completed', count: b.completed.length },
    { id: 'overdue', label: 'Overdue', count: b.overdue.length },
    { id: 'assignments', label: 'Assignments', count: assignments.length },
    { id: 'revision', label: 'Revision', count: revs.length },
  ];
  const list = (arr, empty) =>
    arr.length ? (
      <ul className="card pad-sm list task-list">
        {sortTasks(arr).map((t) => (
          <TaskRow key={t._id} t={t} onDelete={setDel} />
        ))}
      </ul>
    ) : (
      <EmptyState title="Nothing here">{empty}</EmptyState>
    );

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="My Tasks"
        title="Plan your study"
        lead="Your own tasks, open assignments and lessons due for revision, in one place."
        actions={
          <button type="button" className="btn primary" onClick={() => setAdding(true)}>
            <Plus size={16} aria-hidden="true" /> Add task
          </button>
        }
      />
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Task views">
        {tab === 'today' && list([...b.overdue, ...b.today.filter((t) => !b.overdue.includes(t))], 'No tasks are due today or overdue. Give a task a deadline to see it here.')}
        {tab === 'pending' && list(b.pending, 'No pending tasks. Add one with the button above.')}
        {tab === 'completed' && list(b.completed, 'Completed tasks appear here.')}
        {tab === 'overdue' && list(b.overdue, 'Nothing is overdue.')}
        {tab === 'assignments' &&
          (assignments.length ? (
            <div className="stack">
              {assignments.slice(0, 12).map((a) => (
                <AssignmentCard key={a.id} item={a} practical={a.practical} levelLabel={`Level ${a.levelN} · ${a.levelTitle}${a.practical ? ' · practical' : ''}`} />
              ))}
              {assignments.length > 12 && <p className="muted small">Showing 12 of {assignments.length}. Finish some to see the rest, or open a level to see all of its assignments.</p>}
            </div>
          ) : (
            <EmptyState title="All assignments submitted">Excellent. Every assignment and practical is complete.</EmptyState>
          ))}
        {tab === 'revision' &&
          (revs.length ? (
            <ul className="card pad-sm list">
              {revs.map(({ lesson, daysSince, interval }) => (
                <li key={lesson.id} className="row-between">
                  <Link to={`/courses/${lesson.levelSlug}/lesson/${lesson.id}`}>
                    <strong>{lesson.title}</strong> <span className="muted small">· Level {lesson.levelN}</span>
                  </Link>
                  <span className="xs muted">
                    {daysSince} days since last study (interval {interval})
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No revision due">Completed lessons come back 3 days after completion, then every 14 days once you mark them revised.</EmptyState>
          ))}
      </Tabs>
      <TaskForm open={adding} onClose={() => setAdding(false)} />
      <ConfirmDialog
        open={!!del}
        danger
        title="Delete task?"
        message={del ? `“${del.title}” will be removed.` : ''}
        confirmLabel="Delete"
        onCancel={() => setDel(null)}
        onConfirm={async () => {
          await deleteTask(del._id);
          setDel(null);
        }}
      />
    </div>
  );
}
