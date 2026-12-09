import React from 'react';
import { DATA } from '../data.js';
import { SplitHeading, useMarqueeVelocity } from './scene.jsx';
import { REDUCED } from '../lib/motion.js';
import { useTheme } from '../lib/theme.js';

const { useState, useEffect, useRef, useLayoutEffect, useCallback } = React;
const ASSETS = '/assets/';
const A = (name) => ASSETS + name;

function useInView(opts = {}) {
  const ref = useRef(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let done = false;
    const hit = () => { if (done) return; done = true; setIn(true); cleanup(); };
    const check = () => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.94 && r.bottom > 0) hit(); };
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { if (e.isIntersecting) hit(); }, { threshold: 0.01 }) : null;
    io && io.observe(el);
    addEventListener('scroll', check, { passive: true }); addEventListener('resize', check);
    const raf = requestAnimationFrame(check); const t = setTimeout(check, 300);
    function cleanup() { io && io.disconnect(); removeEventListener('scroll', check); removeEventListener('resize', check); cancelAnimationFrame(raf); clearTimeout(t); }
    return cleanup;
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, as = 'div', className = '', style, ...rest }) {
  const [ref, inView] = useInView();
  const Tag = as;
  return <Tag ref={ref} className={`rv ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: delay + 'ms', ...style }} {...rest}>{children}</Tag>;
}

function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null);
  if (REDUCED) return React.cloneElement(children, { 'data-hover': '' });
  const move = (e) => {
    const el = ref.current; const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  return React.cloneElement(children, { ref, onMouseMove: move, onMouseLeave: leave, 'data-hover': '' });
}

const PALETTES = {
  sunset: ['#FFC2D6', '#FFE1A8', '#C1EAFE', '#FF9FB8'],
  sky: ['#7BB7FF', '#C1EAFE', '#A8D4FF', '#E1F2FF'],
  violet: ['#D9D2FF', '#A994FF', '#C6D8FF', '#F0C8FF'],
  mix: ['#FFC2D6', '#FFE1A8', '#9CCBFF', '#C9B8FF'],
};

function GlowField({ palette = 'mix', follow = true, intensity = 1 }) {
  const host = useRef(null);
  const blobs = useRef([]);
  useEffect(() => {
    const el = host.current; if (!el) return;
    let raf, t0 = performance.now();
    const mouse = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
    const onMove = (e) => { const r = el.getBoundingClientRect(); mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = (e.clientY - r.top) / r.height; };
    if (follow && !REDUCED) window.addEventListener('pointermove', onMove);
    const seeds = [[.12, .15, .9], [.88, .1, 1.1], [.1, .95, .8], [.9, .9, 1.2]];
    let visible = true;
    const vio = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !REDUCED) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } });
    vio.observe(el);
    const tick = (now) => {
      if (!visible) return;
      const t = (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      const W = el.clientWidth, H = el.clientHeight;
      blobs.current.forEach((b, i) => {
        if (!b) return;
        if (i === 4) { b.style.transform = `translate(${mouse.x * W - 220}px, ${mouse.y * H - 220}px)`; return; }
        const [sx, sy, sp] = seeds[i];
        const x = sx * W + Math.sin(t * 0.25 * sp + i) * W * 0.07 - 300;
        const y = sy * H + Math.cos(t * 0.2 * sp + i * 2) * H * 0.08 - 300;
        b.style.transform = `translate(${x}px, ${y}px) scale(${1 + Math.sin(t * 0.3 + i) * 0.08})`;
      });
      if (!REDUCED) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); vio.disconnect(); window.removeEventListener('pointermove', onMove); };
  }, [follow]);
  const cols = PALETTES[palette] || PALETTES.mix;
  return (
    <div className="glow" ref={host} style={{ opacity: intensity }}>
      {cols.map((c, i) => <div key={i} ref={(n) => (blobs.current[i] = n)} className="blob" style={{ width: 600, height: 600, background: `radial-gradient(circle at center, ${c} 0%, ${c}00 68%)` }} />)}
      {follow && <div ref={(n) => (blobs.current[4] = n)} className="blob" style={{ width: 440, height: 440, background: 'radial-gradient(circle at center, #FFB3C9 0%, #FFB3C900 68%)', opacity: 0.6 }} />}
      <div className="grain" />
    </div>
  );
}

function SignOff({ white, style }) {
  return (
    <span className={`signoff ${white ? 'white' : ''}`} style={{ color: white ? '#fff' : 'var(--ink)', ...style }}>
      <img src={A(white ? 'logo-full-white.svg' : 'logo-full-black.svg')} alt="GBDA Society" style={{ height: '1.05em', width: 'auto' }} />
    </span>
  );
}

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const dark = theme === 'dark';
  return (
    <button className="theme-btn" onClick={(e) => toggle(e.currentTarget)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'} data-hover="">
      {dark
        ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
        : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>}
    </button>
  );
}

function Nav({ route, go }) {
  const D = DATA;
  const links = useRef({});
  const [ind, setInd] = useState({ left: 0, width: 0, o: 0 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The black pill behind the current page. Re-measured on resize and once fonts load, so it never drifts off its link.
  useLayoutEffect(() => {
    const place = () => {
      const a = links.current[route];
      if (a && a.offsetWidth) setInd({ left: a.offsetLeft, width: a.offsetWidth, o: 1 }); else setInd((i) => ({ ...i, o: 0 }));
    };
    place();
    addEventListener('resize', place);
    document.fonts && document.fonts.ready.then(place);
    return () => removeEventListener('resize', place);
  }, [route]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);
  const nav = (k) => (e) => { e.preventDefault(); setOpen(false); go(k); };
  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="nav-home" href="#/home" onClick={nav('home')} aria-label="GBDA Society home" data-hover=""><SignOff /></a>
        <div className="nav-links">
          <span className="nav-ind" style={{ left: ind.left, width: ind.width, opacity: ind.o }} />
          {D.nav.slice(1).map(([k, l]) => (
            <a key={k} href={'#/' + k} ref={(n) => (links.current[k] = n)} className={route === k ? 'on' : ''} onClick={nav(k)} data-hover="">{l}</a>
          ))}
        </div>
        <div className="nav-end">
          <ThemeToggle />
          <Magnetic><a href="https://www.instagram.com/gbdasoc/" target="_blank" rel="noreferrer" className="btn pink">Follow us <span className="arr">↗</span></a></Magnetic>
          <button className={`nav-burger${open ? ' open' : ''}`} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {/* Three lines that fold into an X when open. */}
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14" /><path d="M3 10h14" /><path d="M3 14h14" /></svg>
          </button>
        </div>
      </nav>
      {/* inert while closed, so Tab and screen readers skip the hidden links. */}
      <div className={`mnav ${open ? 'open' : ''}`} inert={open ? undefined : ''}>
        {D.nav.map(([k, l], i) => <a key={k} href={'#/' + k} onClick={nav(k)} style={{ transitionDelay: i * 40 + 'ms' }}>{l}</a>)}
      </div>
    </>
  );
}

// Scrolling banner. Items are strings or { text, lang }. Each item cycles through the brand gradients.
// `label` is what screen readers hear instead of the moving copy.
const MARQ_TONES = ['', 'gt gt-sunset', 'gt gt-violet', 'gt gt-sky', 'gt gt-flow'];
function Marquee({ items, dark, label }) {
  const list = items.map((t) => (typeof t === 'string' ? { text: t } : t));
  const row = [...list, ...list];
  const track = useRef(null);
  useMarqueeVelocity(track);
  return (
    <div className="marq" style={dark ? { background: 'var(--night)', borderColor: 'var(--night)' } : null}>
      {label && <span className="sr-only">{label}</span>}
      <div className="marq-track" ref={track} aria-hidden="true">
        {[0, 1].map((k) => (
          <span key={k} style={{ color: dark ? '#fff' : 'var(--ink)' }}>
            {row.map((t, i) => (
              <React.Fragment key={i}>
                <span lang={t.lang} className={MARQ_TONES[(i % list.length) % MARQ_TONES.length]}>{t.text}</span>
                <img src={A(dark ? 'logo-mark-white.svg' : 'logo-mark-black.svg')} alt="" style={{ height: 26 }} />
              </React.Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function TiltCard({ className = '', children, onClick, style, max = 7 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (REDUCED) return;
    const el = ref.current; const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`;
    el.style.setProperty('--mx', px * 100 + '%'); el.style.setProperty('--my', py * 100 + '%');
  };
  const leave = () => { ref.current.style.transform = ''; };
  return (
    <div ref={ref} className={className} style={style} onMouseMove={move} onMouseLeave={leave} onClick={onClick} data-hover="" role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}>
      <div className="shine" />{children}
    </div>
  );
}

