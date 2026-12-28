import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, Flip, ScrollToPlugin, useGSAP);
gsap.defaults({ ease: 'power2.out', duration: 0.5 });

let pref = 'system';
export const setMotionPref = (p) => {
  pref = p;
};

/** True when animation should be skipped: explicit "reduce" setting, or the OS preference when set to "system". */
export const reducedMotion = () =>
  pref === 'reduce' || (pref === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

/** Smoothly scroll to an element or y-offset (instant when motion is reduced). */
export function smoothScrollTo(target, offset = 84) {
  if (reducedMotion()) {
    const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo(0, y);
    return;
  }
  gsap.to(window, { duration: 0.7, ease: 'power3.inOut', scrollTo: { y: target, offsetY: offset, autoKill: true } });
}

/** Fade + lift every [data-reveal] element inside `root` as it scrolls into view. Create inside useGSAP so it is cleaned up. */
export function revealOnScroll(root) {
  if (reducedMotion() || !root) return;
  const els = root.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  // opacity (not visibility) so hidden-until-scrolled content stays in the accessibility tree and focusable
  gsap.set(els, { opacity: 0, y: 16 });
  ScrollTrigger.batch(els, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, overwrite: true, clearProps: 'transform,opacity' }),
  });
}

/** Entrance stagger for a list of elements (cards, rows). */
export function staggerIn(targets, vars = {}) {
  if (reducedMotion()) return;
  gsap.from(targets, { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity,visibility', ...vars });
}

/** Small "pop" used for checklist feedback. */
export function pop(el) {
  if (!el || reducedMotion()) return;
  gsap.fromTo(el, { scale: 0.6 }, { scale: 1, duration: 0.35, ease: 'back.out(2.4)', clearProps: 'transform' });
}

/** Wrapper hook: scroll-triggered reveals inside the ref'd container. Re-runs when deps change. */
export function useReveal(deps = []) {
  const ref = useRef(null);
  useGSAP(() => revealOnScroll(ref.current), { scope: ref, dependencies: deps, revertOnUpdate: true });
  return ref;
}

/** Hover/focus lift using GSAP quickTo (disabled on touch devices and with reduced motion). */
export function useLift(y = -4) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion() || !canHover()) return undefined;
      const to = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power2.out' });
      const up = () => to(y);
      const down = () => to(0);
      el.addEventListener('mouseenter', up);
      el.addEventListener('mouseleave', down);
      el.addEventListener('focusin', up);
      el.addEventListener('focusout', down);
      return () => {
        el.removeEventListener('mouseenter', up);
        el.removeEventListener('mouseleave', down);
        el.removeEventListener('focusin', up);
        el.removeEventListener('focusout', down);
      };
    },
    { scope: ref }
  );
  return ref;
}

export { gsap, ScrollTrigger, Flip, useGSAP };
