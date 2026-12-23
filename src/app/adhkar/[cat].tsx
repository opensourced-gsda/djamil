import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { DhikrCard } from '../../components/DhikrCard';
import { Row, T } from '../../components/ui';
import { AdhkarCategory, ADHKAR } from '../../data/adhkar';
import { num, StringKey } from '../../lib/i18n';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

const TITLE: Record<AdhkarCategory, StringKey> = {
  morning: 'adhkar_morning',
  evening: 'adhkar_evening',
  after_prayer: 'adhkar_after_prayer',
  sleep: 'adhkar_sleep',
};

export default function AdhkarList() {
  const c = useColors();
  const { settings, t } = useSettings();
  const lang = settings.lang;
  const { cat } = useLocalSearchParams<{ cat: AdhkarCategory }>();
  const items = ADHKAR[cat] ?? [];
  const [counts, setCounts] = useState<Record<string, number>>({});
  const doneCount = items.filter((d) => (counts[d.id] ?? 0) >= d.repeat).length;
  const inc = useCallback((id: string) => setCounts((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 })), []);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t(TITLE[cat] ?? 'adhkar_section') }} />
      <FlatList
        data={items}
        keyExtractor={(d) => d.id}
        contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 50 }}
        ListHeaderComponent={
          <View style={{ gap: 8, marginBottom: 2 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <T muted>{t('tap_to_count')}</T>
              <T bold style={{ color: c.primary }}>
                {num(lang, doneCount)} / {num(lang, items.length)}
              </T>
            </Row>
            <View style={{ height: 6, borderRadius: 3, backgroundColor: c.cardAlt, overflow: 'hidden' }}>
              <View style={{ height: 6, width: `${(doneCount / Math.max(1, items.length)) * 100}%`, backgroundColor: c.gold }} />
            </View>
          </View>
        }
        renderItem={({ item }) => <DhikrCard item={item} count={counts[item.id] ?? 0} onCount={() => inc(item.id)} />}
        ListFooterComponent={
          doneCount > 0 ? (
            <Pressable onPress={() => setCounts({})} style={{ alignSelf: 'center', padding: 12 }}>
              <T style={{ color: c.primary }}>{t('reset')}</T>
            </Pressable>
          ) : undefined
        }
      />
    </View>
  );
}
