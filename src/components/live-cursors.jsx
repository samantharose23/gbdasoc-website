import React from 'react';
import { connect, identity } from '../lib/presence.js';
import './live-cursors.css';

// Figma-style live cursors. Other visitors on the same page show up as named cursors,
// and their clicks ripple.
// Positions are shared as "pixels from the centre of the window" across, and page position down,
// so cursors line up on screens of different widths (the layout is centred).
const canHover = typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches;

function Arrow({ color }) {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
      <path d="M1.5 1.5 16 9.2l-6.6 1.7-3.1 6.6L1.5 1.5Z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function LiveCursors({ route }) {
  const me = React.useMemo(identity, []);
  const conn = React.useRef(null);
  const routeRef = React.useRef(route);
  const [others, setOthers] = React.useState([]);
  const [pings, setPings] = React.useState([]);

  React.useEffect(() => {
    let alive = true, raf = 0, cx = null, cy = null;
    const addPing = (p) => {
      if (p.route !== routeRef.current) return;
      const key = Math.random();
      setPings((l) => [...l, { ...p, key }]);
      setTimeout(() => setPings((l) => l.filter((x) => x.key !== key)), 1000);
    };
    connect({ ...me, route: routeRef.current, x: null, y: null }, { onOthers: (o) => alive && setOthers(o), onPing: addPing })
      .then((c) => { if (alive) conn.current = c; else c.leave(); });

    if (!canHover) return () => { alive = false; conn.current && conn.current.leave(); };
    const pos = () => ({ x: Math.round(cx - document.documentElement.clientWidth / 2), y: Math.round(cy + scrollY) });
    const send = () => { raf = 0; if (cx != null && conn.current) conn.current.update(pos()); };
    const queue = () => { if (!raf) raf = requestAnimationFrame(send); };
    const move = (e) => { cx = e.clientX; cy = e.clientY; queue(); };
    const out = (e) => { if (!e.relatedTarget) { cx = null; conn.current && conn.current.update({ x: null, y: null }); } };
    const click = (e) => { if (conn.current) conn.current.ping({ route: routeRef.current, color: me.color, ...pos(), x: Math.round(e.clientX - document.documentElement.clientWidth / 2), y: Math.round(e.clientY + scrollY) }); };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', queue, { passive: true });
    document.addEventListener('mouseout', out);
    addEventListener('pointerdown', click);
    return () => {
      alive = false; cancelAnimationFrame(raf);
      removeEventListener('pointermove', move); removeEventListener('scroll', queue);
      document.removeEventListener('mouseout', out); removeEventListener('pointerdown', click);
      conn.current && conn.current.leave();
    };
  }, []);

  React.useEffect(() => {
    routeRef.current = route;
    conn.current && conn.current.update({ route, x: null, y: null });
  }, [route]);

  const half = typeof document !== 'undefined' ? document.documentElement.clientWidth / 2 : 0;
  const here = others.filter((o) => o.route === route && o.x != null);

  return (
    <>
      <div className="lc-layer" aria-hidden="true">
        {here.map((o) => (
          <div key={o.id} className="lc-cursor" style={{ transform: `translate3d(${half + o.x}px, ${o.y}px, 0)` }}>
            <Arrow color={o.color} />
            <span className="lc-name" style={{ background: o.color }}>{o.name}</span>
          </div>
        ))}
        {pings.map((p) => <span key={p.key} className="lc-ping" style={{ left: half + p.x, top: p.y, borderColor: p.color }} />)}
      </div>
    </>
  );
}
