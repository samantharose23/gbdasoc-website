import React from 'react';
import { DATA } from '../data.js';
import { Reveal, SignOff, PageHero } from '../components/core.jsx';
import { SplitHeading } from '../components/scene.jsx';
import { EventModal } from '../components/events.jsx';
import { EventCalendar } from '../components/calendar.jsx';
import { PastTeams } from '../components/past-teams.jsx';
import { EventPhotos } from '../components/event-photos.jsx';

function TeamCard({ m, i, idp = 'team' }) {
  const [flip, setFlip] = React.useState(false);
  const g = { sunset: 'gt-sunset', sky: 'gt-sky', violet: 'gt-violet' }[m.theme];
  const ring = { sunset: '#FFC2D6', sky: '#C1EAFE', violet: '#D9D2FF' }[m.theme];
  return (
    <div onMouseEnter={() => setFlip(true)} onMouseLeave={() => setFlip(false)} onClick={() => setFlip(!flip)} data-hover="" style={{ perspective: 1200, height: 460 }}>
      {/* Each face turns on its own, so the face showing is never inside a rotated parent and stays clickable. */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div className={`bg-${m.theme}`} style={{ position: 'absolute', inset: 0, borderRadius: 28, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: flip ? 'rotateY(180deg)' : 'none', opacity: flip ? 0 : 1, pointerEvents: flip ? 'none' : 'auto', transition: 'transform .8s cubic-bezier(.2,.8,.2,1), opacity 0s linear .2s', padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', textAlign: 'center' }}>
          <span className="pill" style={{ alignSelf: 'flex-start', fontSize: 13, color: 'var(--ink)', background: 'var(--glass)', borderColor: 'transparent' }}>F26</span>
          <div style={{ width: 220, maxWidth: '78%', aspectRatio: '1', borderRadius: '50%', padding: 7, background: 'var(--surface)', boxShadow: `0 0 0 8px ${ring}` }}>
            <image-slot id={`${idp}-${i}`} src={m.photo} shape="circle" placeholder={m.name ? `${m.name}, ${m.role}` : 'Headshot'} style={{ width: '100%', height: '100%', display: 'block' }}></image-slot>
          </div>
          <div>
            <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: '-0.045em', lineHeight: 1.05 }}>{m.role}</div>
            <div style={{ fontSize: 17, color: 'var(--ink-2)', marginTop: 6, minHeight: 22 }}>{m.name ? m.name + (m.pronouns ? ' · ' + m.pronouns : '') : '\u00a0'}</div>
          </div>
        </div>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 28, background: 'var(--night)', color: '#fff', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: flip ? 'none' : 'rotateY(-180deg)', opacity: flip ? 1 : 0, pointerEvents: flip ? 'auto' : 'none', transition: 'transform .8s cubic-bezier(.2,.8,.2,1), opacity 0s linear .2s', padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <span className="pill fill" style={{ alignSelf: 'flex-start', background: '#fff', color: '#111', borderColor: '#fff', fontSize: 13 }}>F26 GBDA Society</span>
          <div>
            <div className={`display gt ${g}`} style={{ fontSize: 52 }}>{m.name || m.role}</div>
            <div style={{ fontSize: 15, marginTop: 10, color: '#E6E6EC' }}>{m.role}</div>
            {/* On the back so hovering (which flips the card) never hides it. Tabbing to it flips the card too. */}
            {m.linkedin && (
              <a className="btn" href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}
                onClick={(e) => e.stopPropagation()} onFocus={() => setFlip(true)} onBlur={() => setFlip(false)}
                style={{ marginTop: 18 }}>LinkedIn <span className="arr">↗</span></a>
            )}
          </div>
          <SignOff white style={{ fontSize: 12 }} />
        </div>
      </div>
    </div>
  );
}

