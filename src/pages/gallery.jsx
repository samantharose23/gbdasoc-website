import React from 'react';
import { DATA } from '../data.js';
import { PageHero, SearchIcon } from '../components/core.jsx';
import { SplitHeading } from '../components/scene.jsx';

const LI_ICON = <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z" /></svg>;

// LinkedIn logo in a round pink button (small under each card, normal size in the popup).
function LinkedInBtn({ href, small, label }) {
  if (!href) return null; // No link yet: show nothing rather than a dead button.
  return (
    <a className={`btn icon ${small ? 'sm' : ''}`} href={href} target="_blank" rel="noreferrer" data-hover="" aria-label={label ? `${label} on LinkedIn` : 'LinkedIn'} title="LinkedIn" onClick={(e) => e.stopPropagation()}>
      {LI_ICON}
    </a>
  );
}

// Projects come from DATA.gallery (data.js). Each project has up to 10 media items: images or short videos.
const MAX_MEDIA = 10;
const mediaOf = (p) => (p.media || []).slice(0, MAX_MEDIA);
const isVideo = (m) => m.type === 'video' || /\.(mp4|webm|mov)$/i.test(m.src || '');

// One image or video. Videos in the grid play muted on hover; in the popup they get controls.
// A YouTube video: the cover photo first, and YouTube only loads once someone presses play (like the campus tour video).
function YouTube({ m, alt, controls }) {
  const [on, setOn] = React.useState(false);
  const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' };
  if (!controls) return <img src={m.poster} alt={m.alt || alt} loading="lazy" style={{ ...fill, objectFit: 'cover' }} />;
  if (on) return <iframe src={`https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0`} title={m.alt || alt}
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen style={{ ...fill, border: 0, background: '#000' }} />;
  return (
    <button onClick={(e) => { e.stopPropagation(); setOn(true); }} aria-label={`Play ${alt}`} style={{ ...fill, border: 0, padding: 0, cursor: 'pointer', background: '#000' }}>
      <img src={m.poster} alt={m.alt || alt} style={{ ...fill, objectFit: 'contain' }} />
      <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%', width: 84, height: 84, margin: '-42px 0 0 -42px', borderRadius: '50%', background: 'rgba(255,255,255,.92)', color: '#111', display: 'grid', placeItems: 'center', fontSize: 28, paddingLeft: 6, boxShadow: '0 20px 40px -16px rgba(0,0,0,.6)' }}>▶</span>
    </button>
  );
}

function Media({ m, alt, controls }) {
  if (m && m.type === 'youtube') return <YouTube m={m} alt={alt} controls={controls} />;
  if (!m) return <image-slot shape="rect" placeholder="Project image" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></image-slot>;
  if (isVideo(m)) {
    return <video src={m.src} poster={m.poster} controls={controls} muted={!controls} playsInline loop={!controls} preload="metadata"
      aria-label={m.alt || alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: controls ? 'contain' : 'cover', background: '#111' }}
      onMouseEnter={controls ? undefined : (e) => e.currentTarget.play().catch(() => {})} onMouseLeave={controls ? undefined : (e) => e.currentTarget.pause()} />;
  }
  return <img src={m.src} alt={m.alt || alt} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: controls ? 'contain' : 'cover' }} />;
}

