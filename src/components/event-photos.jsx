import React from 'react';
import { DATA } from '../data.js';
import { Reveal } from './core.jsx';
import { SplitHeading } from './scene.jsx';
import './event-photos.css';

// Events page photo wall. Photos are listed in DATA.eventPhotos (data.js).
// Click a photo to see it large. Arrow keys move between photos, Escape closes.
function Viewer({ list, idx, setIdx }) {
  const p = list[idx];
  const go = (n) => setIdx((idx + n + list.length) % list.length);
  React.useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setIdx(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [idx]);
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };
  return (
    <div className="ep-view" role="dialog" aria-modal="true" aria-label={p.event || 'Event photo'} onClick={() => setIdx(null)}>
      <button className="ep-arrow" style={{ left: 16 }} aria-label="Previous photo" onClick={stop(() => go(-1))}>←</button>
      <figure key={idx} onClick={(e) => e.stopPropagation()}>
        <image-slot src={p.photo || undefined} shape="rounded" radius="24" fit="contain" placeholder={p.alt || 'Event photo'} class="ep-view-img"></image-slot>
        <figcaption>{p.event}{p.term && <span> · {p.term}</span>}</figcaption>
      </figure>
      <button className="ep-arrow" style={{ right: 16 }} aria-label="Next photo" onClick={stop(() => go(1))}>→</button>
      <button className="ep-close" aria-label="Close" onClick={stop(() => setIdx(null))}>×</button>
    </div>
  );
}

// Masonry that keeps reading order: each photo goes into the currently shortest column, left to right,
// so the list order reads across rows while tall and wide photos still fit together.
function columnsOf(list, n) {
  const cols = Array.from({ length: n }, () => []), h = new Array(n).fill(0);
  list.forEach((p, i) => {
    const [w, hh] = String(p.ratio || '4/3').split('/').map(Number);
    let c = 0; for (let k = 1; k < n; k++) if (h[k] < h[c] - 0.05) c = k;
    cols[c].push({ p, i }); h[c] += hh / w + 0.12;
  });
  return cols;
}
const colCount = () => (innerWidth >= 900 ? 3 : innerWidth >= 560 ? 2 : 1);

function EventPhotos() {
  // Only photos that exist. The section stays hidden until the first one is added.
  const list = (DATA.eventPhotos || []).filter((p) => p.photo);
  const [idx, setIdx] = React.useState(null);
  const [cols, setCols] = React.useState(colCount);
  React.useEffect(() => { const f = () => setCols(colCount()); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  if (!list.length) return null;
  return (
    <section className="sect" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ marginBottom: 32 }}>
          <Reveal><p className="eyebrow">Moments from past events</p></Reveal>
          <SplitHeading as="h2" text="Event gallery" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
        </div>
        <div className="ep">
          {columnsOf(list, cols).map((col, c) => (
            <div key={c} className="ep-col">
              {col.map(({ p, i }) => (
                <button key={i} className="ep-tile" onClick={() => setIdx(i)} aria-label={`Open photo: ${p.alt || p.event || 'event photo'}`} data-hover="">
                  <image-slot src={p.photo || undefined} shape="rounded" radius="24" placeholder={p.alt || 'Event photo'} class="ep-img" style={{ aspectRatio: p.ratio || '4/3' }}></image-slot>
                  {(p.event || p.term) && <span className="ep-cap">{p.event}{p.term && <span> · {p.term}</span>}</span>}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {idx !== null && <Viewer list={list} idx={idx} setIdx={setIdx} />}
    </section>
  );
}

export { EventPhotos };
