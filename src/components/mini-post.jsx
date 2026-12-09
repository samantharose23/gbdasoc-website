import React from 'react';
import { SignOff } from './core.jsx';

// A small Instagram-style event poster, drawn from an event's theme, title and blurb.
export function MiniPost({ ev }) {
  const clean = ev.theme === 'clean';
  const long = ev.title.length > 12;
  return (
    <div style={{ containerType: 'inline-size', width: '100%' }}><div className={`bg-${ev.theme}`} style={{ width: '100%', aspectRatio: '4/5', borderRadius: '9.5cqw', padding: '14% 10% 8%', display: 'flex', flexDirection: 'column', alignItems: clean ? 'flex-start' : 'center', textAlign: clean ? 'left' : 'center', gap: '2.9cqw', boxShadow: '0 30px 60px -28px rgba(17,17,17,.45), 0 0 0 1px rgba(255,255,255,.6) inset' }}>
      {ev.tag && <span className="pill fill" style={{ fontSize: '4.76cqw', padding: '1.4cqw 3.8cqw' }}>{ev.tag}</span>}
      {ev.eyebrow && <span style={{ fontSize: '5.71cqw' }}>{ev.eyebrow}</span>}
      <span className={`display gt gt-${ev.theme === 'clean' ? 'sunset' : ev.theme}`} style={{ fontSize: long ? '11.43cqw' : '16.19cqw', ...(clean ? { color: 'var(--ink)', WebkitTextFillColor: 'var(--ink)' } : {}) }}>{ev.title}</span>
      <span style={{ fontSize: '4.52cqw', lineHeight: 1.3, color: 'var(--ink-2)', maxWidth: '92%' }}>{ev.blurb}</span>
      <span style={{ flex: 1 }} />
      <span style={{ alignSelf: 'center' }}><SignOff style={{ fontSize: '4.29cqw' }} /></span>
    </div></div>
  );
}
