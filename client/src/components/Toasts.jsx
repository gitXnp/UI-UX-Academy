import { useRef } from 'react';
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

function Toast({ t, onClose }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (!reducedMotion()) gsap.from(ref.current, { autoAlpha: 0, y: 18, duration: 0.35, clearProps: 'transform,opacity,visibility' });
  });
  const Icon = t.type === 'success' ? CircleCheck : t.type === 'error' ? TriangleAlert : Info;
  return (
    <div ref={ref} className={`toast ${t.type}`}>
      <Icon size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 1 }} />
      <span>{t.message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="toast-stack" role="status" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <Toast key={t.id} t={t} onClose={() => dismissToast(t.id)} />
      ))}
    </div>
  );
}
