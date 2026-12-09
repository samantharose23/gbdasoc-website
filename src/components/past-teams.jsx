import React from 'react';
import { DATA } from '../data.js';
import { Reveal } from './core.jsx';
import { SplitHeading } from './scene.jsx';
import './past-teams.css';

// About page timeline of past teams, newest first. Content lives in DATA.pastTeams (data.js).
// One stop per term (Fall, Winter, Spring). Each shows one photo (team or event) and, if added, the team's names.
const THEME = ['sunset', 'sky', 'violet'];

function Year({ t, i }) {
  const theme = THEME[i % THEME.length];
  return (
    <li className="tl-item">
      <div className="tl-mark">
        <span className={`tl-dot tl-dot-${theme}`} aria-hidden="true" />
        <span className={`display gt gt-${theme} tl-year`}>{t.term}</span>
      </div>
      <div className="tl-card">
        <image-slot id={`past-${t.term}`} src={t.photo || undefined} shape="rounded" radius="18" placeholder={t.alt || `${t.term} team or event photo`} class="tl-photo"></image-slot>
        {t.caption && <p className="tl-caption">{t.caption}</p>}
        {t.members && t.members.length > 0 && (
          <ul className="tl-members">
            {t.members.map((m) => <li key={m.role + m.name}><span>{m.role}</span>{m.name}</li>)}
          </ul>
        )}
      </div>
    </li>
  );
}

function PastTeams() {
  // Only terms with a photo show. Add a photo in data.js and that term appears. Hidden if none have one.
  const list = (DATA.pastTeams || []).filter((t) => t.photo);
  if (!list.length) return null;
  return (
    <section className="sect" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
          <div>
            <Reveal><p className="eyebrow">The teams before us</p></Reveal>
            <SplitHeading as="h2" text="Past teams" className="display gt gt-violet" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
          </div>
          <Reveal><p style={{ fontSize: 15, color: 'var(--muted)', margin: 0 }}>Scroll sideways to go back in time</p></Reveal>
        </div>
        <ol className="tl">
          {list.map((t, i) => <Year key={t.term} t={t} i={i} />)}
        </ol>
      </div>
    </section>
  );
}

export { PastTeams };
