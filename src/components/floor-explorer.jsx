import React from 'react';
import { createPortal } from 'react-dom';
import { SplitHeading } from './scene.jsx';
import { FLOORS, TOUR_360, pinOf } from './floor-data.js';
import { REDUCED } from '../lib/motion.js';
import './floor-explorer.css';

// The building as three stacked floor plates. Pick a floor and the others fly away
// and it tilts toward you. Pins open an info card for each room.
// Split rooms (`of`) take their colour from the group room that holds the pin.

const TXT = { sunset: 'var(--pink-text)', sky: 'var(--sky-text)', violet: 'var(--violet-text)' };

// Other parts of the page (the first-day route) open a room on the plan with this.
function showOnPlan(floor, room) {
  dispatchEvent(new CustomEvent('fx:goto', { detail: { floor, room } }));
}

// Phones get the 360° tour full screen instead of squeezed into the card.
const isPhone = () => matchMedia('(max-width: 600px)').matches;

// Every room with a `soc` note, as [floor index, room id, room name], for the "Where you'll find us" chips.
const SOC_SPOTS = FLOORS.flatMap((fl, i) => fl.rooms.filter((r) => r.info && r.info.soc).map((r) => [i, r.id, r.ours ? 'Our room' : r.info.name]));

function Plate({ f, i, floor, room, onFloor, onRoom }) {
  const focus = floor !== null;
  const mine = floor === i;
  const k = focus ? (i - floor) * 4 : i - 1;
  const fs = f.w / 52;
  const byId = Object.fromEntries(f.rooms.map((x) => [x.id, x]));
  return (
    <div className={`fx-plate t-${f.theme}`} data-gone={focus && !mine} aria-hidden={focus && !mine} style={{ '--k': k }}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="fx-svg" aria-hidden="true">
        <polygon points={f.outline} className="fx-outline" />
        {f.rooms.filter((r) => !r.hit).map((r) => {
          const g = r.of ? byId[r.of] : r;
          const cls = `fx-room${g.info || r.feat ? ' feat' : ''}${r.ours ? ' ours' : ''}${room === g.id ? ' sel' : ''}`;
          const [cx, cy] = pinOf(r);
          return (
            <g key={r.id}>
              {r.shape ? <polygon points={r.shape} className={cls} /> : <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" className={cls} />}
              {r.label && <text x={cx} y={r.info ? cy + fs * 1.9 : cy + fs * 0.35} fontSize={fs} textAnchor="middle" className="fx-label">{r.label}</text>}
            </g>
          );
        })}
      </svg>
      {!focus && (
        <button className="fx-hit" onClick={() => onFloor(i)} aria-label={`Explore floor ${f.n}`}>
          <span className="fx-tag">Floor {f.n}</span>
        </button>
      )}
      {mine && f.rooms.filter((r) => r.info).map((r) => {
        const [cx, cy] = pinOf(r);
        const at = { left: (cx / f.w) * 100 + '%', top: (cy / f.h) * 100 + '%' };
        return (
          <React.Fragment key={r.id}>
          {/* The pulse lies flat on the floor around the pin's base, so it never cuts through the plate. */}
          <span className={`fx-ripple${r.ours ? ' ours' : ''}${room === r.id ? ' on' : ''}`} style={at} aria-hidden="true" />
          <button className={`fx-pin${room === r.id ? ' on' : ''}${r.ours ? ' ours' : ''}${r.info.soc ? ' soc' : ''}`}
            style={at}
            aria-pressed={room === r.id} aria-label={r.info.name} onClick={() => onRoom(r.id)}>
            <span className="fx-flag">{r.ours ? 'Our room' : r.info.name}</span>
            <span className="fx-dot" />
          </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}

function Credit({ c }) {
  if (!c) return null;
  if (typeof c === 'string') return <figcaption className="fx-cap">{c}</figcaption>;
  return <figcaption className="fx-cap"><a href={c.href} target="_blank" rel="noreferrer">{c.text}</a></figcaption>;
}

function RoomCard({ f, r }) {
  const c = r.info;
  // The sharper regular photo first, the 360° still after it.
  const is360 = (q) => /\/360-/.test(q.src);
  const ph = [...(c.photos || [])].sort((a, b) => is360(a) - is360(b));
  const [n, setN] = React.useState(0);
  const p = ph[n];
  return (
    <div className="fx-card">
      {p ? (
        <figure className="fx-fig">
          <img src={p.src} alt={p.alt} className="fx-photo" key={p.src} loading="lazy" decoding="async" />
          {ph.length > 1 && (
            <div className="fx-thumbs">
              {ph.map((q, i) => (
                <button key={q.src} className={i === n ? 'on' : ''} aria-pressed={i === n} aria-label={`Photo ${i + 1} of ${ph.length}`} onClick={() => setN(i)}>
                  <img src={q.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
          <Credit c={p.credit} />
        </figure>
      ) : <div className={`fx-photo fx-nophoto bg-${f.theme}`}><span className={`display gt gt-${f.theme}`}>{c.name}</span></div>}
      <p className="fx-meta" style={{ color: TXT[f.theme] }}>Floor {f.n}{r.ours ? ' · Our room' : ''}</p>
      <h3 className="display fx-name">{c.name}</h3>
      {c.soc && <p className="fx-soc"><span className="fx-soc-tag">GBDA Soc</span>{c.soc}</p>}
    </div>
  );
}

function FloorExplorer() {
  const [floor, setFloor] = React.useState(null);
  const [room, setRoom] = React.useState(null);
  const [inView, setInView] = React.useState(false);
  const [walk, setWalk] = React.useState(false);
  const stage = React.useRef(null);
  const f = floor === null ? null : FLOORS[floor];
  const r = f && room ? f.rooms.find((x) => x.id === room) : null;

  const pickFloor = (i) => { setFloor(i); setRoom(null); };
  const pickRoom = (id) => setRoom((cur) => (cur === id ? null : id));
  // On phones the room card sits below the plan, so tapping a pin scrolls down to it.
  const panel = React.useRef(null);
  const pinRoom = (id) => {
    pickRoom(id);
    if (isPhone()) setTimeout(() => panel.current && panel.current.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' }), 80);
  };
  const goTo = (i, id) => { setFloor(i); setRoom(id); };

  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.3 });
    if (stage.current) io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const go = (e) => {
      setWalk(false); goTo(e.detail.floor, e.detail.room);
      const el = stage.current;
      if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 100, behavior: REDUCED ? 'auto' : 'smooth' });
    };
    addEventListener('fx:goto', go);
    return () => removeEventListener('fx:goto', go);
  }, []);

  // While the full-screen 360° is open on a phone, stop the page behind it from scrolling.
  const closeRef = React.useRef(null);
  React.useEffect(() => {
    if (!walk || !isPhone()) return;
    document.body.style.overflow = 'hidden';
    closeRef.current && closeRef.current.focus();
    return () => { document.body.style.overflow = ''; };
  }, [walk]);

  React.useEffect(() => {
    const k = (e) => { if (e.key !== 'Escape') return; if (walk) setWalk(false); else if (floor !== null) pickFloor(null); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [floor, walk]);

  // On phones this renders straight into <body>, since the stage's 3D perspective would trap a fixed overlay.
  const walkView = (
    <div className="fx-360-wrap" role="dialog" aria-label="360° walk-through">
      <iframe className="fx-360" src={TOUR_360} title="360° walk-through of the Stratford School" allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking" />
      <button ref={closeRef} className="fx-360-close" onClick={() => setWalk(false)}>Close 360°</button>
    </div>
  );

  return (
    <section className="sect" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div style={{ marginBottom: 24 }}>
          <p className="eyebrow">Explore the</p>
          <SplitHeading as="h2" text="Building in 3D" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
        </div>
        <div className="fx">
          <div ref={stage} className={`fx-stage bg-${f ? f.theme : 'violet'}`}>
            {!walk && (
              <div className="fx-scene" data-mode={f ? 'focus' : 'stack'} data-in={inView ? '1' : '0'}>
                {FLOORS.map((fl, i) => <Plate key={fl.n} f={fl} i={i} floor={floor} room={room} onFloor={pickFloor} onRoom={pinRoom} />)}
              </div>
            )}
            {walk && (isPhone() ? createPortal(walkView, document.body) : walkView)}
            {f && !walk && <button className="fx-back" onClick={() => pickFloor(null)}>← All floors</button>}
            <button className="fx-walk" aria-pressed={walk} onClick={() => setWalk((w) => !w)}>{walk ? '← Back to the 3D plan' : 'Walk it in 360°'}</button>
          </div>

          <aside ref={panel} className="fx-panel" aria-live="polite" style={{ scrollMarginTop: 90 }}>
            <div className="fx-tabs" role="group" aria-label="Choose a floor">
              <button className={`chip ${floor === null ? 'on' : ''}`} aria-pressed={floor === null} onClick={() => pickFloor(null)}>All floors</button>
              {FLOORS.map((fl, i) => <button key={fl.n} className={`chip ${floor === i ? 'on' : ''}`} aria-pressed={floor === i} onClick={() => pickFloor(i)}>Floor {fl.n}</button>)}
            </div>

            {!f && (
              <div className="fx-list">
                <p className="fx-text">Three floors, one building, opened in October 2012 and designed by ZAS Architects. Pick a floor to look inside, then tap a glowing dot to see the room.</p>
                {FLOORS.map((fl, i) => (
                  <button key={fl.n} className="fx-row" onClick={() => pickFloor(i)}>
                    <span className={`display gt gt-${fl.theme} fx-num`}>{fl.n}</span>
                    <span><strong>{fl.title}</strong><br /><span className="fx-sub">{fl.summary}</span></span>
                  </button>
                ))}
              </div>
            )}

            {!f && (
              <div className="fx-find">
                <p className="fx-meta" style={{ color: 'var(--violet-text)' }}>Where you'll find us</p>
                <div className="fx-rooms">
                  {SOC_SPOTS.map(([i, id, label]) => <button key={id} className="chip fx-chip-soc" onClick={() => goTo(i, id)}>{label}</button>)}
                </div>
              </div>
            )}

            {f && !r && (
              <div className="fx-list">
                <p className="fx-meta" style={{ color: TXT[f.theme] }}>Floor {f.n}</p>
                <h3 className="display fx-name">{f.title}</h3>
                <p className="fx-text">{f.summary}{f.note ? ' ' + f.note : ''}</p>
                <div className="fx-rooms">
                  {f.rooms.filter((x) => x.info).map((x) => <button key={x.id} className="chip" onClick={() => pickRoom(x.id)}>{x.info.name}</button>)}
                </div>
              </div>
            )}

            {r && <RoomCard key={r.id} f={f} r={r} />}
          </aside>
        </div>
        <p className="fx-credit">Floor plans adapted from the school's maps, not to scale. Photos and 360° tour: University of Waterloo Stratford School. Exterior photo: Chris Woodrich, CC BY-SA 4.0.</p>
      </div>
    </section>
  );
}

export { FloorExplorer, showOnPlan };
