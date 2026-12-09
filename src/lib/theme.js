// Light and dark theme. Light is always the default (Samantha, Nov 26); the nav toggle switches it
// and is remembered on this device. index.html applies the theme before the page draws, so there is
// no flash of the wrong colours.
import React from 'react';
import { flushSync } from 'react-dom';

const KEY = 'gbda-theme';
const current = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0D0C11' : '#FFFFFF';
}

export function useTheme() {
  const [theme, setTheme] = React.useState(current);
  // `from` is the button that was clicked: the new theme spreads out from it in a circle.
  const toggle = (from) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const swap = () => { apply(next); flushSync(() => setTheme(next)); };
    try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: still switches for this visit */ }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced || !from) { swap(); return; }
    const r = from.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const html = document.documentElement;
    html.classList.add('theme-vt');
    const t = document.startViewTransition(swap);
    t.finished.finally(() => html.classList.remove('theme-vt'));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  };
  return [theme, toggle];
}
