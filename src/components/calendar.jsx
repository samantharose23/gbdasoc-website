import React from 'react';
import { DATA } from '../data.js';
import { LUMA_SUBSCRIBE } from '../lib/luma.js';
import { morphOpen } from '../lib/morph.js';

// Every event day looks the same (no colour by category).
const EV = { dot: '#FF4179', text: 'var(--pink-text)', bg: 'bg-sunset' };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const NOW = new Date();
const TODAY = `${NOW.getFullYear()}-${String(NOW.getMonth() + 1).padStart(2, '0')}-${String(NOW.getDate()).padStart(2, '0')}`;
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

function EventCalendar({ onOpen }) {
  const D = DATA;
  const byId = React.useMemo(() => Object.fromEntries(D.events.map((e) => [e.id, e])), []);
  const byDate = React.useMemo(() => {
    const m = {};
    D.calendar.forEach((c) => { (m[c.date] = m[c.date] || []).push({ ...byId[c.id], time: c.time, date: c.date }); });
    return m;
  }, []);
  // The day the panel shows for a month: today if something is on, otherwise the next event this month,
  // otherwise the month's first event, otherwise the 1st (or today) with a "No events" note.
  const pickFor = (yy, mm) => {
    const key = `${yy}-${String(mm + 1).padStart(2, '0')}`;
    const evDays = Object.keys(byDate).filter((d) => d.startsWith(key)).sort();
    const isNow = TODAY.startsWith(key);
    if (isNow && byDate[TODAY]) return TODAY;
    return (isNow && evDays.find((d) => d > TODAY)) || evDays[0] || (isNow ? TODAY : iso(yy, mm, 1));
  };
  const [ym, setYm] = React.useState([NOW.getFullYear(), NOW.getMonth()]);
  const [sel, setSel] = React.useState(() => pickFor(NOW.getFullYear(), NOW.getMonth()));
  const [dir, setDir] = React.useState(0);
  const gridRef = React.useRef(null);
  const panelRef = React.useRef(null);
  const [y, m] = ym;
  // The day cells pop in with a CSS animation (.cal-day in styles.css). It used to be GSAP, which could
  // leave some cells stuck at half size when a hover changed the same transform mid-animation.
  React.useLayoutEffect(() => {
    const g = window.gsap; if (!g || !panelRef.current) return;
    const t = g.from(panelRef.current.children, { y: 24, opacity: 0, duration: 0.6, ease: 'expo.out', stagger: 0.07 });
    return () => t.revert();
  }, [sel]);
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  // Changing month moves the panel too, so it never shows a day from another month
  const shift = (n) => { setDir(n); setYm(([yy, mm]) => { const t = new Date(yy, mm + n, 1); setSel(pickFor(t.getFullYear(), t.getMonth())); return [t.getFullYear(), t.getMonth()]; }); };
  const monthEvents = Object.keys(byDate).filter((k) => k.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`)).sort();
  const selEvents = byDate[sel] || [];
  const selDate = new Date(sel + 'T12:00');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 20 }}>
      <div style={{ borderRadius: 32, padding: 'clamp(20px,3vw,36px)', background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--line), 0 30px 70px -50px rgba(17,17,17,.35)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
          <div key={`${y}-${m}`} style={{ animation: `${dir >= 0 ? 'calInR' : 'calInL'} .5s cubic-bezier(.2,.8,.2,1) both` }}>
            <div style={{ fontSize: 'clamp(30px,3.4vw,46px)', fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 1 }}>{MONTHS[m]}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{y} · {monthEvents.length ? `${monthEvents.length} event day${monthEvents.length > 1 ? 's' : ''}` : 'No events yet'}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button aria-label="Previous month" onClick={() => shift(-1)} className="chip" style={{ width: 46, height: 46, padding: 0, fontSize: 18 }}>←</button>
            <button onClick={() => { setDir(0); setYm([NOW.getFullYear(), NOW.getMonth()]); setSel(pickFor(NOW.getFullYear(), NOW.getMonth())); }} className="chip" style={{ height: 46 }}>Today</button>
            <button aria-label="Next month" onClick={() => shift(1)} className="chip" style={{ width: 46, height: 46, padding: 0, fontSize: 18 }}>→</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6 }}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="label" style={{ textAlign: 'center', padding: '6px 0' }}>{d}</div>)}
        </div>
        <div ref={gridRef} key={`g${y}-${m}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const k = iso(y, m, d);
            const evs = byDate[k] || [];
            const isSel = k === sel, isToday = k === TODAY, past = k < TODAY;
            const th = evs[0] ? EV : null;
            return (
              <button key={i} className="cal-day" onClick={() => setSel(k)} data-hover="" aria-label={`${MONTHS[m]} ${d}${evs.length ? ', ' + evs.map((e) => e.title).join(', ') : ''}`}
                style={{ position: 'relative', height: 'clamp(44px,5.4vw,64px)', border: 0, borderRadius: 16, fontSize: 'clamp(14px,1.3vw,17px)', letterSpacing: '-0.02em',
                  background: isSel ? 'var(--ink)' : evs.length ? `${th.dot}14` : 'transparent', color: isSel ? 'var(--on-ink)' : past && !evs.length ? 'var(--faint)' : 'var(--ink)',
                  boxShadow: isToday && !isSel ? 'inset 0 0 0 1.5px var(--ink)' : 'none',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
                  animationDelay: (dir < 0 ? cells.length - i : i) * 12 + 'ms' }}>
                {d}
                {evs.length > 0 && <span style={{ width: 6, height: 6, borderRadius: 6, background: isSel ? 'var(--on-ink)' : th.dot }} />}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 14, height: 14, borderRadius: 5, boxShadow: 'inset 0 0 0 1.5px var(--ink)' }} />Today</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div ref={panelRef} key={sel} className={selEvents[0] ? EV.bg : 'bg-clean'} style={{ borderRadius: 32, padding: 'clamp(22px,3vw,36px)', flex: 1, minHeight: 280, display: 'flex', flexDirection: 'column', gap: 14, animation: 'pageIn .5s cubic-bezier(.2,.8,.2,1) both' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
            <div>
              <div className="label" style={{ color: 'var(--ink-2)' }}>{selDate.toLocaleDateString('en-CA', { weekday: 'long' })}</div>
              <div style={{ fontSize: 'clamp(40px,4.6vw,64px)', fontWeight: 500, letterSpacing: '-0.055em', lineHeight: 0.95 }}>{MONTHS[selDate.getMonth()].slice(0, 3)} {selDate.getDate()}</div>
            </div>
            {sel === TODAY && <span className="pill fill">Today</span>}
          </div>
          {selEvents.length ? selEvents.map((ev, i) => (
            <button key={i} onClick={(e) => onOpen && morphOpen(e.currentTarget, () => onOpen(ev))} data-hover=""
              style={{ textAlign: 'left', border: 0, borderRadius: 22, padding: '18px 20px', background: 'var(--glass)', backdropFilter: 'blur(8px)', display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'center', color: 'var(--ink)', transition: 'transform .3s cubic-bezier(.2,.8,.2,1)' }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(4px)')} onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 13, color: EV.text }}>{ev.term} · {ev.time}</span>
                <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.045em', lineHeight: 1.05 }}>{ev.title}</span>
                <span style={{ fontSize: 14, color: 'var(--ink-2)' }}>📍 {ev.where}</span>
              </span>
              <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--ink)', color: 'var(--on-ink)', display: 'grid', placeItems: 'center' }}>→</span>
            </button>
          )) : <p style={{ margin: 0, fontSize: 16, color: 'var(--ink-2)' }}>{monthEvents.length ? 'No events on this day. Pick a day with a dot.' : 'No events this month yet.'}</p>}
        </div>
        <div style={{ borderRadius: 24, padding: '16px 20px', boxShadow: 'inset 0 0 0 1px var(--line)', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="label">Jump to</span>
          {[...new Set(D.calendar.map((c) => c.date.slice(0, 7)))].sort().slice(-8).map((k) => {
            const [yy, mm] = k.split('-').map(Number);
            const on = yy === y && mm - 1 === m;
            return <button key={k} className={`chip cal-jump ${on ? 'on' : ''}`} onClick={() => { setDir(mm - 1 >= m ? 1 : -1); setYm([yy, mm - 1]); const f = Object.keys(byDate).filter((d) => d.startsWith(k)).sort()[0]; f && setSel(f); }}>{MONTHS[mm - 1].slice(0, 3)} {yy}</button>;
          })}
        </div>
        <div className="bg-sky" style={{ borderRadius: 24, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 19, letterSpacing: '-0.03em' }}>Save the date</div>
            <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 2 }}>New events land in your calendar app as soon as we post them on Luma.</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a className="btn" href={LUMA_SUBSCRIBE}>Subscribe <span className="arr">↓</span></a>
            <a className="btn" href={D.luma.profile} target="_blank" rel="noreferrer">Follow on Luma <span className="arr">↗</span></a>
          </div>
        </div>
      </div>
      <style>{'@keyframes calInR{from{opacity:0;transform:translateX(24px)}}@keyframes calInL{from{opacity:0;transform:translateX(-24px)}}'}</style>
    </div>
  );
}

export { EventCalendar };
