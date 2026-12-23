import { ADHKAR, Dhikr } from '../data/adhkar';
import { ALL_DUAS } from '../data/duas';
import { ayahMarker, BASMALA, getAyahs } from './quran';

const cache = new Map<string, string>();

/** Arabic text of a dhikr, pulling Qur'anic ones from the bundled Mushaf. */
export function arabicOf(d: Dhikr): string {
  if (d.ar) return d.ar;
  if (!d.quran) return '';
  const hit = cache.get(d.id);
  if (hit) return hit;
  const { s, from, to, basmala } = d.quran;
  const ayahs = getAyahs(s, from, to ?? from);
  const body = ayahs.map((a, i) => `${a} ${ayahMarker(from + i)}`).join(' ');
  const text = basmala ? `${BASMALA}\n${body}` : body;
  cache.set(d.id, text);
  return text;
}

const index = new Map<string, Dhikr>();
for (const list of Object.values(ADHKAR)) for (const d of list) index.set(d.id, d);
for (const d of ALL_DUAS) index.set(d.id, d);

export function findDhikr(id: string): Dhikr | undefined {
  return index.get(id);
}

/** Deterministic "of the day" pick. */
export function dayIndex(date: Date, modulo: number): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start.getTime()) / 86400000);
  return ((day % modulo) + modulo) % modulo;
}
