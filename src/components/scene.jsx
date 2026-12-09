import React from 'react';
import { A } from './core.jsx';

// GSAP scene layer. Everything here is progressive: if GSAP fails to load, the site still works.
const G = () => window.gsap;

function SplitHeading({ text, className = '', style, as = 'h1', delay = 0 }) {
  const ref = React.useRef(null);
  const Tag = as;
  React.useLayoutEffect(() => {
    const gsap = G(); const el = ref.current;
    if (!gsap || !el) return;
    const ctx = gsap.context(() => {
      // Every section heading rises in the same way. clearProps drops the clip when done so no letter stays cut.
      const st = { trigger: el, start: 'top 88%', once: true };
      gsap.from(el, { yPercent: 35, clipPath: 'inset(0 0 100% 0)', opacity: 0, duration: 1.2, ease: 'expo.out', delay: delay / 1000, scrollTrigger: st, clearProps: 'clipPath,transform' });
    }, el);
    return () => ctx.revert();
  }, [text]);
  return <Tag ref={ref} className={className} style={style}>{text}</Tag>;
}

function useScene(route) {
  React.useLayoutEffect(() => {
    const gsap = G(); if (!gsap || !window.ScrollTrigger) return;
    const ST = window.ScrollTrigger;
    const ctx = gsap.context(() => {
      // Hero intro
      const hero = document.querySelector('[data-g="hero"]');
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('[data-g="hero-in"]', { y: 50, opacity: 0, duration: 1.3, stagger: 0.12 }, 0.1)
          .from('[data-g="pop"]', { scale: 0, rotate: -25, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'back.out(2.2)' }, 0.5);
        gsap.to('[data-g="hero-content"]', { yPercent: -22, scale: 0.94, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('[data-g="spin"]', { rotate: 200, yPercent: -40, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } });
      }
      // Page heroes (inner pages)
      document.querySelectorAll('[data-g="page-hero"]').forEach((h) => {
        gsap.from(h.querySelectorAll('[data-g="hero-in"]'), { y: 40, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', delay: 0.15 });
        const content = h.querySelector('[data-g="hero-content"]');
        if (content) gsap.to(content, { yPercent: -18, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: true } });
      });
      // Cards rise in batches
      const cards = gsap.utils.toArray('[data-g="card"]');
      if (cards.length) {
        gsap.set(cards, { y: 90, opacity: 0, rotateX: 10, transformPerspective: 900 });
        ST.batch(cards, { start: 'top 95%', once: true, onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', clearProps: 'transform' }) });
      }
      // Pillar headings drift
      gsap.utils.toArray('[data-g="drift"]').forEach((el, i) => {
        gsap.fromTo(el, { xPercent: i % 2 ? 6 : -6 }, { xPercent: i % 2 ? -3 : 3, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      // Rounded clip expanding to full bleed
      gsap.utils.toArray('[data-g="clip"]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(6% 4% 6% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: true } });
      });
      // Staggered lists (team, resources, rows)
      gsap.utils.toArray('[data-g="stagger"]').forEach((wrap) => {
        gsap.from(wrap.children, { y: 50, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: wrap, start: 'top 88%', once: true } });
      });
    });
    requestAnimationFrame(() => ST.refresh());
    return () => ctx.revert();
  }, [route]);
}

function useMarqueeVelocity(trackRef) {
  React.useEffect(() => {
    const gsap = G(); const el = trackRef.current;
    if (!gsap || !el || !window.ScrollTrigger) return;
    el.style.animation = 'none';
    // Same reading speed however long the banner is (about 70px a second).
    const tween = gsap.to(el, { xPercent: -50, repeat: -1, ease: 'none', duration: Math.max(20, el.scrollWidth / 2 / 70) });
    const skew = gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3' });
    let dirn = 1;
    const st = window.ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity(); dirn = v < 0 ? -1 : 1;
        gsap.to(tween, { timeScale: dirn * (1 + Math.min(Math.abs(v) / 250, 7)), duration: 0.2, overwrite: true });
        skew(gsap.utils.clamp(-10, 10, -v / 220));
        gsap.to(tween, { timeScale: dirn, duration: 1.2, delay: 0.25, overwrite: 'auto' });
        gsap.delayedCall(0.25, () => skew(0));
      },
    });
    return () => { tween.kill(); st.kill(); el.style.animation = ''; gsap.set(el, { clearProps: 'all' }); };
  }, []);
}

function useCurtain() {
  const ref = React.useRef(null);
  const busy = React.useRef(false);
  const run = (swap) => {
    const gsap = G(); const el = ref.current;
    if (!gsap || !el || busy.current) { swap(); return; }
    busy.current = true;
    gsap.timeline({ onComplete: () => (busy.current = false) })
      .set(el, { display: 'grid' })
      .fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.55, ease: 'expo.inOut' })
      .fromTo(el.querySelector('img'), { scale: 0.4, rotate: -30, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.45, ease: 'back.out(2)' }, '-=0.25')
      .add(swap)
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.65, ease: 'expo.inOut' }, '+=0.12')
      .set(el, { display: 'none' });
  };
  const node = (
    <div ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 90, display: 'none', placeItems: 'center', background: 'linear-gradient(35deg,#FF4079 0%,#FF888A 50%,#FFC296 100%)' }}>
      <img src={A('logo-mark-white.svg')} alt="" style={{ width: 'clamp(80px,10vw,140px)' }} />
    </div>
  );
  return [node, run];
}

export { SplitHeading, useScene, useMarqueeVelocity, useCurtain };
