import './lib/luma.js';
import './lib/gsap.js';
import './lib/image-slot.js';
import './fonts.css';
import './styles.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Cursor, Nav, Footer } from './components/core.jsx';
import { useScene, useCurtain } from './components/scene.jsx';
import { LiveCursors } from './components/live-cursors.jsx';
import { consoleHello } from './lib/easter-eggs.js';
import { Home } from './pages/home.jsx';
import { About, Events } from './pages/about-events.jsx';
import { Gallery } from './pages/gallery.jsx';
import { Tour } from './pages/tour.jsx';
import { Podcast, Resources, Contact } from './pages/sponsors-podcast-resources-contact.jsx';

const PAGES = { home: Home, about: About, events: Events, gallery: Gallery, tour: Tour, podcast: Podcast, resources: Resources, contact: Contact };
// The page comes from the address only, so a fresh visit always opens on Home.
const readRoute = () => { const r = location.hash.replace('#/', '') || 'home'; return PAGES[r] ? r : 'home'; };
function App() {
  const [route, setRoute] = React.useState(readRoute);
  React.useEffect(() => { const f = () => { setRoute(readRoute()); window.scrollTo({ top: 0 }); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const [curtain, runCurtain] = useCurtain();
  useScene(route);
  const go = (k) => { if (k === route) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } runCurtain(() => { if (location.hash !== '#/' + k) location.hash = '/' + k; setRoute(k); window.scrollTo({ top: 0 }); }); };
  const P = PAGES[route];
  return (<>
    <Cursor />
    {curtain}
    <Nav route={route} go={go} />
    <main key={route} data-screen-label={route}><P go={go} /></main>
    <Footer go={go} />
    <LiveCursors route={route} />
  </>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
consoleHello();
