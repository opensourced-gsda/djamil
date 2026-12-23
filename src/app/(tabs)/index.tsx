import { Href, Redirect, router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { BeadsIcon, BellIcon, BellOffIcon, CategoryIcon, CompassIcon, NamesIcon, PinIcon, SpeakerIcon } from '../../components/Icons';
import { GeometricPattern } from '../../components/Pattern';
import { Button, Row, Screen, T } from '../../components/ui';
import { ADHAN_HADITHS, PRAYER_HADITHS } from '../../data/adhan';
import { ALL_DUAS } from '../../data/duas';
import { FASTS } from '../../data/fasting';
import { upcomingFasts } from '../../lib/fasting';
import { arabicOf, dayIndex } from '../../lib/dhikr';
import { formatHijri } from '../../lib/hijri';
import { formatCountdown, formatGregorian, formatTime, StringKey } from '../../lib/i18n';
import { locationLabel } from '../../lib/location';
import { ensureNotificationSetup } from '../../lib/notifications';
import { computeTimes, nextPrayer, previousPrayer, ROWS } from '../../lib/prayer';
import { PrayerKey, useSettings } from '../../lib/settings';
import { fonts, useColors } from '../../lib/theme';

const ROW_ICON: Record<string, string> = {
  fajr: 'crescent',
  sunrise: 'sunrise',
  dhuhr: 'sun',
  asr: 'cloud',
  maghrib: 'sunset',
  isha: 'moon',
};

const HADITHS = [...PRAYER_HADITHS, ...ADHAN_HADITHS];

function Quick({ label, icon, href }: { label: string; icon: React.ReactNode; href: Href }) {
  const c = useColors();
  const { rtl } = useSettings();
  return (
    <Pressable onPress={() => router.push(href)} style={({ pressed }) => ({ flex: 1, alignItems: 'center', gap: 8, opacity: pressed ? 0.7 : 1 })}>
      <View
        style={{
          width: 58,
          height: 58,
          borderRadius: 20,
          backgroundColor: c.card,
          borderWidth: 1,
          borderColor: c.border,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </View>
      <Text numberOfLines={1} style={{ color: c.text, fontSize: rtl ? 13 : 12, fontFamily: rtl ? fonts.arabic : undefined, textAlign: 'center' }}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function PrayerScreen() {
  const c = useColors();
  const { settings, update, t, rtl, ready } = useSettings();
  const lang = settings.lang;
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dayKey = now.toDateString();
  const times = useMemo(() => computeTimes(settings, now), [settings, dayKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = useMemo(() => nextPrayer(settings, now), [settings, now]);
  const prev = useMemo(() => previousPrayer(settings, now), [settings, now]);
  const hadith = HADITHS[dayIndex(now, HADITHS.length)];
  const dua = ALL_DUAS[dayIndex(now, ALL_DUAS.length)];
  const nextFast = useMemo(
    () => upcomingFasts(settings.fasting, settings.hijriOffset, new Date(now.getTime() + 86400000 * 0), 60).find((d) => d.types.length),
    [settings.fasting, settings.hijriOffset, dayKey] // eslint-disable-line react-hooks/exhaustive-deps
  );

  if (!ready) return null;
  if (!settings.onboarded) return <Redirect href="/onboarding" />;

  if (!settings.location) {
    return (
      <Screen scroll={false} contentStyle={{ justifyContent: 'center' }}>
        <View style={{ alignItems: 'center', gap: 16 }}>
          <PinIcon color={c.gold} size={48} />
          <T style={{ textAlign: 'center' }}>{t('location_denied')}</T>
        </View>
        <View style={{ marginTop: 24 }}>
          <Button label={t('choose_city')} onPress={() => router.push('/cities')} />
        </View>
      </Screen>
    );
  }

  const toggleNotify = async (k: PrayerKey) => {
    const turningOn = !settings.notify[k];
    if (turningOn) await ensureNotificationSetup().catch(() => false);
    update({ notify: { ...settings.notify, [k]: turningOn } });
  };

  const progress =
    next && prev ? Math.min(1, Math.max(0, (now.getTime() - prev.time.getTime()) / (next.time.getTime() - prev.time.getTime()))) : 0;

  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      {/* Hero */}
      <View style={{ backgroundColor: c.primaryDark, borderRadius: 28, padding: 22, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(201,162,39,0.28)' }}>
        <GeometricPattern color={c.gold} opacity={0.13} />
        <Row style={{ justifyContent: 'space-between' }}>
          <Pressable onPress={() => router.push('/cities')} accessibilityRole="button" accessibilityLabel={t('choose_city')}>
            <Row style={{ gap: 6, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 }}>
              <PinIcon color="#E8D9A8" size={14} />
              <T style={{ color: '#E8D9A8', fontSize: rtl ? 14 : 12, maxWidth: 180 }} numberOfLines={1}>
                {locationLabel(lang, settings.location)}
              </T>
            </Row>
          </Pressable>
          <T style={{ color: '#E8D9A8', fontSize: rtl ? 14 : 12 }}>{formatHijri(lang, now, settings.hijriOffset)}</T>
        </Row>

        {next && (
          <View style={{ marginTop: 22, alignItems: 'center' }}>
            <T style={{ color: 'rgba(255,255,255,0.75)', fontSize: rtl ? 16 : 13, textAlign: 'center' }}>{t('next_prayer')}</T>
            <T bold style={{ color: '#fff', fontSize: 40, textAlign: 'center', marginTop: 2 }}>
              {t(next.key as StringKey)}
            </T>
            <Text style={{ color: c.gold, fontSize: 44, fontWeight: '300', fontVariant: ['tabular-nums'], letterSpacing: 1, marginTop: 2 }}>
              {formatCountdown(lang, next.time.getTime() - now.getTime())}
            </Text>
            <T style={{ color: 'rgba(255,255,255,0.75)', fontSize: rtl ? 15 : 13, textAlign: 'center' }}>
              {formatTime(lang, next.time, settings.use24h)} · {formatGregorian(lang, now)}
            </T>
          </View>
        )}

        <View style={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.15)', marginTop: 20, overflow: 'hidden' }}>
          <View
            style={{
              height: 6,
              width: `${progress * 100}%`,
              backgroundColor: c.gold,
              alignSelf: rtl ? 'flex-end' : 'flex-start',
              borderRadius: 3,
            }}
          />
        </View>
      </View>

      {/* Times */}
      <View style={{ backgroundColor: c.card, borderRadius: 24, borderWidth: 1, borderColor: c.border, padding: 6 }}>
        {times &&
          ROWS.map((key) => {
            const isNext = next?.key === key && times[key].toDateString() === next.time.toDateString();
            const isPrayer = key !== 'sunrise';
            const passed = times[key].getTime() < now.getTime() && !isNext;
            const color = isNext ? '#fff' : passed ? c.muted : c.text;
            return (
              <Row
                key={key}
                style={{
                  paddingVertical: 13,
                  paddingHorizontal: 14,
                  borderRadius: 18,
                  backgroundColor: isNext ? c.primary : 'transparent',
                  gap: 12,
                }}
              >
                <CategoryIcon name={ROW_ICON[key]} color={isNext ? c.gold : passed ? c.muted : c.primary} size={22} />
                <T bold={isNext} style={{ flex: 1, fontSize: rtl ? 19 : 16, color }}>
                  {t(key as StringKey)}
                </T>
                <Text style={{ fontSize: 17, fontWeight: isNext ? '700' : '500', color, fontVariant: ['tabular-nums'] }}>
                  {formatTime(lang, times[key], settings.use24h)}
                </Text>
                {isPrayer ? (
                  <Pressable
                    hitSlop={12}
                    onPress={() => toggleNotify(key as PrayerKey)}
                    accessibilityRole="switch"
                    accessibilityState={{ checked: settings.notify[key as PrayerKey] }}
                    accessibilityLabel={`${t('notifications')} ${t(key as StringKey)}`}
                  >
                    {settings.notify[key as PrayerKey] ? (
                      <BellIcon color={isNext ? c.gold : c.gold} />
                    ) : (
                      <BellOffIcon color={isNext ? 'rgba(255,255,255,0.6)' : c.muted} />
                    )}
                  </Pressable>
                ) : (
                  <View style={{ width: 20 }} />
                )}
              </Row>
            );
          })}
      </View>

      {/* Quick access */}
      <Row style={{ gap: 6, marginTop: 4 }}>
        <Quick label={t('tab_adhan_short')} href="/adhan" icon={<SpeakerIcon color={c.primary} />} />
        <Quick label={t('duas_title')} href="/duas" icon={<CategoryIcon name="heart" color={c.primary} />} />
        <Quick label={t('tab_qibla')} href="/qibla" icon={<CompassIcon color={c.primary} />} />
        <Quick label={t('tasbih')} href="/tasbih" icon={<BeadsIcon color={c.primary} />} />
        <Quick label={t('names_short')} href="/names" icon={<NamesIcon color={c.primary} />} />
      </Row>

      {/* Next fast */}
      {nextFast && (
        <Pressable
          onPress={() => router.push('/fasting')}
          style={({ pressed }) => ({ backgroundColor: c.card, borderRadius: 24, borderWidth: 1, borderColor: c.border, padding: 16, opacity: pressed ? 0.8 : 1 })}
        >
          <Row style={{ gap: 14 }}>
            <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: c.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
              <CategoryIcon name="crescent" color={c.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <T muted style={{ fontSize: rtl ? 14 : 12 }}>{t('next_fast')}</T>
              <T bold style={{ fontSize: rtl ? 18 : 16 }} numberOfLines={1}>
                {nextFast.types.map((id) => FASTS.find((f) => f.id === id)!.title[lang]).join(' · ')}
              </T>
              <T style={{ color: c.primary, fontSize: rtl ? 14 : 13 }}>
                {nextFast.date.toDateString() === now.toDateString()
                  ? t('today')
                  : new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).toDateString() === nextFast.date.toDateString()
                    ? t('tomorrow')
                    : formatGregorian(lang, nextFast.date)}
              </T>
            </View>
          </Row>
        </Pressable>
      )}

      {/* Hadith of the day */}
      <Pressable onPress={() => router.push('/adhan')} style={{ backgroundColor: c.card, borderRadius: 24, borderWidth: 1, borderColor: c.border, padding: 18, gap: 8 }}>
        <T bold style={{ color: c.gold, fontSize: rtl ? 15 : 12 }}>
          {t('hadith_of_day')}
        </T>
        <Text style={{ fontFamily: fonts.arabic, fontSize: 20, lineHeight: 40, color: c.text, textAlign: 'right', writingDirection: 'rtl' }} numberOfLines={5}>
          {hadith.ar}
        </Text>
        {lang !== 'ar' && (
          <T muted numberOfLines={4} style={{ lineHeight: 21 }}>
            {lang === 'fr' ? hadith.fr : hadith.en}
          </T>
        )}
        <T muted style={{ fontSize: 12 }}>{hadith.source}</T>
      </Pressable>

      {/* Dua of the day */}
      <Pressable
        onPress={() => router.push({ pathname: '/duas/[cat]', params: { cat: dua.category } })}
        style={{ backgroundColor: c.cardAlt, borderRadius: 24, padding: 18, gap: 8 }}
      >
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold style={{ color: c.gold, fontSize: rtl ? 15 : 12 }}>
            {t('dua_of_day')}
          </T>
          <T muted style={{ fontSize: rtl ? 14 : 12 }}>{dua.title?.[lang]}</T>
        </Row>
        <Text
          style={{ fontFamily: dua.quran ? fonts.quran : fonts.arabic, fontSize: 21, lineHeight: 42, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}
          numberOfLines={5}
        >
          {arabicOf(dua)}
        </Text>
        {lang !== 'ar' && (
          <T muted numberOfLines={4} style={{ lineHeight: 21 }}>
            {lang === 'fr' ? dua.fr : dua.en}
          </T>
        )}
      </Pressable>
    </Screen>
  );
}
