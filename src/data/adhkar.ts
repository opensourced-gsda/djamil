// Adhkar & duas. Arabic text from the Qur'an (pulled from the bundled Mushaf
// text via `quran`) or from authentic hadith collections (Hisn al-Muslim).
// French / English renderings are meaning translations written for this app.
// ⚠️ Have the texts reviewed by a qualified person (imam) before each release.

export type Dhikr = {
  id: string;
  /** Occasion / short title (used by duas) */
  title?: { ar: string; fr: string; en: string };
  ar?: string;
  quran?: { s: number; from: number; to?: number; basmala?: boolean };
  repeat: number;
  fr: string;
  en: string;
  source: string;
};

export type AdhkarCategory = 'morning' | 'evening' | 'after_prayer' | 'sleep';

const AYAT_KURSI_FR =
  "Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre… Son Trône déborde les cieux et la terre, et leur garde ne Lui coûte aucune peine. Il est le Très-Haut, l'Immense.";
const AYAT_KURSI_EN =
  'Allah — there is no god but He, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. To Him belongs whatever is in the heavens and the earth… His Throne extends over the heavens and the earth, and guarding them does not tire Him. He is the Most High, the Most Great.';

const IKHLAS = { s: 112, from: 1, to: 4, basmala: true };
const FALAQ = { s: 113, from: 1, to: 5, basmala: true };
const NAS = { s: 114, from: 1, to: 6, basmala: true };

const IKHLAS_FR = 'Dis : Il est Allah, Unique. Allah, le Seul à être imploré. Il n’a jamais engendré, n’a pas été engendré, et nul n’est égal à Lui.';
const IKHLAS_EN = 'Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, and there is none comparable to Him.';
const FALAQ_FR = 'Dis : Je cherche protection auprès du Seigneur de l’aube, contre le mal de ce qu’Il a créé, contre le mal de l’obscurité quand elle s’étend, contre le mal de celles qui soufflent sur les nœuds, et contre le mal de l’envieux quand il envie.';
const FALAQ_EN = 'Say: I seek refuge in the Lord of daybreak, from the evil of what He created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of the envier when he envies.';
const NAS_FR = 'Dis : Je cherche protection auprès du Seigneur des hommes, le Roi des hommes, le Dieu des hommes, contre le mal du tentateur furtif qui souffle le mal dans les cœurs des hommes, qu’il soit djinn ou humain.';
const NAS_EN = 'Say: I seek refuge in the Lord of mankind, the King of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the hearts of mankind, from among jinn and mankind.';

