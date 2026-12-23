import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import { DhikrCard } from '../../components/DhikrCard';
import { DUA_CATEGORIES, DuaCategoryId } from '../../data/duas';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

export default function DuaCategoryScreen() {
  const c = useColors();
  const { settings } = useSettings();
  const { cat } = useLocalSearchParams<{ cat: DuaCategoryId }>();
  const category = DUA_CATEGORIES.find((x) => x.id === cat) ?? DUA_CATEGORIES[0];
  const [counts, setCounts] = useState<Record<string, number>>({});
  const inc = useCallback((id: string) => setCounts((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 })), []);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: category.title[settings.lang] }} />
      <FlatList
        data={category.items}
        keyExtractor={(d) => d.id}
        contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 50 }}
        renderItem={({ item }) => (
          <DhikrCard item={item} count={counts[item.id] ?? 0} onCount={item.repeat > 1 ? () => inc(item.id) : undefined} />
        )}
      />
    </View>
  );
}
