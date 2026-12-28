import { useEffect, useRef, useState } from 'react';
import { Check as CheckIcon } from 'lucide-react';
import { gsap, useGSAP, reducedMotion, pop, useLift } from '../lib/motion.js';

/* ---------------- Progress bar (GSAP scaleX) ---------------- */
export function ProgressBar({ value, label, tone = '', size = '' }) {
  const ref = useRef(null);
  const prev = useRef(0);
  useGSAP(
    () => {
      const t = Math.max(0, Math.min(100, value)) / 100;
      if (reducedMotion()) gsap.set(ref.current, { scaleX: t });
      else gsap.fromTo(ref.current, { scaleX: prev.current }, { scaleX: t, duration: 0.8, ease: 'power3.out' });
      prev.current = t;
    },
    { dependencies: [value] }
  );
  return (
    <div className={`progress ${size} ${tone}`.trim()} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)} aria-label={label}>
      <i ref={ref} />
    </div>
  );
}

/* ---------------- Progress ring (GSAP stroke-dashoffset) ---------------- */
export function ProgressRing({ value, size = 168, stroke = 12, label = 'Progress', children }) {
  const ref = useRef(null);
  const prev = useRef(0);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  useGSAP(
    () => {
      const t = c * (1 - Math.max(0, Math.min(100, value)) / 100);
      if (reducedMotion()) gsap.set(ref.current, { strokeDashoffset: t });
      else gsap.fromTo(ref.current, { strokeDashoffset: prev.current || c }, { strokeDashoffset: t, duration: 1.1, ease: 'power3.out' });
      prev.current = t;
    },
    { dependencies: [value, c] }
  );
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${Math.round(value)} percent`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle ref={ref} className="ring-value" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c} />
      </svg>
      <div className="ring-label" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

/* ---------------- Animated counter ---------------- */
export function Counter({ value, suffix = '', decimals = 0, duration = 0.9 }) {
  const ref = useRef(null);
  const prev = useRef(0);
  const fmt = (v) => `${v.toFixed(decimals)}${suffix}`;
  useGSAP(
    () => {
      const el = ref.current;
      if (reducedMotion()) {
        el.textContent = fmt(value);
        prev.current = value;
        return;
      }
      const o = { v: prev.current };
      gsap.to(o, {
        v: value,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = fmt(o.v);
        },
        onComplete: () => {
          el.textContent = fmt(value);
          prev.current = value;
        },
      });
    },
    { dependencies: [value] }
  );
  return (
    <>
      <span className="sr-only">{fmt(value)}</span>
      <span ref={ref} aria-hidden="true" className="mono">
        {fmt(value)}
      </span>
    </>
  );
}

/* ---------------- Checkbox with GSAP completion feedback ---------------- */
export function Check({ checked, onChange, disabled, children, readOnly }) {
  const boxRef = useRef(null);
  const rowRef = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (checked) {
      pop(boxRef.current);
      if (!reducedMotion()) gsap.fromTo(rowRef.current, { backgroundColor: 'rgba(67,197,138,0.2)' }, { backgroundColor: 'rgba(67,197,138,0)', duration: 0.7, clearProps: 'backgroundColor' });
    }
  }, [checked]);
  return (
    <label className={`check${readOnly ? ' static' : ''}`} ref={rowRef}>
      <input type="checkbox" checked={!!checked} disabled={disabled || readOnly} onChange={(e) => onChange?.(e.target.checked)} />
      <span className="box" ref={boxRef}>
        <CheckIcon size={14} strokeWidth={3} aria-hidden="true" />
      </span>
      <span className="label-text">{children}</span>
    </label>
  );
}

/* ---------------- Hover-lift wrapper ---------------- */
export function Lift({ as: Tag = 'div', y = -4, children, ...rest }) {
  const ref = useLift(y);
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------- Misc ---------------- */
export function PageHeader({ eyebrow, title, lead, actions }) {
  useEffect(() => {
    document.title = `${title} · UI/UX Academy`;
  }, [title]);
  return (
    <header className="page-header">
      <div className="page-header-row">
        <div className="stack-sm grow">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
        </div>
        {actions && <div className="row">{actions}</div>}
      </div>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="empty">
      {Icon && <Icon size={32} aria-hidden="true" />}
      <h3>{title}</h3>
      {children && <p style={{ maxWidth: '52ch' }}>{children}</p>}
      {action}
    </div>
  );
}

export function Notice({ icon: Icon, tone = '', children }) {
  return (
    <div className={`notice ${tone}`.trim()} role={tone === 'warn' ? 'note' : undefined}>
      {Icon && <Icon size={18} aria-hidden="true" />}
      <div>{children}</div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    complete: ['success', 'Complete'],
    'in-progress': ['accent', 'In progress'],
    'not-started': ['', 'Not started'],
  };
  const [tone, label] = map[status] || ['', status];
  return <span className={`badge ${tone}`.trim()}>{label}</span>;
}

/** Controlled text input that keeps local state, so typing is never blocked by async saves. */
export function useDebounced(value, ms = 250) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
