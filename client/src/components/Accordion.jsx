import { useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

function Item({ title, badge, open, onToggle, children }) {
  const panel = useRef(null);
  const first = useRef(true);
  const [initiallyHidden] = useState(!open);
  const id = useId();

  // The panel's `hidden` attribute is driven imperatively so the close animation can finish first.
  useGSAP(
    () => {
      const el = panel.current;
      if (first.current) {
        first.current = false;
        return;
      }
      if (open) {
        el.hidden = false;
        if (!reducedMotion()) gsap.fromTo(el, { height: 0 }, { height: 'auto', duration: 0.35, ease: 'power2.out', clearProps: 'height' });
      } else if (reducedMotion()) {
        el.hidden = true;
      } else {
        gsap.to(el, {
          height: 0,
          duration: 0.28,
          ease: 'power2.inOut',
          onComplete: () => {
            el.hidden = true;
            gsap.set(el, { clearProps: 'height' });
          },
        });
      }
    },
    { dependencies: [open] }
  );

  return (
    <div className={`acc-item${open ? ' open' : ''}`}>
      <h3 style={{ fontSize: 'inherit' }}>
        <button type="button" className="acc-head" aria-expanded={open} aria-controls={`${id}-panel`} id={`${id}-head`} onClick={onToggle}>
          <span className="row" style={{ gap: 10 }}>
            {title}
            {badge}
          </span>
          <ChevronDown size={18} className="chev" aria-hidden="true" />
        </button>
      </h3>
      <div className="acc-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-head`} ref={panel} hidden={initiallyHidden}>
        <div className="acc-body">{children}</div>
      </div>
    </div>
  );
}

/** items: [{ id, title, badge?, content }] */
export default function Accordion({ items, multiple = false, defaultOpen = [] }) {
  const [openIds, setOpenIds] = useState(new Set(defaultOpen));
  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return (
    <div className="accordion">
      {items.map((it) => (
        <Item key={it.id} title={it.title} badge={it.badge} open={openIds.has(it.id)} onToggle={() => toggle(it.id)}>
          {it.content}
        </Item>
      ))}
    </div>
  );
}
