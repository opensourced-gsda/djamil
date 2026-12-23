import { Stack, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Row, T } from '../../components/ui';
import { num } from '../../lib/i18n';
import { ayahMarker, BASMALA, quranText, SURAHS } from '../../lib/quran';
import { useSettings } from '../../lib/settings';
import { fonts, useColors } from '../../lib/theme';

export default function SurahScreen() {
  const c = useColors();
  const { settings, update, t, rtl } = useSettings();
  const lang = settings.lang;
  const params = useLocalSearchParams<{ id: string; ayah?: string }>();
  const n = Math.min(114, Math.max(1, Number(params.id) || 1));
  const info = SURAHS[n - 1];
  const verses = useMemo(() => quranText()[n - 1], [n]);
  const startAyah = params.ayah ? Number(params.ayah) : 0;
  const listRef = useRef<FlatList<string>>(null);
  const [toast, setToast] = useState(false);
  const didScroll = useRef(false);
  const size = settings.quranFontSize;

  const bookmark = (ayah: number) => {
    update({ lastRead: { surah: n, ayah } });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setToast(true);
    setTimeout(() => setToast(false), 1500);
  };

  const header = (
    <View style={{ alignItems: 'center', paddingVertical: 20, gap: 6 }}>
      <View style={{ borderWidth: 1.5, borderColor: c.gold, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 28, backgroundColor: c.card }}>
        <Text style={{ fontFamily: fonts.quran, fontSize: 30, color: c.primary, textAlign: 'center' }}>سورة {info.ar}</Text>
      </View>
      <T muted style={{ textAlign: 'center', fontSize: rtl ? 15 : 13 }}>
        {lang !== 'ar' ? `${info.tr} · ${lang === 'fr' ? info.fr : info.en} · ` : ''}
        {t(info.type)} · {num(lang, info.v)} {t('verses')}
      </T>
      {n !== 1 && n !== 9 && (
        <Text style={{ fontFamily: fonts.quran, fontSize: size, color: c.text, textAlign: 'center', marginTop: 12 }}>{BASMALA}</Text>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen
        options={{
          title: lang === 'ar' ? `سورة ${info.ar}` : info.tr,
          headerRight: () => (
            <Row style={{ gap: 14 }}>
              <Pressable hitSlop={8} onPress={() => update({ quranFontSize: Math.max(20, size - 2) })}>
                <Text style={{ color: c.primary, fontSize: 16, fontWeight: '700' }}>A−</Text>
              </Pressable>
              <Pressable hitSlop={8} onPress={() => update({ quranFontSize: Math.min(44, size + 2) })}>
                <Text style={{ color: c.primary, fontSize: 20, fontWeight: '700' }}>A+</Text>
              </Pressable>
            </Row>
          ),
        }}
      />
      <FlatList
        ref={listRef}
        data={verses}
        keyExtractor={(_, i) => String(i)}
        ListHeaderComponent={header}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 60 }}
        initialNumToRender={startAyah ? startAyah + 10 : 15}
        onLayout={() => {
          if (startAyah > 1 && !didScroll.current) {
            didScroll.current = true;
            setTimeout(() => listRef.current?.scrollToIndex({ index: startAyah - 1, animated: false, viewPosition: 0.1 }), 50);
          }
        }}
        onScrollToIndexFailed={(info) => {
          listRef.current?.scrollToOffset({ offset: info.averageItemLength * info.index, animated: false });
          setTimeout(() => listRef.current?.scrollToIndex({ index: info.index, animated: false }), 200);
        }}
        renderItem={({ item, index }) => {
          const ayah = index + 1;
          const marked = settings.lastRead?.surah === n && settings.lastRead.ayah === ayah;
          return (
            <Pressable onLongPress={() => bookmark(ayah)} delayLongPress={350}>
              <View
                style={{
                  paddingVertical: 14,
                  borderBottomWidth: 1,
                  borderBottomColor: c.border,
                  backgroundColor: marked ? c.cardAlt : 'transparent',
                  borderRadius: marked ? 12 : 0,
                  paddingHorizontal: marked ? 8 : 0,
                }}
              >
                <Text
                  style={{
                    fontFamily: fonts.quran,
                    fontSize: size,
                    lineHeight: size * 2,
                    color: c.text,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >
                  {item} <Text style={{ color: c.gold }}>{ayahMarker(ayah)}</Text>
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
      {toast && (
        <View style={{ position: 'absolute', bottom: 40, alignSelf: 'center', backgroundColor: c.primaryDark, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999 }}>
          <T style={{ color: '#fff' }}>{t('bookmark_saved')}</T>
        </View>
      )}
    </View>
  );
}
