import React from 'react';
import { REDUCED } from '../lib/motion.js';
import { DATA } from '../data.js';
import { Reveal, Magnetic, GlowField, SignOff, Marquee, TiltCard, A } from './core.jsx';
import { SplitHeading } from './scene.jsx';
import { EventCalendar } from './calendar.jsx';
import { upcomingDates, downloadCalendarFile } from '../lib/calendar-file.js';
import { isUpcoming } from '../lib/event-dates.js';
import { morphOpen, morphClose, MORPH_NAME } from '../lib/morph.js';

const GRAD = { sunset: 'gt-sunset', sky: 'gt-sky', violet: 'gt-violet', clean: '' };

function EventCard({ ev, onOpen, compact }) {
  const clean = ev.theme === 'clean';
  const long = ev.title.length > 14;
  return (
    <TiltCard className={`ecard bg-${ev.theme}`} onClick={(e) => onOpen && morphOpen(e && e.currentTarget, () => onOpen(ev))} style={{ minHeight: compact ? 400 : 460, alignItems: clean ? 'flex-start' : 'center', textAlign: clean ? 'left' : 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <span className={`pill ${ev.theme === 'sky' ? 'sky' : ev.theme === 'violet' ? 'violet' : ''}`} style={{ fontSize: 13 }}>{ev.term}{isUpcoming(ev) ? '' : ' · Past'}</span>
        <span style={{ fontSize: 22 }}>↗</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: clean ? 'flex-start' : 'center' }}>
        {ev.tag && <span className="pill fill" style={{ fontSize: 14 }}>{ev.tag}</span>}
        {ev.eyebrow && <p style={{ margin: 0, fontSize: 19 }}>{ev.eyebrow}</p>}
        <h3 className={`display gt ${GRAD[ev.theme] || ''}`} style={{ fontSize: long ? 'clamp(36px,3.4vw,50px)' : 'clamp(46px,4.6vw,68px)', color: clean ? 'var(--ink)' : undefined, WebkitTextFillColor: clean ? 'var(--ink)' : undefined }}>{ev.title}</h3>
        <p style={{ margin: '6px 0 0', fontSize: 15, lineHeight: 1.35, maxWidth: 320, color: 'var(--ink-2)' }}>{ev.blurb}</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: clean ? 'flex-start' : 'center', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', textAlign: 'left', gap: 16 }}>
          <div><div className="label" style={{ color: 'var(--ink-2)' }}>When</div><div style={{ fontSize: 14, whiteSpace: 'pre-line', lineHeight: 1.3 }}>{ev.when}</div></div>
          <div style={{ textAlign: 'right' }}><div className="label" style={{ color: 'var(--ink-2)' }}>Where</div><div style={{ fontSize: 14, lineHeight: 1.3 }}>{ev.where}</div></div>
        </div>
        {ev.rsvp && isUpcoming(ev) ? <span className="pill fill" style={{ fontSize: 13 }}>RSVP on Luma</span> : !ev.host && <SignOff style={{ fontSize: 13 }} />}
      </div>
    </TiltCard>
  );
}

