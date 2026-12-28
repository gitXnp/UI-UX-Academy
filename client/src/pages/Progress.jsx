import { Link } from 'react-router-dom';
import { Award, Check, Circle, Download, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { achievements, buildReport, COMPLETION_TYPES, currentStreak, download, fmtDate, fmtDay, milestones, overallStats, perDay, projectStats, SKILL_LABEL, skillState } from '../lib/progress.js';
import { Counter, EmptyState, PageHeader, ProgressBar, ProgressRing } from '../components/ui.jsx';
import { ActivityStrip, BarChart } from '../components/Charts.jsx';

export default function Progress() {
  const { content, learner, index, portfolio } = useApp();
  const ref = useReveal([]);
  const s = overallStats(content, learner);
  const streak = currentStreak(learner);
  const week = perDay(learner, 7, COMPLETION_TYPES);
  const fortnight = perDay(learner, 14);
  const weekTotal = week.reduce((n, d) => n + d.count, 0);
  const weekMin = week.reduce((n, d) => n + d.minutes, 0);
  const ms = milestones(content, learner, index);
  const ach = achievements(content, learner).map((a) => (a.id === 'a6' ? { ...a, done: portfolio.some((p) => p.status === 'ready') } : a));
  const history = Object.entries(learner.assessments || {}).flatMap(([n, a]) => a.attempts.map((t) => ({ n: Number(n), ...t }))).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 10);
  const skills = content.skills.map((sk) => ({ sk, state: skillState(sk, learner, index) }));
  const demonstrated = skills.filter((x) => x.state === 'demonstrated').length;

  const exportReport = () => download('ui-ux-academy-progress.md', buildReport({ content, learner, index, portfolio }), 'text/markdown');

  return (
    <div ref={ref} className="stack-lg">
      <PageHeader
        eyebrow="Progress & Analytics"
        title="Your progress"
        lead="Every figure is calculated from saved activity. Skills show as Demonstrated only after the related practical is submitted."
        actions={
          <>
            <button type="button" className="btn" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" /> Print
            </button>
            <button type="button" className="btn primary" onClick={exportReport}>
              <Download size={16} aria-hidden="true" /> Export report
            </button>
          </>
        }
      />

      <section className="grid prog-top">
        <div className="card pad overall" data-reveal>
          <ProgressRing value={s.pct} label="Overall completion">
            <div>
              <strong style={{ fontSize: '2rem' }}>
                <Counter value={s.pct} suffix="%" />
              </strong>
              <div className="xs muted">overall</div>
            </div>
          </ProgressRing>
        </div>
        <div className="grid grid-4 grow" data-reveal>
          {[
            ['Lessons', `${s.lessonsDone}/${s.lessonsTotal}`],
            ['Assignments', `${s.assignmentsDone}/${s.assignmentsTotal}`],
            ['Projects', `${s.projectsDone}/${s.projectsTotal}`],
            ['Skills demonstrated', `${demonstrated}/${skills.length}`],
            ['Levels complete', `${s.levelsComplete}/${content.levels.length}`],
            ['Streak', `${streak} day${streak === 1 ? '' : 's'}`],
            ['Tracked time', s.seconds ? `${s.hours.toFixed(1)} h` : '—'],
            ['This week', `${weekTotal} items`],
          ].map(([l, v]) => (
            <div key={l} className="card pad-sm">
              <div className="stat-value mono">{v}</div>
              <div className="small muted">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-2">
        <div className="card pad" data-reveal>
          <div className="card-title">
            <h2 style={{ fontSize: '1.05rem' }}>Weekly summary</h2>
          </div>
          <BarChart data={week.map((d) => ({ label: d.label, day: fmtDay(d.day), value: d.count }))} label="Items completed per day, last seven days" />
          <p className="small muted" style={{ marginTop: 10 }}>
            {weekTotal ? `${weekTotal} item${weekTotal === 1 ? '' : 's'} completed in the last 7 days` : 'Nothing completed in the last 7 days'}
            {weekMin ? ` · ${weekMin} min of tracked lesson time` : ''}.
          </p>
        </div>
        <div className="card pad" data-reveal>
          <div className="card-title">
            <h2 style={{ fontSize: '1.05rem' }}>Study minutes per day</h2>
          </div>
          <BarChart tone="alt" unit=" min" data={week.map((d) => ({ label: d.label, day: fmtDay(d.day), value: d.minutes }))} label="Tracked minutes per day, last seven days" />
          <p className="xs muted" style={{ marginTop: 10 }}>Time is counted in 30-second steps while a lesson is open and visible.</p>
        </div>
      </section>

      <section className="card pad" data-reveal>
        <div className="card-title">
          <h2 style={{ fontSize: '1.05rem' }}>Activity, last 14 days</h2>
        </div>
        <ActivityStrip days={fortnight} />
      </section>

      <section className="card pad" data-reveal>
        <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Level breakdown</h2>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Level</th>
                <th scope="col">Lessons</th>
                <th scope="col">Assignments</th>
                <th scope="col">Assessment</th>
                <th scope="col">Practical</th>
                <th scope="col">Progress</th>
              </tr>
            </thead>
            <tbody>
              {s.perLevel.map((l) => (
                <tr key={l.level.n}>
                  <th scope="row">
                    <Link to={`/courses/${l.level.slug}`}>
                      {String(l.level.n).padStart(2, '0')} {l.level.title}
                    </Link>
                  </th>
                  <td className="mono">{l.lessonsDone}/{l.lessonsTotal}</td>
                  <td className="mono">{l.assignmentsDone}/{l.assignmentsTotal}</td>
                  <td>{l.assessmentBest == null ? '—' : `${l.assessmentBest}%${l.assessmentPassed ? ' ✓' : ''}`}</td>
                  <td>{l.practicalDone ? 'Submitted' : '—'}</td>
                  <td style={{ minWidth: 120 }}>
                    <ProgressBar value={l.pct} label={`Level ${l.level.n} progress`} tone={l.complete ? 'success' : ''} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card pad" data-reveal>
        <h2 style={{ fontSize: '1.05rem', marginBottom: 4 }}>Skills matrix</h2>
        <p className="small muted" style={{ marginBottom: 12 }}>
          Learning → lessons started. Practicing → all related lessons complete. Demonstrated → also the related practical submitted. This is a record of study, not a professional assessment.
        </p>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Skill</th>
                <th scope="col">Level</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {skills.map(({ sk, state }) => (
                <tr key={sk.id}>
                  <th scope="row">
                    {sk.name}
                    <span className="small muted" style={{ display: 'block', fontWeight: 400 }}>{sk.blurb}</span>
                  </th>
                  <td>{sk.level}</td>
                  <td>
                    <span className={`badge ${state === 'demonstrated' ? 'success' : state === 'practicing' ? 'accent' : state === 'learning' ? 'warn' : ''}`}>{SKILL_LABEL[state]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-2">
        <div className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Milestones</h2>
          <ul className="list">
            {ms.map((m) => (
              <li key={m.id} className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                {m.done ? <Check size={20} color="var(--success)" aria-label="Done" /> : <Circle size={20} className="muted" aria-label="Not done" />}
                <div>
                  <strong className="small">{m.title}</strong>
                  <p className="xs muted">{m.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Achievements</h2>
          <ul className="list">
            {ach.map((a) => (
              <li key={a.id} className="row-between">
                <span className="row" style={{ gap: 10 }}>
                  <Award size={18} color={a.done ? 'var(--warning)' : 'var(--text-2)'} aria-hidden="true" />
                  <span className={a.done ? '' : 'muted'}>{a.title}</span>
                </span>
                <span className={`badge ${a.done ? 'success' : ''}`}>{a.done ? 'Earned' : 'Locked'}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-2">
        <div className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Assessment history</h2>
          {history.length ? (
            <ul className="list">
              {history.map((h, i) => (
                <li key={i} className="row-between small">
                  <span>Level {h.n} — {index.levelByN[h.n]?.title}</span>
                  <span className="row" style={{ gap: 8 }}>
                    <span className={`badge ${h.pct >= learner.settings.passMark ? 'success' : 'warn'}`}>{h.pct}%</span>
                    <span className="xs muted">{fmtDate(h.at)}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No attempts yet">Your assessment scores will be listed here.</EmptyState>
          )}
        </div>
        <div className="card pad" data-reveal>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Project progress</h2>
          <ul className="list">
            {content.projects.map((p) => {
              const ps = projectStats(learner, p);
              return (
                <li key={p.id}>
                  <div className="row-between small" style={{ marginBottom: 6 }}>
                    <Link to={`/projects/${p.id}`}>{p.title}</Link>
                    <span className="mono xs muted">{ps.pct}%</span>
                  </div>
                  <ProgressBar value={ps.pct} label={`${p.title} progress`} tone={ps.complete ? 'success' : ''} />
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
