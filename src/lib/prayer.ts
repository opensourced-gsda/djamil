import { CalculationMethod, CalculationParameters, Coordinates, Madhab, PrayerTimes, Qibla } from 'adhan';
import { MethodId, PrayerKey, Settings } from './settings';

export const METHODS: { id: MethodId; label: { ar: string; fr: string; en: string } }[] = [
  { id: 'Algeria', label: { ar: 'الجزائر (وزارة الشؤون الدينية)', fr: 'Algérie (Ministère des Affaires religieuses)', en: 'Algeria (Ministry of Religious Affairs)' } },
  { id: 'Morocco', label: { ar: 'المغرب', fr: 'Maroc', en: 'Morocco' } },
  { id: 'Tunisia', label: { ar: 'تونس', fr: 'Tunisie', en: 'Tunisia' } },
  { id: 'France', label: { ar: 'فرنسا (12°)', fr: 'France (UOIF 12°)', en: 'France (UOIF 12°)' } },
  { id: 'MuslimWorldLeague', label: { ar: 'رابطة العالم الإسلامي', fr: 'Ligue islamique mondiale', en: 'Muslim World League' } },
  { id: 'Egyptian', label: { ar: 'الهيئة المصرية العامة للمساحة', fr: 'Égypte', en: 'Egyptian General Authority' } },
  { id: 'UmmAlQura', label: { ar: 'أم القرى (مكة)', fr: 'Umm al-Qura (La Mecque)', en: 'Umm al-Qura (Makkah)' } },
  { id: 'Karachi', label: { ar: 'جامعة العلوم الإسلامية، كراتشي', fr: 'Karachi', en: 'Karachi' } },
  { id: 'NorthAmerica', label: { ar: 'أمريكا الشمالية (ISNA)', fr: 'Amérique du Nord (ISNA)', en: 'North America (ISNA)' } },
  { id: 'Dubai', label: { ar: 'دبي', fr: 'Dubaï', en: 'Dubai' } },
  { id: 'Kuwait', label: { ar: 'الكويت', fr: 'Koweït', en: 'Kuwait' } },
  { id: 'Qatar', label: { ar: 'قطر', fr: 'Qatar', en: 'Qatar' } },
  { id: 'Turkey', label: { ar: 'تركيا (ديانت)', fr: 'Turquie (Diyanet)', en: 'Turkey (Diyanet)' } },
  { id: 'Singapore', label: { ar: 'سنغافورة', fr: 'Singapour', en: 'Singapore' } },
  { id: 'MoonsightingCommittee', label: { ar: 'لجنة رؤية الهلال', fr: 'Moonsighting Committee', en: 'Moonsighting Committee' } },
];

function custom(fajr: number, isha: number): CalculationParameters {
  const p = CalculationMethod.Other();
  p.fajrAngle = fajr;
  p.ishaAngle = isha;
  return p;
}

export function paramsFor(method: MethodId): CalculationParameters {
  switch (method) {
    case 'Algeria':
      return custom(18, 17);
    case 'Morocco':
      return custom(19, 17);
    case 'Tunisia':
      return custom(18, 18);
    case 'France':
      return custom(12, 12);
    default:
      return CalculationMethod[method]();
  }
}

export function methodForCountry(code?: string): MethodId {
  switch ((code ?? '').toUpperCase()) {
    case 'DZ':
      return 'Algeria';
    case 'MA':
      return 'Morocco';
    case 'TN':
      return 'Tunisia';
    case 'FR':
    case 'BE':
    case 'CH':
    case 'LU':
      return 'France';
    case 'SA':
    case 'YE':
      return 'UmmAlQura';
    case 'EG':
    case 'LY':
    case 'SD':
      return 'Egyptian';
    case 'PK':
    case 'IN':
    case 'BD':
    case 'AF':
      return 'Karachi';
    case 'US':
    case 'CA':
      return 'NorthAmerica';
    case 'AE':
      return 'Dubai';
    case 'KW':
      return 'Kuwait';
    case 'QA':
      return 'Qatar';
    case 'TR':
      return 'Turkey';
    case 'SG':
    case 'MY':
    case 'ID':
      return 'Singapore';
    default:
      return 'MuslimWorldLeague';
  }
}

