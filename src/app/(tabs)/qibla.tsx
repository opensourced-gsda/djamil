import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { Button, Card, Screen, T, Title } from '../../components/ui';
import { num } from '../../lib/i18n';
import { distanceToKaabaKm, qiblaBearing } from '../../lib/prayer';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

const SIZE = 300;

function Dial({ qibla, color, gold, muted, text }: { qibla: number; color: string; gold: string; muted: string; text: string }) {
  const r = SIZE / 2;
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
      <Circle cx={r} cy={r} r={r - 2} fill="none" stroke={color} strokeWidth={2} />
      {ticks.map((deg) => {
        const long = deg % 30 === 0;
        return (
          <Line
            key={deg}
            x1={r}
            y1={8}
            x2={r}
            y2={long ? 22 : 15}
            stroke={long ? text : muted}
            strokeWidth={long ? 2 : 1}
            transform={`rotate(${deg} ${r} ${r})`}
          />
        );
      })}
      {[
        ['N', 0],
        ['E', 90],
        ['S', 180],
        ['W', 270],
      ].map(([l, d]) => (
        <SvgText
          key={l as string}
          x={r}
          y={44}
          fontSize={18}
          fontWeight="700"
          fill={l === 'N' ? '#C0392B' : text}
          textAnchor="middle"
          transform={`rotate(${d} ${r} ${r})`}
        >
          {l as string}
        </SvgText>
      ))}
      {/* Qibla needle + Kaaba */}
      <G transform={`rotate(${qibla} ${r} ${r})`}>
        <Line x1={r} y1={r} x2={r} y2={72} stroke={gold} strokeWidth={4} strokeLinecap="round" />
        <Rect x={r - 14} y={48} width={28} height={28} rx={3} fill="#111" stroke={gold} strokeWidth={2} />
        <Rect x={r - 14} y={55} width={28} height={4} fill={gold} />
      </G>
      <Circle cx={r} cy={r} r={8} fill={gold} />
    </Svg>
  );
}

export default function QiblaScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const [heading, setHeading] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState(3);
  const [unavailable, setUnavailable] = useState(false);
  const rotation = useRef(new Animated.Value(0)).current;
  const cumulative = useRef(0);
  const wasAligned = useRef(false);

  const loc = settings.location;
  const qibla = loc ? qiblaBearing(loc.latitude, loc.longitude) : 0;

  useEffect(() => {
    if (Platform.OS === 'web') {
      setUnavailable(true);
      return;
    }
    let sub: Location.LocationSubscription | null = null;
    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (!perm.granted) {
          setUnavailable(true);
          return;
        }
        sub = await Location.watchHeadingAsync((h) => {
          const value = h.trueHeading >= 0 ? h.trueHeading : h.magHeading;
          setHeading(value);
          setAccuracy(h.accuracy);
        });
      } catch {
        setUnavailable(true);
      }
    })();
    return () => sub?.remove();
  }, []);

  // Smooth rotation, taking the shortest path across 0°/360°.
  useEffect(() => {
    if (heading == null) return;
    const target = -heading;
    let delta = target - (cumulative.current % 360);
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    cumulative.current += delta;
    Animated.timing(rotation, {
      toValue: cumulative.current,
      duration: 180,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [heading, rotation]);

  const diff = heading == null ? null : Math.abs(((qibla - heading + 540) % 360) - 180);
  const aligned = diff != null && diff < 4;

  useEffect(() => {
    if (aligned && !wasAligned.current) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    wasAligned.current = aligned;
  }, [aligned]);

  if (!loc) {
    return (
      <Screen>
        <Title>{t('qibla_title')}</Title>
        <T>{t('location_denied')}</T>
        <Button label={t('choose_city')} onPress={() => router.push('/cities')} />
      </Screen>
    );
  }

  const spin = rotation.interpolate({ inputRange: [-360, 360], outputRange: ['-360deg', '360deg'], extrapolate: 'extend' });

  return (
    <Screen>
      <Title>{t('qibla_title')}</Title>
      <Card style={{ alignItems: 'center', paddingVertical: 28, gap: 18, borderColor: aligned ? c.gold : c.border, borderWidth: aligned ? 2 : 1 }}>
        {/* fixed pointer at top = phone direction */}
        <Svg width={24} height={16} viewBox="0 0 24 16">
          <Path d="M12 16 0 0h24z" fill={aligned ? c.gold : c.primary} />
        </Svg>
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Dial qibla={qibla} color={c.primary} gold={c.gold} muted={c.muted} text={c.text} />
        </Animated.View>
        <T bold style={{ textAlign: 'center', fontSize: rtl ? 20 : 17, color: aligned ? c.gold : c.text }}>
          {unavailable ? t('qibla_no_compass') : aligned ? t('qibla_aligned') : t('qibla_turn')}
        </T>
      </Card>

      <Card style={{ gap: 8 }}>
        <T>
          {num(lang, qibla.toFixed(1))}° {t('qibla_from_north')}
        </T>
        <T muted>
          {t('qibla_distance')} : {num(lang, Math.round(distanceToKaabaKm(loc.latitude, loc.longitude)).toLocaleString('fr-FR'))} km
        </T>
        {accuracy < 2 && !unavailable && <T style={{ color: c.danger }}>{t('qibla_calibrate')}</T>}
      </Card>
    </Screen>
  );
}
