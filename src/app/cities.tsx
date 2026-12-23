import { router, Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, TextInput, View } from 'react-native';
import { PinIcon, SearchIcon } from '../components/Icons';
import { Row, T } from '../components/ui';
import { locateDevice, patchForLocation } from '../lib/location';
import { CITIES } from '../lib/prayer';
import { normalizeArabic } from '../lib/quran';
import { useSettings } from '../lib/settings';
import { useColors } from '../lib/theme';

export default function CitiesScreen() {
  const c = useColors();
  const { settings, update, t, rtl } = useSettings();
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const lang = settings.lang;

  const list = useMemo(() => {
    const n = normalizeArabic(q.trim().toLowerCase());
    if (!n) return CITIES;
    return CITIES.filter((city) =>
      [city.name.ar, city.name.fr, city.name.en].some((s) => normalizeArabic(s.toLowerCase()).includes(n))
    );
  }, [q]);

  const useGps = async () => {
    setBusy(true);
    const res = await locateDevice();
    setBusy(false);
    if (res.ok) {
      update(patchForLocation(settings, res.location));
      router.back();
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('choose_city') }} />
      <View style={{ padding: 16, gap: 12 }}>
        <Pressable onPress={useGps} style={{ backgroundColor: c.primary, borderRadius: 14, padding: 14 }}>
          <Row style={{ gap: 8, justifyContent: 'center' }}>
            {busy ? <ActivityIndicator color="#fff" /> : <PinIcon color="#fff" />}
            <T style={{ color: '#fff' }} bold>
              {t('use_gps')}
            </T>
          </Row>
        </Pressable>
        <Row style={{ backgroundColor: c.card, borderRadius: 14, paddingHorizontal: 12, borderWidth: 1, borderColor: c.border, gap: 8 }}>
          <SearchIcon color={c.muted} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder={t('choose_city')}
            placeholderTextColor={c.muted}
            style={{ flex: 1, paddingVertical: 12, color: c.text, textAlign: rtl ? 'right' : 'left', fontSize: 16 }}
          />
        </Row>
      </View>
      <FlatList
        data={list}
        keyExtractor={(item) => item.name.en}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              update(
                patchForLocation(settings, {
                  latitude: item.lat,
                  longitude: item.lon,
                  label: item.name[lang],
                  countryCode: item.cc,
                  cityIndex: CITIES.indexOf(item),
                  cityKm: 0,
                  source: 'manual',
                })
              );
              router.back();
            }}
            style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: c.border }}
          >
            <T style={{ fontSize: rtl ? 18 : 16 }}>{item.name[lang]}</T>
          </Pressable>
        )}
      />
    </View>
  );
}
