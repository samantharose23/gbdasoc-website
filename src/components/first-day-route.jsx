import React from 'react';
import { SplitHeading } from './scene.jsx';
import { FLOORS } from './floor-data.js';
import { showOnPlan } from './floor-explorer.jsx';
import './tour.css';

// Five stops for a first day, in walking order. Names and photos come from floor-data.js,
// so each card matches the room it opens on the 3D plan.
const ROUTE = [
  { floor: 0, room: 'entrance', tip: 'Come in off St Patrick Street. The elevator serves all three floors.' },
  { floor: 0, room: 'atrium', tip: 'Everyone passes through here. Grab a locker lock at the front desk on your way.' },
  { floor: 0, room: 'media', tip: 'Room 1013. Borrow a camera for your first project, included with your tuition.' },
  // Not one room but the creative rooms together. Opens the whole second floor on the plan.
  { floor: 1, name: 'Studio rooms', tip: 'The Audio Lab, Photo Studio and VR lab are yours to book for projects.',
    photos: [
      { src: '/images/tour/audio-lab.jpg', alt: 'A student at the Audio Lab mixing desk while another records guitar in the booth' },
      { src: '/images/tour/photo-studio.jpg', alt: 'Studio lights facing a turntable in front of a black backdrop in the Photo Studio' },
    ] },
  { floor: 2, room: 'terrace', tip: 'Take your lunch outside when it is warm.' },
];
const THEME = ['sunset', 'sky', 'violet'];

function Stop({ s, n }) {
  const f = FLOORS[s.floor];
  const r = s.room && f.rooms.find((x) => x.id === s.room);
  const photos = s.photos || [r.info.photos[0]];
  const name = s.name || (r.ours ? 'Our room' : r.info.name);
  return (
    <li className="fr-stop">
      {photos.length > 1
        ? <div className="fr-photo fr-split">{photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}</div>
        : <img className="fr-photo" src={photos[0].src} alt={photos[0].alt} loading="lazy" />}
      <div className="fr-head">
        <span className={`display gt gt-${THEME[s.floor]} fr-num`}>{n}</span>
      </div>
      <h3 className="display fr-name">{name}</h3>
      <p className="fr-tip">{s.tip}</p>
      <span className="pill fr-floor" style={{ fontSize: 12 }}>Floor {f.n}</span>
      <button className="fr-go" aria-label={`Show ${name} on the plan`} onClick={() => showOnPlan(s.floor, s.room)}>Show me <span aria-hidden="true">↑</span></button>
    </li>
  );
}

function FirstDayRoute() {
  return (
    <section className="sect" style={{ paddingTop: 20, paddingBottom: 'clamp(40px,6vw,80px)' }}>
      <div className="wrap">
        <div style={{ marginBottom: 24 }}>
          <p className="eyebrow">Your first day in</p>
          <SplitHeading as="h2" text="Five stops" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
        </div>
        <ol className="fr">
          {ROUTE.map((s, i) => <Stop key={s.room || s.name} s={s} n={i + 1} />)}
        </ol>
      </div>
    </section>
  );
}

export { FirstDayRoute };
