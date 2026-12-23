// Recommended (sunnah) and obligatory fasts, with their evidence.
// Arabic hadith texts from the collections cited; FR/EN are meaning translations
// written for this app. ⚠️ Have them reviewed by a qualified person before release.

import type { T3 } from './adhan';

export type FastType = 'ramadan' | 'monday_thursday' | 'white_days' | 'arafat' | 'ashura' | 'shawwal' | 'dhulhijja';

export type FastInfo = {
  id: FastType;
  title: T3;
  when: T3;
  hadith: { ar: string; fr: string; en: string; source: string };
  /** true = one reminder per fasting day; false = a single reminder when the period starts */
  daily: boolean;
};

const t = (ar: string, fr: string, en: string): T3 => ({ ar, fr, en });

export const FASTS: FastInfo[] = [
  {
    id: 'ramadan',
    daily: true,
    title: t('صيام رمضان', 'Ramadan', 'Ramadan'),
    when: t('شهر رمضان كاملًا (فرض)', 'Tout le mois de Ramadan (obligatoire)', 'The whole month of Ramadan (obligatory)'),
    hadith: {
      ar: '«مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»',
      fr: '« Celui qui jeûne le Ramadan avec foi et en espérant la récompense d’Allah, ses péchés passés lui sont pardonnés. »',
      en: '“Whoever fasts Ramadan out of faith and seeking reward, his previous sins are forgiven.”',
      source: 'Al-Bukhari 38, Muslim 760',
    },
  },
  {
    id: 'monday_thursday',
    daily: true,
    title: t('الاثنين والخميس', 'Lundi et jeudi', 'Monday & Thursday'),
    when: t('كل أسبوع', 'Chaque semaine', 'Every week'),
    hadith: {
      ar: '«تُعْرَضُ الْأَعْمَالُ يَوْمَ الِاثْنَيْنِ وَالْخَمِيسِ، فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ»',
      fr: '« Les œuvres sont présentées le lundi et le jeudi, et j’aime que mes œuvres soient présentées alors que je jeûne. »',
      en: '“Deeds are presented on Monday and Thursday, and I love that my deeds be presented while I am fasting.”',
      source: 'At-Tirmidhi 747',
    },
  },
  {
    id: 'white_days',
    daily: true,
    title: t('الأيام البيض', 'Ayyâm al-Bîd (jours blancs)', 'Ayyam al-Bid (white days)'),
    when: t('13 و14 و15 من كل شهر هجري', 'Les 13, 14 et 15 de chaque mois hégirien', 'The 13th, 14th and 15th of each Hijri month'),
    hadith: {
      ar: '«إِذَا صُمْتَ مِنَ الشَّهْرِ ثَلَاثًا فَصُمْ ثَلَاثَ عَشْرَةَ، وَأَرْبَعَ عَشْرَةَ، وَخَمْسَ عَشْرَةَ»',
      fr: '« Si tu jeûnes trois jours dans le mois, jeûne le treizième, le quatorzième et le quinzième. »',
      en: '“If you fast three days of the month, fast the thirteenth, fourteenth and fifteenth.”',
      source: 'At-Tirmidhi 761, An-Nasa’i 2424',
    },
  },
  {
    id: 'arafat',
    daily: true,
    title: t('يوم عرفة', 'Jour de ʿArafa', 'Day of ʿArafah'),
    when: t('9 ذي الحجة', '9 Dhou al-Hijja', '9 Dhu al-Hijjah'),
    hadith: {
      ar: '«صِيَامُ يَوْمِ عَرَفَةَ، أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ»',
      fr: '« Le jeûne du jour de ʿArafa, j’espère d’Allah qu’il expie l’année qui le précède et celle qui le suit. »',
      en: '“Fasting the day of ʿArafah, I hope from Allah that it expiates the year before it and the year after it.”',
      source: 'Muslim 1162',
    },
  },
  {
    id: 'ashura',
    daily: true,
    title: t('تاسوعاء وعاشوراء', 'Tâsûʿâ’ et ʿÂchûrâ’', 'Tasuʿa & ʿAshura'),
    when: t('9 و10 محرم', '9 et 10 Mouharram', '9 and 10 Muharram'),
    hadith: {
      ar: '«وَصِيَامُ يَوْمِ عَاشُورَاءَ، أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ» — وقال ﷺ: «لَئِنْ بَقِيتُ إِلَىٰ قَابِلٍ لَأَصُومَنَّ التَّاسِعَ»',
      fr: '« Le jeûne de ʿÂchûrâ’, j’espère d’Allah qu’il expie l’année qui le précède. » Et il ﷺ a dit : « Si je vis jusqu’à l’an prochain, je jeûnerai certes le neuvième. »',
      en: '“Fasting the day of ʿAshura, I hope from Allah that it expiates the year before it.” And he ﷺ said: “If I live until next year, I will fast the ninth.”',
      source: 'Muslim 1162, Muslim 1134',
    },
  },
  {
    id: 'shawwal',
    daily: false,
    title: t('ست من شوال', 'Six jours de Chawwal', 'Six days of Shawwal'),
    when: t('بعد يوم العيد، خلال شهر شوال', 'Après le jour de l’Aïd, pendant Chawwal', 'After Eid day, during Shawwal'),
    hadith: {
      ar: '«مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ، كَانَ كَصِيَامِ الدَّهْرِ»',
      fr: '« Celui qui jeûne le Ramadan puis le fait suivre de six jours de Chawwal, c’est comme s’il avait jeûné toute l’année. »',
      en: '“Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted the whole year.”',
      source: 'Muslim 1164',
    },
  },
  {
    id: 'dhulhijja',
    daily: false,
    title: t('العشر من ذي الحجة', 'Les dix jours de Dhou al-Hijja', 'The ten days of Dhu al-Hijjah'),
    when: t('من 1 إلى 9 ذي الحجة', 'Du 1er au 9 Dhou al-Hijja', '1st to 9th Dhu al-Hijjah'),
    hadith: {
      ar: '«مَا الْعَمَلُ فِي أَيَّامٍ أَفْضَلَ مِنْهَا فِي هَٰذِهِ» يعني أيام العشر',
      fr: '« Aucune œuvre accomplie en d’autres jours n’est meilleure que celle accomplie en ces jours-ci » — les dix premiers jours de Dhou al-Hijja : multiplier les bonnes œuvres, dont le jeûne.',
      en: '“No deeds done on other days are better than those done on these days” — the first ten days of Dhu al-Hijjah: increase good deeds, including fasting.',
      source: 'Al-Bukhari 969',
    },
  },
];

