import React from 'react';
import { DATA } from '../data.js';
import { GlowField } from './core.jsx';
import { SplitHeading } from './scene.jsx';
import './highlights.css';

// The society's flagship event, MOSAIC. Used on the Sponsors page.

function Mosaic({ cta }) {
  const m = DATA.mosaic;
  return (
    <section className="sect" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="hl-mosaic">
          <div className="hl-glow"><GlowField palette="violet" follow={false} /></div>
          <div className="hl-mosaic-copy">
            <span className="pill fill" style={{ background: '#fff', color: '#111', borderColor: '#fff' }}>Our flagship event</span>
            <SplitHeading as="h2" text={m.name} className="display hl-mosaic-title" />
            <p className="hl-kind">{m.kind}</p>
            <p className="lead" style={{ color: '#E6E6EC' }}>{m.blurb}</p>
            <ul className="hl-facts">{m.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            {cta}
          </div>
        </div>
      </div>
    </section>
  );
}

export { Mosaic };
