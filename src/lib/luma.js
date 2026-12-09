// Merges events from the society's Luma calendar (src/luma-events.json, written by
// scripts/sync-luma.mjs) into DATA.events and DATA.calendar, once, at startup.
// - An event in data.js that is also on Luma keeps its own wording and gains the Luma RSVP link,
//   plus Luma's date if data.js has none for it.
// - A Luma event with no match in data.js is added as its own event card.
import { DATA } from '../data.js';
import LUMA from '../luma-events.json';
import SCHOOL from '../school-events.json';

export const LUMA_SUBSCRIBE = `webcal://api.lu.ma/ics/get?entity=calendar&id=${DATA.luma.calendarId}`;

// Waterloo terms: Winter Jan-Apr, Spring May-Aug, Fall Sep-Dec.
const termOf = (date) => { const [y, m] = date.split('-').map(Number); return (m <= 4 ? 'W' : m <= 8 ? 'S' : 'F') + String(y).slice(2); };

const STOP = new Set(['gbda', 'society', 'soc', 'the', 'and', 'with', 'event']);
const words = (s) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)));
const sameEvent = (ev, l) => {
  if (ev.luma) return ev.luma === l.slug;
  if (ev.host || ev.term !== termOf(l.date)) return false;
  const a = words(ev.title);
  return [...words(l.title)].some((w) => a.has(w));
};

const THEMES = ['sky', 'sunset', 'violet'];
const added = [];
// Safe to run more than once (the dev server re-runs this file on save): skip anything already merged.
const hasCal = (id, date) => DATA.calendar.some((c) => c.id === id && c.date === date);
LUMA.forEach((l) => {
  const id = 'luma-' + l.slug;
  if (DATA.events.some((ev) => ev.id === id || ev.rsvp === l.url)) return;
  const match = DATA.events.find((ev) => !ev.rsvp && sameEvent(ev, l));
  if (match) {
    match.rsvp = l.url;
    if (!DATA.calendar.some((c) => c.id === match.id)) DATA.calendar.push({ date: l.date, id: match.id, time: l.time });
    return;
  }
  if (hasCal(id, l.date)) return;
  added.push({ id, term: termOf(l.date), theme: THEMES[added.length % 3], eyebrow: 'On Luma', title: l.title, blurb: l.blurb || 'Details and RSVP on Luma.', when: l.when, where: l.where, rsvp: l.url, _date: l.date });
  DATA.calendar.push({ date: l.date, id, time: l.time });
});
// Newest first, after the hand-written events, so older terms stay at the end of the list.
added.sort((a, b) => b._date.localeCompare(a._date)).forEach(({ _date, ...ev }) => DATA.events.push(ev));

// Stratford School events from the school's iCal feed (src/school-events.json), shown as school events.
SCHOOL.forEach((e) => {
  const id = 'school-' + e.uid;
  if (DATA.events.some((ev) => ev.id === id)) return;
  DATA.events.push({ id, term: termOf(e.date), theme: 'clean', host: 'Stratford School event', tag: 'Stratford School', eyebrow: 'Stratford School', title: e.title, blurb: e.blurb || 'Details on the Stratford School website.', when: e.when, where: e.where, post: e.url });
  DATA.calendar.push({ date: e.date, id, time: e.time });
});
