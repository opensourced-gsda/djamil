import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, Switch, Text, TextInput, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Stop } from 'react-native-svg';
import { Chip, Row, T } from '../components/ui';
import { num } from '../lib/i18n';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

type Phrase = { id: string; ar: string; fr: string; en: string };

const PHRASES: Phrase[] = [
  { id: 'subhan', ar: 'سُبْحَانَ اللَّهِ', fr: 'Gloire à Allah', en: 'Glory be to Allah' },
  { id: 'hamd', ar: 'الْحَمْدُ لِلَّهِ', fr: 'Louange à Allah', en: 'Praise be to Allah' },
  { id: 'akbar', ar: 'اللَّهُ أَكْبَرُ', fr: 'Allah est le plus Grand', en: 'Allah is the Greatest' },
  { id: 'tahlil', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', fr: 'Nulle divinité sauf Allah', en: 'None worthy of worship but Allah' },
  { id: 'istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ', fr: 'Je demande pardon à Allah', en: 'I seek Allah’s forgiveness' },
  { id: 'salat', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', fr: 'Ô Allah, prie sur Muhammad', en: 'O Allah, bless Muhammad' },
  { id: 'hawqala', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', fr: 'Ni force ni puissance sauf par Allah', en: 'No might nor power except with Allah' },
  { id: 'subhan_bihamdih', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', fr: 'Gloire et louange à Allah', en: 'Glory and praise be to Allah' },
];

// Tasbih of Fatimah: 33 + 33 + 34 (Al-Bukhari 3113, Muslim 2727)
const FATIMA: { id: string; target: number }[] = [
  { id: 'subhan', target: 33 },
  { id: 'hamd', target: 33 },
  { id: 'akbar', target: 34 },
];

const GOALS = [33, 99, 100, 1000, 0]; // 0 = free
const BEADS = 33;
const KEY = 'djamil.tasbih.v2';

type Store = {
  total: number;
  day: string;
  today: number;
  per: Record<string, number>;
  custom: string;
  vibration: boolean;
  goal: number;
};
const EMPTY: Store = { total: 0, day: '', today: 0, per: {}, custom: '', vibration: true, goal: 33 };
const todayKey = () => new Date().toDateString();

function Sabha({ size, counted, primary, gold, border }: { size: number; counted: number; primary: string; gold: string; border: string }) {
  const r = size / 2;
  const R = r - 18;
  const beadR = Math.max(7, Math.min(11, (2 * Math.PI * R) / BEADS / 2.4));
  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id="bead" cx="35%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <Stop offset="0.35" stopColor={primary} stopOpacity="1" />
          <Stop offset="1" stopColor="#062019" stopOpacity="1" />
        </RadialGradient>
        <RadialGradient id="beadGold" cx="35%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#fff6d5" stopOpacity="1" />
          <Stop offset="0.4" stopColor={gold} stopOpacity="1" />
          <Stop offset="1" stopColor="#6b520c" stopOpacity="1" />
        </RadialGradient>
      </Defs>
      <Circle cx={r} cy={r} r={R} stroke={border} strokeWidth={2} fill="none" />
      <G>
        {Array.from({ length: BEADS }, (_, i) => {
          const a = (i / BEADS) * Math.PI * 2 - Math.PI / 2;
          const x = r + R * Math.cos(a);
          const y = r + R * Math.sin(a);
          return <Circle key={i} cx={x} cy={y} r={beadR} fill={i < counted ? 'url(#beadGold)' : 'url(#bead)'} />;
        })}
      </G>
    </Svg>
  );
}

export default function TasbihScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const { width } = useWindowDimensions();
  const ringSize = Math.min(320, width - 48);

  const [store, setStore] = useState<Store>(EMPTY);
  const [mode, setMode] = useState<'phrase' | 'fatima' | 'custom'>('phrase');
  const [phraseId, setPhraseId] = useState('subhan');
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState(0); // fatima step
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!raw) return;
        const s = { ...EMPTY, ...(JSON.parse(raw) as Partial<Store>) };
        if (s.day !== todayKey()) s.today = 0;
        setStore(s);
      })
      .catch(() => {});
  }, []);

  const save = (s: Store) => {
    setStore(s);
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  };

  const fatimaStep = FATIMA[Math.min(stage, FATIMA.length - 1)];
  const currentId = mode === 'fatima' ? fatimaStep.id : mode === 'custom' ? 'custom' : phraseId;
  const phrase: Phrase =
    mode === 'custom'
      ? { id: 'custom', ar: store.custom || '…', fr: store.custom || '…', en: store.custom || '…' }
      : PHRASES.find((p) => p.id === currentId)!;
  const goal = mode === 'fatima' ? fatimaStep.target : store.goal;
  const inRound = goal ? count % goal : count;
  const rounds = goal ? Math.floor(count / goal) : 0;
  const counted = count === 0 ? 0 : count % BEADS === 0 ? BEADS : count % BEADS;
  const fatimaDone = mode === 'fatima' && stage >= FATIMA.length;

  const resetCount = () => {
    setCount(0);
    setStage(0);
    rotation.setValue(0);
  };

  const tap = () => {
    if (fatimaDone) return;
    const next = count + 1;
    const d = todayKey();
    save({
      ...store,
      total: store.total + 1,
      day: d,
      today: (store.day === d ? store.today : 0) + 1,
      per: { ...store.per, [currentId]: (store.per[currentId] ?? 0) + 1 },
    });

    const reachedGoal = goal > 0 && next % goal === 0;
    if (store.vibration) {
      if (reachedGoal) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }

    let shown = next;
    if (mode === 'fatima' && next >= goal) {
      shown = 0;
      setCount(0);
      setStage(stage + 1);
    } else {
      setCount(next);
    }

    // The ring turns one bead per count, so the counted (gold) beads sit just past the marker.
    if (shown === 0) {
      rotation.setValue(0);
      return;
    }
    Animated.timing(rotation, {
      toValue: shown,
      duration: 160,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
    Animated.sequence([
      Animated.timing(pulse, { toValue: 0.96, duration: 60, useNativeDriver: true }),
      Animated.spring(pulse, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  };

  const spin = rotation.interpolate({ inputRange: [0, BEADS], outputRange: ['0deg', '-360deg'], extrapolate: 'extend' });
  const goalLabel = (g: number) => (g === 0 ? t('free_count') : num(lang, g));
  const perTotal = useMemo(() => store.per[currentId] ?? 0, [store, currentId]);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('tasbih') }} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 40 }}>
        {/* Modes */}
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          <Chip label={t('tasbih')} active={mode === 'phrase'} onPress={() => { setMode('phrase'); resetCount(); }} />
          <Chip label={t('tasbih_fatima')} active={mode === 'fatima'} onPress={() => { setMode('fatima'); resetCount(); }} />
          <Chip label={t('custom_dhikr')} active={mode === 'custom'} onPress={() => { setMode('custom'); resetCount(); }} />
        </Row>

        {mode === 'phrase' && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, flexDirection: rtl ? 'row-reverse' : 'row' }}>
            {PHRASES.map((p) => (
              <Pressable
                key={p.id}
                onPress={() => {
                  setPhraseId(p.id);
                  resetCount();
                }}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 14,
                  backgroundColor: p.id === phraseId ? c.primary : c.card,
                  borderWidth: 1,
                  borderColor: p.id === phraseId ? c.primary : c.border,
                }}
              >
                <Text style={{ fontFamily: fonts.arabic, fontSize: 18, color: p.id === phraseId ? '#fff' : c.text }}>{p.ar}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}
        {mode === 'custom' && (
          <TextInput
            value={store.custom}
            onChangeText={(v) => save({ ...store, custom: v })}
            placeholder={t('custom_placeholder')}
            placeholderTextColor={c.muted}
            style={{
              backgroundColor: c.card,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: c.border,
              padding: 12,
              fontSize: 18,
              color: c.text,
              textAlign: 'right',
              fontFamily: fonts.arabic,
            }}
          />
        )}
        {mode !== 'fatima' && (
          <Row style={{ gap: 8, flexWrap: 'wrap' }}>
            <T muted>{t('goal')} :</T>
            {GOALS.map((g) => (
              <Chip key={g} label={goalLabel(g)} active={store.goal === g} onPress={() => { save({ ...store, goal: g }); resetCount(); }} />
            ))}
          </Row>
        )}
        {mode === 'fatima' && (
          <Row style={{ gap: 8, justifyContent: 'center' }}>
            {FATIMA.map((s, i) => (
              <View
                key={s.id}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                  backgroundColor: i < stage ? c.gold : i === stage ? c.primary : c.cardAlt,
                }}
              >
                <Text style={{ color: i <= stage ? '#fff' : c.muted, fontFamily: fonts.arabic, fontSize: 15 }}>
                  {PHRASES.find((p) => p.id === s.id)!.ar} · {num(lang, s.target)}
                </Text>
              </View>
            ))}
          </Row>
        )}

        {/* Sabha */}
        <Pressable onPress={tap} accessibilityRole="button" accessibilityLabel={t('tap_to_count')} style={{ alignItems: 'center', marginTop: 6 }}>
          <Animated.View style={{ transform: [{ scale: pulse }], alignItems: 'center' }}>
            <View style={{ width: ringSize, height: ringSize, alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View style={{ position: 'absolute', transform: [{ rotate: spin }] }}>
                <Sabha size={ringSize} counted={counted} primary={c.primary} gold={c.gold} border={c.border} />
              </Animated.View>
              {/* marker at the top = current bead */}
              <View style={{ position: 'absolute', top: -2 }}>
                <Svg width={18} height={12}>
                  <Path d="M9 12 0 0h18z" fill={c.gold} />
                </Svg>
              </View>
              <View style={{ alignItems: 'center', paddingHorizontal: 40 }}>
                <Text style={{ fontFamily: fonts.arabicBold, fontSize: 26, color: c.primary, textAlign: 'center' }} numberOfLines={2}>
                  {fatimaDone ? 'تَقَبَّلَ اللَّهُ' : phrase.ar}
                </Text>
                <Text style={{ fontSize: 64, fontWeight: '800', color: c.text, fontVariant: ['tabular-nums'] }}>
                  {fatimaDone ? '✓' : num(lang, goal ? inRound || (count > 0 ? goal : 0) : count)}
                </Text>
                <T muted style={{ textAlign: 'center', fontSize: 13 }}>
                  {goal ? `/ ${num(lang, goal)}` : t('free_count')}
                  {rounds > 0 && mode !== 'fatima' ? ` · ${num(lang, rounds)} ${t('rounds')}` : ''}
                </T>
              </View>
            </View>
            {/* imam bead + tassel */}
            <Svg width={40} height={64} style={{ marginTop: -16 }}>
              <Ellipse cx={20} cy={12} rx={9} ry={12} fill={c.gold} />
              <Line x1={20} y1={24} x2={20} y2={34} stroke={c.gold} strokeWidth={2} />
              <Path d="M12 34h16l4 28H8z" fill={c.gold} opacity={0.85} />
            </Svg>
          </Animated.View>
        </Pressable>
        {lang !== 'ar' && !fatimaDone && (
          <T muted style={{ textAlign: 'center' }}>{lang === 'fr' ? phrase.fr : phrase.en}</T>
        )}

        <Row style={{ justifyContent: 'center', gap: 12 }}>
          <Pressable onPress={resetCount} style={{ paddingHorizontal: 22, paddingVertical: 10, borderRadius: 999, borderWidth: 1, borderColor: c.border }}>
            <T>{t('reset')}</T>
          </Pressable>
        </Row>

        {/* Stats */}
        <Row style={{ gap: 10 }}>
          {[
            [t('today_count'), store.day === todayKey() ? store.today : 0],
            [phrase.ar.length > 18 ? t('custom_dhikr') : phrase.ar, perTotal],
            [t('total'), store.total],
          ].map(([label, value], i) => (
            <View key={i} style={{ flex: 1, backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.border, padding: 12, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: c.primary }}>{num(lang, value as number)}</Text>
              <Text numberOfLines={1} style={{ fontSize: 12, color: c.muted, fontFamily: rtl || i === 1 ? fonts.arabic : undefined }}>
                {label as string}
              </Text>
            </View>
          ))}
        </Row>
        <Row style={{ justifyContent: 'space-between', paddingHorizontal: 4 }}>
          <T>{t('vibration')}</T>
          <Switch value={store.vibration} onValueChange={(v) => save({ ...store, vibration: v })} trackColor={{ true: c.primary, false: c.border }} thumbColor="#fff" />
        </Row>
      </ScrollView>
    </View>
  );
}
