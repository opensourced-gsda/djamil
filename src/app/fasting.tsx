import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { CrescentIcon } from '../components/Icons';
import { GeometricPattern } from '../components/Pattern';
import { Chip, Row, T } from '../components/ui';
import { FAST_EXTRA_HADITHS, FASTS, FastType, FORBIDDEN_NOTE, HIJRI_NOTE } from '../data/fasting';
import { FastDay, upcomingFasts } from '../lib/fasting';
import { formatHijri } from '../lib/hijri';
import { formatGregorian, Lang, translate } from '../lib/i18n';
import { ensureNotificationSetup } from '../lib/notifications';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

const TYPE_COLOR: Record<FastType, string> = {
  ramadan: '#0F5C45',
  monday_thursday: '#2F6F8F',
  white_days: '#8A6D1E',
  arafat: '#9C3D2E',
  ashura: '#5B4B8A',
  shawwal: '#2E7D5B',
  dhulhijja: '#9C3D2E',
};

function relative(lang: Lang, d: Date): string {
  const today = new Date();
  const a = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const diff = Math.round((d.getTime() - a) / 86400000);
  if (diff === 0) return translate(lang, 'today');
  if (diff === 1) return translate(lang, 'tomorrow');
  return `${translate(lang, 'in_days')} ${diff} ${translate(lang, 'days')}`;
}