// The cursor follower. Over certain things it turns into a tool:
// a hand over things you can drag sideways, and a magnifier over gallery work.
const ICONS = {
  grab: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5V4a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0V12m0-4a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4 16.5a1.6 1.6 0 0 1 2.5-2L8 16" /></svg>,
  zoom: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" /></svg>,
};
// Tool cursors are switched off (T7): everything uses the normal hover dot.
// To bring one back, return { mode: 'grab' } or { mode: 'zoom' } for the element.
function toolFor() {
  return null;
}

function Cursor() {
  const ref = useRef(null);
  const [tool, setTool] = useState(null);
  const toolRef = useRef(null);
  useEffect(() => {
    if (REDUCED) return;
    // s is the dot's size while pressed. It lives in the same transform as the position,
    // so the dot shrinks in place (a separate CSS scale also shrank its position toward the corner).
    let x = -100, y = -100, cx = -100, cy = -100, s = 1, st = 1, raf;
    const mv = (e) => {
      x = e.clientX; y = e.clientY;
      const h = e.target.closest && e.target.closest('[data-hover],a,button,input,textarea,select');
      const next = toolFor(e.target);
      ref.current && ref.current.classList.toggle('big', !!h && !next);
      if ((next && next.mode) !== (toolRef.current && toolRef.current.mode)) { toolRef.current = next; setTool(next); }
    };
    const down = () => { st = 0.85; };
    const up = () => { st = 1; };
    const tick = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; s += (st - s) * 0.3; if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(${s})`; raf = requestAnimationFrame(tick); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); cancelAnimationFrame(raf); };
  }, []);
  if (REDUCED) return null;
  return (
    <div ref={ref} className={`cursor-dot ${tool ? 'tool tool-' + tool.mode : ''}`} aria-hidden="true">
      {tool && ICONS[tool.mode]}
    </div>
  );
}

// Magnifying glass for search fields (see .search in styles.css).
function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;
}

function PageHero({ eyebrow, title, grad = 'sunset', palette = 'sunset', lead, children, tag }) {
  return (
    <header data-g="page-hero" style={{ position: 'relative', minHeight: '78vh', display: 'flex', alignItems: 'flex-end', paddingTop: 140, paddingBottom: 'clamp(56px,8vw,110px)', overflow: 'hidden' }}>
      <GlowField palette={palette} />
      <div data-g="hero-content" className="wrap" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {tag && <div data-g="hero-in"><span className="pill fill">{tag}</span></div>}
        {eyebrow && <p data-g="hero-in" className="eyebrow">{eyebrow}</p>}
        <SplitHeading text={title} className={`display gt gt-${grad}`} style={{ fontSize: 'clamp(64px,11vw,176px)' }} />
        {lead && <p data-g="hero-in" className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

function Footer({ go }) {
  const [time, setTime] = useState('');
  const [megaRef, megaIn] = useInView();
  useEffect(() => {
    const f = () => setTime(new Date().toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Toronto' }));
    f(); const t = setInterval(f, 30000); return () => clearInterval(t);
  }, []);
  const nav = (k) => (e) => { e.preventDefault(); go(k); };
  const cols = [
    ['Explore', [['home', 'Home'], ['about', 'About'], ['events', 'Events'], ['tour', 'Campus tour'], ['podcast', 'GBDA On Air']]],
    ['Get involved', [['gallery', 'Student spotlight'], ['resources', 'Resources'], ['contact', 'Contact']]],
  ];
  return (
    <footer style={{ position: 'relative', background: 'radial-gradient(60% 50% at 85% 100%, rgba(255,65,121,.28), transparent 70%), radial-gradient(50% 45% at 10% 0%, rgba(112,75,254,.22), transparent 70%), var(--night)', color: '#fff', borderRadius: 'clamp(28px,4vw,48px) clamp(28px,4vw,48px) 0 0', overflow: 'hidden', marginTop: 20 }}>
      <div className="wrap" style={{ position: 'relative', zIndex: 2, paddingTop: 'clamp(64px,8vw,110px)', containerType: 'inline-size' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 30, flexWrap: 'wrap' }}>
          <p className="display gt gt-flow" style={{ fontSize: 'clamp(60px,10vw,156px)', lineHeight: 1.05, paddingBottom: '0.14em', marginBottom: '-0.08em' }}>Stay in the loop</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 32, marginTop: 'clamp(50px,7vw,90px)', paddingTop: 32, borderTop: '1px solid rgba(255,255,255,.14)' }}>
          {cols.map(([h, ls]) => (
            <div key={h} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#9A9AA2' }}>{h}</span>
              {ls.map(([k, l]) => <a key={k} href={'#/' + k} onClick={nav(k)} className="ft-link" data-hover="">{l}</a>)}
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 13, color: '#9A9AA2' }}>Socials</span>
            <a href="https://www.instagram.com/gbdasoc/" target="_blank" rel="noreferrer" className="ft-link" data-hover="">Instagram</a>
            <a href="https://www.linkedin.com/company/gbda-society/" target="_blank" rel="noreferrer" className="ft-link" data-hover="">LinkedIn</a>
            <a href="https://www.youtube.com/@gbdasoc" target="_blank" rel="noreferrer" className="ft-link" data-hover="">YouTube</a>
            <a href={DATA.podcast.spotify} target="_blank" rel="noreferrer" className="ft-link" data-hover="">Spotify</a>
            <a href="https://discord.com/invite/ESfdWT8" target="_blank" rel="noreferrer" className="ft-link" data-hover="">Discord</a>
            <a href="mailto:gbdasoc@gmail.com" className="ft-link" data-hover="">gbdasoc@gmail.com</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 13, color: '#9A9AA2' }}>Find us</span>
            <span style={{ fontSize: 17, lineHeight: 1.45, color: '#fff' }}>125 St Patrick St<br />Stratford, ON</span>
            <span style={{ fontSize: 14, color: '#C9C9D1', display: 'flex', alignItems: 'center', gap: 8 }}><span className="ft-live" />{time} in Stratford</span>
          </div>
        </div>
        {/* Sized to the footer's width (cqw): the logo plus "GBDA SOCIETY" is about 7.8em wide, so 12.4cqw always fits. */}
        <div ref={megaRef} className={`mega ${megaIn ? 'in' : ''}`} style={{ overflow: 'hidden', marginTop: 'clamp(50px,7vw,90px)', fontSize: 'min(194px, 12.4cqw)', fontWeight: 500, letterSpacing: '-0.06em', lineHeight: 0.82, textTransform: 'uppercase', display: 'flex', alignItems: 'flex-end', gap: '0.12em', whiteSpace: 'nowrap', paddingTop: '0.08em' }}>
          <img src={A('logo-full-white.svg')} alt="GBDA Society" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
      </div>
      <div className="wrap" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '22px clamp(20px,4vw,56px) 26px', fontSize: 13, color: '#9A9AA2' }}>
        <span>Global Business &amp; Digital Arts · University of Waterloo</span>
        <span>Made by Samantha Orr · F26</span>
      </div>
    </footer>
  );
}

export { SearchIcon, useInView, Reveal, Magnetic, GlowField, SignOff, Nav, Marquee, TiltCard, Cursor, PageHero, Footer, ASSETS, A };
