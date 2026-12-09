import React from 'react';
import { Magnetic, GlowField, A } from './core.jsx';
import { REDUCED } from '../lib/motion.js';
import { logoParty } from '../lib/easter-eggs.js';

// Animated logo hero: the mark is recoloured via CSS mask into 6 pastel layers that extrude toward the cursor,
// orbit when idle, burst on click, and blow up to fill the screen as you scroll.
// Per-letter spans lose the font's kerning, so "t" and "y" sat almost touching. This opens that pair to match the rest.
// It is added on top of the -.1em margin every gradient letter already has (see .gt in styles.css).
const KERN = { y: '0.045em' };
const LAYERS = ['#704BFE', '#5F80FF', '#7BB7FF', '#FFC296', '#FF9277', '#FF4179'];

function LogoStack({ size }) {
  const wrap = React.useRef(null);
  const layers = React.useRef([]);
  const burst = React.useRef(0);
  React.useEffect(() => {
    if (REDUCED) return;
    let raf, t0 = performance.now(), mx = 0, my = 0, tx = 0, ty = 0, last = 0;
    const mv = (e) => {
      const r = wrap.current.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) / innerWidth; ty = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      last = performance.now();
    };
    addEventListener('pointermove', mv);
    const tick = (now) => {
      // While the scroll zoom runs, hold the layers still: moving them on top of the zoom made it stutter.
      if (scrollY > 40) { raf = requestAnimationFrame(tick); return; }
      const t = (now - t0) / 1000;
      const idle = Math.min(1, Math.max(0, (now - last - 1500) / 1200));
      const ox = Math.cos(t * 0.9) * 0.35, oy = Math.sin(t * 0.9) * 0.35;
      mx += ((tx * (1 - idle) + ox * idle) - mx) * 0.07;
      my += ((ty * (1 - idle) + oy * idle) - my) * 0.07;
      burst.current *= 0.93;
      const n = layers.current.length;
      layers.current.forEach((el, i) => {
        if (!el) return;
        const k = (n - i) * (size / 26) * (1 + burst.current * 2.2);
        el.style.transform = `translate(${-mx * k}px, ${-my * k}px) rotate(${-mx * (n - i) * 1.4 * (1 + burst.current * 3)}deg)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv); };
  }, [size]);
  const [tints, setTints] = React.useState([]);
  React.useEffect(() => {
    const im = new Image();
    im.onload = () => {
      setTints(LAYERS.map((c) => {
        const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
        const x = cv.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = c; x.fillRect(0, 0, cv.width, cv.height);
        return cv.toDataURL();
      }));
    };
    im.src = A('logo-mark-white.png');
  }, []);
  // One click on the logo starts the party. Clicks during a party just burst the logo again.
  const partyUntil = React.useRef(0);
  const onLogoClick = () => {
    burst.current = 3;
    if (Date.now() < partyUntil.current) return;
    partyUntil.current = Date.now() + 4500;
    logoParty([...tints, A('logo-mark.png')], REDUCED);
  };
  return (
    <div ref={wrap} data-g="logo" data-hover="" onClick={onLogoClick} style={{ position: 'relative', width: size, cursor: 'pointer' }}>
      {LAYERS.map((c, i) => (
        <img key={c} alt="" data-g="logo-layer" ref={(n) => (layers.current[i] = n)} src={tints[i] || A('logo-mark-white.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.9, visibility: tints[i] ? 'visible' : 'hidden' }} />
      ))}
      <img data-g="logo-top" src={A('logo-mark.png')} alt="GBDA Society" style={{ position: 'relative', width: '100%', display: 'block', filter: 'drop-shadow(0 30px 40px rgba(255,65,121,.25))' }} />
    </div>
  );
}

function LogoHero({ go }) {
  const root = React.useRef(null);
  // Logo size follows the screen. On short landscape phones it shrinks (down to 96px) so the title still fits.
  const fit = () => Math.max(innerHeight < 560 ? 96 : 170, Math.min(420, innerWidth * 0.28, innerHeight * (innerHeight < 560 ? 0.26 : 0.4)));
  const [size, setSize] = React.useState(fit);
  // Wait until resizing (or browser zoom) settles, so the logo animation is not restarted on every frame.
  React.useEffect(() => {
    let t; const f = () => { clearTimeout(t); t = setTimeout(() => setSize((s) => (Math.abs(s - fit()) > 4 ? fit() : s)), 200); };
    addEventListener('resize', f); return () => { clearTimeout(t); removeEventListener('resize', f); };
  }, []);
  const link = (k) => (e) => { e.preventDefault(); go(k); };

  React.useLayoutEffect(() => {
    const gsap = window.gsap; if (!gsap || !window.ScrollTrigger) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro.from('[data-g="logo-layer"]', { scale: 0, rotate: -120, opacity: 0, duration: 1.4, stagger: 0.07, ease: 'back.out(1.6)' }, 0.1)
        .from('[data-g="logo-top"]', { scale: 0.3, rotate: -30, opacity: 0, duration: 1.3, ease: 'back.out(1.8)' }, 0.45)
        .from('[data-g="word"] span', { yPercent: 115, duration: 1.2, stagger: 0.035 }, 0.6)
        .from('[data-g="lh-in"], [data-g="lh-sub"]', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.95);
      setTimeout(() => { if (intro.progress() < 1) intro.progress(1); }, 3200);

      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', scrub: 1, pin: true, anticipatePin: 1 } });
      // "Welcome to", the title and the program name move and fade as one block, so they never overlap.
      tl.to('[data-g="lh-title"]', { y: 80, opacity: 0, ease: 'power2.in', duration: 0.4 }, 0)
        .to('[data-g="lh-sub"]', { opacity: 0, y: 40, duration: 0.3 }, 0)
        .to('[data-g="logo-wrap"]', { y: () => innerHeight * 0.1, scale: 4.5, rotate: 12, ease: 'power1.in', duration: 1, force3D: true }, 0)
        .to('[data-g="fill"]', { opacity: 1, duration: 0.35 }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);

  const word = 'GBDA Society';
  return (
    <header ref={root} style={{ position: 'relative', height: '100vh', minHeight: 'min(680px, max(100vh, 420px))', overflow: 'hidden' }}>
      <GlowField palette="mix" />
      {/* containerType lets the heading size itself to this box (cqw), so it never runs off small screens. */}
      <div className="wrap" style={{ containerType: 'inline-size', position: 'relative', zIndex: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingTop: 70 }}>
        <div data-g="logo-wrap" style={{ position: 'relative', display: 'grid', placeItems: 'center', transformOrigin: '50% 45%', willChange: 'transform' }}>
          <LogoStack size={size} />
        </div>
        <div data-g="lh-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '100%', marginTop: 'clamp(28px,4vh,48px)' }}>
        <p data-g="lh-in" className="eyebrow">Welcome to</p>
        <h1 data-g="word" className="display" aria-label={word} style={{ fontSize: 'min(clamp(56px,10vw,160px), 15cqw)', lineHeight: 1.05, letterSpacing: '-0.02em', overflow: 'hidden', paddingTop: '0.06em', paddingBottom: '0.14em', marginBottom: '-0.16em', whiteSpace: 'nowrap', maxWidth: '100%' }}>
          {word.split('').map((ch, i) => <span key={i} aria-hidden="true" className="gt gt-flow" style={{ display: 'inline-block', whiteSpace: 'pre', marginLeft: KERN[ch] && `calc(-.1em + ${KERN[ch]})` }}>{ch}</span>)}
        </h1>
        <p data-g="lh-in" style={{ margin: 0, fontSize: 'clamp(15px,1.3vw,18px)', color: 'var(--ink-2)' }}>(Global Business and Digital Arts)</p>
        </div>
        <div data-g="lh-sub" style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap', justifyContent: 'center', position: 'relative', zIndex: 5 }}>
          <Magnetic><a className="btn pink" href="#/events" onClick={link('events')}>See what's happening <span className="arr">→</span></a></Magnetic>
          <Magnetic><a className="btn ghost" href="#/about" onClick={link('about')}>Meet the team</a></Magnetic>
        </div>
        <p data-g="lh-sub" style={{ position: 'absolute', bottom: 22, left: 0, right: 0, margin: 0, fontSize: 13, color: 'var(--ink-2)' }}>{matchMedia('(hover: hover)').matches ? 'Move your cursor · click the logo · scroll' : 'Tap the logo · scroll'}</p>
      </div>
      <div data-g="fill" style={{ position: 'absolute', inset: 0, zIndex: 4, opacity: 0, pointerEvents: 'none', background: 'linear-gradient(35deg,#FF4079 0%,#FF888A 50%,#FFC296 100%)' }} />
    </header>
  );
}

export { LogoHero, LogoStack };
