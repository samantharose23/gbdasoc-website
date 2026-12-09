import React from 'react';
import { sendForm, FORM_ERROR } from '../lib/forms.js';
import { DATA } from '../data.js';
import { Reveal, GlowField, PageHero, SearchIcon } from '../components/core.jsx';
import { SplitHeading } from '../components/scene.jsx';
import { Waveform } from '../components/events.jsx';

function Podcast() {
  const { youtube, spotify } = DATA.podcast;
  // Newest first: highest season, then highest episode number.
  const eps = [...DATA.podcast.episodes].sort((a, b) => b.season - a.season || b.n - a.n);
  const latest = eps[0];
  const seasons = [...new Set(eps.map((e) => e.season))];
  return (
    <div className="page-enter">
      <header data-g="page-hero" style={{ position: 'relative', minHeight: '100vh', background: 'var(--night)', color: '#fff', overflow: 'hidden', display: 'flex', alignItems: 'center', paddingTop: 130, paddingBottom: 80 }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.6 }}><GlowField palette="violet" /></div>
        <div className="wrap" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <p data-g="hero-in" className="eyebrow">GBDA Society podcast</p>
          <SplitHeading text="GBDA On Air" className="display" style={{ fontSize: 'clamp(72px,13vw,210px)', color: '#fff' }} />
          <Reveal delay={150}>
            <div style={{ background: 'rgba(255,255,255,.08)', backdropFilter: 'blur(20px)', borderRadius: 32, padding: 'clamp(20px,3vw,34px)', display: 'flex', flexDirection: 'column', gap: 18, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                <a href={latest.url} target="_blank" rel="noreferrer" aria-label={`Watch episode ${latest.n} on YouTube`} data-hover=""
                  style={{ width: 72, height: 72, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#FF4179,#704BFE)', color: '#fff', fontSize: 24, flexShrink: 0 }}>▶</a>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 13, color: '#C9C9D1' }}>Latest episode</div>
                  <div style={{ fontSize: 'clamp(22px,2.4vw,32px)', letterSpacing: '-0.04em' }}>{latest.title}</div>
                </div>
                <div style={{ fontSize: 14, color: '#C9C9D1', fontVariantNumeric: 'tabular-nums' }}>{latest.dur}</div>
              </div>
              <Waveform bars={72} playing={false} />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a className="btn pink" href={youtube} target="_blank" rel="noreferrer">Watch on YouTube <span className="arr">↗</span></a>
                <a className="btn" href={spotify} target="_blank" rel="noreferrer">Listen on Spotify <span className="arr">↗</span></a>
              </div>
            </div>
          </Reveal>
        </div>
      </header>
      <section className="sect">
        <div className="wrap">
          <Reveal><p className="eyebrow" style={{ marginBottom: 20 }}>All episodes</p></Reveal>
          {seasons.map((sn) => (
          <div key={sn} style={{ marginBottom: 40 }}>
          <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 400, color: 'var(--muted)' }}>Season {sn}</h3>
          {eps.filter((e) => e.season === sn).map((e, i) => (
            <Reveal key={sn + '-' + e.n} delay={Math.min(i, 6) * 60}>
              <a href={e.url} target="_blank" rel="noreferrer" data-hover="" className="hcard"
                style={{ width: 'calc(100% + 40px)', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 24, alignItems: 'center', padding: '28px 20px', margin: '0 -20px', borderRadius: 22, borderTop: '1px solid var(--line)', color: 'var(--ink)' }}>
                <span className="hcard-bg bg-violet" aria-hidden="true" />
                <span className="gt gt-violet" style={{ fontSize: 'clamp(40px,5vw,72px)', fontWeight: 500, letterSpacing: '-0.06em', lineHeight: 1, minWidth: '1.4em' }}>{String(e.n).padStart(2, '0')}</span>
                <span><span style={{ display: 'block', fontSize: 'clamp(20px,2vw,28px)', letterSpacing: '-0.04em' }}>{e.title}</span><span style={{ fontSize: 14, color: 'var(--muted)' }}>Season {e.season} · {e.dur}</span></span>
                <span style={{ width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--ink)', color: 'var(--on-ink)', fontSize: 16 }}>↗</span>
              </a>
            </Reveal>
          ))}
          </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Resources() {
  const D = DATA;
  const [q, setQ] = React.useState('');
  const [cat, setCat] = React.useState('All');
  const cats = ['All', ...Array.from(new Set(D.resources.map((r) => r.cat)))];
  const list = D.resources.filter((r) => (cat === 'All' || r.cat === cat) && (r.title + r.desc).toLowerCase().includes(q.toLowerCase()));
  const tone = { Portfolio: 'violet', 'Co-op': 'sky', Academics: 'sunset', Campus: 'sky', Wellness: 'sunset', Society: 'violet' };
  return (
    <div className="page-enter">
      <PageHero eyebrow="Your GBDA" title="Resources" grad="violet" palette="mix" lead="Guides and links to get you through the program." />
      <section className="sect" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 30 }}>
            <label className="field" style={{ maxWidth: 560 }}><span className="label">Search</span><span className="search"><SearchIcon /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “portfolio” or “co-op”" /></span></label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{cats.map((c) => <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}</div>
          </div>
          <div>
            {list.map((r, i) => (
              <a key={r.title} href={r.href} target="_blank" rel="noreferrer" className="page-enter hcard" data-hover=""
                style={{ animationDelay: i * 40 + 'ms', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 20, alignItems: 'center', padding: '24px 20px', margin: '0 -20px', borderRadius: 22, borderTop: '1px solid var(--line)', color: 'var(--ink)' }}>
                <span className={`hcard-bg bg-${tone[r.cat]}`} aria-hidden="true" />
                <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span className={`pill ${tone[r.cat] === 'sky' ? 'sky' : tone[r.cat] === 'violet' ? 'violet' : ''}`} style={{ alignSelf: 'flex-start', fontSize: 13 }}>{r.cat}</span>
                  <span style={{ fontSize: 'clamp(22px,2.4vw,32px)', letterSpacing: '-0.04em', fontWeight: 500 }}>{r.title}</span>
                  <span style={{ fontSize: 15, color: 'var(--ink-2)' }}>{r.desc}</span>
                </span>
                <span style={{ fontSize: 28 }}>↗</span>
              </a>
            ))}
            {!list.length && <p className="lead" style={{ padding: '40px 0' }}>Nothing matches “{q}”. Try another word.</p>}
          </div>
        </div>
      </section>
    </div>
  );
}

function Contact() {
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState('');
  const [name, setName] = React.useState('');
  return (
    <div className="page-enter">
      <PageHero eyebrow="Say hi to" title="GBDA Society" grad="sky" palette="sky" lead="Questions, ideas or collabs? Drop us a message or DM us on Instagram." />
      <section className="sect" style={{ paddingTop: 20 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 'clamp(30px,5vw,70px)', alignItems: 'start' }}>
          <div className="bg-sky" style={{ borderRadius: 36, padding: 'clamp(24px,4vw,48px)' }}>
            {sent ? (
              <div className="page-enter" style={{ minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
                <h2 className="display gt gt-sky" style={{ fontSize: 'clamp(48px,6vw,84px)' }}>{sent === 'email' ? 'Almost there' : 'Message sent!'}</h2>
                <p className="lead">{sent === 'email' ? `Your email app opened with your message ready${name ? `, ${name.split(' ')[0]}` : ''}. Press send and we usually reply within a few days.` : `Thanks${name ? `, ${name.split(' ')[0]}` : ''}. We usually reply within a few days.`}</p>
                <button className="btn ghost" style={{ alignSelf: 'flex-start' }} onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={async (e) => { e.preventDefault(); setErr(''); try { setSent(await sendForm(e.currentTarget, { form: 'Contact' })); } catch (x) { console.error(x); setErr(FORM_ERROR); } }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <label className="field"><span className="label">Name</span><input name="name" value={name} onChange={(e) => setName(e.target.value)} required /></label>
                <label className="field"><span className="label">Email</span><input name="email" type="email" required /></label>
                <label className="field"><span className="label">Message</span><textarea name="message" required /></label>
                <button className="btn" style={{ alignSelf: 'flex-start' }}>Send message <span className="arr">→</span></button>
                {err && <p role="alert" style={{ margin: 0, color: 'var(--pink-text)' }}>{err}</p>}
              </form>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[['Email', 'gbdasoc@gmail.com', 'mailto:gbdasoc@gmail.com'], ['Instagram', '@gbdasoc', 'https://www.instagram.com/gbdasoc/'], ['LinkedIn', 'GBDA Society', 'https://www.linkedin.com/company/gbda-society/'], ['Discord', 'GBDA Society server', 'https://discord.com/invite/ESfdWT8'], ['YouTube', '@gbdasoc', 'https://www.youtube.com/@gbdasoc'], ['Spotify', 'GBDA On Air', DATA.podcast.spotify], ['Find us', '125 St Patrick St, Stratford, ON', 'https://www.google.com/maps/search/?api=1&query=125+St+Patrick+St+Stratford+ON']].map(([k, v, h], i) => (
              <Reveal key={k} delay={i * 90}>
                <a href={h || '#'} target={h ? '_blank' : undefined} rel="noreferrer" onClick={h ? undefined : (e) => e.preventDefault()} data-hover=""
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, padding: '28px 0', borderTop: '1px solid var(--line)', color: 'var(--ink)' }}>
                  <span><span className="label" style={{ display: 'block', marginBottom: 6 }}>{k}</span><span style={{ fontSize: 'clamp(24px,2.6vw,36px)', letterSpacing: '-0.045em', fontWeight: 500 }}>{v}</span></span>
                  <span style={{ fontSize: 26 }}>{h ? '↗' : '📍'}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <PartnerWithUs />
    </div>
  );
}

// Contact page: sponsorship ask plus the partners we have worked with (DATA.sponsorship in data.js).
function PartnerWithUs() {
  const { form, partners } = DATA.sponsorship;
  return (
    <section className="sect" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="bg-sunset" style={{ borderRadius: 36, padding: 'clamp(32px,6vw,80px)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 680 }}>
            <p className="eyebrow">Want to sponsor an event?</p>
            <SplitHeading as="h2" text="Partner with us" className="display gt gt-violet" style={{ fontSize: 'clamp(44px,5.6vw,84px)' }} />
          </div>
          <a className="btn" href={form} target="_blank" rel="noreferrer">Open the sponsorship form <span className="arr">↗</span></a>
          {partners.length > 0 && (
            <div className="partners">
              <p className="partners-h">Past partners</p>
              <ul>
                {partners.map((x) => (
                  <li key={x.name + x.what}>
                    {x.logo ? <img src={x.logo} alt={x.name} loading="lazy" decoding="async" /> : <strong className="partners-word">{x.name}</strong>}
                    <span>{x.what}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { Podcast, Resources, Contact };
