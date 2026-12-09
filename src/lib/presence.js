// Live cursors: shares each visitor's cursor with everyone else on the site, like Figma multiplayer.
//
// With VITE_LIVEBLOCKS_KEY set (a free Liveblocks public key), cursors travel between real visitors.
// Without it, cursors only travel between tabs of the same browser (BroadcastChannel), which is
// enough to try it out locally. Nothing personal is shared: each visitor gets a random
// design-themed name and colour for this browser session.

const KEY = import.meta.env.VITE_LIVEBLOCKS_KEY;
const ROOM = 'gbda-site';

const ADJ = ['Kerning', 'Pixel', 'Bezier', 'Gradient', 'Vector', 'Serif', 'Hex', 'Grid', 'Opacity', 'Layer', 'Frame', 'Hover'];
const ANIMAL = ['Otter', 'Fox', 'Moth', 'Owl', 'Frog', 'Seal', 'Heron', 'Koala', 'Lynx', 'Panda', 'Gecko', 'Orca'];
const COLORS = ['#FF4179', '#704BFE', '#2888FF', '#FF7A45', '#16B886', '#E0A100', '#D43FD6', '#00A6C8'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function identity() {
  try {
    const saved = JSON.parse(sessionStorage.getItem('gbda-me'));
    if (saved && saved.name && saved.color) return saved;
  } catch (e) { /* fall through */ }
  const me = { name: `${pick(ADJ)} ${pick(ANIMAL)}`, color: pick(COLORS) };
  try { sessionStorage.setItem('gbda-me', JSON.stringify(me)); } catch (e) { /* private mode */ }
  return me;
}

// Returns { update(presence), ping(event), leave() }.
// onOthers receives [{ id, name, color, route, x, y }]; onPing receives { id, color, route, x, y }.
export async function connect(initial, { onOthers, onPing }) {
  if (KEY) {
    try { return await connectLiveblocks(initial, onOthers, onPing); }
    catch (e) { console.warn('Live cursors: could not reach Liveblocks, using this browser only.', e); }
  }
  return connectLocal(initial, onOthers, onPing);
}

async function connectLiveblocks(initial, onOthers, onPing) {
  const { createClient } = await import('@liveblocks/client');
  const client = createClient({ publicApiKey: KEY, throttle: 40, lostConnectionTimeout: 10000 });
  const { room, leave } = client.enterRoom(ROOM, { initialPresence: initial });
  const offOthers = room.subscribe('others', (others) => {
    onOthers(others.filter((o) => o.presence && o.presence.name).map((o) => ({ id: o.connectionId, ...o.presence })));
  });
  const offEvent = room.subscribe('event', ({ event, connectionId }) => {
    if (event && event.type === 'ping') onPing({ id: connectionId, ...event });
  });
  return {
    update: (p) => room.updatePresence(p),
    ping: (e) => room.broadcastEvent({ type: 'ping', ...e }),
    leave: () => { offOthers(); offEvent(); leave(); },
  };
}

function connectLocal(initial, onOthers, onPing) {
  if (typeof BroadcastChannel !== 'function') return { update() {}, ping() {}, leave() {} };
  const ch = new BroadcastChannel('gbda-cursors');
  const id = Math.random().toString(36).slice(2);
  const others = new Map();
  let me = { ...initial };
  const emit = () => onOthers([...others.values()].map(({ seen, ...o }) => o));
  const send = (type, data) => ch.postMessage({ type, id, ...data });
  ch.onmessage = ({ data: m }) => {
    if (!m || m.id === id) return;
    if (m.type === 'bye') { others.delete(m.id); emit(); return; }
    if (m.type === 'ping') { onPing(m); return; }
    if (m.type === 'hello') send('presence', { presence: me });
    if (m.presence) { others.set(m.id, { id: m.id, ...m.presence, seen: Date.now() }); emit(); }
  };
  send('hello', { presence: me });
  // Heartbeat, and forget tabs that went quiet (closed without saying goodbye).
  const beat = setInterval(() => {
    send('presence', { presence: me });
    let changed = false;
    others.forEach((o, k) => { if (Date.now() - o.seen > 6000) { others.delete(k); changed = true; } });
    if (changed) emit();
  }, 2000);
  const bye = () => send('bye');
  addEventListener('pagehide', bye);
  return {
    update: (p) => { me = { ...me, ...p }; send('presence', { presence: me }); },
    ping: (e) => send('ping', e),
    leave: () => { bye(); clearInterval(beat); removeEventListener('pagehide', bye); ch.close(); },
  };
}
