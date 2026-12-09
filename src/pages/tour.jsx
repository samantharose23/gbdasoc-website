import React from 'react';
import { Magnetic, PageHero } from '../components/core.jsx';
import { SplitHeading } from '../components/scene.jsx';
import { FloorExplorer } from '../components/floor-explorer.jsx';
import { FirstDayRoute } from '../components/first-day-route.jsx';
import '../components/tour.css';

// Tours are run by the school, not the society, so the call to action points at its request form.
const BOOK_TOUR = 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/visit-us';

// The school's own tour video, from its YouTube channel. Visitors see a sharp cover photo first
// and YouTube only loads when they press play.
const TOUR_VIDEO_ID = 'E8CrUbgS7aQ';
const COVER = {
  src: '/images/tour/video-cover.jpg',
  alt: 'The Stratford School building against a blue sky, with Waterloo banners outside the glass atrium',
  credit: 'Photo: University of Waterloo Stratford Campus, CC BY-SA 2.0',
  href: 'https://commons.wikimedia.org/wiki/File:University_of_Waterloo_Stratford_School_Building.jpg',
};

function TourVideo() {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="tv">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${TOUR_VIDEO_ID}?autoplay=1&rel=0`} title="Virtual tour of the Stratford School"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" />
        ) : (
          <button className="tv-cover" onClick={() => setPlaying(true)} aria-label="Play the virtual tour video">
            <img src={COVER.src} alt={COVER.alt} loading="lazy" decoding="async" />
            <span className="tv-shade" />
            <span className="tv-play" aria-hidden="true">▶</span>
            <span className="tv-label">Virtual tour of the Stratford School</span>
          </button>
        )}
      </div>
      {!playing && <a className="tv-credit" href={COVER.href} target="_blank" rel="noreferrer">{COVER.credit}</a>}
    </div>
  );
}

function Tour() {
  return (
    <div className="page-enter">
      <PageHero eyebrow="Welcome to" title="Stratford Campus" grad="sky" palette="sky"
        lead="New to GBDA? This is the building where you'll spend most of your time. Explore it floor by floor, then follow the route for your first day." />
      <FloorExplorer />
      <FirstDayRoute />

      <section className="sect" style={{ paddingTop: 20, paddingBottom: 'clamp(40px,6vw,80px)' }}>
        <div className="wrap">
          <div style={{ marginBottom: 24 }}>
            <p className="eyebrow">Watch the</p>
            <SplitHeading as="h2" text="Video tour" className="display gt gt-violet" style={{ fontSize: 'clamp(48px,6.4vw,96px)' }} />
          </div>
          <TourVideo />
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bg-sunset" style={{ borderRadius: 36, padding: 'clamp(32px,6vw,80px)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p className="eyebrow">Want the real thing?</p>
              <SplitHeading as="h2" text="See it in person" className="display gt gt-violet" style={{ fontSize: 'clamp(44px,5.6vw,84px)' }} />
            </div>
            <Magnetic><a className="btn pink" href={BOOK_TOUR} target="_blank" rel="noreferrer">Book a tour with the school <span className="arr">↗</span></a></Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}

export { Tour };