// Coordinators: each role with its names underneath. On desktop, hovering a name shows a small headshot.
function CoordList({ roles }) {
  return (
    <div className="coord-grid">
      {roles.map((r, k) => (
        <Reveal key={r.role} delay={(k % 4) * 80} className="coord-role">
          <h3>{r.role}</h3>
          <ul>
            {r.people.map((p) => {
              const face = p.photo && <img className="coord-face" src={p.photo} alt="" loading="lazy" decoding="async" />;
              return (
                <li key={p.name}>
                  {p.linkedin
                    ? <a className="coord-name" href={p.linkedin} target="_blank" rel="noreferrer" data-hover="">{p.name}{face}</a>
                    : <span className="coord-name">{p.name}{face}</span>}
                </li>
              );
            })}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

// The society constitution. FOR NOW this is the October 2024 DRAFT (public/docs/). If a different version is
// the official one, put that PDF in public/docs/ and change this one line.
// Hidden for launch (Nov 26): nobody has confirmed which version is official. To bring it back, set this to
// '/docs/GBDA-Society-Constitution-DRAFT-2024-10.pdf' (or the confirmed file).
const CONSTITUTION_URL = '';

// The event proposal form, from the Resources list in data.js.
const PROPOSAL_FORM = (DATA.resources.find((r) => r.title.startsWith('Event proposal form')) || {}).href;

function About({ go }) {
  const D = DATA;
  // Only people with a name get a card. Empty roles stay hidden until someone fills them in data.js.
  const named = (list) => list.map((m, i) => ({ m, i })).filter((x) => x.m.name);
  const team = named(D.team);
  const coords = D.coordinators.filter((c) => c.people.length);
  const points = [['Based in Stratford', 'Our home is the Stratford School of Interaction Design and Business, 125 St Patrick St.'],
    ['Every term, a new team', 'Directors and coordinators are elected or hired each term, so there is always a way in.'],
    ['Open to every GBDA student', 'First-years to fourth-years. If you are in the program, you are part of the soc.'],
    ['Got an idea?', <>Pitch it. Fill in the <a href={PROPOSAL_FORM}>event proposal form (Word doc)</a>, also on our <a href="#/resources" onClick={(e) => { e.preventDefault(); go('resources'); }}>Resources page</a>, and email it to <a href={`mailto:${D.sponsorship.email}`}>{D.sponsorship.email}</a> as a PDF.</>],
    // Summary matches the constitution's articles: membership, executive roles, elections.
    CONSTITUTION_URL && ['Our constitution', <>The rules the society runs by: who can join, what each director does and how elections work. <a href={CONSTITUTION_URL} target="_blank" rel="noreferrer">Read the constitution</a> <span style={{ color: 'var(--muted)' }}>(PDF, October 2024 draft)</span></>]].filter(Boolean);
  return (
    <div className="page-enter">
      <PageHero eyebrow="We are" title="GBDA Society" grad="sunset" palette="sunset" lead={D.about.who} />
      <section className="sect" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal><p className="eyebrow">Our mission</p></Reveal>
          {/* A2: looser lines than other headings, the all-caps "GBDA" made it feel cramped. */}
          <SplitHeading as="h2" text={D.about.mission} className="display gt gt-sunset" style={{ fontSize: 'clamp(40px,5.6vw,88px)', lineHeight: 1.18, maxWidth: 1100, marginTop: 12 }} />
        </div>
      </section>
      <section className="sect" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))', gap: 'clamp(40px,6vw,90px)', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 820 }}>
            <SplitHeading as="h2" text="Built by students, for students." className="display" style={{ fontSize: 'clamp(40px,4.6vw,68px)' }} />
            {points.map(([h, p], i) => (
              <Reveal key={h} delay={i * 90} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 16, paddingTop: 20, borderTop: '1px solid var(--line)' }}>
                <span className="gt gt-sunset" style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 1 }}>0{i + 1}</span>
                <div><div style={{ fontSize: 22, letterSpacing: '-0.03em', marginBottom: 6 }}>{h}</div><div style={{ fontSize: 16, lineHeight: 1.5, color: 'var(--ink-2)' }}>{p}</div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
            <div>
              <Reveal><p className="eyebrow">Meet your</p></Reveal>
              <SplitHeading as="h2" text="F26 Directors" className="display gt gt-violet" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
            </div>
            <Reveal><p style={{ fontSize: 15, color: 'var(--muted)', margin: 0 }}>Hover or tap a card to flip it</p></Reveal>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,320px),1fr))', gap: 20 }}>
            {team.map(({ m, i }, k) => <Reveal key={i} delay={(k % 4) * 80}><TeamCard m={m} i={i} /></Reveal>)}
          </div>
        </div>
      </section>
      <PastTeams />
      {coords.length > 0 && <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
            <div>
              <Reveal><p className="eyebrow">And your</p></Reveal>
              <SplitHeading as="h2" text="F26 Coordinators" className="display gt gt-violet" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
            </div>
          </div>
          <CoordList roles={coords} />
        </div>
      </section>}
    </div>
  );
}

function Events() {
  const D = DATA;
  const [open, setOpen] = React.useState(null);
  return (
    <div className="page-enter">
      <PageHero eyebrow="You're invited to" title="Events" grad="sky" palette="sky" lead="Everything GBDA Society runs, in one place." />
      <section className="sect" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div style={{ marginBottom: 28 }}>
            <p className="eyebrow">Never miss an event</p>
            <SplitHeading as="h2" text="Calendar" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
          </div>
          <EventCalendar onOpen={setOpen} />
        </div>
      </section>
      <EventPhotos />
      <EventModal ev={open} onClose={() => setOpen(null)} />
    </div>
  );
}

export { About, Events, TeamCard };