export const FAST_EXTRA_HADITHS = [
  {
    ar: '«أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ»',
    fr: '« Le meilleur jeûne après Ramadan est celui du mois d’Allah, Mouharram. »',
    en: '“The best fasting after Ramadan is in Allah’s month, Muharram.”',
    source: 'Muslim 1163',
  },
  {
    ar: 'قالت عائشة رضي الله عنها: «مَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ»',
    fr: 'ʿÂʾisha a dit : « Je ne l’ai jamais vu jeûner davantage qu’au mois de Chaʿbân. »',
    en: 'ʿAʾishah said: “I never saw him fast more than in Shaʿban.”',
    source: 'Al-Bukhari 1969, Muslim 1156',
  },
  {
    ar: '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً»',
    fr: '« Prenez le repas de l’aube (sahûr), car il contient une bénédiction. »',
    en: '“Take the pre-dawn meal (suhur), for in it there is blessing.”',
    source: 'Al-Bukhari 1923, Muslim 1095',
  },
];

export const FORBIDDEN_NOTE: T3 = {
  ar: 'لا يُصام يوم عيد الفطر (1 شوال) ولا يوم عيد الأضحى (10 ذي الحجة) ولا أيام التشريق (11 و12 و13 ذي الحجة)؛ لذلك لا يذكّرك التطبيق بالصيام فيها. (البخاري 1990، مسلم 1141)',
  fr: 'On ne jeûne pas le jour de l’Aïd el-Fitr (1er Chawwal), ni le jour de l’Aïd el-Adha (10 Dhou al-Hijja), ni les jours de Tachrîq (11, 12 et 13 Dhou al-Hijja) : l’app ne propose aucun jeûne ces jours-là. (Al-Bukhari 1990, Muslim 1141)',
  en: 'No fasting on Eid al-Fitr (1 Shawwal), Eid al-Adha (10 Dhu al-Hijjah) or the days of Tashriq (11, 12, 13 Dhu al-Hijjah): the app never suggests a fast on those days. (Al-Bukhari 1990, Muslim 1141)',
};

export const HIJRI_NOTE: T3 = {
  ar: 'التواريخ الهجرية محسوبة، وقد تختلف بيوم عن رؤية الهلال الرسمية في بلدك. يمكنك تعديلها من الإعدادات (تعديل التاريخ الهجري).',
  fr: 'Les dates hégiriennes sont calculées et peuvent différer d’un jour de l’annonce officielle de votre pays. Corrigez-les dans Réglages → Décalage date hégirienne.',
  en: 'Hijri dates are calculated and may differ by a day from your country’s official moon sighting. Adjust them in Settings → Hijri date offset.',
};