export type DayTimes = {
  date: Date;
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
};

export function computeTimes(settings: Settings, date: Date): DayTimes | null {
  if (!settings.location) return null;
  const coords = new Coordinates(settings.location.latitude, settings.location.longitude);
  const params = paramsFor(settings.method);
  params.madhab = settings.madhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  params.adjustments = { ...params.adjustments, ...settings.adjustments };
  const pt = new PrayerTimes(coords, date, params);
  return {
    date,
    fajr: pt.fajr,
    sunrise: pt.sunrise,
    dhuhr: pt.dhuhr,
    asr: pt.asr,
    maghrib: pt.maghrib,
    isha: pt.isha,
  };
}

export const ROWS: (PrayerKey | 'sunrise')[] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

/** Next prayer (sunrise excluded) from `now`, looking into tomorrow if needed. */
export function nextPrayer(settings: Settings, now: Date): { key: PrayerKey; time: Date } | null {
  const today = computeTimes(settings, now);
  if (!today) return null;
  const order: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  for (const k of order) {
    if (today[k].getTime() > now.getTime()) return { key: k, time: today[k] };
  }
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const t = computeTimes(settings, tomorrow)!;
  return { key: 'fajr', time: t.fajr };
}

/** Previous prayer (for the progress bar), looking into yesterday if needed. */
export function previousPrayer(settings: Settings, now: Date): { key: PrayerKey; time: Date } | null {
  const today = computeTimes(settings, now);
  if (!today) return null;
  const order: PrayerKey[] = ['isha', 'maghrib', 'asr', 'dhuhr', 'fajr'];
  for (const k of order) {
    if (today[k].getTime() <= now.getTime()) return { key: k, time: today[k] };
  }
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  return { key: 'isha', time: computeTimes(settings, y)!.isha };
}

export const KAABA = { latitude: 21.4225, longitude: 39.8262 };

export function qiblaBearing(lat: number, lon: number): number {
  return Qibla(new Coordinates(lat, lon));
}

