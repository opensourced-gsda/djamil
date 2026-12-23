import { useColorScheme } from 'react-native';
import { useSettings } from './settings';

export const palette = {
  light: {
    bg: '#F6F3EA',
    card: '#FFFFFF',
    cardAlt: '#EFE9D8',
    text: '#13261F',
    muted: '#6B7A72',
    primary: '#0F5C45',
    primaryDark: '#0B2E24',
    gold: '#B8901C',
    border: '#E3DCC8',
    onPrimary: '#FFFFFF',
    danger: '#B3261E',
  },
  dark: {
    bg: '#07140F',
    card: '#0F221B',
    cardAlt: '#16302606',
    text: '#EDE8D8',
    muted: '#93A39A',
    primary: '#1F8A68',
    primaryDark: '#0B2E24',
    gold: '#D9B44A',
    border: '#1E3A30',
    onPrimary: '#FFFFFF',
    danger: '#F2B8B5',
  },
};

export type Colors = typeof palette.light;

export function useColors(): Colors {
  const system = useColorScheme();
  const { settings } = useSettings();
  const mode = settings.theme === 'system' ? system ?? 'light' : settings.theme;
  return mode === 'dark' ? { ...palette.dark, cardAlt: '#132A21' } : palette.light;
}

export const fonts = {
  quran: 'AmiriQuran',
  arabic: 'Amiri',
  arabicBold: 'AmiriBold',
};
