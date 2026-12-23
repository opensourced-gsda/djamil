import surahsJson from '../data/surahs.json';

export type SurahInfo = {
  n: number;
  ar: string;
  tr: string;
  en: string;
  fr: string;
  type: 'meccan' | 'medinan';
  v: number;
};

export const SURAHS = surahsJson as SurahInfo[];

let cache: string[][] | null = null;

/** Uthmani text, loaded on first use (≈1.3 MB). verses[surah-1][ayah-1] */
export function quranText(): string[][] {
  if (!cache) cache = require('../data/quran-text.json') as string[][];
  return cache;
}

export function getAyahs(surah: number, from: number, to: number = from): string[] {
  return quranText()[surah - 1].slice(from - 1, to);
}

export const BASMALA = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';

/** Remove diacritics/tatweel and normalise alef forms, for searching. */
export function normalizeArabic(s: string): string {
  return s
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

export function ayahMarker(n: number): string {
  return '\uFD3F' + String(n) + '\uFD3E';
}