export function distanceToKaabaKm(lat: number, lon: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(KAABA.latitude - lat);
  const dLon = toRad(KAABA.longitude - lon);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(KAABA.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Saved locations reference cities by index: once released, only append to this list.
export const CITIES: { name: { ar: string; fr: string; en: string }; lat: number; lon: number; cc: string }[] = [
  { name: { ar: 'الجزائر العاصمة', fr: 'Alger', en: 'Algiers' }, lat: 36.7538, lon: 3.0588, cc: 'DZ' },
  { name: { ar: 'وهران', fr: 'Oran', en: 'Oran' }, lat: 35.6971, lon: -0.6308, cc: 'DZ' },
  { name: { ar: 'قسنطينة', fr: 'Constantine', en: 'Constantine' }, lat: 36.365, lon: 6.6147, cc: 'DZ' },
  { name: { ar: 'عنابة', fr: 'Annaba', en: 'Annaba' }, lat: 36.9, lon: 7.7667, cc: 'DZ' },
  { name: { ar: 'البليدة', fr: 'Blida', en: 'Blida' }, lat: 36.47, lon: 2.8277, cc: 'DZ' },
  { name: { ar: 'سطيف', fr: 'Sétif', en: 'Setif' }, lat: 36.1911, lon: 5.4137, cc: 'DZ' },
  { name: { ar: 'باتنة', fr: 'Batna', en: 'Batna' }, lat: 35.555, lon: 6.1741, cc: 'DZ' },
  { name: { ar: 'تلمسان', fr: 'Tlemcen', en: 'Tlemcen' }, lat: 34.8783, lon: -1.315, cc: 'DZ' },
  { name: { ar: 'بجاية', fr: 'Béjaïa', en: 'Bejaia' }, lat: 36.7509, lon: 5.0567, cc: 'DZ' },
  { name: { ar: 'تيزي وزو', fr: 'Tizi Ouzou', en: 'Tizi Ouzou' }, lat: 36.7169, lon: 4.0497, cc: 'DZ' },
  { name: { ar: 'بسكرة', fr: 'Biskra', en: 'Biskra' }, lat: 34.8504, lon: 5.728, cc: 'DZ' },
  { name: { ar: 'الجلفة', fr: 'Djelfa', en: 'Djelfa' }, lat: 34.6728, lon: 3.263, cc: 'DZ' },
  { name: { ar: 'الشلف', fr: 'Chlef', en: 'Chlef' }, lat: 36.165, lon: 1.3317, cc: 'DZ' },
  { name: { ar: 'مستغانم', fr: 'Mostaganem', en: 'Mostaganem' }, lat: 35.931, lon: 0.0892, cc: 'DZ' },
  { name: { ar: 'سكيكدة', fr: 'Skikda', en: 'Skikda' }, lat: 36.8762, lon: 6.9092, cc: 'DZ' },
  { name: { ar: 'المدية', fr: 'Médéa', en: 'Medea' }, lat: 36.2642, lon: 2.7539, cc: 'DZ' },
  { name: { ar: 'غرداية', fr: 'Ghardaïa', en: 'Ghardaia' }, lat: 32.4909, lon: 3.6735, cc: 'DZ' },
  { name: { ar: 'ورقلة', fr: 'Ouargla', en: 'Ouargla' }, lat: 31.9493, lon: 5.325, cc: 'DZ' },
  { name: { ar: 'بشار', fr: 'Béchar', en: 'Bechar' }, lat: 31.6167, lon: -2.2167, cc: 'DZ' },
  { name: { ar: 'تمنراست', fr: 'Tamanrasset', en: 'Tamanrasset' }, lat: 22.785, lon: 5.5228, cc: 'DZ' },
  { name: { ar: 'سيدي بلعباس', fr: 'Sidi Bel Abbès', en: 'Sidi Bel Abbes' }, lat: 35.19, lon: -0.63, cc: 'DZ' },
  { name: { ar: 'سعيدة', fr: 'Saïda', en: 'Saida' }, lat: 34.83, lon: 0.15, cc: 'DZ' },
  { name: { ar: 'معسكر', fr: 'Mascara', en: 'Mascara' }, lat: 35.4, lon: 0.14, cc: 'DZ' },
  { name: { ar: 'غليزان', fr: 'Relizane', en: 'Relizane' }, lat: 35.74, lon: 0.56, cc: 'DZ' },
  { name: { ar: 'تيارت', fr: 'Tiaret', en: 'Tiaret' }, lat: 35.37, lon: 1.32, cc: 'DZ' },
  { name: { ar: 'الأغواط', fr: 'Laghouat', en: 'Laghouat' }, lat: 33.8, lon: 2.87, cc: 'DZ' },
  { name: { ar: 'الوادي', fr: 'El Oued', en: 'El Oued' }, lat: 33.37, lon: 6.87, cc: 'DZ' },
  { name: { ar: 'تقرت', fr: 'Touggourt', en: 'Touggourt' }, lat: 33.1, lon: 6.06, cc: 'DZ' },
  { name: { ar: 'أدرار', fr: 'Adrar', en: 'Adrar' }, lat: 27.87, lon: -0.29, cc: 'DZ' },
  { name: { ar: 'جيجل', fr: 'Jijel', en: 'Jijel' }, lat: 36.82, lon: 5.77, cc: 'DZ' },
  { name: { ar: 'قالمة', fr: 'Guelma', en: 'Guelma' }, lat: 36.46, lon: 7.43, cc: 'DZ' },
  { name: { ar: 'سوق أهراس', fr: 'Souk Ahras', en: 'Souk Ahras' }, lat: 36.29, lon: 7.95, cc: 'DZ' },
  { name: { ar: 'تبسة', fr: 'Tébessa', en: 'Tebessa' }, lat: 35.4, lon: 8.12, cc: 'DZ' },
  { name: { ar: 'خنشلة', fr: 'Khenchela', en: 'Khenchela' }, lat: 35.44, lon: 7.14, cc: 'DZ' },
  { name: { ar: 'أم البواقي', fr: 'Oum El Bouaghi', en: 'Oum El Bouaghi' }, lat: 35.88, lon: 7.11, cc: 'DZ' },
  { name: { ar: 'المسيلة', fr: 'M’Sila', en: 'M’Sila' }, lat: 35.7, lon: 4.54, cc: 'DZ' },
  { name: { ar: 'برج بوعريريج', fr: 'Bordj Bou Arréridj', en: 'Bordj Bou Arreridj' }, lat: 36.07, lon: 4.76, cc: 'DZ' },
  { name: { ar: 'البويرة', fr: 'Bouira', en: 'Bouira' }, lat: 36.37, lon: 3.9, cc: 'DZ' },
  { name: { ar: 'بومرداس', fr: 'Boumerdès', en: 'Boumerdes' }, lat: 36.76, lon: 3.48, cc: 'DZ' },
  { name: { ar: 'تيبازة', fr: 'Tipaza', en: 'Tipaza' }, lat: 36.59, lon: 2.45, cc: 'DZ' },
  { name: { ar: 'عين الدفلى', fr: 'Aïn Defla', en: 'Ain Defla' }, lat: 36.26, lon: 1.97, cc: 'DZ' },
  { name: { ar: 'تيسمسيلت', fr: 'Tissemsilt', en: 'Tissemsilt' }, lat: 35.61, lon: 1.81, cc: 'DZ' },
  { name: { ar: 'النعامة', fr: 'Naâma', en: 'Naama' }, lat: 33.27, lon: -0.31, cc: 'DZ' },
  { name: { ar: 'البيض', fr: 'El Bayadh', en: 'El Bayadh' }, lat: 33.68, lon: 1.02, cc: 'DZ' },
  { name: { ar: 'إليزي', fr: 'Illizi', en: 'Illizi' }, lat: 26.48, lon: 8.47, cc: 'DZ' },
  { name: { ar: 'تندوف', fr: 'Tindouf', en: 'Tindouf' }, lat: 27.67, lon: -8.15, cc: 'DZ' },
  { name: { ar: 'ميلة', fr: 'Mila', en: 'Mila' }, lat: 36.45, lon: 6.26, cc: 'DZ' },
  { name: { ar: 'الطارف', fr: 'El Tarf', en: 'El Tarf' }, lat: 36.77, lon: 8.31, cc: 'DZ' },
  { name: { ar: 'عين تموشنت', fr: 'Aïn Témouchent', en: 'Ain Temouchent' }, lat: 35.3, lon: -1.14, cc: 'DZ' },
  { name: { ar: 'باريس', fr: 'Paris', en: 'Paris' }, lat: 48.8566, lon: 2.3522, cc: 'FR' },
  { name: { ar: 'ليون', fr: 'Lyon', en: 'Lyon' }, lat: 45.764, lon: 4.8357, cc: 'FR' },
  { name: { ar: 'مرسيليا', fr: 'Marseille', en: 'Marseille' }, lat: 43.2965, lon: 5.3698, cc: 'FR' },
  { name: { ar: 'بروكسل', fr: 'Bruxelles', en: 'Brussels' }, lat: 50.8503, lon: 4.3517, cc: 'BE' },
  { name: { ar: 'لندن', fr: 'Londres', en: 'London' }, lat: 51.5074, lon: -0.1278, cc: 'GB' },
  { name: { ar: 'مونتريال', fr: 'Montréal', en: 'Montreal' }, lat: 45.5017, lon: -73.5673, cc: 'CA' },
  { name: { ar: 'الدار البيضاء', fr: 'Casablanca', en: 'Casablanca' }, lat: 33.5731, lon: -7.5898, cc: 'MA' },
  { name: { ar: 'تونس', fr: 'Tunis', en: 'Tunis' }, lat: 36.8065, lon: 10.1815, cc: 'TN' },
  { name: { ar: 'القاهرة', fr: 'Le Caire', en: 'Cairo' }, lat: 30.0444, lon: 31.2357, cc: 'EG' },
  { name: { ar: 'مكة المكرمة', fr: 'La Mecque', en: 'Makkah' }, lat: 21.4225, lon: 39.8262, cc: 'SA' },
  { name: { ar: 'المدينة المنورة', fr: 'Médine', en: 'Madinah' }, lat: 24.4672, lon: 39.6111, cc: 'SA' },
  { name: { ar: 'دبي', fr: 'Dubaï', en: 'Dubai' }, lat: 25.2048, lon: 55.2708, cc: 'AE' },
  { name: { ar: 'إسطنبول', fr: 'Istanbul', en: 'Istanbul' }, lat: 41.0082, lon: 28.9784, cc: 'TR' },
];
