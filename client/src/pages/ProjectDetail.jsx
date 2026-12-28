import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { download, projectStats } from '../lib/progress.js';
import { Check, Notice, PageHeader, ProgressBar } from '../components/ui.jsx';
import Tabs from '../components/Tabs.jsx';

function DocField({ project, sec, saved }) {
  const { updateProject, toast } = useApp();
  const [v, setV] = useState(saved || '');
  const [busy, setBusy] = useState(false);
  useEffect(() => setV(saved || ''), [saved]);
  const save = async () => {
    setBusy(true);
    try {
      await updateProject({ projectId: project.id, op: 'doc', key: sec.key, text: v });
      toast(`${sec.label} saved`, 'success');
    } catch {
      /* toast shown */
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="field">
      <label htmlFor={`d-${sec.key}`}>{sec.label}</label>
      <span className="hint" id={`dh-${sec.key}`}>{sec.prompt}</span>
      <textarea id={`d-${sec.key}`} className="textarea" value={v} onChange={(e) => setV(e.target.value)} aria-describedby={`dh-${sec.key}`} />
      <div>
        <button type="button" className="btn sm" disabled={busy || v === (saved || '')} onClick={save}>
          Save section
        </button>
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { content, learner, updateProject } = useApp();
  const project = content.projects.find((p) => p.id === id);
  const [tab, setTab] = useState('brief');
  const ref = useReveal([tab]);
  if (!project) return <Navigate to="/projects" replace />;
  const s = projectStats(learner, project);
  const prog = learner.projectProgress?.[project.id] || {};

  const list = (op, items) => (
    <div className="card pad-sm stack-sm">
      {items.map((t, i) => (
        <Check key={i} checked={!!prog[op]?.[i]} onChange={(d) => updateProject({ projectId: project.id, op, index: i, done: d }).catch(() => {})}>
          {t}
        </Check>
      ))}
    </div>
  );
  const exportDoc = () => {
    const md = [`# ${project.title} — project documentation`, '', ...project.docSections.flatMap((d) => [`## ${d.label}`, '', prog.docs?.[d.key]?.trim() || '_Not written yet._', ''])].join('\n');
    download(`${project.id}-documentation.md`, md, 'text/markdown');
  };
  const tabs = [
    { id: 'brief', label: 'Client brief' },
    { id: 'tasks', label: 'Tasks', count: `${s.detail.task.done}/${s.detail.task.total}` },
    { id: 'docs', label: 'Documentation' },
    { id: 'testing', label: 'Testing', count: `${s.detail.testing.done}/${s.detail.testing.total}` },
    { id: 'present', label: 'Presentation', count: `${s.detail.presentation.done}/${s.detail.presentation.total}` },
  ];
  const kv = (label, v) =>
    v && (
      <section className="card pad-sm">
        <h3 style={{ fontSize: '0.95rem', marginBottom: 6 }}>{label}</h3>
        {Array.isArray(v) ? (
          <ul className="bullets small muted">
            {v.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ) : (
          <p className="small muted">{v}</p>
        )}
      </section>
    );

  return (
    <div ref={ref} className="stack-lg">
      <Link to="/projects" className="small row" style={{ gap: 6 }}>
        <ArrowLeft size={14} aria-hidden="true" /> All projects
      </Link>
      <PageHeader eyebrow={`Practical project · ${project.difficulty}`} title={project.title} lead={project.summary} />
      <div className="card pad-sm">
        <div className="row-between small muted" style={{ marginBottom: 6 }}>
          <span>
            {s.done}/{s.total} checklist items {s.complete && '· project complete'}
          </span>
          <span className="mono">{s.pct}%</span>
        </div>
        <ProgressBar value={s.pct} label="Project progress" tone={s.complete ? 'success' : ''} />
      </div>
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Project sections">
        {tab === 'brief' && (
          <div className="stack">
            {kv('Client brief', project.brief)}
            {kv('Business goals', project.businessGoals)}
            {kv('Target audience', project.audience)}
            {kv('Requirements', project.requirements)}
            {kv('Suggested research', project.research)}
            <Notice>This is a teaching scenario with a fictional client. Treat all names and figures as examples.</Notice>
          </div>
        )}
        {tab === 'tasks' && list('task', project.tasks)}
        {tab === 'docs' && (
          <div className="stack">
            <div className="row-between">
              <p className="muted small">Write short, specific notes. Saved to your database.</p>
              <button type="button" className="btn sm" onClick={exportDoc}>
                <Download size={14} aria-hidden="true" /> Export Markdown
              </button>
            </div>
            {project.docSections.map((sec) => (
              <DocField key={sec.key} project={project} sec={sec} saved={prog.docs?.[sec.key]} />
            ))}
          </div>
        )}
        {tab === 'testing' && list('testing', project.testingChecklist)}
        {tab === 'present' && list('presentation', project.presentationChecklist)}
      </Tabs>
    </div>
  );
}
