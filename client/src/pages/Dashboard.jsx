import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, CalendarDays, Clock, Flame, GraduationCap, ListChecks, RotateCcw, Target, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useReveal } from '../lib/motion.js';
import { currentStreak, fmtDate, fmtDay, levelStats, nextLesson, overallStats, pendingAssignments, perDay, relTime, revisionsDue, sortTasks, taskBuckets, ymd, COMPLETION_TYPES } from '../lib/progress.js';
import { Counter, EmptyState, Lift, Notice, PageHeader, ProgressBar, ProgressRing } from '../components/ui.jsx';
import { BarChart } from '../components/Charts.jsx';

function Stat({ icon: Icon, label, value, suffix, decimals, note, tone }) {
  return (
    <Lift className="card pad-sm stat" data-reveal>
      <span className={`icon-circle ${tone || ''}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <div className="stat-value">
          <Counter value={value} suffix={suffix} decimals={decimals} />
        </div>
        <div className="small muted">{label}</div>
        {note && <div className="xs muted">{note}</div>}
      </div>
    </Lift>
  );
}

export default function Dashboard() {
  const { content, learner, index, tasks } = useApp();
  const ref = useReveal([]);
  const stats = overallStats(content, learner);
  const next = nextLesson(index, learner);
  const streak = currentStreak(learner);
  const buckets = taskBuckets(tasks);
  const due = revisionsDue(learner, index.lessons);
  const pendingA = pendingAssignments(content, learner);
  const week = perDay(learner, 7, COMPLETION_TYPES);
  const today = ymd();
  const todayMin = Math.round((learner.timeLog?.[today] || 0) / 60);
  const target = learner.settings.dailyTargetMin;
  const todayTasks = sortTasks([...buckets.overdue, ...buckets.today]).slice(0, 5);
  const recent = [...(learner.activity || [])].slice(-6).reverse();
  const name = learner.settings.displayName;
  const nextLevel = next ? index.levelByN[next.levelN] : null;
  const started = stats.lessonsDone > 0 || (learner.activity || []).length > 0;

  return (
    <div ref={ref} className="stack-lg">
      <PageHeader
        eyebrow="Dashboard"
        title={`${started ? 'Welcome back' : 'Welcome'}, ${name}`}
        lead="Everything here comes from your saved progress. Opening a lesson doesn’t count — completing its checklist and knowledge check does."
      />

      {learner.settings.notifications.weeklySummary && (
        <Notice icon={CalendarDays}>
          Last 7 days: {week.reduce((n, d) => n + d.count, 0)} item{week.reduce((n, d) => n + d.count, 0) === 1 ? '' : 's'} completed
          {week.some((d) => d.minutes) ? `, ${week.reduce((n, d) => n + d.minutes, 0)} min of tracked lesson time` : ''}
          {streak ? `, ${streak}-day streak` : ''}.
        </Notice>
      )}

      <section className="grid dash-top">
        <div className="card accent pad continue" data-reveal>
          <span className="eyebrow">{started ? 'Continue learning' : 'Start here'}</span>
          {next ? (
            <>
              <h2>{next.title}</h2>
              <p className="muted">
                Level {next.levelN} · {nextLevel.title} · about {next.minutes} min
              </p>
              <p>{next.summary}</p>
              <div className="row">
                <Link className="btn primary" to={`/courses/${next.levelSlug}/lesson/${next.id}`}>
                  {started ? 'Resume lesson' : 'Begin the first lesson'} <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link className="btn" to="/path">
                  View learning path
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2>Every lesson is complete</h2>
              <p className="muted">Finish any open assessments and practicals, then build your portfolio.</p>
              <Link className="btn primary" to="/portfolio">
                Open portfolio
              </Link>
            </>
          )}
        </div>
        <div className="card pad overall" data-reveal>
          <ProgressRing value={stats.pct} label="Overall completion">
            <div>
              <strong style={{ fontSize: '2rem' }}>{stats.pct}%</strong>
              <div className="xs muted">complete</div>
            </div>
          </ProgressRing>
          <p className="small muted center">
            {stats.levelsComplete} of {content.levels.length} levels complete
          </p>
        </div>
      </section>

      <section className="grid grid-4">
        <Stat icon={BookOpenCheck} label="Lessons completed" value={stats.lessonsDone} note={`of ${stats.lessonsTotal}`} />
        <Stat icon={ListChecks} label="Assignments submitted" value={stats.assignmentsDone} note={`of ${stats.assignmentsTotal}`} tone="success" />
        <Stat icon={Flame} label="Day streak" value={streak} tone="warn" note={streak ? 'consecutive active days' : 'complete an item today to start'} />
        <Stat icon={Clock} label="Tracked time" value={stats.seconds ? Math.round(stats.hours * 10) / 10 : 0} suffix=" h" decimals={1} note="time with lessons open" />
      </section>

      <section className="grid grid-2">
        <div className="card pad" data-reveal>
          <div className="card-title">
            <h3>Today’s focus</h3>
            <Link to="/tasks" className="small">
              All tasks
            </Link>
          </div>
          <div className="stack-sm" style={{ marginBottom: 16 }}>
            <div className="row-between small">
              <span className="row" style={{ gap: 6 }}>
                <Target size={16} aria-hidden="true" /> Daily target
              </span>
              <span className="mono">
                {todayMin} / {target} min
              </span>
            </div>
            <ProgressBar value={target ? (todayMin / target) * 100 : 0} label="Daily time target" tone="success" />
          </div>
          {todayTasks.length ? (
            <ul className="list">
              {todayTasks.map((t) => (
                <li key={t._id} className="row-between">
                  <span>
                    {t.title}
                    {t.due && t.due < ymd() && <span className="badge danger" style={{ marginLeft: 8 }}>Overdue</span>}
                  </span>
                  <span className={`badge ${t.priority === 'high' ? 'warn' : ''}`}>{t.priority}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small">No tasks due today. Add deadlines in My Tasks to see them here.</p>
          )}
          {pendingA.length > 0 && (
            <p className="small muted" style={{ marginTop: 12 }}>
              {pendingA.length} assignment{pendingA.length === 1 ? '' : 's'} still open.{' '}
              <Link to="/tasks">Review them</Link>
            </p>
          )}
        </div>

        <div className="card pad" data-reveal>
          <div className="card-title">
            <h3>Completions this week</h3>
          </div>
          <BarChart data={week.map((d) => ({ label: d.label, day: fmtDay(d.day), value: d.count }))} label="Items completed in the last seven days" />
          <p className="xs muted" style={{ marginTop: 8 }}>
            Counts lessons, assignments, tasks and project items you completed each day.
          </p>
        </div>
      </section>

      <section className="grid grid-2">
        <div className="card pad" data-reveal>
          <div className="card-title">
            <h3>Level progress</h3>
            <Link to="/courses" className="small">
              Courses
            </Link>
          </div>
          <ul className="list">
            {stats.perLevel.map(({ level, pct, status }) => (
              <li key={level.n}>
                <Link to={`/courses/${level.slug}`} className="level-line">
                  <span className="mono xs muted">{String(level.n).padStart(2, '0')}</span>
                  <span className="grow small">{level.title}</span>
                  <span className="mono xs">{pct}%</span>
                </Link>
                <ProgressBar value={pct} label={`Level ${level.n} progress`} tone={status === 'complete' ? 'success' : ''} size="" />
              </li>
            ))}
          </ul>
        </div>

        <div className="stack">
          <div className="card pad" data-reveal>
            <div className="card-title">
              <h3>Due for revision</h3>
              <RotateCcw size={18} className="muted" aria-hidden="true" />
            </div>
            {due.length ? (
              <ul className="list">
                {due.slice(0, 4).map(({ lesson, daysSince }) => (
                  <li key={lesson.id} className="row-between">
                    <Link to={`/courses/${lesson.levelSlug}/lesson/${lesson.id}`}>{lesson.title}</Link>
                    <span className="xs muted">{daysSince} days ago</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted small">Nothing due. Completed lessons reappear here after 3 days, then every 14 days once reviewed.</p>
            )}
          </div>

          <div className="card pad" data-reveal>
            <div className="card-title">
              <h3>Recent activity</h3>
              <Trophy size={18} className="muted" aria-hidden="true" />
            </div>
            {recent.length ? (
              <ul className="list">
                {recent.map((a, i) => (
                  <li key={i} className="row-between small">
                    <span>
                      <span className="badge" style={{ marginRight: 8 }}>{a.type}</span>
                      {a.label}
                    </span>
                    <span className="xs muted nowrap">{relTime(a.at)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={GraduationCap} title="No activity yet">
                Complete your first checklist item and it will show up here with a date.
              </EmptyState>
            )}
          </div>
        </div>
      </section>
      <p className="xs muted center">
        {learner.createdAt ? `Learning since ${fmtDate(learner.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}. ` : ''}All numbers on this page come from your saved progress.
      </p>
    </div>
  );
}