function DayRow({ day }: { day: FastDay }) {
  const c = useColors();
  const { settings, rtl } = useSettings();
  const lang = settings.lang;
  const all = [...day.types, ...day.starts];
  const title = (id: FastType) => FASTS.find((f) => f.id === id)!.title[lang];
  return (
    <Row style={{ gap: 12, paddingVertical: 12, paddingHorizontal: 14 }}>
      <View style={{ width: 54, alignItems: 'center' }}>
        <Text style={{ fontSize: 22, fontWeight: '800', color: c.primary }}>{day.date.getDate()}</Text>
        <T muted style={{ fontSize: 11, textAlign: 'center' }} numberOfLines={1}>
          {relative(lang, day.date)}
        </T>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <T style={{ fontSize: rtl ? 15 : 13 }} numberOfLines={1}>
          {formatGregorian(lang, day.date)}
        </T>
        <T muted style={{ fontSize: 12 }}>{formatHijri(lang, day.date, settings.hijriOffset)}</T>
        <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
          {all.map((id) => (
            <View key={id} style={{ backgroundColor: TYPE_COLOR[id], borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600', fontFamily: rtl ? fonts.arabic : undefined }}>
                {day.starts.includes(id) ? `${translate(lang, 'starts')} · ` : ''}
                {title(id)}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </Row>
  );
}

export default function FastingScreen() {
  const c = useColors();
  const { settings, update, t, rtl } = useSettings();
  const lang = settings.lang;
  const prefs = settings.fasting;
  const [perm, setPerm] = useState<boolean | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return setPerm(false);
    Notifications.getPermissionsAsync()
      .then((p) => setPerm(p.granted))
      .catch(() => setPerm(false));
  }, []);

  const days = useMemo(() => upcomingFasts(prefs, settings.hijriOffset, new Date(), 90), [prefs, settings.hijriOffset]);
  const next = days.find((d) => d.types.length);
  const setPrefs = (patch: Partial<typeof prefs>) => update({ fasting: { ...prefs, ...patch } });
  const toggleType = (id: FastType) => setPrefs({ types: { ...prefs.types, [id]: !prefs.types[id] } });

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('fasting_title') }} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 60 }}>
        {/* Next fast */}
        <View style={{ backgroundColor: c.primaryDark, borderRadius: 24, padding: 20, overflow: 'hidden', gap: 6 }}>
          <GeometricPattern color={c.gold} opacity={0.14} />
          <Row style={{ gap: 10 }}>
            <CrescentIcon color={c.gold} size={28} />
            <T style={{ color: '#E8D9A8', fontSize: rtl ? 16 : 13 }}>{t('next_fast')}</T>
          </Row>
          {next ? (
            <>
              <T bold style={{ color: '#fff', fontSize: 26 }}>
                {next.types.map((id) => FASTS.find((f) => f.id === id)!.title[lang]).join(' · ')}
              </T>
              <T style={{ color: c.gold, fontSize: rtl ? 18 : 16 }} bold>
                {relative(lang, next.date)} · {formatGregorian(lang, next.date)}
              </T>
              <T style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>{formatHijri(lang, next.date, settings.hijriOffset)}</T>
            </>
          ) : (
            <T style={{ color: '#fff' }}>—</T>
          )}
        </View>

        {/* Reminders */}
        <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, padding: 16, gap: 12 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T bold style={{ fontSize: rtl ? 18 : 16 }}>{t('fast_reminders')}</T>
            <Switch
              value={prefs.enabled}
              onValueChange={async (v) => {
                if (v) setPerm(await ensureNotificationSetup().catch(() => false));
                setPrefs({ enabled: v });
              }}
              trackColor={{ true: c.primary, false: c.border }}
              thumbColor="#fff"
            />
          </Row>
          {prefs.enabled && perm === false && Platform.OS !== 'web' && (
            <Pressable onPress={async () => setPerm(await ensureNotificationSetup().catch(() => false))}>
              <T style={{ color: c.danger, fontSize: 13 }}>
                {t('notifs_off_hint')} · <T style={{ color: c.primary, fontSize: 13 }} bold>{t('enable')}</T>
              </T>
            </Pressable>
          )}
          {prefs.enabled && (
            <>
              <T muted style={{ fontSize: 13 }}>{t('fast_reminder_time')}</T>
              <Row style={{ gap: 8, flexWrap: 'wrap' }}>
                {[19, 20, 21, 22, 23].map((h) => (
                  <Chip key={h} label={`${h}:00`} active={prefs.reminderHour === h} onPress={() => setPrefs({ reminderHour: h })} />
                ))}
              </Row>
              <Row style={{ justifyContent: 'space-between', marginTop: 4 }}>
                <T>{t('suhur_reminder')}</T>
                <Switch
                  value={prefs.suhur}
                  onValueChange={(v) => setPrefs({ suhur: v })}
                  trackColor={{ true: c.primary, false: c.border }}
                  thumbColor="#fff"
                />
              </Row>
              {prefs.suhur && (
                <Row style={{ gap: 8, flexWrap: 'wrap' }}>
                  {[30, 45, 60, 90].map((m) => (
                    <Chip
                      key={m}
                      label={`${m} ${t('minutes')} ${t('before_fajr')}`}
                      active={prefs.suhurMinutes === m}
                      onPress={() => setPrefs({ suhurMinutes: m })}
                    />
                  ))}
                </Row>
              )}
            </>
          )}
        </View>

        {/* Types */}
        <T muted bold style={{ fontSize: 13, marginTop: 6 }}>{t('fast_types')}</T>
        {FASTS.map((f) => (
          <View key={f.id} style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, padding: 16, gap: 8 }}>
            <Row style={{ gap: 10 }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: TYPE_COLOR[f.id] }} />
              <View style={{ flex: 1 }}>
                <T bold style={{ fontSize: rtl ? 18 : 16 }}>{f.title[lang]}</T>
                <T muted style={{ fontSize: 12 }}>{f.when[lang]}</T>
              </View>
              <Switch
                value={prefs.types[f.id]}
                onValueChange={() => toggleType(f.id)}
                trackColor={{ true: c.primary, false: c.border }}
                thumbColor="#fff"
                accessibilityLabel={f.title[lang]}
              />
            </Row>
            <Text selectable style={{ fontFamily: fonts.arabic, fontSize: 19, lineHeight: 38, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}>
              {f.hadith.ar}
            </Text>
            {lang !== 'ar' && <T muted style={{ lineHeight: 21 }}>{lang === 'fr' ? f.hadith.fr : f.hadith.en}</T>}
            <T style={{ color: c.gold, fontSize: 12 }} bold>
              {t('source')} · {f.hadith.source}
            </T>
          </View>
        ))}

        {/* Upcoming */}
        <T muted bold style={{ fontSize: 13, marginTop: 6 }}>{t('upcoming_fasts')}</T>
        <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, overflow: 'hidden' }}>
          {days.slice(0, 30).map((d, i) => (
            <View key={d.date.toISOString()} style={{ borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
              <DayRow day={d} />
            </View>
          ))}
        </View>
        <T muted style={{ fontSize: 12, lineHeight: 18 }}>{HIJRI_NOTE[lang]}</T>
        <T muted style={{ fontSize: 12, lineHeight: 18 }}>{FORBIDDEN_NOTE[lang]}</T>

        <T muted bold style={{ fontSize: 13, marginTop: 6 }}>{t('virtues')}</T>
        {FAST_EXTRA_HADITHS.map((h, i) => (
          <View key={i} style={{ backgroundColor: c.cardAlt, borderRadius: 20, padding: 16, gap: 6 }}>
            <Text style={{ fontFamily: fonts.arabic, fontSize: 19, lineHeight: 38, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}>{h.ar}</Text>
            {lang !== 'ar' && <T muted style={{ lineHeight: 21 }}>{lang === 'fr' ? h.fr : h.en}</T>}
            <T style={{ color: c.gold, fontSize: 12 }} bold>
              {t('source')} · {h.source}
            </T>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
