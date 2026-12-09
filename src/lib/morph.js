// Event cards grow into their pop-up, and the pop-up shrinks back into the card on close.
// Uses the browser's View Transitions; browsers without it (or reduced motion) just open instantly.
import { flushSync } from 'react-dom';
import { REDUCED } from './motion.js';

const NAME = 'ev-morph';
let opener = null;
const supported = () => typeof document !== 'undefined' && !!document.startViewTransition && !REDUCED;

export function morphOpen(el, update) {
  if (!supported() || !el) { update(); return; }
  opener = el;
  el.style.viewTransitionName = NAME;
  document.startViewTransition(() => { el.style.viewTransitionName = ''; flushSync(update); });
}

export function morphClose(update) {
  const el = opener; opener = null;
  if (!supported() || !el || !el.isConnected) { update(); return; }
  const t = document.startViewTransition(() => { flushSync(update); el.style.viewTransitionName = NAME; });
  t.finished.finally(() => { el.style.viewTransitionName = ''; });
}

// The pop-up's name, so the browser knows the card and pop-up are the same thing.
export const MORPH_NAME = NAME;
