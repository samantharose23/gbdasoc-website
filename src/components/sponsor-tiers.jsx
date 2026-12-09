import React from 'react';
import { DATA } from '../data.js';
import { Reveal } from './core.jsx';
import { SplitHeading } from './scene.jsx';
import './sponsor-tiers.css';

// Three sponsorship tiers side by side, each listing every perk so they are easy to compare.

function Tier({ t, k }) {
  const { perks, form } = DATA.sponsorship;
  return (
    <div className={`st-card bg-${t.theme}`}>
      <p className="st-name">{t.name}</p>
      <p className={`display gt gt-${t.theme} st-price`}>{t.price}<span className="st-plus">+</span></p>
      <ul className="st-perks">
        {perks.map(([label, ...on]) => (
          <li key={label} className={on[k] ? 'on' : 'off'}>
            <span className="st-mark" aria-hidden="true">{on[k] ? '✓' : '–'}</span>
            <span>{label}</span>
            {!on[k] && <span className="sr-only"> (not included)</span>}
          </li>
        ))}
      </ul>
      <a className="btn st-go" href={form} target="_blank" rel="noreferrer">Choose {t.name} <span className="arr">↗</span></a>
    </div>
  );
}

function SponsorTiers() {
  const { tiers } = DATA.sponsorship;
  return (
    <section className="sect" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ marginBottom: 28 }}>
          <Reveal><p className="eyebrow">Sponsorship</p></Reveal>
          <SplitHeading as="h2" text="Pick a tier" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
        </div>
        <div className="st-grid">
          {tiers.map((t, k) => <Reveal key={t.name} delay={k * 100}><Tier t={t} k={k} /></Reveal>)}
        </div>
        <p className="st-note">Prices are in CAD and open to conversation. Food and drink sponsors are welcome too, and we match in-kind support to a tier. Want something different? Choose Custom on the form.</p>
      </div>
    </section>
  );
}

export { SponsorTiers };
