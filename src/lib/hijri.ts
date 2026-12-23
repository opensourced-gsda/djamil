import { Lang, num } from './i18n';

// Tabular (arithmetical) Islamic calendar. Can differ by ±1 day from the
// official moon-sighting calendar, so the user can apply an offset in settings.
const ISLAMIC_EPOCH = 1948439.5;

function gregorianToJD(y: number, m: number, d: number): number {
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
}

function islamicToJD(y: number, m: number, d: number): number {
  return d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + ISLAMIC_EPOCH - 1;
}

export function toHijri(date: Date, offsetDays = 0) {
  const shifted = new Date(date.getTime() + offsetDays * 86400000);
  const jd = Math.floor(gregorianToJD(shifted.getFullYear(), shifted.getMonth() + 1, shifted.getDate())) + 0.5;
  const year = Math.floor((30 * (jd - ISLAMIC_EPOCH) + 10646) / 10631);
  const month = Math.min(12, Math.ceil((jd - (29 + islamicToJD(year, 1, 1))) / 29.5) + 1);
  const day = jd - islamicToJD(year, month, 1) + 1;
  return { year, month, day };
}

const months = {
  ar: ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'],
  fr: ['Mouharram', 'Safar', 'Rabi al-Awwal', 'Rabi ath-Thani', 'Joumada al-Oula', 'Joumada ath-Thania', 'Rajab', 'Chaabane', 'Ramadan', 'Chawwal', 'Dhou al-Qida', 'Dhou al-Hijja'],
  en: ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qa'dah", 'Dhu al-Hijjah'],
};

export function formatHijri(lang: Lang, date: Date, offsetDays = 0): string {
  const h = toHijri(date, offsetDays);
  const suffix = lang === 'ar' ? 'هـ' : 'AH';
  return `${num(lang, h.day)} ${months[lang][h.month - 1]} ${num(lang, h.year)} ${suffix}`;
}
