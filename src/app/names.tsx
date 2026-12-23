import { Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SearchIcon } from '../components/Icons';
import { GeometricPattern } from '../components/Pattern';
import { Row, T } from '../components/ui';
import { NAMES, NAMES_HADITH } from '../data/names';
import { num } from '../lib/i18n';
import { normalizeArabic } from '../lib/quran';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

export default function NamesScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const { width } = useWindowDimensions();
  const cols = width > 700 ? 4 : width > 480 ? 3 : 2;
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<number | null>(null);

  const data = useMemo(() => {
    const items = NAMES.map((n, i) => ({ ...n, i: i + 1 }));
    const s = normalizeArabic(q.trim().toLowerCase());
    if (!s) return items;
    return items.filter((n) =>
      [normalizeArabic(n.ar), n.tr.toLowerCase(), n.fr.toLowerCase(), n.en.toLowerCase(), String(n.i)].some((x) => x.includes(s))
    );
  }, [q]);

  const header = (
    <View style={{ gap: 12, marginBottom: 12 }}>
      <View style={{ backgroundColor: c.primaryDark, borderRadius: 24, padding: 20, overflow: 'hidden', gap: 8 }}>
        <GeometricPattern color={c.gold} opacity={0.14} />
        <Text style={{ fontFamily: fonts.arabic, color: '#fff', fontSize: 20, lineHeight: 38, textAlign: 'right', writingDirection: 'rtl' }}>
          {NAMES_HADITH.ar}
        </Text>
        {lang !== 'ar' && <T style={{ color: '#E8D9A8' }}>{lang === 'fr' ? NAMES_HADITH.fr : NAMES_HADITH.en}</T>}
        <T style={{ color: c.gold, fontSize: 12 }}>{NAMES_HADITH.source}</T>
      </View>
      <Row style={{ backgroundColor: c.card, borderRadius: 14, paddingHorizontal: 12, borderWidth: 1, borderColor: c.border, gap: 8 }}>
        <SearchIcon color={c.muted} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder={t('names_title')}
          placeholderTextColor={c.muted}
          style={{ flex: 1, paddingVertical: 12, color: c.text, textAlign: rtl ? 'right' : 'left', fontSize: 16 }}
        />
      </Row>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('names_title') }} />
      <FlatList
        key={cols}
        data={data}
        numColumns={cols}
        keyExtractor={(n) => String(n.i)}
        ListHeaderComponent={header}
        contentContainerStyle={{ padding: 16, paddingBottom: 50 }}
        columnWrapperStyle={{ gap: 10, flexDirection: rtl ? 'row-reverse' : 'row' }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => {
          const isOpen = open === item.i;
          return (
            <Pressable
              onPress={() => setOpen(isOpen ? null : item.i)}
              style={{
                flex: 1 / cols,
                flexGrow: 1,
                backgroundColor: isOpen ? c.primaryDark : c.card,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: isOpen ? c.primaryDark : c.border,
                padding: 14,
                alignItems: 'center',
                gap: 4,
                minHeight: 150,
                justifyContent: 'center',
              }}
            >
              <Text style={{ position: 'absolute', top: 10, left: 12, color: isOpen ? c.gold : c.muted, fontSize: 11, fontWeight: '700' }}>
                {num(lang, item.i)}
              </Text>
              <Text style={{ fontFamily: fonts.arabicBold, fontSize: 28, lineHeight: 50, color: isOpen ? c.gold : c.primary, textAlign: 'center' }}>
                {item.ar}
              </Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: isOpen ? '#fff' : c.text, textAlign: 'center' }}>{item.tr}</Text>
              {lang !== 'ar' && (
                <Text style={{ fontSize: 12, color: isOpen ? '#E8D9A8' : c.muted, textAlign: 'center' }} numberOfLines={isOpen ? undefined : 2}>
                  {lang === 'en' ? item.en : item.fr}
                </Text>
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}
