import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookA, BookOpen, Briefcase, ChartColumn, FolderKanban, LayoutDashboard, Library, ListChecks, Menu, Newspaper,
  PanelLeftClose, PanelLeftOpen, Route as RouteIcon, Settings, StickyNote, X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';
import { nextLesson, overallStats, revisionsDue, taskBuckets, ymd } from '../lib/progress.js';
import { ProgressBar } from './ui.jsx';
import Toasts from './Toasts.jsx';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/path', label: 'Learning Path', icon: RouteIcon },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/tasks', label: 'My Tasks', icon: ListChecks, badge: 'tasks' },
  { to: '/projects', label: 'Practical Projects', icon: FolderKanban },
  { to: '/resources', label: 'Resource Library', icon: Library },
  { to: '/case-studies', label: 'UX Case Studies', icon: Newspaper },
  { to: '/glossary', label: 'Design Glossary', icon: BookA },
  { to: '/notes', label: 'My Notes', icon: StickyNote },
  { to: '/progress', label: 'Progress & Analytics', icon: ChartColumn },
  { to: '/portfolio', label: 'Portfolio', icon: Briefcase },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

function Brand({ onClick }) {
  return (
    <NavLink to="/" className="brand" onClick={onClick} aria-label="UI/UX Designer Academy — dashboard">
      <span className="brand-mark" aria-hidden="true">
        UX
      </span>
      <span className="brand-text">
        <strong>Designer Academy</strong>
        <span>UI/UX · Beginner to pro</span>
      </span>
    </NavLink>
  );
}

function SidebarContent({ collapsed, onNavigate, onToggle, showToggle }) {
  const { content, learner, tasks } = useApp();
  const stats = overallStats(content, learner);
  const pending = taskBuckets(tasks).pending.length;
  const listRef = useRef(null);

  // Sidebar reveal
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(listRef.current.children, { autoAlpha: 0, x: -14, duration: 0.45, stagger: 0.03, delay: 0.1, clearProps: 'transform,opacity,visibility' });
    },
    { scope: listRef }
  );

  return (
    <div className="sidebar-inner">
      <Brand onClick={onNavigate} />
      <nav aria-label="Main">
        <ul className="nav" ref={listRef}>
          {NAV.map(({ to, label, icon: Icon, end, badge }) => (
            <li key={to}>
              <NavLink to={to} end={end} onClick={onNavigate} aria-label={label} title={collapsed ? label : undefined}>
                <Icon size={20} aria-hidden="true" />
                <span className="nav-label">{label}</span>
                {badge === 'tasks' && pending > 0 && <span className="nav-badge" aria-label={`${pending} pending tasks`}>{pending}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-foot">
        <div className="mini-progress">
          <div className="row-between xs muted" style={{ marginBottom: 8 }}>
            <span>Overall</span>
            <span className="mono">{stats.pct}%</span>
          </div>
          <ProgressBar value={stats.pct} label="Overall learning progress" />
        </div>
        {showToggle && (
          <button type="button" className="btn ghost collapse-btn" onClick={onToggle} aria-pressed={collapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? <PanelLeftOpen size={20} aria-hidden="true" /> : <PanelLeftClose size={20} aria-hidden="true" />}
            <span className="foot-label">Collapse</span>
          </button>
        )}
      </div>
    </div>
  );
}

function Drawer({ open, onClose }) {
  const [mounted, setMounted] = useState(open);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!mounted) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  useGSAP(
    () => {
      if (!mounted || !panelRef.current) return;
      const panel = panelRef.current;
      const overlay = overlayRef.current;
      if (open) {
        lastFocus.current = document.activeElement;
        if (reducedMotion()) gsap.set([panel, overlay], { clearProps: 'all' });
        else {
          gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
          gsap.fromTo(panel, { xPercent: -100 }, { xPercent: 0, duration: 0.32, ease: 'power3.out' });
        }
        panel.querySelector(FOCUSABLE)?.focus();
      } else {
        const done = () => {
          setMounted(false);
          lastFocus.current?.focus?.();
        };
        if (reducedMotion()) done();
        else gsap.timeline({ onComplete: done }).to(panel, { xPercent: -100, duration: 0.24, ease: 'power2.in' }, 0).to(overlay, { autoAlpha: 0, duration: 0.24 }, 0);
      }
    },
    { dependencies: [open, mounted] }
  );

  if (!mounted) return null;

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <div className="drawer-overlay" ref={overlayRef} onClick={onClose} />
      <aside className="drawer" ref={panelRef} id="mobile-nav" aria-label="Navigation">
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 10px 0' }}>
          <button type="button" className="btn ghost icon sm" onClick={onClose} aria-label="Close navigation">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <SidebarContent collapsed={false} onNavigate={onClose} showToggle={false} />
      </aside>
    </div>
  );
}

/** Route entrance transition (GSAP). Remounted per path by the key in <Layout>. */
function PageTransition({ children }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      window.scrollTo(0, 0);
      if (reducedMotion()) return;
      gsap.fromTo(ref.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
    },
    { scope: ref }
  );
  return <div ref={ref}>{children}</div>;
}

/** Browser reminders: only fire while the app is open in a tab and permission was granted. */
function useReminders() {
  const { learner, content, index } = useApp();
  const n = learner.settings.notifications;
  useEffect(() => {
    if (!n.reminders || typeof Notification === 'undefined' || Notification.permission !== 'granted') return undefined;
    const tick = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      let last = null;
      try {
        last = localStorage.getItem('uxa-reminder-day');
      } catch {
        /* ignore */
      }
      if (hhmm >= n.reminderTime && last !== ymd(now)) {
        const next = nextLesson(index, learner);
        const due = n.revision ? revisionsDue(learner, index.lessons).length : 0;
        const body = next ? `Next up: ${next.title}${due ? ` · ${due} lesson${due > 1 ? 's' : ''} due for revision` : ''}` : 'Review your progress and revisit completed lessons.';
        try {
          new Notification('Time to learn UI/UX', { body });
          localStorage.setItem('uxa-reminder-day', ymd(now));
        } catch {
          /* ignore */
        }
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [n.reminders, n.reminderTime, n.revision, learner, index, content]);
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('uxa-sidebar') === '1';
    } catch {
      return false;
    }
  });
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();
  const { content, learner } = useApp();
  useReminders();

  const toggle = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem('uxa-sidebar', c ? '0' : '1');
      } catch {
        /* ignore */
      }
      return !c;
    });

  useEffect(() => setDrawer(false), [pathname]);

  const stats = overallStats(content, learner);

  return (
    <div className={`app${collapsed ? ' is-collapsed' : ''}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <aside className={`sidebar${collapsed ? ' collapsed' : ''}`} aria-label="Sidebar">
        <SidebarContent collapsed={collapsed} onToggle={toggle} showToggle />
      </aside>

      <div className="main">
        <div className="topbar">
          <button type="button" className="btn ghost icon" onClick={() => setDrawer(true)} aria-label="Open navigation" aria-expanded={drawer} aria-controls="mobile-nav">
            <Menu size={22} aria-hidden="true" />
          </button>
          <Brand />
          <span className="badge accent" style={{ marginLeft: 'auto' }} aria-label={`Overall progress ${stats.pct} percent`}>
            {stats.pct}%
          </span>
        </div>
        <main id="main" className="page" tabIndex={-1}>
          <PageTransition key={pathname}>
            <Outlet />
          </PageTransition>
        </main>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} />
      <Toasts />
    </div>
  );
}
