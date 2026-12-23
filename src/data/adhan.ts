// Adhan, iqama, the sunnas of answering the muezzin, and the hadiths on them.
// Arabic texts come from the hadith collections cited; FR/EN are meaning translations
// written for this app. ⚠️ Have them reviewed by a qualified person before release.

export type T3 = { ar: string; fr: string; en: string };

export type AdhanPhrase = {
  ar: string;
  times: number;
  fr: string;
  en: string;
  /** What the listener says back. Undefined = repeats the same words. */
  answer?: T3;
  fajrOnly?: boolean;
};

const LA_HAWLA: T3 = {
  ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  fr: 'Il n’y a de force ni de puissance qu’en Allah',
  en: 'There is no might nor power except with Allah',
};

export const ADHAN: AdhanPhrase[] = [
  { ar: 'اللَّهُ أَكْبَرُ', times: 4, fr: 'Allah est le plus Grand', en: 'Allah is the Greatest' },
  { ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ', times: 2, fr: 'J’atteste qu’il n’y a de divinité qu’Allah', en: 'I bear witness that there is no god but Allah' },
  { ar: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ', times: 2, fr: 'J’atteste que Muhammad est le Messager d’Allah', en: 'I bear witness that Muhammad is the Messenger of Allah' },
  { ar: 'حَيَّ عَلَى الصَّلَاةِ', times: 2, fr: 'Venez à la prière', en: 'Come to prayer', answer: LA_HAWLA },
  { ar: 'حَيَّ عَلَى الْفَلَاحِ', times: 2, fr: 'Venez à la réussite', en: 'Come to success', answer: LA_HAWLA },
  {
    ar: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    times: 2,
    fr: 'La prière est meilleure que le sommeil',
    en: 'Prayer is better than sleep',
    fajrOnly: true,
  },
  { ar: 'اللَّهُ أَكْبَرُ', times: 2, fr: 'Allah est le plus Grand', en: 'Allah is the Greatest' },
  { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', times: 1, fr: 'Il n’y a de divinité qu’Allah', en: 'There is no god but Allah' },
];

export const IQAMA: AdhanPhrase[] = [
  { ar: 'اللَّهُ أَكْبَرُ', times: 2, fr: 'Allah est le plus Grand', en: 'Allah is the Greatest' },
  { ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ', times: 1, fr: 'J’atteste qu’il n’y a de divinité qu’Allah', en: 'I bear witness that there is no god but Allah' },
  { ar: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ', times: 1, fr: 'J’atteste que Muhammad est le Messager d’Allah', en: 'I bear witness that Muhammad is the Messenger of Allah' },
  { ar: 'حَيَّ عَلَى الصَّلَاةِ', times: 1, fr: 'Venez à la prière', en: 'Come to prayer' },
  { ar: 'حَيَّ عَلَى الْفَلَاحِ', times: 1, fr: 'Venez à la réussite', en: 'Come to success' },
  { ar: 'قَدْ قَامَتِ الصَّلَاةُ', times: 2, fr: 'La prière commence', en: 'The prayer has begun' },
  { ar: 'اللَّهُ أَكْبَرُ', times: 2, fr: 'Allah est le plus Grand', en: 'Allah is the Greatest' },
  { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', times: 1, fr: 'Il n’y a de divinité qu’Allah', en: 'There is no god but Allah' },
];

export const ADHAN_NOTE: T3 = {
  ar: 'هذه صيغة الأذان والإقامة في حديث عبد الله بن زيد رضي الله عنه (أبو داود 499). وعند المالكية يبدأ الأذان بتكبيرتين، وتُقال «قد قامت الصلاة» في الإقامة مرة واحدة.',
  fr: 'Formulation du hadith de ʿAbdallah ibn Zayd (Abu Dawud 499). Dans l’école malikite, l’adhan commence par deux takbirs et « qad qâmati-s-salât » n’est dite qu’une fois dans l’iqama.',
  en: 'Wording from the hadith of ʿAbdullah ibn Zayd (Abu Dawud 499). In the Maliki school the adhan opens with two takbirs and “qad qamati-s-salah” is said once in the iqama.',
};

/** The sunnas when hearing the adhan, in order. */
export type AdhanStep = { title: T3; ar: string; fr: string; en: string; source: string };

export const ADHAN_SUNNAS: AdhanStep[] = [
  {
    title: { ar: 'ترديد الأذان', fr: 'Répéter après le muezzin', en: 'Repeat after the muezzin' },
    ar: 'يقول السامع مثل ما يقول المؤذن، إلا عند «حيّ على الصلاة» و«حيّ على الفلاح» فيقول: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    fr: 'On répète chaque phrase, sauf « Hayya ʿala-s-salât » et « Hayya ʿala-l-falâh », où l’on dit : Lâ hawla wa lâ quwwata illâ billâh.',
    en: 'Repeat each phrase, except “Hayya ʿala-s-salah” and “Hayya ʿala-l-falah”, where you say: La hawla wa la quwwata illa billah.',
    source: 'Al-Bukhari 611, Muslim 383 et 385',
  },
  {
    title: { ar: 'بعد الشهادتين', fr: 'Après les deux attestations', en: 'After the two testimonies' },
    ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا',
    fr: 'J’atteste qu’il n’y a de divinité qu’Allah, Seul, sans associé, et que Muhammad est Son serviteur et Son messager. J’agrée Allah comme Seigneur, Muhammad comme messager et l’islam comme religion.',
    en: 'I bear witness that there is no god but Allah alone, without partner, and that Muhammad is His servant and Messenger. I am pleased with Allah as Lord, Muhammad as Messenger and Islam as religion.',
    source: 'Muslim 386',
  },
  {
    title: { ar: 'الصلاة على النبي ﷺ', fr: 'Prier sur le Prophète ﷺ', en: 'Send blessings on the Prophet ﷺ' },
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    fr: 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad comme Tu as prié sur Ibrahim et sur la famille d’Ibrahim ; Tu es certes Digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad comme Tu as béni Ibrahim et la famille d’Ibrahim ; Tu es certes Digne de louange et de gloire.',
    en: 'O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious.',
    source: 'Muslim 384 ; formule : Al-Bukhari 3370',
  },
  {
    title: { ar: 'دعاء الوسيلة', fr: 'L’invocation d’al-Wasîla', en: 'The supplication of al-Wasila' },
    ar: 'اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    fr: 'Ô Allah, Seigneur de cet appel parfait et de la prière qui va être accomplie, accorde à Muhammad al-Wasîla et le mérite, et ressuscite-le au rang digne de louange que Tu lui as promis.',
    en: 'O Allah, Lord of this perfect call and of the prayer about to be established, grant Muhammad al-Wasila and excellence, and raise him to the praised station You promised him.',
    source: 'Al-Bukhari 614',
  },
  {
    title: { ar: 'الدعاء بين الأذان والإقامة', fr: 'Invoquer entre l’adhan et l’iqama', en: 'Supplicate between adhan and iqama' },
    ar: 'الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ، فَادْعُ بِمَا شِئْتَ مِنْ خَيْرَيِ الدُّنْيَا وَالْآخِرَةِ',
    fr: 'L’invocation n’est pas rejetée entre l’adhan et l’iqama : demandez ce que vous voulez du bien de ce monde et de l’au-delà.',
    en: 'Supplication is not rejected between the adhan and the iqama: ask for whatever good you wish in this world and the next.',
    source: 'Abu Dawud 521, At-Tirmidhi 212',
  },
];

export type Hadith = { ar: string; fr: string; en: string; narrator: T3; source: string };

export const ADHAN_HADITHS: Hadith[] = [
  {
    narrator: { ar: 'عن أبي سعيد الخدري رضي الله عنه', fr: 'D’après Abu Saʿîd al-Khudrî', en: 'From Abu Saʿid al-Khudri' },
    ar: '«إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ»',
    fr: '« Lorsque vous entendez l’appel, dites la même chose que ce que dit le muezzin. »',
    en: '“When you hear the call, say the same as what the muezzin says.”',
    source: 'Al-Bukhari 611, Muslim 383',
  },
  {
    narrator: { ar: 'عن عبد الله بن عمرو رضي الله عنهما', fr: 'D’après ʿAbdallah ibn ʿAmr', en: 'From ʿAbdullah ibn ʿAmr' },
    ar: '«إِذَا سَمِعْتُمُ الْمُؤَذِّنَ فَقُولُوا مِثْلَ مَا يَقُولُ، ثُمَّ صَلُّوا عَلَيَّ، فَإِنَّهُ مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا، ثُمَّ سَلُوا اللَّهَ لِيَ الْوَسِيلَةَ، فَإِنَّهَا مَنْزِلَةٌ فِي الْجَنَّةِ لَا تَنْبَغِي إِلَّا لِعَبْدٍ مِنْ عِبَادِ اللَّهِ، وَأَرْجُو أَنْ أَكُونَ أَنَا هُوَ، فَمَنْ سَأَلَ لِيَ الْوَسِيلَةَ حَلَّتْ لَهُ الشَّفَاعَةُ»',
    fr: '« Lorsque vous entendez le muezzin, répétez ce qu’il dit, puis priez sur moi : celui qui prie sur moi une fois, Allah prie sur lui dix fois. Puis demandez pour moi à Allah al-Wasîla : c’est un rang au Paradis qui ne convient qu’à un seul serviteur d’Allah, et j’espère être celui-là. Celui qui demande pour moi al-Wasîla obtiendra mon intercession. »',
    en: '“When you hear the muezzin, repeat what he says, then send prayers upon me, for whoever sends one prayer upon me, Allah sends ten upon him. Then ask Allah to grant me al-Wasila, a rank in Paradise fitting only one of Allah’s servants, and I hope to be him. Whoever asks for al-Wasila for me, intercession becomes due to him.”',
    source: 'Muslim 384',
  },
  {
    narrator: { ar: 'عن جابر بن عبد الله رضي الله عنهما', fr: 'D’après Jâbir ibn ʿAbdallah', en: 'From Jabir ibn ʿAbdullah' },
    ar: '«مَنْ قَالَ حِينَ يَسْمَعُ النِّدَاءَ: اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، حَلَّتْ لَهُ شَفَاعَتِي يَوْمَ الْقِيَامَةِ»',
    fr: '« Celui qui dit en entendant l’appel : Ô Allah, Seigneur de cet appel parfait… obtiendra mon intercession le Jour de la Résurrection. »',
    en: '“Whoever says upon hearing the call: O Allah, Lord of this perfect call… my intercession becomes due to him on the Day of Resurrection.”',
    source: 'Al-Bukhari 614',
  },
  {
    narrator: { ar: 'عن سعد بن أبي وقاص رضي الله عنه', fr: 'D’après Saʿd ibn Abî Waqqâs', en: 'From Saʿd ibn Abi Waqqas' },
    ar: '«مَنْ قَالَ حِينَ يَسْمَعُ الْمُؤَذِّنَ: أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا، غُفِرَ لَهُ ذَنْبُهُ»',
    fr: '« Celui qui dit en entendant le muezzin : J’atteste qu’il n’y a de divinité qu’Allah… j’agrée Allah comme Seigneur, Muhammad comme messager et l’islam comme religion, ses péchés lui seront pardonnés. »',
    en: '“Whoever says upon hearing the muezzin: I bear witness that there is no god but Allah… I am pleased with Allah as Lord, Muhammad as Messenger and Islam as religion, his sins will be forgiven.”',
    source: 'Muslim 386',
  },
  {
    narrator: { ar: 'عن عمر بن الخطاب رضي الله عنه', fr: 'D’après ʿUmar ibn al-Khattâb', en: 'From ʿUmar ibn al-Khattab' },
    ar: 'في ترديد الأذان: «… فَإِذَا قَالَ: حَيَّ عَلَى الصَّلَاةِ، قَالَ: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ … مِنْ قَلْبِهِ دَخَلَ الْجَنَّةَ»',
    fr: 'Le Prophète ﷺ a décrit la réponse phrase par phrase : à « Hayya ʿala-s-salât » et « Hayya ʿala-l-falâh », on dit « Lâ hawla wa lâ quwwata illâ billâh ». Celui qui répond ainsi du fond du cœur entrera au Paradis. (extrait)',
    en: 'The Prophet ﷺ described the answer phrase by phrase: at “Hayya ʿala-s-salah” and “Hayya ʿala-l-falah” one says “La hawla wa la quwwata illa billah”. Whoever answers this way from the heart will enter Paradise. (excerpt)',
    source: 'Muslim 385',
  },
  {
    narrator: { ar: 'عن أنس بن مالك رضي الله عنه', fr: 'D’après Anas ibn Mâlik', en: 'From Anas ibn Malik' },
    ar: '«الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ»',
    fr: '« L’invocation n’est pas rejetée entre l’adhan et l’iqama. »',
    en: '“Supplication between the adhan and the iqama is not rejected.”',
    source: 'Abu Dawud 521, At-Tirmidhi 212',
  },
  {
    narrator: { ar: 'عن معاوية رضي الله عنه', fr: 'D’après Muʿâwiya', en: 'From Muʿawiya' },
    ar: '«الْمُؤَذِّنُونَ أَطْوَلُ النَّاسِ أَعْنَاقًا يَوْمَ الْقِيَامَةِ»',
    fr: '« Les muezzins auront les cous les plus longs le Jour de la Résurrection. »',
    en: '“The muezzins will have the longest necks on the Day of Resurrection.”',
    source: 'Muslim 387',
  },
  {
    narrator: { ar: 'عن أبي هريرة رضي الله عنه', fr: 'D’après Abu Hurayra', en: 'From Abu Hurayra' },
    ar: '«لَوْ يَعْلَمُ النَّاسُ مَا فِي النِّدَاءِ وَالصَّفِّ الْأَوَّلِ، ثُمَّ لَمْ يَجِدُوا إِلَّا أَنْ يَسْتَهِمُوا عَلَيْهِ لَاسْتَهَمُوا»',
    fr: '« Si les gens savaient ce qu’il y a dans l’appel et le premier rang, puis ne trouvaient d’autre moyen que de tirer au sort, ils tireraient au sort. »',
    en: '“If people knew what is in the call and the first row, and found no way but to draw lots for it, they would draw lots.”',
    source: 'Al-Bukhari 615, Muslim 437',
  },
];

export const PRAYER_HADITHS: Hadith[] = [
  {
    narrator: { ar: 'عن عبد الله بن مسعود رضي الله عنه', fr: 'D’après ʿAbdallah ibn Masʿûd', en: 'From ʿAbdullah ibn Masʿud' },
    ar: 'سَأَلْتُ النَّبِيَّ ﷺ: أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلَاةُ عَلَىٰ وَقْتِهَا»',
    fr: 'J’ai demandé au Prophète ﷺ : quelle œuvre Allah aime-t-Il le plus ? Il dit : « La prière accomplie à son heure. »',
    en: 'I asked the Prophet ﷺ: which deed is most beloved to Allah? He said: “Prayer at its proper time.”',
    source: 'Al-Bukhari 527, Muslim 85',
  },
  {
    narrator: { ar: 'عن أبي هريرة رضي الله عنه', fr: 'D’après Abu Hurayra', en: 'From Abu Hurayra' },
    ar: '«أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا، هَلْ يَبْقَىٰ مِنْ دَرَنِهِ شَيْءٌ؟» قَالُوا: لَا يَبْقَىٰ مِنْ دَرَنِهِ شَيْءٌ، قَالَ: «فَذَٰلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهِنَّ الْخَطَايَا»',
    fr: '« Si une rivière coulait devant la porte de l’un de vous et qu’il s’y lavait cinq fois par jour, lui resterait-il de la saleté ? » — « Non. » — « Il en est ainsi des cinq prières : par elles Allah efface les fautes. »',
    en: '“If a river ran by the door of one of you and he bathed in it five times a day, would any dirt remain on him?” — “None.” — “That is like the five prayers: through them Allah wipes away sins.”',
    source: 'Al-Bukhari 528, Muslim 667',
  },
  {
    narrator: { ar: 'عن عبد الله بن عمر رضي الله عنهما', fr: 'D’après ʿAbdallah ibn ʿUmar', en: 'From ʿAbdullah ibn ʿUmar' },
    ar: '«صَلَاةُ الْجَمَاعَةِ أَفْضَلُ مِنْ صَلَاةِ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً»',
    fr: '« La prière en groupe surpasse de vingt-sept degrés la prière faite seul. »',
    en: '“Prayer in congregation is twenty-seven degrees better than prayer alone.”',
    source: 'Al-Bukhari 645, Muslim 650',
  },
  {
    narrator: { ar: 'عن أبي موسى الأشعري رضي الله عنه', fr: 'D’après Abu Mûsâ al-Ashʿarî', en: 'From Abu Musa al-Ashʿari' },
    ar: '«مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ»',
    fr: '« Celui qui accomplit les deux prières fraîches (Fajr et ʿAsr) entrera au Paradis. »',
    en: '“Whoever prays the two cool prayers (Fajr and ʿAsr) will enter Paradise.”',
    source: 'Al-Bukhari 574, Muslim 635',
  },
];
