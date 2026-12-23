import { router, Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { DhikrCard } from '../../components/DhikrCard';
import { CategoryIcon, ChevronIcon, SearchIcon } from '../../components/Icons';
import { Row, T } from '../../components/ui';
import { ALL_DUAS, DUA_CATEGORIES } from '../../data/duas';
import { num } from '../../lib/i18n';
import { normalizeArabic } from '../../lib/quran';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

export default function DuasIndex() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const n = normalizeArabic(q.trim().toLowerCase());
    if (n.length < 2) return null;
    return ALL_DUAS.filter((d) =>
      [d.title?.ar ?? '', d.title?.fr ?? '', d.title?.en ?? '', d.ar ?? '', d.fr, d.en, d.source].some((s) =>
        normalizeArabic(s.toLowerCase()).includes(n)
      )
    );
  }, [q]);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('duas_title') }} />
      <View style={{ padding: 16, paddingBottom: 6 }}>
        <Row style={{ backgroundColor: c.card, borderRadius: 14, paddingHorizontal: 12, borderWidth: 1, borderColor: c.border, gap: 8 }}>
          <SearchIcon color={c.muted} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder={t('search_dua')}
            placeholderTextColor={c.muted}
            style={{ flex: 1, paddingVertical: 12, color: c.text, textAlign: rtl ? 'right' : 'left', fontSize: 16 }}
          />
        </Row>
      </View>
      {results ? (
        <FlatList
          data={results}
          keyExtractor={(d) => d.id}
          contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 40 }}
          ListEmptyComponent={<T muted style={{ textAlign: 'center' }}>{t('no_results')}</T>}
          renderItem={({ item }) => <DhikrCard item={item} />}
        />
      ) : (
        <FlatList
          data={DUA_CATEGORIES}
          keyExtractor={(d) => d.id}
          contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push({ pathname: '/duas/[cat]', params: { cat: item.id } })}
              style={({ pressed }) => ({
                backgroundColor: c.card,
                borderRadius: 18,
                borderWidth: 1,
                borderColor: c.border,
                padding: 16,
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <Row style={{ gap: 14 }}>
                <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: c.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
                  <CategoryIcon name={item.icon} color={c.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <T bold style={{ fontSize: rtl ? 18 : 16 }}>
                    {item.title[lang]}
                  </T>
                  <T muted style={{ fontSize: 12 }}>
                    {num(lang, item.items.length)} · {item.items.slice(0, 2).map((d) => d.title?.[lang]).join(' · ')}
                  </T>
                </View>
                <ChevronIcon color={c.muted} flip={rtl} />
              </Row>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
