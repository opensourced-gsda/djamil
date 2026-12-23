import { Stack } from 'expo-router';
import React from 'react';
import { FlatList, View } from 'react-native';
import { DhikrCard } from '../components/DhikrCard';
import { StarIcon } from '../components/Icons';
import { T } from '../components/ui';
import { Dhikr } from '../data/adhkar';
import { findDhikr } from '../lib/dhikr';
import { useSettings } from '../lib/settings';
import { useColors } from '../lib/theme';

export default function FavoritesScreen() {
  const c = useColors();
  const { settings, t } = useSettings();
  const items = settings.favorites.map(findDhikr).filter(Boolean) as Dhikr[];

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('favorites') }} />
      <FlatList
        data={items}
        keyExtractor={(d) => d.id}
        contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 50, flexGrow: 1 }}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 24 }}>
            <StarIcon color={c.gold} size={44} />
            <T muted style={{ textAlign: 'center' }}>
              {t('no_favorites')}
            </T>
          </View>
        }
        renderItem={({ item }) => <DhikrCard item={item} />}
      />
    </View>
  );
}
