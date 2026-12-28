import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function Modal({ open, onClose, title, children, footer, size = '' }) {
  const [mounted, setMounted] = useState(open);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);
  const titleId = useId();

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
      if (!mounted) return;
      const overlay = overlayRef.current;
      const panel = panelRef.current;
      if (!overlay || !panel) return;
      if (open) {
        lastFocus.current = document.activeElement;
        if (reducedMotion()) gsap.set([overlay, panel], { autoAlpha: 1 });
        else {
          gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
          gsap.fromTo(panel, { autoAlpha: 0, y: 16, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: 'power3.out', clearProps: 'transform' });
        }
        const target = panel.querySelector('[data-autofocus]') || panel.querySelector(FOCUSABLE);
        (target || panel).focus();
      } else {
        const done = () => {
          setMounted(false);
          lastFocus.current?.focus?.();
        };
        if (reducedMotion()) done();
        else gsap.timeline({ onComplete: done }).to(panel, { autoAlpha: 0, y: 10, duration: 0.2, ease: 'power2.in' }, 0).to(overlay, { autoAlpha: 0, duration: 0.2 }, 0);
      }
    },
    { dependencies: [open, mounted] }
  );

  if (!mounted) return null;

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
    if (!nodes.length) {
      e.preventDefault();
      return;
    }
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

  return createPortal(
    <div className="modal-overlay" ref={overlayRef} onMouseDown={(e) => e.target === overlayRef.current && onClose()} onKeyDown={onKeyDown}>
      <div className={`modal ${size}`.trim()} role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panelRef} tabIndex={-1}>
        <div className="modal-head">
          <h2 id={titleId} style={{ fontSize: '1.15rem' }}>
            {title}
          </h2>
          <button type="button" className="btn ghost icon sm" onClick={onClose} aria-label="Close dialog">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

/** Confirmation dialog. Pass `phrase` to require typing a word (for destructive actions). */
export function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', danger, phrase, onConfirm, onCancel }) {
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!open) setTyped('');
  }, [open]);
  const ok = !phrase || typed === phrase;
  const go = async () => {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      footer={
        <>
          <button type="button" className="btn" onClick={onCancel} data-autofocus>
            Cancel
          </button>
          <button type="button" className={`btn ${danger ? 'danger' : 'primary'}`} disabled={!ok || busy} onClick={go}>
            {busy ? 'Working…' : confirmLabel}
          </button>
        </>
      }
    >
      <div className="stack">
        <p className="muted">{message}</p>
        {phrase && (
          <div className="field">
            <label htmlFor="confirm-phrase">
              Type <strong>{phrase}</strong> to confirm
            </label>
            <input id="confirm-phrase" className="input" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
          </div>
        )}
      </div>
    </Modal>
  );
}
