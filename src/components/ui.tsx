import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextProps, View, ViewProps, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

/** Text that follows the current language direction and uses Amiri for Arabic. */
export function T({ style, muted, arabic, bold, ...rest }: TextProps & { muted?: boolean; arabic?: boolean; bold?: boolean }) {
  const c = useColors();
  const { rtl } = useSettings();
  const useArabicFont = arabic ?? rtl;
  return (
    <Text
      {...rest}
      style={[
        {
          color: muted ? c.muted : c.text,
          textAlign: rtl ? 'right' : 'left',
          writingDirection: rtl ? 'rtl' : 'ltr',
          fontSize: useArabicFont ? 17 : 15,
          fontFamily: useArabicFont ? (bold ? fonts.arabicBold : fonts.arabic) : undefined,
          fontWeight: !useArabicFont && bold ? '700' : undefined,
        },
        style,
      ]}
    />
  );
}

/** Horizontal row that flips in Arabic. */
export function Row({ style, ...rest }: ViewProps) {
  const { rtl } = useSettings();
  return <View {...rest} style={[{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center' }, style]} />;
}

export function Card({ style, ...rest }: ViewProps) {
  const c = useColors();
  return (
    <View
      {...rest}
      style={[{ backgroundColor: c.card, borderRadius: 18, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: c.border }, style]}
    />
  );
}

export function Screen({ children, scroll = true, contentStyle }: { children: React.ReactNode; scroll?: boolean; contentStyle?: ViewStyle }) {
  const c = useColors();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: c.bg }}>
      {scroll ? (
        <ScrollView contentContainerStyle={[{ padding: 16, paddingBottom: 40, gap: 14 }, contentStyle]}>{children}</ScrollView>
      ) : (
        <View style={[{ flex: 1, padding: 16, gap: 14 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Title({ children }: { children: React.ReactNode }) {
  const c = useColors();
  return (
    <T bold style={{ fontSize: 26, color: c.text, marginTop: 4 }}>
      {children}
    </T>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  const c = useColors();
  const { rtl } = useSettings();
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: active ? c.primary : c.cardAlt,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: active ? c.primary : c.border,
      }}
    >
      <Text style={{ color: active ? c.onPrimary : c.text, fontFamily: rtl ? fonts.arabic : undefined, fontSize: rtl ? 16 : 14 }}>{label}</Text>
    </Pressable>
  );
}

export function Button({ label, onPress, variant = 'primary' }: { label: string; onPress: () => void; variant?: 'primary' | 'ghost' }) {
  const c = useColors();
  const { rtl } = useSettings();
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: primary ? c.primary : 'transparent',
        borderColor: c.primary,
        borderWidth: 1.5,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 18,
        alignItems: 'center',
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text style={{ color: primary ? c.onPrimary : c.primary, fontWeight: '700', fontFamily: rtl ? fonts.arabicBold : undefined, fontSize: 16 }}>{label}</Text>
    </Pressable>
  );
}
