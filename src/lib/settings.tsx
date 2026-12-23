import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_FASTING, FastingPrefs } from './fasting';
import { Lang, StringKey, translate, isRTL } from './i18n';

export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export const PRAYER_KEYS: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export type MethodId =
  | 'Algeria'
  | 'Morocco'
  | 'Tunisia'
  | 'France'
  | 'MuslimWorldLeague'
  | 'Egyptian'
  | 'UmmAlQura'
  | 'Karachi'
  | 'NorthAmerica'
  | 'Dubai'
  | 'Kuwait'
  | 'Qatar'
  | 'Turkey'
  | 'Singapore'
  | 'MoonsightingCommittee';

export type SavedLocation = {
  latitude: number;
  longitude: number;
  label: string;
  countryCode?: string;
  /** index in CITIES (manual pick, or nearest city for GPS) */
  cityIndex?: number;
  cityKm?: number;
  source: 'gps' | 'manual';
};

export type Settings = {
  lang: Lang;
  theme: 'system' | 'light' | 'dark';
  method: MethodId;
  madhab: 'shafi' | 'hanafi';
  adjustments: Record<PrayerKey, number>;
  notify: Record<PrayerKey, boolean>;
  reminderBefore: number; // minutes, 0 = off
  use24h: boolean;
  hijriOffset: number;
  location: SavedLocation | null;
  lastRead: { surah: number; ayah: number } | null;
  methodChosenByUser: boolean;
  quranFontSize: number;
  favorites: string[];
  onboarded: boolean;
  sound: 'chime' | 'default';
  fasting: FastingPrefs;
};

function defaultLang(): Lang {
  const code = getLocales()[0]?.languageCode ?? 'fr';
  return code === 'ar' ? 'ar' : code === 'en' ? 'en' : 'fr';
}

export const defaultSettings: Settings = {
  lang: defaultLang(),
  theme: 'system',
  method: 'Algeria',
  madhab: 'shafi',
  adjustments: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
  notify: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
  reminderBefore: 0,
  use24h: true,
  hijriOffset: 0,
  location: null,
  lastRead: null,
  methodChosenByUser: false,
  quranFontSize: 28,
  favorites: [],
  onboarded: false,
  sound: 'chime',
  fasting: DEFAULT_FASTING,
};

const STORAGE_KEY = 'djamil.settings.v1';

type Ctx = {
  settings: Settings;
  ready: boolean;
  update: (patch: Partial<Settings>) => void;
  toggleFavorite: (id: string) => void;
  t: (key: StringKey) => string;
  rtl: boolean;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Partial<Settings>;
          setSettings({
            ...defaultSettings,
            onboarded: saved.onboarded ?? Boolean(saved.location),
            ...saved,
            adjustments: { ...defaultSettings.adjustments, ...saved.adjustments },
            notify: { ...defaultSettings.notify, ...saved.notify },
            fasting: {
              ...DEFAULT_FASTING,
              ...saved.fasting,
              types: { ...DEFAULT_FASTING.types, ...saved.fasting?.types },
            },
          });
        }
      } catch {
        // corrupted storage: keep defaults
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setSettings((prev) => {
      const favorites = prev.favorites.includes(id) ? prev.favorites.filter((f) => f !== id) : [...prev.favorites, id];
      const next = { ...prev, favorites };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      settings,
      ready,
      update,
      toggleFavorite,
      t: (key: StringKey) => translate(settings.lang, key),
      rtl: isRTL(settings.lang),
    }),
    [settings, ready, update, toggleFavorite]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