function EventModal({ ev, onClose: closeNow }) {
  const [saved, setSaved] = React.useState(false);
  const onClose = () => morphClose(closeNow);
  React.useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  if (!ev) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(17,17,17,.35)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', padding: 20, animation: 'pageIn .35s both' }}>
      <div onClick={(e) => e.stopPropagation()} className={`bg-${ev.theme}`} style={{ viewTransitionName: MORPH_NAME, width: 'min(760px,100%)', maxHeight: '90vh', overflow: 'auto', borderRadius: 32, padding: 'clamp(28px,5vw,56px)', position: 'relative', display: 'flex', flexDirection: 'column', gap: 18, boxShadow: '0 50px 120px -40px rgba(17,17,17,.5)' }}>
        <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: 18, right: 18, width: 44, height: 44, borderRadius: '50%', border: 0, background: 'var(--ink)', color: 'var(--on-ink)', fontSize: 20 }}>×</button>
        <span className="pill fill" style={{ alignSelf: 'flex-start' }}>{ev.host || `${ev.term} GBDA Society`}</span>
        {ev.eyebrow && <p className="eyebrow">{ev.eyebrow}</p>}
        <h2 className={`display gt ${GRAD[ev.theme] || ''}`} style={{ fontSize: 'clamp(48px,8vw,96px)', color: ev.theme === 'clean' ? 'var(--ink)' : undefined, WebkitTextFillColor: ev.theme === 'clean' ? 'var(--ink)' : undefined }}>{ev.title}</h2>
        <p className="lead" style={{ color: 'var(--ink)' }}>{ev.blurb}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, padding: '20px 0', borderBlock: '1px solid var(--hair)' }}>
          <div><div className="label" style={{ color: 'var(--ink-2)' }}>When</div><div style={{ fontSize: 19, whiteSpace: 'pre-line' }}>{ev.when}</div></div>
          <div><div className="label" style={{ color: 'var(--ink-2)' }}>Where</div><div style={{ fontSize: 19 }}>📍 {ev.where}</div></div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {ev.rsvp && isUpcoming(ev) && <a className="btn pink" href={ev.rsvp} target="_blank" rel="noreferrer">RSVP on Luma <span className="arr">↗</span></a>}
          {upcomingDates(ev.id).length > 0 && <button className={`btn ${ev.rsvp ? 'ghost' : 'pink'}`} onClick={() => { downloadCalendarFile(ev); setSaved(true); }}>{saved ? 'Calendar file downloaded ✓' : 'Add to calendar'} {!saved && <span className="arr">↓</span>}</button>}
          {/* One more link at most: the event's post, its Luma page once it is over, or Instagram when there is nothing else.
              An upcoming Luma event already has the RSVP button, so it gets no extra link. */}
          {ev.post
            ? <a className="btn ghost" href={ev.post} target="_blank" rel="noreferrer">{ev.host ? 'Event details' : 'See the post'} <span className="arr">↗</span></a>
            : ev.rsvp
              ? (!isUpcoming(ev) && <a className="btn ghost" href={ev.rsvp} target="_blank" rel="noreferrer">See it on Luma <span className="arr">↗</span></a>)
              : <a className="btn ghost" href="https://www.instagram.com/gbdasoc/" target="_blank" rel="noreferrer">Updates on Instagram <span className="arr">↗</span></a>}
        </div>
      </div>
    </div>
  );
}

function Rotator({ words, className, interval = 2200 }) {
  const [i, setI] = React.useState(0);
  React.useEffect(() => { if (REDUCED) return; const t = setInterval(() => setI((x) => (x + 1) % words.length), interval); return () => clearInterval(t); }, []);
  return (
    <span style={{ display: 'inline-grid', verticalAlign: 'bottom', overflow: 'hidden', paddingBottom: '0.08em' }}>
      {words.map((w, k) => (
        <span key={w} className={className[k % className.length]} style={{ gridArea: '1/1', transition: 'transform .8s cubic-bezier(.2,.8,.2,1), opacity .6s', transform: k === i ? 'none' : k === (i - 1 + words.length) % words.length ? 'translateY(-100%)' : 'translateY(100%)', opacity: k === i ? 1 : 0, whiteSpace: 'nowrap' }}>{w}</span>
      ))}
    </span>
  );
}

function Parallax({ depth = 20, children, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (REDUCED) return;
    let raf, tx = 0, ty = 0, x = 0, y = 0;
    const mv = (e) => { tx = (e.clientX / innerWidth - 0.5) * depth; ty = (e.clientY / innerHeight - 0.5) * depth; };
    const tick = () => { x += (tx - x) * 0.08; y += (ty - y) * 0.08; if (ref.current) ref.current.style.translate = `${x}px ${y}px`; raf = requestAnimationFrame(tick); };
    addEventListener('pointermove', mv); raf = requestAnimationFrame(tick);
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} style={style}>{children}</div>;
}

