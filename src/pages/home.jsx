import React from 'react';
import { DATA } from '../data.js';
import { Reveal, Magnetic, SignOff } from '../components/core.jsx';
import { SplitHeading } from '../components/scene.jsx';
import { EventModal, Waveform } from '../components/events.jsx';
import { EventCalendar } from '../components/calendar.jsx';
import { LogoHero } from '../components/logo-hero.jsx';
import { MiniPost } from '../components/mini-post.jsx';

// Landing page v2: sticker-collage hero, pinned horizontal "This term" reel, calendar, stacking pillars, podcast.
const STICKERS = [
  { id: 'exchange', x: 4, y: 12, r: -8, w: 210 },
  { id: 'bonfire', x: 76, y: 8, r: 7, w: 220 },
  { id: 'collage', x: 84, y: 40, r: -5, w: 190 },
  { id: 'stressbuster', x: 2, y: 58, r: 6, w: 215 },
  { id: 'launch', x: 70, y: 76, r: -3, w: 190 },
];

// "Welcome" in the languages of the #GBDAFam. Not shown right now (the banner under the hero was
// removed on Nov 12). To bring it back, add <Marquee items={WELCOME} /> under <LogoHero />.
const WELCOME = [
  { text: 'Welcome to GBDA Soc', lang: 'en' },
  { text: 'Bienvenue', lang: 'fr' },
  { text: 'Bienvenidos', lang: 'es' },
  { text: '欢迎', lang: 'zh' },
  { text: '환영합니다', lang: 'ko' },
  { text: 'स्वागत है', lang: 'hi' },
  { text: 'Willkommen', lang: 'de' },
  { text: 'Benvenuti', lang: 'it' },
  { text: 'ようこそ', lang: 'ja' },
  { text: 'Bem-vindo', lang: 'pt' },
  { text: 'ਜੀ ਆਇਆਂ ਨੂੰ', lang: 'pa' },
  { text: 'Chào mừng', lang: 'vi' },
  { text: 'Maligayang pagdating', lang: 'tl' },
  { text: 'أهلاً وسهلاً', lang: 'ar' },
  { text: 'خوش آمدید', lang: 'fa' },
  { text: 'Witamy', lang: 'pl' },
];

function Sticker({ s, ev, onOpen, z, bump }) {
  const inner = React.useRef(null);
  const drag = React.useRef(null);
  const pos = React.useRef({ x: 0, y: 0 });
  const down = (e) => {
    bump();
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    inner.current.style.transition = 'scale .3s cubic-bezier(.2,.8,.2,1), rotate .5s cubic-bezier(.2,.8,.2,1)';
    inner.current.style.scale = '1.08'; inner.current.style.rotate = '0deg';
  };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    pos.current = { x: d.ox + dx, y: d.oy + dy };
    inner.current.style.translate = `${pos.current.x}px ${pos.current.y}px`;
  };
  const up = () => {
    const d = drag.current; drag.current = null;
    inner.current.style.scale = ''; inner.current.style.rotate = s.r + 'deg';
    if (d && !d.moved) onOpen(ev);
  };
  return (
    <div data-g="sticker" data-dx={s.x < 50 ? -1 : 1} style={{ position: 'absolute', left: s.x + '%', top: s.y + '%', width: `clamp(120px, ${s.w / 14.4}vw, ${s.w}px)`, zIndex: z }}>
      <div ref={inner} onPointerDown={down} onPointerMove={move} onPointerUp={up} data-hover=""
        style={{ rotate: s.r + 'deg', cursor: 'grab', touchAction: 'none', transition: 'scale .3s cubic-bezier(.2,.8,.2,1), rotate .5s cubic-bezier(.2,.8,.2,1)' }}
        onMouseEnter={(e) => { if (!drag.current) e.currentTarget.style.scale = '1.04'; }} onMouseLeave={(e) => { if (!drag.current) e.currentTarget.style.scale = ''; }}>
        <MiniPost ev={ev} />
      </div>
    </div>
  );
}

