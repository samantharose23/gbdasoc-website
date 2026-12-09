// Works out whether an event is still to come from its dates in DATA.calendar,
// so nobody has to mark events "past" by hand.
// Events with no calendar dates (date still to be announced) fall back to their `status` field.
import { DATA } from '../data.js';

const pad = (n) => String(n).padStart(2, '0');
export const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

export const datesFor = (id) => DATA.calendar.filter((c) => c.id === id).map((c) => c.date).sort();

export function isUpcoming(ev) {
  const dates = datesFor(ev.id);
  if (!dates.length) return ev.status === 'upcoming';
  return dates[dates.length - 1] >= todayISO();
}

// Next date still to come, or '' if none (undated events sort after dated ones).
export const nextDate = (ev) => datesFor(ev.id).find((d) => d >= todayISO()) || '';

// Upcoming first (soonest first, undated last), then past events in the order they are listed in data.js.
export function sortEvents(list) {
  const up = list.filter(isUpcoming).sort((a, b) => (nextDate(a) || '9999').localeCompare(nextDate(b) || '9999'));
  const past = list.filter((e) => !isUpcoming(e));
  return [...up, ...past];
}
