import { FastType } from '../data/fasting';
import { toHijri } from './hijri';

export type FastDay = {
  date: Date; // local midnight
  hijri: { year: number; month: number; day: number };
  types: FastType[];
  /** periods that start on this day (single reminder) */
  starts: FastType[];
};

export type FastingPrefs = {
  enabled: boolean;
  types: Record<FastType, boolean>;
  reminderHour: number; // evening before, local hour
  suhur: boolean; // reminder before Fajr on fasting days
  suhurMinutes: number;
};

export const DEFAULT_FASTING: FastingPrefs = {
  enabled: true,
  types: {
    ramadan: true,
    monday_thursday: true,
    white_days: true,
    arafat: true,
    ashura: true,
    shawwal: true,
    dhulhijja: true,
  },
  reminderHour: 21,
  suhur: false,
  suhurMinutes: 45,
};

/** Days on which fasting is forbidden: Eid al-Fitr, Eid al-Adha, days of Tashriq. */
export function isForbidden(h: { month: number; day: number }): boolean {
  return (h.month === 10 && h.day === 1) || (h.month === 12 && h.day >= 10 && h.day <= 13);
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Fasting info for one day (all types, unfiltered). */
export function fastInfoFor(date: Date, hijriOffset: number): FastDay {
  const d = startOfDay(date);
  const h = toHijri(d, hijriOffset);
  const types: FastType[] = [];
  const starts: FastType[] = [];
  if (!isForbidden(h)) {
    if (h.month === 9) types.push('ramadan');
    else {
      const wd = d.getDay();
      if (wd === 1 || wd === 4) types.push('monday_thursday');
      if (h.day >= 13 && h.day <= 15) types.push('white_days');
      if (h.month === 12 && h.day === 9) types.push('arafat');
      if (h.month === 1 && (h.day === 9 || h.day === 10)) types.push('ashura');
    }
    if (h.month === 10 && h.day === 2) starts.push('shawwal');
    if (h.month === 12 && h.day === 1) starts.push('dhulhijja');
  }
  return { date: d, hijri: h, types, starts };
}

/** Upcoming days with at least one enabled fast or period start, from `from` (inclusive). */
export function upcomingFasts(prefs: FastingPrefs, hijriOffset: number, from: Date, days: number): FastDay[] {
  const out: FastDay[] = [];
  const base = startOfDay(from);
  for (let i = 0; i < days; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const info = fastInfoFor(d, hijriOffset);
    const types = info.types.filter((x) => prefs.types[x]);
    const starts = info.starts.filter((x) => prefs.types[x]);
    if (types.length || starts.length) out.push({ ...info, types, starts });
  }
  return out;
}
