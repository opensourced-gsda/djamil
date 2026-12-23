import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookIcon, SearchIcon } from '../../components/Icons';
import { Row, T, Title } from '../../components/ui';
import { num } from '../../lib/i18n';
import { normalizeArabic, SURAHS } from '../../lib/quran';
import { useSettings } from '../../lib/settings';
import { fonts, useColors } from '../../lib/theme';

export default function QuranScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const n = normalizeArabic(q.trim().toLowerCase());
    if (!n) return SURAHS;
    return SURAHS.filter(
      (s) =>
        String(s.n) === n ||
        normalizeArabic(s.ar).includes(n) ||
        s.tr.toLowerCase().includes(n) ||
        s.fr.toLowerCase().includes(n) ||
        s.en.toLowerCase().includes(n)
    );
  }, [q]);

  const last = settings.lastRead;
  const lastSurah = last ? SURAHS[last.surah - 1] : null;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ padding: 16, gap: 12 }}>
        <Title>{t('tab_quran')}</Title>
        {last && lastSurah && (
          <Pressable
            onPress={() => router.push({ pathname: '/surah/[id]', params: { id: String(last.surah), ayah: String(last.ayah) } })}
            style={{ backgroundColor: c.primaryDark, borderRadius: 18, padding: 16 }}
          >
            <Row style={{ gap: 12 }}>
              <BookIcon color={c.gold} size={28} />
              <View style={{ flex: 1 }}>
                <T style={{ color: '#E8D9A8', fontSize: rtl ? 15 : 13 }}>{t('continue_reading')}</T>
                <T bold style={{ color: '#fff', fontSize: 18 }}>
                  {lang === 'ar' ? `سورة ${lastSurah.ar}` : lastSurah.tr} · {t('verse')} {num(lang, last.ayah)}
                </T>
              </View>
            </Row>
          </Pressable>
        )}
        <Row style={{ backgroundColor: c.card, borderRadius: 14, paddingHorizontal: 12, borderWidth: 1, borderColor: c.border, gap: 8 }}>
          <SearchIcon color={c.muted} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder={t('search_surah')}
            placeholderTextColor={c.muted}
            style={{ flex: 1, paddingVertical: 12, color: c.text, textAlign: rtl ? 'right' : 'left', fontSize: 16 }}
          />
        </Row>
      </View>
      <FlatList
        data={list}
        keyExtractor={(s) => String(s.n)}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
        initialNumToRender={20}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/surah/[id]', params: { id: String(item.n) } })}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <Row style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.border, gap: 14 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  borderWidth: 1.5,
                  borderColor: c.gold,
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: [{ rotate: '45deg' }],
                }}
              >
                <T style={{ transform: [{ rotate: '-45deg' }], fontSize: 14, fontFamily: undefined, fontWeight: '700', textAlign: 'center' }}>
                  {num(lang, item.n)}
                </T>
              </View>
              <View style={{ flex: 1 }}>
                <T bold style={{ fontSize: rtl ? 18 : 16 }}>
                  {lang === 'ar' ? `سورة ${item.ar}` : item.tr}
                </T>
                <T muted style={{ fontSize: rtl ? 14 : 12 }}>
                  {lang === 'ar' ? '' : `${lang === 'fr' ? item.fr : item.en} · `}
                  {t(item.type)} · {num(lang, item.v)} {t('verses')}
                </T>
              </View>
              {lang !== 'ar' && <T style={{ fontFamily: fonts.quran, fontSize: 22, color: c.primary }}>{item.ar}</T>}
            </Row>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