function HomeV1({ go }) {
  const D = DATA;
  const [open, setOpen] = React.useState(null);
  const [hover, setHover] = React.useState(0);
  const pillars = [
    { k: 'Community', t: 'Socials, snacks and study breaks', d: 'From $1 Freezies to term kick-offs, we make Stratford feel like home for every year.', bg: 'bg-sky', g: 'gt-sky' },
    { k: 'Career', t: 'Portfolios, headshots and co-op prep', d: 'Free LinkedIn headshots, portfolio reviews and industry nights to get you hired.', bg: 'bg-violet', g: 'gt-violet' },
    { k: 'Giving back', t: 'Drives and campus initiatives', d: 'Like the Stratford Storehouse donation drive. Small actions, real impact on our community.', bg: 'bg-sunset', g: 'gt-sunset' },
  ];
  return (
    <div className="page-enter">
      <header data-g="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 120, paddingBottom: 60 }}>
        <GlowField palette="mix" />
        <Parallax depth={-30} style={{ position: 'absolute', top: '18%', right: '7%', zIndex: 1 }}>
          <span data-g="pop" style={{ display: 'inline-block' }}><span className="pill fill float" style={{ fontSize: 20, '--r': '-6deg', transform: 'rotate(-6deg)' }}>F26 GBDASOC</span></span>
        </Parallax>
        <Parallax depth={40} style={{ position: 'absolute', bottom: '20%', left: '5%', zIndex: 1 }}>
          <span data-g="pop" style={{ display: 'inline-block' }}><span className="pill sky float" style={{ fontSize: 18, background: 'var(--glass)', animationDelay: '-2s' }}>#GBDAFam</span></span>
        </Parallax>
        <Parallax depth={-55} style={{ position: 'absolute', right: '4%', bottom: '7%', zIndex: 1, width: 'clamp(120px,17vw,260px)', aspectRatio: '1' }}>
          <div data-g="pop" style={{ width: '100%', height: '100%' }}><div data-g="spin" style={{ width: '100%', height: '100%' }}><div className="float" style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#FFC24A', boxShadow: '0 0 0 clamp(10px,1.4vw,18px) #FFE7A8, 0 40px 80px -30px rgba(255,140,40,.6)', display: 'grid', placeItems: 'center', animationDelay: '-4s' }}>
            <img src={A('logo-mark-white.svg')} alt="" style={{ width: '48%' }} />
          </div></div></div>
        </Parallax>
        <div data-g="hero-content" className="wrap" style={{ position: 'relative', zIndex: 2, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <p data-g="hero-in" className="eyebrow">Welcome to the society for</p>
          <h1 data-g="hero-in" className="display" style={{ fontSize: 'clamp(64px,12.5vw,210px)' }}>
            <Rotator words={['designers', 'founders', 'storytellers', 'GBDA']} className={['gt gt-sunset', 'gt gt-violet', 'gt gt-sky', 'gt gt-flow']} />
          </h1>
          <div data-g="hero-in"><p className="lead" style={{ margin: '0 auto', textAlign: 'center' }}>The official student society for Global Business &amp; Digital Arts at the University of Waterloo, Stratford. We run the events, opportunities and community around the program.</p></div>
          <div data-g="hero-in" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Magnetic><a className="btn pink" href="#/events" onClick={(e) => { e.preventDefault(); go('events'); }}>See what's on <span className="arr">→</span></a></Magnetic>
            <Magnetic><a className="btn ghost" href="#/about" onClick={(e) => { e.preventDefault(); go('about'); }}>Meet the team</a></Magnetic>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}><SignOff style={{ fontSize: 13 }} /></div>
      </header>

      <Marquee items={['Exchange Panel', 'Meet your F26 GBDASOC', 'Bonfire', 'Stressbuster', 'MOSAIC', 'GBDA On Air']} />

      <section className="sect">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 44 }}>
            <div>
              <Reveal><p className="eyebrow">Fresh off the feed</p></Reveal>
              <SplitHeading as="h2" text="What's on" className="display" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
            </div>
            <Magnetic><a className="btn ghost" href="#/events" onClick={(e) => { e.preventDefault(); go('events'); }}>All events <span className="arr">→</span></a></Magnetic>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))' }}>
            {D.events.slice(0, 3).map((ev) => <div key={ev.id} data-g="card"><EventCard ev={ev} onOpen={setOpen} /></div>)}
          </div>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ marginBottom: 36 }}>
            <Reveal><p className="eyebrow">Save the date</p></Reveal>
            <SplitHeading as="h2" text="Calendar" className="display gt gt-violet" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
          </div>
          <Reveal><EventCalendar onOpen={setOpen} /></Reveal>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><p className="eyebrow" style={{ marginBottom: 14 }}>Why join</p></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {pillars.map((p, i) => (
              <div key={p.k} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={0} data-hover=""
                className={hover === i ? p.bg : ''} style={{ borderTop: '1px solid var(--line)', borderRadius: hover === i ? 28 : 0, padding: hover === i ? 'clamp(28px,4vw,48px)' : '28px 0', transition: 'all .6s cubic-bezier(.2,.8,.2,1)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 20, alignItems: 'center', cursor: 'default', outline: 'none' }}>
                <h3 data-g="drift" className={`display ${hover === i ? 'gt ' + p.g : ''}`} style={{ fontSize: 'clamp(44px,6.5vw,96px)', transition: 'color .4s' }}>{p.k}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, opacity: hover === i ? 1 : 0.55, transition: 'opacity .4s' }}>
                  <div style={{ fontSize: 22, letterSpacing: '-0.03em' }}>{p.t}</div>
                  <div style={{ fontSize: 16, lineHeight: 1.45, color: 'var(--ink-2)', maxHeight: hover === i ? 100 : 0, overflow: 'hidden', transition: 'max-height .6s' }}>{p.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="wrap" style={{ paddingBottom: 'clamp(80px,11vw,160px)' }}>
          <div className="bg-clean" style={{ borderRadius: 36, padding: 'clamp(32px,6vw,88px)', position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 40, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              <Reveal><p className="eyebrow">Meet your</p></Reveal>
              <Reveal delay={80}><span className="pill" style={{ fontSize: 'clamp(22px,2.6vw,34px)', borderWidth: 2 }}>F26 GBDASOC</span></Reveal>
              <SplitHeading as="h2" text="Directors & Coordinators" className="display" style={{ fontSize: 'clamp(48px,6vw,92px)' }} />
              <Reveal delay={200}><a href="#/about" onClick={(e) => { e.preventDefault(); go('about'); }} style={{ fontSize: 18 }}>Meet the team →</a></Reveal>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, position: 'relative', zIndex: 1 }}>
              {D.team.map((m, i) => (
                <Reveal key={i} delay={i * 70}>
                  <div className="float" style={{ animationDelay: `-${i * 1.1}s`, '--r': (i % 2 ? 2 : -2) + 'deg' }}>
                    <image-slot id={`home-team-${i}`} src={m.photo} shape="circle" placeholder={m.name ? `${m.name}, ${m.role}` : m.role} style={{ width: '100%', aspectRatio: '1', display: 'block' }}></image-slot>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-g="clip" style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(90px,12vw,170px) 0', background: 'var(--night)', color: '#fff' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}><GlowField palette="violet" follow={false} /></div>
        <div className="wrap" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 40, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
            <Reveal><p className="eyebrow">Tune in to</p></Reveal>
            <SplitHeading as="h2" text="GBDA On Air" className="display" style={{ fontSize: 'clamp(56px,8vw,128px)', color: '#fff' }} />
            <Reveal delay={150}><p className="lead" style={{ color: '#E6E6EC' }}>Our podcast, with conversations from students, alumni and the people shaping design and business.</p></Reveal>
            <Reveal delay={250}><Magnetic><a className="btn" href="#/podcast" onClick={(e) => { e.preventDefault(); go('podcast'); }}>Listen now <span className="arr">→</span></a></Magnetic></Reveal>
          </div>
          <Reveal delay={150}><Waveform bars={56} /></Reveal>
        </div>
      </section>

      <EventModal ev={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Waveform({ bars = 48, playing = true, progress = null, dark = true, onSeek }) {
  const hs = React.useMemo(() => Array.from({ length: bars }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37)) * 0.75), [bars]);
  return (
    <div aria-hidden="true" onClick={onSeek ? (e) => { const r = e.currentTarget.getBoundingClientRect(); onSeek((e.clientX - r.left) / r.width); } : undefined} data-hover={onSeek ? '' : undefined}
      style={{ display: 'flex', alignItems: 'center', gap: 4, height: 180, cursor: onSeek ? 'pointer' : 'default' }}>
      {hs.map((h, i) => {
        const done = progress == null ? true : i / bars < progress;
        return <span key={i} style={{ flex: 1, height: `${h * 100}%`, borderRadius: 99, background: done ? `linear-gradient(180deg,#FF9FB8,${i % 2 ? '#A994FF' : '#7BB7FF'})` : (dark ? 'rgba(255,255,255,.18)' : 'rgba(17,17,17,.12)'), animation: playing ? `wv 1.${(i * 7) % 9 + 1}s ease-in-out ${-(i % 9) * 0.13}s infinite alternate` : 'none', transformOrigin: 'center' }} />;
      })}
      <style>{'@keyframes wv{from{transform:scaleY(.45)}to{transform:scaleY(1)}}'}</style>
    </div>
  );
}

export { HomeV1, EventCard, EventModal, Waveform, Rotator, Parallax };
