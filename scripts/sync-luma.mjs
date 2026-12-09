// Pulls the society's events from its public Luma calendar feed into src/luma-events.json.
// Runs before every `npm run dev` and `npm run build`. If Luma can't be reached, the last
// saved file is kept, so the site still builds offline.
import { writeFile } from 'node:fs/promises';
import { DATA } from '../src/data.js';

const OUT = new URL('../src/luma-events.json', import.meta.url);
const FEED = `https://api.lu.ma/ics/get?entity=calendar&id=${DATA.luma.calendarId}`;
const TZ = 'America/Toronto';

// Undo iCalendar line folding and text escaping.
const unfold = (s) => s.replace(/\r/g, '').replace(/\n[ \t]/g, '');
const unescape = (s) => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');

function parse(ics) {
  return unfold(ics).split('BEGIN:VEVENT').slice(1).map((block) => {
    const get = (k) => { const m = block.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, 'm')); return m ? unescape(m[1]) : ''; };
    const stamp = (v) => new Date(v.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, '$1-$2-$3T$4:$5:$6Z'));
    return { uid: get('UID'), title: get('SUMMARY'), start: stamp(get('DTSTART')), end: stamp(get('DTEND')), location: get('LOCATION'), description: get('DESCRIPTION') };
  });
}

const fmt = (d, opts) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, ...opts }).formatToParts(d).reduce((o, p) => ((o[p.type] = p.value), o), {});
const localDate = (d) => { const p = fmt(d, { year: 'numeric', month: '2-digit', day: '2-digit' }); return `${p.year}-${p.month}-${p.day}`; };
const clock = (d) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(d).replace(/\s/g, '');
const dayLabel = (d) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).format(d).replace(',', '');

function toEvent(e) {
  const url = (e.description.match(/https:\/\/(?:lu\.ma|luma\.com)\/[\w-]+/) || [])[0] || '';
  const hosted = (e.description.match(/Hosted by [^\n]+/) || [])[0] || '';
  const place = /^https?:/.test(e.location) ? '' : e.location.split(',')[0].trim();
  const time = `${clock(e.start)} - ${clock(e.end)}`;
  return {
    uid: e.uid.replace(/@.*/, ''),
    slug: url.split('/').pop(),
    title: e.title.replace(/^GBDA Society\s*[-–]\s*/i, ''),
    date: localDate(e.start),
    time,
    when: `${dayLabel(e.start)}\n${time}`,
    where: place || 'Details on Luma',
    blurb: hosted,
    url,
  };
}

try {
  const res = await fetch(FEED, { headers: { 'user-agent': 'gbda-society-site' } });
  if (!res.ok) throw new Error('Luma returned ' + res.status);
  const events = parse(await res.text()).filter((e) => e.title && !isNaN(e.start)).map(toEvent).sort((a, b) => a.date.localeCompare(b.date));
  await writeFile(OUT, JSON.stringify(events, null, 2) + '\n');
  console.log(`Luma: synced ${events.length} events.`);
} catch (err) {
  console.warn(`Luma: could not sync (${err.message}). Using the last saved events.`);
}

// Stratford School events (the school's public iCal feed), shown on the calendars as school events.
// Their times are written in Toronto local time (TZID) or as all-day dates, so they get their own reader.
const SCHOOL_FEED = 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/events/ical';
const SCHOOL_OUT = new URL('../src/school-events.json', import.meta.url);

function readLocal(v) {
  const m = v.match(/(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d))?/);
  if (!m) return null;
  return { date: `${m[1]}-${m[2]}-${m[3]}`, h: m[4] ? +m[4] : null, min: m[5] ? +m[5] : 0 };
}
const ampm = (t) => (t.h === null ? '' : `${((t.h + 11) % 12) + 1}:${String(t.min).padStart(2, '0')}${t.h < 12 ? 'AM' : 'PM'}`);

// "Stratford School of Interaction Design and Business - Media Services 125 St. Patrick…" becomes "Media Services".
function placeOf(loc) {
  const name = loc.split(/\s\d+\s/)[0].trim();
  if (!name) return '';
  const part = name.includes(' - ') ? name.split(' - ').pop().trim() : name;
  return /^(Stratford Campus|Stratford School of Interaction Design and Business)$/.test(part) ? 'Stratford School' : part;
}

function schoolEvents(ics) {
  return unfold(ics).split('BEGIN:VEVENT').slice(1).map((block) => {
    const get = (k) => { const m = block.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, 'm')); return m ? unescape(m[1]) : ''; };
    const s = readLocal(get('DTSTART')), e = readLocal(get('DTEND'));
    if (!s) return null;
    const time = s.h === null ? 'All day' : `${ampm(s)}${e && e.h !== null ? ' - ' + ampm(e) : ''}`;
    const day = new Date(`${s.date}T12:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');
    const desc = get('DESCRIPTION').replace(/\s+/g, ' ').trim();
    const room = (desc.match(/\b(DMS \d{4}|RM \d{4})\b/) || [])[1] || '';
    return {
      uid: get('UID'), title: get('SUMMARY').replace(/&amp;/g, '&'), date: s.date, time, when: `${day}\n${time}`,
      where: placeOf(get('LOCATION')) || room || 'Stratford School', blurb: desc.length > 220 ? desc.slice(0, 217).replace(/\s\S*$/, '') + '…' : desc, url: get('URL'),
    };
  }).filter((x) => x && x.title).sort((a, b) => a.date.localeCompare(b.date));
}

try {
  const res = await fetch(SCHOOL_FEED, { headers: { 'user-agent': 'gbda-society-site' } });
  if (!res.ok) throw new Error('school feed returned ' + res.status);
  const events = schoolEvents(await res.text());
  await writeFile(SCHOOL_OUT, JSON.stringify(events, null, 2) + '\n');
  console.log(`Stratford School: synced ${events.length} events.`);
} catch (err) {
  console.warn(`Stratford School: could not sync (${err.message}). Using the last saved events.`);
}