function Home({ go }) {
  const D = DATA;
  const byId = Object.fromEntries(D.events.map((e) => [e.id, e]));
  const [open, setOpen] = React.useState(null);
  const [zs, setZs] = React.useState(STICKERS.map((_, i) => i + 1));
  const top = React.useRef(STICKERS.length + 1);
  const reel = React.useRef(null), track = React.useRef(null), stack = React.useRef(null);
  const link = (k) => (e) => { e.preventDefault(); go(k); };

  // Each card shrinks a little as the next one slides over it.
  React.useLayoutEffect(() => {
    const gsap = window.gsap; if (!gsap || !window.ScrollTrigger) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-g="stackcard"]');
      cards.forEach((c, i) => {
        if (i === cards.length - 1) return;
        gsap.to(c.firstChild, { scale: 0.94, opacity: 0.85, ease: 'power1.in', scrollTrigger: { trigger: cards[i + 1], start: 'top 45%', end: 'top 120px', scrub: true } });
      });
    });
    return () => ctx.revert();
  }, []);

  const pillars = [
    { k: 'Community', t: 'Your people in Stratford', d: 'We want to give students space to socialize.', bg: 'bg-sky', g: 'gt-sky' },
    { k: 'Career', t: 'Ready for co-op', d: 'Headshots, portfolio reviews and co-op prep to help you get hired.', bg: 'bg-violet', g: 'gt-violet' },
    { k: 'Giving back', t: 'Food drives, buses and more', d: 'The community fridge, bean bags, the bus pass pilot and drives that look after GBDA students.', bg: 'bg-sunset', g: 'gt-sunset' },
  ];



  return (
    <div className="page-enter">
      <LogoHero go={go} />


      
      <section className="sect">
        <div className="wrap">
          <div style={{ marginBottom: 36 }}>
            <Reveal><p className="eyebrow">Never miss an event</p></Reveal>
            <SplitHeading as="h2" text="Calendar" className="display gt gt-violet" style={{ fontSize: 'clamp(56px,8vw,120px)' }} />
          </div>
          <Reveal><EventCalendar onOpen={setOpen} /></Reveal>
        </div>
      </section>

      <section ref={stack} style={{ position: 'relative', paddingBottom: 'clamp(60px,8vw,120px)' }}>
        <div className="wrap">
          <Reveal><p className="eyebrow" style={{ marginBottom: 8 }}>Why join</p></Reveal>
          <SplitHeading as="h2" text="What we offer" className="display" style={{ fontSize: 'clamp(48px,6.4vw,100px)', marginBottom: 40 }} />
          {pillars.map((p, i) => (
            <div key={p.k} data-g="stackcard" style={{ position: 'sticky', top: 100 + i * 14, marginBottom: 24, containerType: 'inline-size' }}>
              <div className={p.bg} style={{ borderRadius: 36, minHeight: 'min(56vh,480px)', padding: 'clamp(28px,5vw,64px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', transformOrigin: 'center top', boxShadow: '0 -20px 60px -40px rgba(17,17,17,.35)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', maxWidth: 880 }}>
                  {/* Sized to the card (cqw), so long words like "Community" never run past its edge on phones. */}
                  <h3 className={`display gt ${p.g}`} style={{ fontSize: 'min(clamp(56px,9vw,150px), 15cqw)' }}>{p.k}</h3>
                  <p style={{ fontSize: 'clamp(20px,2vw,28px)', letterSpacing: '-0.035em', margin: 0 }}>{p.t}</p>
                  <p className="lead">{p.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
      <div data-g="clip" style={{ position: 'relative', overflow: 'hidden', borderRadius: 36, padding: 'clamp(60px,9vw,130px) clamp(24px,5vw,72px)', background: 'var(--night)', color: '#fff' }}>
        <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 40, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
            <p className="eyebrow">Tune in to</p>
            <SplitHeading as="h2" text="GBDA On Air" className="display" style={{ fontSize: 'clamp(56px,8vw,128px)', color: '#fff' }} />
            <p className="lead" style={{ color: '#E6E6EC' }}>Our podcast, with conversations from students, alumni and the people shaping design and business.</p>
            <Magnetic><a className="btn" href="#/podcast" onClick={link('podcast')}>Listen now <span className="arr">→</span></a></Magnetic>
          </div>
          <Waveform bars={56} />
        </div>
      </div>
      </section>

      <EventModal ev={open} onClose={() => setOpen(null)} />
    </div>
  );
}

export { Home, MiniPost };
