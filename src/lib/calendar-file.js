// Turns an event's dates (from DATA.calendar) into an .ics file that any calendar app can open.
// Times like "12:00PM - 1:00PM" become timed events. Anything else becomes an all-day event.
import { DATA } from '../data.js';

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s || '').replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

// "1:30PM" -> [13, 30]
function clock(t) {
  const m = t && t.match(/(\d{1,2}):(\d{2})\s*([AP]M)/i);
  if (!m) return null;
  return [(+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0), +m[2]];
}

function nextDay(ymd) {
  const d = new Date(ymd + 'T12:00:00');
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

// Dates still to come for this event.
export function upcomingDates(id) {
  return DATA.calendar.filter((c) => c.id === id && c.date >= today());
}

export function downloadCalendarFile(ev) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GBDA Society//Events//EN'];
  upcomingDates(ev.id).forEach((c, i) => {
    const day = c.date.replace(/-/g, '');
    const [from, to] = (c.time || '').split(/\s*-\s*/);
    const s = clock(from), e = clock(to);
    lines.push('BEGIN:VEVENT', `UID:${ev.id}-${day}-${i}@gbdasoc`, `DTSTAMP:${stamp}`);
    if (s && e) lines.push(`DTSTART:${day}T${pad(s[0])}${pad(s[1])}00`, `DTEND:${day}T${pad(e[0])}${pad(e[1])}00`);
    else lines.push(`DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${nextDay(c.date)}`);
    lines.push(`SUMMARY:${esc(ev.title)}`, `LOCATION:${esc(ev.where)}`, `DESCRIPTION:${esc(ev.blurb)}`, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
