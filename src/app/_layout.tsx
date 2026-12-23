import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import { AppState, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { scheduleAdhanNotifications } from '../lib/notifications';
import { SettingsProvider, useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

function NotificationScheduler() {
  const { settings, ready } = useSettings();
  const key = JSON.stringify([
    settings.location?.latitude,
    settings.location?.longitude,
    settings.method,
    settings.madhab,
    settings.adjustments,
    settings.notify,
    settings.reminderBefore,
    settings.lang,
    settings.sound,
    settings.fasting,
    settings.hijriOffset,
  ]);
  const latest = useRef(settings);
  latest.current = settings;

  useEffect(() => {
    if (!ready || !settings.location) return;
    let cancelled = false;
    const id = setTimeout(() => {
      if (!cancelled) scheduleAdhanNotifications(latest.current).catch(() => {});
    }, 400); // debounce rapid settings changes
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, key]);

  // Roll the scheduling window forward each time the app comes back to the foreground.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active' && latest.current.location) {
        scheduleAdhanNotifications(latest.current).catch(() => {});
      }
    });
    return () => sub.remove();
  }, []);

  return null;
}

function AppStack() {
  const c = useColors();
  const { settings, rtl } = useSettings();
  const system = useColorScheme();
  const dark = settings.theme === 'dark' || (settings.theme === 'system' && system === 'dark');
  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <NotificationScheduler />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.bg },
          headerTintColor: c.primary,
          headerTitleStyle: { color: c.text, fontFamily: rtl ? fonts.arabicBold : undefined },
          headerBackTitle: '',
          contentStyle: { backgroundColor: c.bg },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="surah/[id]" options={{ title: '' }} />
        <Stack.Screen name="adhkar/[cat]" options={{ title: '' }} />
        <Stack.Screen name="tasbih" options={{ title: '' }} />
        <Stack.Screen name="cities" options={{ title: '', presentation: 'modal' }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="adhan" options={{ title: '' }} />
        <Stack.Screen name="names" options={{ title: '' }} />
        <Stack.Screen name="favorites" options={{ title: '' }} />
        <Stack.Screen name="fasting" options={{ title: '' }} />
        <Stack.Screen name="duas/index" options={{ title: '' }} />
        <Stack.Screen name="duas/[cat]" options={{ title: '' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    AmiriQuran: require('../../assets/fonts/AmiriQuran_400Regular.ttf'),
    Amiri: require('../../assets/fonts/Amiri_400Regular.ttf'),
    AmiriBold: require('../../assets/fonts/Amiri_700Bold.ttf'),
  });

  useEffect(() => {
    if (loaded || fontError) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, fontError]);

  if (!loaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AppStack />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