function GalleryTile({ p, i, onOpen }) {
  const media = mediaOf(p);
  return (
    <div className="gtile" style={{ breakInside: 'avoid', marginBottom: 22, display: 'inline-block', width: '100%' }}>
      {/* The whole image opens the project. The View project button stays for keyboard and screen reader users. */}
      <div className={`gcard bg-${p.theme || 'violet'}`} onClick={() => onOpen(i)} data-hover="" style={{ position: 'relative', borderRadius: 26, overflow: 'hidden', aspectRatio: p.ratio || '4/5', cursor: 'pointer' }}>
        <Media m={media[0]} alt={p.title} />
        {media.length > 1 && <span className="pill" style={{ position: 'absolute', top: 14, right: 14, fontSize: 12, background: 'var(--glass-strong)', color: 'var(--ink)', borderColor: 'transparent', pointerEvents: 'none' }}>{countLabel(media)}</span>}
        <button className="gview" onClick={(e) => { e.stopPropagation(); onOpen(i); }} data-hover="" style={{ position: 'absolute', right: 14, bottom: 14, border: 0, borderRadius: 999, padding: '10px 16px', fontSize: 14, background: 'var(--ink)', color: 'var(--on-ink)' }}>View project</button>
      </div>
      {/* The LinkedIn button always stays on the right; a long title wraps onto a second line instead of pushing it down */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 4px 0' }}>
        <button onClick={() => onOpen(i)} data-hover="" style={{ flex: '1 1 auto', minWidth: 0, border: 0, background: 'none', padding: 0, textAlign: 'left', color: 'var(--ink)' }}>
          <div style={{ fontSize: 19, fontWeight: 500, letterSpacing: '-0.035em' }}>{p.title}</div>
          <div style={{ fontSize: 14, color: 'var(--muted)', whiteSpace: 'nowrap' }}>{p.student}{p.year ? ' · ' + p.year : ''}</div>
        </button>
        <span style={{ flex: 'none' }}><LinkedInBtn href={p.linkedin} label={p.student} small /></span>
      </div>
    </div>
  );
}

// "4 images", "1 image · 1 video": tells people what they will see before they open it.
function countLabel(media) {
  const v = media.filter((m) => m.type === 'video' || m.type === 'youtube').length, i = media.length - v;
  const word = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  return [i && word(i, 'image'), v && word(v, 'video')].filter(Boolean).join(' · ');
}

// The media side of the popup: one item at a time, with arrows and dots when there is more than one.
function MediaStrip({ p }) {
  const media = mediaOf(p);
  const [k, setK] = React.useState(0);
  React.useEffect(() => setK(0), [p.id]);
  const n = media.length;
  const step = (d) => (e) => { e.stopPropagation(); setK((k + d + n) % n); };
  return (
    <div className={`sg-media bg-${p.theme || 'violet'}`}>
      <div key={k} style={{ position: 'absolute', inset: 0, animation: 'pageIn .35s both' }}><Media m={media[k]} alt={p.title} controls /></div>
      {n > 1 && <>
        <button className="sg-step" style={{ left: 14 }} onClick={step(-1)} aria-label="Previous image">←</button>
        <button className="sg-step" style={{ right: 14 }} onClick={step(1)} aria-label="Next image">→</button>
        <div className={`sg-dots${/video|youtube/.test(media[k].type || '') ? ' up' : ''}`} aria-hidden="true">{media.map((_, j) => <span key={j} className={j === k ? 'on' : ''} />)}</div>
        <span className="sg-count">{k + 1} / {n}</span>
      </>}
    </div>
  );
}

function Lightbox({ list, idx, setIdx }) {
  const p = list[idx];
  React.useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') setIdx(null);
      if (e.key === 'ArrowRight') setIdx((idx + 1) % list.length);
      if (e.key === 'ArrowLeft') setIdx((idx - 1 + list.length) % list.length);
    };
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [idx]);
  const nav = (n) => (e) => { e.stopPropagation(); setIdx((idx + n + list.length) % list.length); };
  return (
    <div onClick={() => setIdx(null)} style={{ position: 'fixed', inset: 0, zIndex: 85, background: 'rgba(17,17,17,.82)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 'clamp(12px,3vw,40px) clamp(12px,8vw,96px)', animation: 'pageIn .35s both' }}>
      <div key={p.id} onClick={(e) => e.stopPropagation()} style={{ width: 'min(1100px,100%)', maxHeight: '90vh', background: 'var(--surface)', borderRadius: 32, overflowX: 'hidden', overflowY: 'auto', overscrollBehavior: 'contain', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', animation: 'pageIn .45s cubic-bezier(.2,.8,.2,1) both' }}>
        <MediaStrip p={p} />
        <div style={{ padding: 'clamp(24px,4vw,44px)', display: 'flex', flexDirection: 'column', gap: 16, overflow: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span />
            {list.length > 1 && (
              <span className="sg-proj">
                <button onClick={nav(-1)} aria-label="Previous project">← Prev</button>
                <span>{idx + 1} of {list.length}</span>
                <button onClick={nav(1)} aria-label="Next project">Next →</button>
              </span>
            )}
          </div>
          <h2 className={`display gt gt-${p.theme || 'violet'}`} style={{ fontSize: 'clamp(40px,4.6vw,64px)' }}>{p.title}</h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: 'var(--ink-2)' }}>{p.blurb}</p>
          {/* The links the student sent with their submission, as [label, url] pairs. */}
          {p.links?.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {p.links.map(([label, href]) => <a key={href} className="btn" href={href} target="_blank" rel="noreferrer">{label} <span className="arr">↗</span></a>)}
            </div>
          )}
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 20, borderTop: '1px solid var(--line)', flexWrap: 'wrap' }}>
            {p.avatar && <img src={p.avatar} alt="" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.035em' }}>{p.student}</div>
              {p.year && <div style={{ fontSize: 14, color: 'var(--muted)' }}>GBDA · {p.year}</div>}
            </div>
            <LinkedInBtn href={p.linkedin} label={p.student} />
          </div>
        </div>
      </div>
      <button onClick={() => setIdx(null)} aria-label="Close" style={{ position: 'fixed', top: 18, right: 18, width: 48, height: 48, borderRadius: '50%', border: 0, background: 'var(--surface)', color: 'var(--ink)', fontSize: 22 }}>×</button>
    </div>
  );
}

// The open project submission form (Google Form, anyone in GBDA can submit).
const SUBMIT_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScVQlNP-FEqXR8W_YQUN7azhIBmVVs7NFSbg5FjR5XCdtp80Q/viewform';
const SubmitButton = () => <a className="btn lg" href={SUBMIT_FORM} target="_blank" rel="noreferrer">Submit your project <span className="arr">↗</span></a>;

function Gallery() {
  const D = DATA;
  const [q, setQ] = React.useState('');
  const [idx, setIdx] = React.useState(null);
  const all = D.gallery;
  const list = all.filter((p) => (p.title + p.student).toLowerCase().includes(q.toLowerCase()));
  const grid = React.useRef(null);
  React.useLayoutEffect(() => {
    const g = window.gsap; if (!g || !grid.current) return;
    const ctx = g.context(() => g.from(grid.current.querySelectorAll('.gtile'), { y: 70, opacity: 0, scale: 0.96, duration: 1, ease: 'expo.out', stagger: 0.06 }));
    return () => ctx.revert();
  }, [q]);
  return (
    <div className="page-enter">
      <PageHero eyebrow="Made by the #GBDAFam" title="Student spotlight" grad="violet" palette="mix" lead="Projects from GBDA students across design, business and everything in between. Open a project to see more of it and who made it." />
      <section className="sect" style={{ paddingTop: 20 }}>
        <div className="wrap">
          {all.length === 0 ? (
            <div className="bg-violet" style={{ borderRadius: 36, padding: 'clamp(40px,7vw,96px) clamp(24px,5vw,72px)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20 }}>
              <SplitHeading as="h2" text="Your work could be here." className="display gt gt-violet" style={{ fontSize: 'clamp(44px,5.6vw,84px)' }} />
              <p className="lead">Submit a project and we'll feature it.</p>
              <SubmitButton />
            </div>
          ) : (<>
            {/* Search only helps once there are a lot of projects. */}
            {all.length > 6 && <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 28 }}>
              <label className="field" style={{ minWidth: 'min(100%,280px)' }}><span className="search"><SearchIcon /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects or students" aria-label="Search" style={{ padding: '11px 18px', borderRadius: 999 }} /></span></label>
            </div>}
            {/* Columns stack a short list into the first column, so up to 3 projects sit side by side in a grid instead. */}
            <div ref={grid} key={q} style={list.length <= 3
              ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))', gap: 20, alignItems: 'start' }
              : { columns: list.length === 4 ? '2 300px' : '3 260px', columnGap: 20 }}>   {/* four projects sit as a 2x2 */}
              {list.map((p) => <GalleryTile key={p.id} p={p} i={list.indexOf(p)} onOpen={setIdx} />)}
            </div>
            {!list.length && <p className="lead" style={{ padding: '40px 0' }}>No projects match “{q}”.</p>}
          </>)}
        </div>
      </section>
      {all.length > 0 && <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bg-violet" style={{ borderRadius: 36, padding: 'clamp(28px,6vw,80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 620 }}>
              <p className="eyebrow">Proud of something?</p>
              <SplitHeading as="h2" text="Submit your project" className="display gt gt-violet" style={{ fontSize: 'clamp(44px,5.6vw,84px)' }} />
              <p className="lead" style={{ marginTop: 14 }}>Share your work. We feature new projects in the Student spotlight.</p>
            </div>
            <SubmitButton />
          </div>
        </div>
      </section>}
      {idx !== null && <Lightbox list={list} idx={idx} setIdx={setIdx} />}
    </div>
  );
}

export { Gallery };
