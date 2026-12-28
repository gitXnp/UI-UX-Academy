import { useId, useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

/** tabs: [{ id, label, count? }]. Render the active panel as children. */
export default function Tabs({ tabs, value, onChange, label = 'Sections', children }) {
  const uid = useId();
  const panelRef = useRef(null);
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (reducedMotion() || !panelRef.current) return;
      gsap.fromTo(panelRef.current, { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.3, clearProps: 'transform,opacity,visibility' });
    },
    { dependencies: [value] }
  );

  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === value);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    onChange(tabs[n].id);
    document.getElementById(`${uid}-tab-${tabs[n].id}`)?.focus();
  };

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`${uid}-tab-${t.id}`}
            role="tab"
            type="button"
            className="tab"
            aria-selected={value === t.id}
            aria-controls={`${uid}-panel`}
            tabIndex={value === t.id ? 0 : -1}
            onClick={() => onChange(t.id)}
          >
            {t.label}
            {t.count !== undefined && <span className="count">{t.count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${value}`} ref={panelRef}>
        {children}
      </div>
    </div>
  );
}