export const ADHKAR: Record<AdhkarCategory, Dhikr[]> = {
  morning: [
    { id: 'm-kursi', quran: { s: 2, from: 255 }, repeat: 1, fr: AYAT_KURSI_FR, en: AYAT_KURSI_EN, source: 'Al-Baqara 2:255 — An-Nasa’i' },
    { id: 'm-ikhlas', quran: IKHLAS, repeat: 3, fr: IKHLAS_FR, en: IKHLAS_EN, source: 'Abu Dawud, At-Tirmidhi' },
    { id: 'm-falaq', quran: FALAQ, repeat: 3, fr: FALAQ_FR, en: FALAQ_EN, source: 'Abu Dawud, At-Tirmidhi' },
    { id: 'm-nas', quran: NAS, repeat: 3, fr: NAS_FR, en: NAS_EN, source: 'Abu Dawud, At-Tirmidhi' },
    {
      id: 'm-asbahna',
      ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      repeat: 1,
      fr: 'Nous voici au matin, et la royauté appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé. À Lui la royauté et la louange, et Il est capable de toute chose.',
      en: 'We have reached the morning and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner. His is the dominion and the praise, and He is capable of all things.',
      source: 'Muslim',
    },
    {
      id: 'm-bika',
      ar: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
      repeat: 1,
      fr: 'Ô Allah, c’est par Toi que nous atteignons le matin et le soir, par Toi que nous vivons et mourons, et vers Toi est la résurrection.',
      en: 'O Allah, by You we reach the morning and by You we reach the evening, by You we live and by You we die, and to You is the resurrection.',
      source: 'At-Tirmidhi',
    },
    {
      id: 'm-sayyid',
      ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      repeat: 1,
      fr: 'Ô Allah, Tu es mon Seigneur, nulle divinité sauf Toi. Tu m’as créé et je suis Ton serviteur. Je respecte Ton pacte et Ta promesse autant que je le peux. Je me réfugie auprès de Toi contre le mal que j’ai commis. Je reconnais Tes bienfaits envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés à part Toi.',
      en: 'O Allah, You are my Lord; none has the right to be worshipped but You. You created me and I am Your servant, and I hold to Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.',
      source: 'Al-Bukhari (Sayyid al-Istighfar)',
    },
    {
      id: 'm-bismillah',
      ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      repeat: 3,
      fr: 'Au nom d’Allah, avec le nom de Qui rien ne peut nuire sur terre ni dans le ciel, et Il est l’Audient, l’Omniscient.',
      en: 'In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.',
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'm-radhitu',
      ar: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
      repeat: 3,
      fr: 'J’agrée Allah comme Seigneur, l’islam comme religion et Muhammad ﷺ comme Prophète.',
      en: 'I am pleased with Allah as my Lord, Islam as my religion and Muhammad ﷺ as my Prophet.',
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'm-hasbi',
      ar: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      repeat: 7,
      fr: 'Allah me suffit, nulle divinité sauf Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.',
      en: 'Allah is sufficient for me; there is no god but He. In Him I put my trust, and He is the Lord of the Mighty Throne.',
      source: 'Abu Dawud',
    },
    {
      id: 'm-subhan100',
      ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      repeat: 100,
      fr: 'Gloire et louange à Allah.',
      en: 'Glory and praise be to Allah.',
      source: 'Muslim',
    },
    {
      id: 'm-tahlil',
      ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      repeat: 10,
      fr: 'Nulle divinité sauf Allah, Seul, sans associé. À Lui la royauté et la louange, et Il est capable de toute chose.',
      en: 'None has the right to be worshipped but Allah alone, without partner. His is the dominion and the praise, and He is capable of all things.',
      source: 'Al-Bukhari, Muslim',
    },
  ],

  evening: [
    { id: 'e-kursi', quran: { s: 2, from: 255 }, repeat: 1, fr: AYAT_KURSI_FR, en: AYAT_KURSI_EN, source: 'Al-Baqara 2:255 — An-Nasa’i' },
    { id: 'e-ikhlas', quran: IKHLAS, repeat: 3, fr: IKHLAS_FR, en: IKHLAS_EN, source: 'Abu Dawud, At-Tirmidhi' },
    { id: 'e-falaq', quran: FALAQ, repeat: 3, fr: FALAQ_FR, en: FALAQ_EN, source: 'Abu Dawud, At-Tirmidhi' },
    { id: 'e-nas', quran: NAS, repeat: 3, fr: NAS_FR, en: NAS_EN, source: 'Abu Dawud, At-Tirmidhi' },
    {
      id: 'e-amsayna',
      ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      repeat: 1,
      fr: 'Nous voici au soir, et la royauté appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé. À Lui la royauté et la louange, et Il est capable de toute chose.',
      en: 'We have reached the evening and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner. His is the dominion and the praise, and He is capable of all things.',
      source: 'Muslim',
    },
    {
      id: 'e-bika',
      ar: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
      repeat: 1,
      fr: 'Ô Allah, c’est par Toi que nous atteignons le soir et le matin, par Toi que nous vivons et mourons, et vers Toi est le retour.',
      en: 'O Allah, by You we reach the evening and by You we reach the morning, by You we live and by You we die, and to You is the final return.',
      source: 'At-Tirmidhi',
    },
    {
      id: 'e-sayyid',
      ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      repeat: 1,
      fr: 'Ô Allah, Tu es mon Seigneur, nulle divinité sauf Toi. Tu m’as créé et je suis Ton serviteur. Je respecte Ton pacte et Ta promesse autant que je le peux. Je me réfugie auprès de Toi contre le mal que j’ai commis. Je reconnais Tes bienfaits envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés à part Toi.',
      en: 'O Allah, You are my Lord; none has the right to be worshipped but You. You created me and I am Your servant, and I hold to Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.',
      source: 'Al-Bukhari (Sayyid al-Istighfar)',
    },
    {
      id: 'e-audhu',
      ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      repeat: 3,
      fr: 'Je cherche protection par les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.',
      en: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
      source: 'Muslim',
    },
    {
      id: 'e-bismillah',
      ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      repeat: 3,
      fr: 'Au nom d’Allah, avec le nom de Qui rien ne peut nuire sur terre ni dans le ciel, et Il est l’Audient, l’Omniscient.',
      en: 'In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.',
      source: 'Abu Dawud, At-Tirmidhi',
    },
    {
      id: 'e-hasbi',
      ar: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      repeat: 7,
      fr: 'Allah me suffit, nulle divinité sauf Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.',
      en: 'Allah is sufficient for me; there is no god but He. In Him I put my trust, and He is the Lord of the Mighty Throne.',
      source: 'Abu Dawud',
    },
    {
      id: 'e-subhan100',
      ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      repeat: 100,
      fr: 'Gloire et louange à Allah.',
      en: 'Glory and praise be to Allah.',
      source: 'Muslim',
    },
  ],

  after_prayer: [
    {
      id: 'p-istighfar',
      ar: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      repeat: 1,
      fr: 'Je demande pardon à Allah (3 fois). Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.',
      en: 'I seek Allah’s forgiveness (3 times). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.',
      source: 'Muslim',
    },
    {
      id: 'p-tahlil',
      ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
      repeat: 1,
      fr: 'Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. Ô Allah, nul ne peut retenir ce que Tu donnes, ni donner ce que Tu retiens, et la fortune ne sert à rien face à Toi.',
      en: 'None has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is capable of all things. O Allah, none can withhold what You give, nor give what You withhold, and no wealth avails anyone against You.',
      source: 'Al-Bukhari, Muslim',
    },
    { id: 'p-subhan', ar: 'سُبْحَانَ اللَّهِ', repeat: 33, fr: 'Gloire à Allah.', en: 'Glory be to Allah.', source: 'Muslim' },
    { id: 'p-hamd', ar: 'الْحَمْدُ لِلَّهِ', repeat: 33, fr: 'Louange à Allah.', en: 'Praise be to Allah.', source: 'Muslim' },
    { id: 'p-akbar', ar: 'اللَّهُ أَكْبَرُ', repeat: 33, fr: 'Allah est le plus Grand.', en: 'Allah is the Greatest.', source: 'Muslim' },
    {
      id: 'p-100',
      ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      repeat: 1,
      fr: 'Pour compléter la centaine : nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.',
      en: 'To complete one hundred: none has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is capable of all things.',
      source: 'Muslim',
    },
    { id: 'p-kursi', quran: { s: 2, from: 255 }, repeat: 1, fr: AYAT_KURSI_FR, en: AYAT_KURSI_EN, source: 'Al-Baqara 2:255 — An-Nasa’i' },
    {
      id: 'p-aini',
      ar: 'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
      repeat: 1,
      fr: 'Ô Allah, aide-moi à T’évoquer, à Te remercier et à bien T’adorer.',
      en: 'O Allah, help me to remember You, to thank You and to worship You well.',
      source: 'Abu Dawud, An-Nasa’i',
    },
  ],

  sleep: [
    {
      id: 's-bismika',
      ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      repeat: 1,
      fr: 'C’est en Ton nom, ô Allah, que je meurs et que je vis.',
      en: 'In Your name, O Allah, I die and I live.',
      source: 'Al-Bukhari',
    },
    { id: 's-kursi', quran: { s: 2, from: 255 }, repeat: 1, fr: AYAT_KURSI_FR, en: AYAT_KURSI_EN, source: 'Al-Baqara 2:255 — Al-Bukhari' },
    {
      id: 's-baqara',
      quran: { s: 2, from: 285, to: 286 },
      repeat: 1,
      fr: 'Les deux derniers versets de la sourate Al-Baqara : le Messager a cru en ce qu’on a fait descendre vers lui… « Seigneur, ne nous impose pas ce que nous ne pouvons supporter ; efface nos fautes, pardonne-nous et fais-nous miséricorde. Tu es notre Maître. »',
      en: 'The last two verses of Surah Al-Baqarah: the Messenger believes in what has been revealed to him… “Our Lord, do not burden us with more than we can bear; pardon us, forgive us and have mercy on us. You are our Protector.”',
      source: 'Al-Bukhari, Muslim',
    },
    { id: 's-ikhlas', quran: IKHLAS, repeat: 3, fr: IKHLAS_FR, en: IKHLAS_EN, source: 'Al-Bukhari' },
    { id: 's-falaq', quran: FALAQ, repeat: 3, fr: FALAQ_FR, en: FALAQ_EN, source: 'Al-Bukhari' },
    { id: 's-nas', quran: NAS, repeat: 3, fr: NAS_FR, en: NAS_EN, source: 'Al-Bukhari' },
    {
      id: 's-qini',
      ar: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
      repeat: 3,
      fr: 'Ô Allah, préserve-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs.',
      en: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
      source: 'Abu Dawud, At-Tirmidhi',
    },
    { id: 's-subhan', ar: 'سُبْحَانَ اللَّهِ', repeat: 33, fr: 'Gloire à Allah.', en: 'Glory be to Allah.', source: 'Al-Bukhari, Muslim' },
    { id: 's-hamd', ar: 'الْحَمْدُ لِلَّهِ', repeat: 33, fr: 'Louange à Allah.', en: 'Praise be to Allah.', source: 'Al-Bukhari, Muslim' },
    { id: 's-akbar', ar: 'اللَّهُ أَكْبَرُ', repeat: 34, fr: 'Allah est le plus Grand.', en: 'Allah is the Greatest.', source: 'Al-Bukhari, Muslim' },
  ],
};
