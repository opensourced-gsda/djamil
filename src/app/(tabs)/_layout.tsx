import { Tabs } from 'expo-router/js-tabs';
import React from 'react';
import { BeadsIcon, BookIcon, CompassIcon, GearIcon, MosqueIcon } from '../../components/Icons';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

export default function TabsLayout() {
  const c = useColors();
  const { t, rtl } = useSettings();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.muted,
        tabBarLabelStyle: { fontSize: rtl ? 12 : 11, fontWeight: '600', lineHeight: rtl ? 18 : 14 },
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border, minHeight: 60 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tab_prayer'), tabBarIcon: ({ color }) => <MosqueIcon color={String(color)} /> }} />
      <Tabs.Screen name="qibla" options={{ title: t('tab_qibla'), tabBarIcon: ({ color }) => <CompassIcon color={String(color)} /> }} />
      <Tabs.Screen name="quran" options={{ title: t('tab_quran'), tabBarIcon: ({ color }) => <BookIcon color={String(color)} /> }} />
      <Tabs.Screen name="din" options={{ title: t('tab_din'), tabBarIcon: ({ color }) => <BeadsIcon color={String(color)} /> }} />
      <Tabs.Screen name="settings" options={{ title: t('tab_settings'), tabBarIcon: ({ color }) => <GearIcon color={String(color)} /> }} />
    </Tabs>
  );
}
