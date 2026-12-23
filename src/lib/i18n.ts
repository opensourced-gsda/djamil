export type Lang = 'ar' | 'fr' | 'en';

const strings = {
  // Tabs
  tab_prayer: { ar: 'الصلاة', fr: 'Prière', en: 'Prayer' },
  tab_qibla: { ar: 'القبلة', fr: 'Qibla', en: 'Qibla' },
  tab_quran: { ar: 'القرآن', fr: 'Coran', en: 'Quran' },
  tab_adhkar: { ar: 'الأذكار', fr: 'Adhkar', en: 'Adhkar' },
  tab_settings: { ar: 'الإعدادات', fr: 'Réglages', en: 'Settings' },

  // Prayers
  fajr: { ar: 'الفجر', fr: 'Fajr', en: 'Fajr' },
  sunrise: { ar: 'الشروق', fr: 'Chourouk', en: 'Sunrise' },
  dhuhr: { ar: 'الظهر', fr: 'Dhuhr', en: 'Dhuhr' },
  asr: { ar: 'العصر', fr: 'Asr', en: 'Asr' },
  maghrib: { ar: 'المغرب', fr: 'Maghrib', en: 'Maghrib' },
  isha: { ar: 'العشاء', fr: 'Isha', en: 'Isha' },

  next_prayer: { ar: 'الصلاة القادمة', fr: 'Prochaine prière', en: 'Next prayer' },
  in_time: { ar: 'بعد', fr: 'dans', en: 'in' },
  locating: { ar: 'جارٍ تحديد موقعك…', fr: 'Localisation en cours…', en: 'Finding your location…' },
  location_denied: {
    ar: 'نحتاج إلى موقعك لحساب مواقيت الصلاة. يمكنك أيضًا اختيار مدينة يدويًا.',
    fr: 'Votre position est nécessaire pour calculer les horaires. Vous pouvez aussi choisir une ville manuellement.',
    en: 'We need your location to compute prayer times. You can also pick a city manually.',
  },
  near: { ar: 'قرب', fr: 'Près de', en: 'Near' },
  my_position: { ar: 'موقعي', fr: 'Ma position', en: 'My location' },
  retry: { ar: 'إعادة المحاولة', fr: 'Réessayer', en: 'Retry' },
  choose_city: { ar: 'اختيار مدينة', fr: 'Choisir une ville', en: 'Choose a city' },
  use_gps: { ar: 'استخدام موقعي', fr: 'Utiliser ma position', en: 'Use my location' },
  today: { ar: 'اليوم', fr: "Aujourd'hui", en: 'Today' },
  notif_title: { ar: 'حان وقت صلاة', fr: "C'est l'heure de la prière", en: "It's time for prayer" },
  notif_body: {
    ar: 'حيّ على الصلاة، حيّ على الفلاح',
    fr: 'Venez à la prière, venez à la réussite',
    en: 'Come to prayer, come to success',
  },
  notif_before_title: { ar: 'تذكير', fr: 'Rappel', en: 'Reminder' },
  notif_before_body: { ar: 'دقائق على صلاة', fr: 'minutes avant', en: 'minutes before' },

  // Qibla
  qibla_title: { ar: 'اتجاه القبلة', fr: 'Direction de la Qibla', en: 'Qibla direction' },
  qibla_from_north: { ar: 'من الشمال', fr: 'depuis le Nord', en: 'from North' },
  qibla_aligned: { ar: 'أنت في اتجاه القبلة', fr: 'Vous êtes face à la Qibla', en: 'You are facing the Qibla' },
  qibla_turn: { ar: 'أدِر الهاتف حتى يشير السهم إلى الكعبة', fr: 'Tournez le téléphone jusqu’à ce que la flèche pointe la Kaaba', en: 'Rotate your phone until the arrow points to the Kaaba' },
  qibla_calibrate: {
    ar: 'دقة البوصلة ضعيفة: حرّك الهاتف على شكل رقم 8',
    fr: 'Précision faible : bougez le téléphone en forme de 8',
    en: 'Low accuracy: move your phone in a figure-8',
  },
  qibla_distance: { ar: 'المسافة إلى مكة', fr: 'Distance jusqu’à La Mecque', en: 'Distance to Makkah' },
  qibla_no_compass: {
    ar: 'البوصلة غير متوفرة على هذا الجهاز',
    fr: 'Boussole indisponible sur cet appareil',
    en: 'Compass not available on this device',
  },

  // Quran
  search_surah: { ar: 'ابحث عن سورة', fr: 'Rechercher une sourate', en: 'Search a surah' },
  verses: { ar: 'آيات', fr: 'versets', en: 'verses' },
  meccan: { ar: 'مكية', fr: 'Mecquoise', en: 'Meccan' },
  medinan: { ar: 'مدنية', fr: 'Médinoise', en: 'Medinan' },
  continue_reading: { ar: 'متابعة القراءة', fr: 'Reprendre la lecture', en: 'Continue reading' },
  verse: { ar: 'آية', fr: 'verset', en: 'verse' },
  bookmark_saved: { ar: 'تم حفظ موضع القراءة', fr: 'Marque-page enregistré', en: 'Bookmark saved' },

  // Adhkar
  adhkar_morning: { ar: 'أذكار الصباح', fr: 'Adhkar du matin', en: 'Morning adhkar' },
  adhkar_evening: { ar: 'أذكار المساء', fr: 'Adhkar du soir', en: 'Evening adhkar' },
  adhkar_after_prayer: { ar: 'أذكار بعد الصلاة', fr: 'Après la prière', en: 'After prayer' },
  adhkar_sleep: { ar: 'أذكار النوم', fr: 'Avant de dormir', en: 'Before sleep' },
  adhkar_daily: { ar: 'أدعية يومية', fr: 'Douas du quotidien', en: 'Daily duas' },
  tasbih: { ar: 'السبحة', fr: 'Tasbih', en: 'Tasbih' },
  tap_to_count: { ar: 'اضغط للتسبيح', fr: 'Touchez pour compter', en: 'Tap to count' },
  reset: { ar: 'تصفير', fr: 'Réinitialiser', en: 'Reset' },
  times: { ar: 'مرات', fr: 'fois', en: 'times' },
  done: { ar: 'تم', fr: 'Terminé', en: 'Done' },
  total: { ar: 'المجموع', fr: 'Total', en: 'Total' },
  goal: { ar: 'الهدف', fr: 'Objectif', en: 'Goal' },
  source: { ar: 'المصدر', fr: 'Source', en: 'Source' },

  // Dîn hub
  tab_din: { ar: 'الدين', fr: 'Dîn', en: 'Dîn' },
  tab_adhan_short: { ar: 'الأذان', fr: 'Adhan', en: 'Adhan' },
  names_short: { ar: 'الأسماء', fr: '99 Noms', en: '99 Names' },
  din_subtitle: { ar: 'الأذان والأذكار والأدعية', fr: 'Adhan, adhkar et invocations', en: 'Adhan, adhkar and supplications' },
  adhan_title: { ar: 'الأذان والإقامة', fr: 'Adhan et iqama', en: 'Adhan & iqama' },
  adhan_sub: { ar: 'الألفاظ، ما يقال، الأحاديث', fr: 'Paroles, réponses, hadiths', en: 'Words, responses, hadiths' },
  iqama: { ar: 'الإقامة', fr: 'Iqama', en: 'Iqama' },
  adhan_words: { ar: 'ألفاظ الأذان', fr: 'Les paroles de l’adhan', en: 'Words of the adhan' },
  you_answer: { ar: 'تقول', fr: 'Vous répondez', en: 'You answer' },
  same_words: { ar: 'مثل ما يقول', fr: 'La même phrase', en: 'The same words' },
  fajr_only: { ar: 'في الفجر فقط', fr: 'Au Fajr seulement', en: 'Fajr only' },
  show_fajr: { ar: 'أذان الفجر', fr: 'Adhan du Fajr', en: 'Fajr adhan' },
  sunnas_title: { ar: 'سنن سماع الأذان', fr: 'Les sunnas à l’écoute de l’adhan', en: 'Sunnas when hearing the adhan' },
  hadiths_adhan: { ar: 'أحاديث في فضل الأذان', fr: 'Hadiths sur l’adhan', en: 'Hadiths on the adhan' },
  hadiths_prayer: { ar: 'أحاديث في فضل الصلاة', fr: 'Hadiths sur la prière', en: 'Hadiths on prayer' },
  duas_title: { ar: 'الأدعية', fr: 'Invocations', en: 'Supplications' },
  duas_sub: { ar: 'أدعية لكل مناسبة', fr: 'Pour chaque moment de la vie', en: 'For every moment of life' },
  names_title: { ar: 'أسماء الله الحسنى', fr: 'Les 99 Noms d’Allah', en: 'The 99 Names of Allah' },
  names_sub: { ar: 'مع معانيها', fr: 'Avec leur sens', en: 'With their meanings' },
  favorites: { ar: 'المفضلة', fr: 'Favoris', en: 'Favorites' },
  no_favorites: {
    ar: 'لا توجد أدعية مفضلة بعد. اضغط على النجمة في أي دعاء لإضافته.',
    fr: 'Aucun favori pour l’instant. Touchez l’étoile d’une invocation pour l’ajouter.',
    en: 'No favorites yet. Tap the star on any supplication to add it.',
  },
  search_dua: { ar: 'ابحث عن دعاء', fr: 'Rechercher une invocation', en: 'Search a supplication' },
  share: { ar: 'مشاركة', fr: 'Partager', en: 'Share' },
  hadith_of_day: { ar: 'حديث اليوم', fr: 'Hadith du jour', en: 'Hadith of the day' },
  dua_of_day: { ar: 'دعاء اليوم', fr: 'Invocation du jour', en: 'Supplication of the day' },
  quick_access: { ar: 'وصول سريع', fr: 'Accès rapide', en: 'Quick access' },
  adhkar_section: { ar: 'الأذكار', fr: 'Adhkar', en: 'Adhkar' },
  no_results: { ar: 'لا توجد نتائج', fr: 'Aucun résultat', en: 'No results' },

  // Fasting
  fasting_title: { ar: 'الصيام', fr: 'Jeûne', en: 'Fasting' },
  fasting_sub: { ar: 'الأيام البيض، الاثنين والخميس، عرفة…', fr: 'Jours blancs, lundi et jeudi, ʿArafa…', en: 'White days, Mon & Thu, ʿArafah…' },
  next_fast: { ar: 'الصيام القادم', fr: 'Prochain jeûne', en: 'Next fast' },
  upcoming_fasts: { ar: 'الأيام القادمة', fr: 'Prochains jours de jeûne', en: 'Upcoming fasting days' },
  fast_reminders: { ar: 'التذكير بالصيام', fr: 'Rappels de jeûne', en: 'Fasting reminders' },
  fast_reminder_time: { ar: 'وقت التذكير (مساء اليوم السابق)', fr: 'Heure du rappel (la veille au soir)', en: 'Reminder time (the evening before)' },
  fast_types: { ar: 'أنواع الصيام', fr: 'Jeûnes à rappeler', en: 'Fasts to remind' },
  suhur_reminder: { ar: 'تذكير بالسحور', fr: 'Rappel du sahûr', en: 'Suhur reminder' },
  before_fajr: { ar: 'قبل الفجر', fr: 'avant le Fajr', en: 'before Fajr' },
  virtues: { ar: 'الفضل والدليل', fr: 'Mérite et preuves', en: 'Virtue and evidence' },
  tomorrow: { ar: 'غدًا', fr: 'Demain', en: 'Tomorrow' },
  in_days: { ar: 'بعد', fr: 'Dans', en: 'In' },
  days: { ar: 'أيام', fr: 'jours', en: 'days' },
  starts: { ar: 'يبدأ', fr: 'Début', en: 'Starts' },
  fast_notif_tomorrow: { ar: 'غدًا صيام', fr: 'Demain, jeûne', en: 'Tomorrow, fast' },
  fast_notif_starts: { ar: 'غدًا يبدأ', fr: 'Demain commence', en: 'Starting tomorrow' },
  fast_notif_body: {
    ar: 'لا تنسَ نية الصيام والسحور، تقبّل الله منا ومنكم.',
    fr: 'N’oubliez pas l’intention et le sahûr. Qu’Allah l’accepte de nous et de vous.',
    en: 'Remember the intention and suhur. May Allah accept it from us and from you.',
  },
  suhur_title: { ar: 'وقت السحور', fr: 'C’est l’heure du sahûr', en: 'Time for suhur' },
  suhur_body: { ar: '«تسحّروا فإنّ في السحور بركة»', fr: '« Prenez le sahûr, car il contient une bénédiction. »', en: '“Take suhur, for in it there is blessing.”' },
  notifs_off_hint: {
    ar: 'التنبيهات غير مفعّلة على هاتفك. فعّلها لتصلك التذكيرات.',
    fr: 'Les notifications ne sont pas activées sur ce téléphone. Activez-les pour recevoir les rappels.',
    en: 'Notifications are off on this phone. Turn them on to receive reminders.',
  },
  enable: { ar: 'تفعيل', fr: 'Activer', en: 'Enable' },

  // Tasbih
  tasbih_sub: { ar: 'سبحة إلكترونية', fr: 'Sabha électronique', en: 'Digital prayer beads' },
  tasbih_fatima: { ar: 'تسبيح فاطمة (33/33/34)', fr: 'Tasbih de Fâtima (33/33/34)', en: 'Tasbih of Fatimah (33/33/34)' },
  custom_dhikr: { ar: 'ذكر خاص', fr: 'Dhikr personnalisé', en: 'Custom dhikr' },
  custom_placeholder: { ar: 'اكتب ذكرك هنا', fr: 'Écrivez votre dhikr', en: 'Type your dhikr' },
  today_count: { ar: 'اليوم', fr: 'Aujourd’hui', en: 'Today' },
  rounds: { ar: 'دورات', fr: 'tours', en: 'rounds' },
  vibration: { ar: 'الاهتزاز', fr: 'Vibration', en: 'Vibration' },
  free_count: { ar: 'بلا حد', fr: 'Libre', en: 'Free' },

  // Onboarding
  ob_welcome: { ar: 'مرحبًا بك في «جميل»', fr: 'Bienvenue dans Djamil', en: 'Welcome to Djamil' },
  name_hadith: {
    ar: '«إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ» — مسلم 91',
    fr: '« Allah est Beau et Il aime la beauté » — Muslim 91',
    en: '“Allah is Beautiful and loves beauty” — Muslim 91',
  },
  ob_welcome_text: {
    ar: 'مواقيت الصلاة، القبلة، القرآن الكريم، الأذكار والأدعية — في تطبيق واحد يعمل دون إنترنت.',
    fr: 'Horaires de prière, Qibla, Coran, adhkar et invocations — dans une seule app qui fonctionne sans internet.',
    en: 'Prayer times, Qibla, Qur’an, adhkar and supplications — in one app that works offline.',
  },
  ob_location: { ar: 'موقعك', fr: 'Votre position', en: 'Your location' },
  ob_location_text: {
    ar: 'نستخدم موقعك على هاتفك فقط لحساب مواقيت الصلاة واتجاه القبلة. لا يُرسل إلى أي خادم.',
    fr: 'Votre position sert uniquement, sur votre téléphone, à calculer les horaires et la Qibla. Elle n’est envoyée à aucun serveur.',
    en: 'Your location is used only on your phone to compute prayer times and the Qibla. It is never sent to any server.',
  },
  ob_allow_location: { ar: 'السماح بالموقع', fr: 'Autoriser la position', en: 'Allow location' },
  ob_notif: { ar: 'تنبيهات الأذان', fr: 'Rappels de prière', en: 'Prayer reminders' },
  ob_notif_text: {
    ar: 'نرسل لك تنبيهًا عند دخول وقت كل صلاة. يمكنك تعديلها لكل صلاة في أي وقت.',
    fr: 'Recevez une notification à l’heure de chaque prière. Vous pouvez les régler prière par prière à tout moment.',
    en: 'Get a notification when each prayer time begins. You can adjust them prayer by prayer at any time.',
  },
  ob_allow_notif: { ar: 'تفعيل التنبيهات', fr: 'Activer les rappels', en: 'Enable reminders' },
  later: { ar: 'لاحقًا', fr: 'Plus tard', en: 'Later' },
  next: { ar: 'التالي', fr: 'Suivant', en: 'Next' },
  start: { ar: 'ابدأ', fr: 'Commencer', en: 'Start' },

  // Settings
  sound: { ar: 'صوت التنبيه', fr: 'Son de la notification', en: 'Notification sound' },
  sound_chime: { ar: 'نغمة «جميل»', fr: 'Carillon Djamil', en: 'Djamil chime' },
  sound_default: { ar: 'نغمة الهاتف', fr: 'Son du téléphone', en: 'Phone sound' },
  privacy: { ar: 'سياسة الخصوصية', fr: 'Confidentialité', en: 'Privacy policy' },
  privacy_short: {
    ar: 'لا يجمع تطبيق «جميل» أي بيانات: لا حساب، لا إعلانات، لا تتبع. موقعك وإعداداتك تبقى على هاتفك.',
    fr: 'Djamil ne collecte aucune donnée : pas de compte, pas de publicité, pas de suivi. Votre position et vos réglages restent sur votre téléphone.',
    en: 'Djamil collects no data: no account, no ads, no tracking. Your location and settings stay on your phone.',
  },
  review_note: {
    ar: 'النصوص الدينية مأخوذة من القرآن الكريم وكتب الحديث مع ذكر المصدر.',
    fr: 'Les textes religieux proviennent du Coran et des recueils de hadiths, avec leur source.',
    en: 'Religious texts come from the Qur’an and hadith collections, with their source.',
  },

  // Settings
  language: { ar: 'اللغة', fr: 'Langue', en: 'Language' },
  theme: { ar: 'المظهر', fr: 'Thème', en: 'Theme' },
  theme_system: { ar: 'تلقائي', fr: 'Automatique', en: 'System' },
  theme_light: { ar: 'فاتح', fr: 'Clair', en: 'Light' },
  theme_dark: { ar: 'داكن', fr: 'Sombre', en: 'Dark' },
  calc_method: { ar: 'طريقة الحساب', fr: 'Méthode de calcul', en: 'Calculation method' },
  madhab: { ar: 'حساب العصر', fr: "Calcul de l'Asr", en: 'Asr calculation' },
  madhab_shafi: { ar: 'الجمهور (مالكي، شافعي، حنبلي)', fr: 'Majorité (Maliki, Chafii, Hanbali)', en: 'Standard (Maliki, Shafi, Hanbali)' },
  madhab_hanafi: { ar: 'الحنفي', fr: 'Hanafi', en: 'Hanafi' },
  adjustments: { ar: 'تعديل المواقيت (دقائق)', fr: 'Ajustement des horaires (minutes)', en: 'Time adjustments (minutes)' },
  notifications: { ar: 'تنبيهات الأذان', fr: "Notifications d'adhan", en: 'Adhan notifications' },
  reminder_before: { ar: 'تذكير قبل الصلاة', fr: 'Rappel avant la prière', en: 'Reminder before prayer' },
  off: { ar: 'معطل', fr: 'Désactivé', en: 'Off' },
  minutes: { ar: 'دقيقة', fr: 'min', en: 'min' },
  location: { ar: 'الموقع', fr: 'Position', en: 'Location' },
  about: { ar: 'حول التطبيق', fr: "À propos", en: 'About' },
  about_text: {
    ar: 'المواقيت محسوبة فلكيًا وقد تختلف ببضع دقائق عن تقويم مسجدك. استخدم التعديلات لمطابقتها.',
    fr: 'Les horaires sont calculés astronomiquement et peuvent différer de quelques minutes du calendrier de votre mosquée. Utilisez les ajustements pour les aligner.',
    en: 'Times are computed astronomically and may differ by a few minutes from your mosque’s timetable. Use adjustments to match it.',
  },
  notif_permission_denied: {
    ar: 'التنبيهات غير مفعّلة. فعّلها من إعدادات الهاتف.',
    fr: 'Les notifications sont désactivées. Activez-les dans les réglages du téléphone.',
    en: 'Notifications are disabled. Enable them in your phone settings.',
  },
} as const;

