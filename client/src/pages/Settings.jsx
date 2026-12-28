import { useRef, useState } from 'react';
import { Download, Moon, Sun, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { download } from '../lib/progress.js';
import { Notice, PageHeader } from '../components/ui.jsx';
import { ConfirmDialog } from '../components/Modal.jsx';

function Section({ title, children, desc }) {
  return (
    <section className="card pad stack">
      <div>
        <h2 style={{ fontSize: '1.1rem' }}>{title}</h2>
        {desc && <p className="small muted">{desc}</p>}
      </div>
      {children}
    </section>
  );
}

function Toggle({ id, checked, onChange, children, hint, disabled }) {
  return (
    <div className="field">
      <label className="switch" htmlFor={id}>
        <input id={id} type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        <span className="track" aria-hidden="true" />
        <span>{children}</span>
      </label>
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}

export default function SettingsPage() {
  const { learner, saveSettings, exportData, importData, resetProgress, clearAll, toast } = useApp();
  const st = learner.settings;
  const n = st.notifications;
  const [name, setName] = useState(st.displayName);
  const [target, setTarget] = useState(String(st.dailyTargetMin));
  const [mark, setMark] = useState(String(st.passMark));
  const [errs, setErrs] = useState({});
  const [dlg, setDlg] = useState(null);
  const fileRef = useRef(null);
  const [perm, setPerm] = useState(typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);

  const save = (patch, msg) =>
    saveSettings(patch)
      .then(() => msg && toast(msg, 'success'))
      .catch(() => {});

  const saveProfile = (e) => {
    e.preventDefault();
    const e2 = {};
    const t = Number(target);
    const m = Number(mark);
    if (!name.trim()) e2.name = 'Enter a name.';
    if (!Number.isInteger(t) || t < 5 || t > 600) e2.target = 'Enter whole minutes between 5 and 600.';
    if (!Number.isInteger(m) || m < 50 || m > 100) e2.mark = 'Pass mark must be between 50 and 100.';
    setErrs(e2);
    if (Object.keys(e2).length) return;
    save({ displayName: name.trim(), dailyTargetMin: t, passMark: m }, 'Settings saved');
  };

  const enableReminders = async (on) => {
    if (on && typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
      const p = await Notification.requestPermission();
      setPerm(p);
      if (p !== 'granted') {
        toast('Notifications were not allowed in your browser, so reminders stay off.', 'error');
        return;
      }
    }
    save({ notifications: { reminders: on } });
  };

  const doExport = async (scope) => {
    try {
      const data = await exportData(scope);
      download(`ui-ux-academy-${scope === 'projects' ? 'projects' : 'backup'}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), 'application/json');
    } catch {
      /* toast shown */
    }
  };
  const doImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      await importData(data);
      toast('Import complete', 'success');
    } catch (err) {
      if (err instanceof SyntaxError) toast('That file is not valid JSON.', 'error');
    }
  };

  return (
    <div className="stack-lg">
      <PageHeader eyebrow="Settings" title="Settings" lead="Preferences are saved to your database." />
      <div className="grid grid-2 settings-grid">
        <Section title="Profile and goals">
          <form onSubmit={saveProfile} className="stack" noValidate>
            <div className="field">
              <label htmlFor="s-name">Display name</label>
              <input id="s-name" className="input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} aria-invalid={!!errs.name} />
              {errs.name && <span className="error-text" role="alert">{errs.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="s-target">Daily learning target (minutes)</label>
              <input id="s-target" className="input" type="number" inputMode="numeric" min="5" max="600" value={target} onChange={(e) => setTarget(e.target.value)} aria-invalid={!!errs.target} />
              {errs.target && <span className="error-text" role="alert">{errs.target}</span>}
            </div>
            <div className="field">
              <label htmlFor="s-mark">Assessment pass mark (%)</label>
              <input id="s-mark" className="input" type="number" inputMode="numeric" min="50" max="100" value={mark} onChange={(e) => setMark(e.target.value)} aria-invalid={!!errs.mark} />
              <span className="hint">Applies to future attempts. Previously passed assessments stay passed.</span>
              {errs.mark && <span className="error-text" role="alert">{errs.mark}</span>}
            </div>
            <div>
              <button type="submit" className="btn primary">Save</button>
            </div>
          </form>
        </Section>

        <Section title="Appearance and motion">
          <div className="field">
            <span className="label" id="theme-l">Theme</span>
            <div className="chips" role="group" aria-labelledby="theme-l">
              <button type="button" className="chip" aria-pressed={st.theme === 'dark'} onClick={() => save({ theme: 'dark' })}>
                <Moon size={14} aria-hidden="true" /> Dark
              </button>
              <button type="button" className="chip" aria-pressed={st.theme === 'light'} onClick={() => save({ theme: 'light' })}>
                <Sun size={14} aria-hidden="true" /> Light
              </button>
            </div>
          </div>
          <div className="field">
            <label htmlFor="s-motion">Animation</label>
            <select id="s-motion" className="select" value={st.motion} onChange={(e) => save({ motion: e.target.value })}>
              <option value="system">Follow my device setting</option>
              <option value="reduce">Reduce motion</option>
              <option value="full">Always animate</option>
            </select>
            <span className="hint">“Follow my device” respects the operating system’s reduced-motion preference.</span>
          </div>
        </Section>

        <Section title="Reminders" desc="Browser notifications only fire while this app is open in a tab.">
          <Toggle id="s-rem" checked={n.reminders && perm === 'granted'} disabled={perm === 'unsupported'} onChange={enableReminders} hint={perm === 'unsupported' ? 'This browser does not support notifications.' : perm === 'denied' ? 'Notifications are blocked. Allow them in your browser’s site settings.' : undefined}>
            Daily study reminder
          </Toggle>
          <div className="field">
            <label htmlFor="s-time">Reminder time</label>
            <input id="s-time" className="input" type="time" style={{ maxWidth: 160 }} value={n.reminderTime} onChange={(e) => e.target.value && save({ notifications: { reminderTime: e.target.value } })} />
          </div>
          <Toggle id="s-rev" checked={n.revision} onChange={(v) => save({ notifications: { revision: v } })} hint="Mentions how many completed lessons are due for revision.">
            Include revision reminders
          </Toggle>
          <Toggle id="s-week" checked={n.weeklySummary} onChange={(v) => save({ notifications: { weeklySummary: v } })} hint="Shows a one-line summary of the last seven days on your dashboard.">
            Weekly summary on dashboard
          </Toggle>
        </Section>

        <Section title="Your data" desc="Everything is stored in your MongoDB database. Export a backup any time.">
          <div className="row">
            <button type="button" className="btn" onClick={() => doExport('full')}>
              <Download size={16} aria-hidden="true" /> Export all data
            </button>
            <button type="button" className="btn" onClick={() => doExport('projects')}>
              <Download size={16} aria-hidden="true" /> Export project progress
            </button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={16} aria-hidden="true" /> Import file
            </button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-label="Import a backup file" onChange={doImport} />
          </div>
          <p className="xs muted">Importing replaces the matching data in your database with the file’s contents.</p>
        </Section>
      </div>

      <Section title="Danger zone">
        <Notice tone="warn">These actions can’t be undone. Export a backup first.</Notice>
        <div className="row">
          <button type="button" className="btn danger" onClick={() => setDlg('reset')}>
            Reset learning progress
          </button>
          <button type="button" className="btn danger" onClick={() => setDlg('clear')}>
            Clear all data
          </button>
        </div>
        <p className="xs muted">Reset keeps your settings, notes, tasks, portfolio and custom resources. Clear all data removes those too.</p>
      </Section>

      <ConfirmDialog
        open={dlg === 'reset'}
        danger
        phrase="RESET"
        title="Reset all learning progress?"
        message="Checklists, quiz results, assignments, assessments, project progress, bookmarks, activity and tracked time will be erased."
        confirmLabel="Reset progress"
        onCancel={() => setDlg(null)}
        onConfirm={async () => {
          await resetProgress();
          setDlg(null);
          toast('Progress reset', 'info');
        }}
      />
      <ConfirmDialog
        open={dlg === 'clear'}
        danger
        phrase="CLEAR"
        title="Clear all data?"
        message="This deletes your progress, settings, notes, tasks, portfolio entries and custom resources from the database."
        confirmLabel="Clear everything"
        onCancel={() => setDlg(null)}
        onConfirm={async () => {
          await clearAll();
          setDlg(null);
          toast('All data cleared', 'info');
        }}
      />
    </div>
  );
}