export type StringKey = keyof typeof strings;

export function translate(lang: Lang, key: StringKey): string {
  return strings[key][lang];
}

export const isRTL = (lang: Lang) => lang === 'ar';

export function num(lang: Lang, n: number | string): string {
  const s = String(n);
  // Western digits (1, 2, 3…) in every language, Arabic included.
  void lang;
  return s;
}

export function formatTime(lang: Lang, date: Date, use24h: boolean): string {
  let h = date.getHours();
  const m = date.getMinutes().toString().padStart(2, '0');
  let suffix = '';
  if (!use24h) {
    suffix = h >= 12 ? (lang === 'ar' ? ' م' : ' PM') : lang === 'ar' ? ' ص' : ' AM';
    h = h % 12 || 12;
  }
  return num(lang, `${h.toString().padStart(2, '0')}:${m}`) + suffix;
}

export function formatCountdown(lang: Lang, ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const p = (x: number) => x.toString().padStart(2, '0');
  return num(lang, `${p(h)}:${p(m)}:${p(s)}`);
}

const gregMonths = {
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const weekdays = {
  ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export function formatGregorian(lang: Lang, d: Date): string {
  return `${weekdays[lang][d.getDay()]} ${num(lang, d.getDate())} ${gregMonths[lang][d.getMonth()]} ${num(lang, d.getFullYear())}`;
}
