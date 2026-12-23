import { router } from 'expo-router';
import Constants from 'expo-constants';
import React from 'react';
import { Linking, Pressable, Switch, View } from 'react-native';
import { ChevronIcon, PinIcon, ShieldIcon } from '../../components/Icons';
import { Card, Chip, Row, Screen, T, Title } from '../../components/ui';
import { Lang, num, StringKey } from '../../lib/i18n';
import { PRIVACY_URL } from '../../lib/config';
import { locationLabel } from '../../lib/location';
import { METHODS } from '../../lib/prayer';
import { PRAYER_KEYS, PrayerKey, useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <T muted bold style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {title}
      </T>
      <Card style={{ gap: 12 }}>{children}</Card>
    </View>
  );
}

function Stepper({ value, onChange, lang }: { value: number; onChange: (v: number) => void; lang: Lang }) {
  const c = useColors();
  const btn = (label: string, delta: number) => (
    <Pressable
      onPress={() => onChange(Math.max(-30, Math.min(30, value + delta)))}
      style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: c.cardAlt, alignItems: 'center', justifyContent: 'center' }}
    >
      <T style={{ fontSize: 20, fontFamily: undefined, textAlign: 'center', color: c.primary }}>{label}</T>
    </Pressable>
  );
  return (
    <Row style={{ gap: 10 }}>
      {btn('−', -1)}
      <T style={{ minWidth: 34, textAlign: 'center', fontFamily: undefined, fontWeight: '600' }}>
        {value > 0 ? '+' : ''}
        {num(lang, value)}
      </T>
      {btn('+', 1)}
    </Row>
  );
}

export default function SettingsScreen() {
  const c = useColors();
  const { settings, update, t } = useSettings();
  const lang = settings.lang;

  return (
    <Screen>
      <Title>{t('tab_settings')}</Title>

      <Section title={t('language')}>
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          <Chip label="العربية" active={lang === 'ar'} onPress={() => update({ lang: 'ar' })} />
          <Chip label="Français" active={lang === 'fr'} onPress={() => update({ lang: 'fr' })} />
          <Chip label="English" active={lang === 'en'} onPress={() => update({ lang: 'en' })} />
        </Row>
      </Section>

      <Section title={t('location')}>
        <Pressable onPress={() => router.push('/cities')}>
          <Row style={{ gap: 8 }}>
            <PinIcon color={c.primary} />
            <T style={{ flex: 1 }}>{settings.location ? locationLabel(lang, settings.location) : '—'}</T>
            <ChevronIcon color={c.muted} flip={lang === 'ar'} />
          </Row>
        </Pressable>
      </Section>

      <Section title={t('calc_method')}>
        <View style={{ gap: 6 }}>
          {METHODS.map((m) => (
            <Pressable key={m.id} onPress={() => update({ method: m.id, methodChosenByUser: true })}>
              <Row style={{ gap: 10, paddingVertical: 6 }}>
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: c.primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {settings.method === m.id && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: c.primary }} />}
                </View>
                <T style={{ flex: 1 }}>{m.label[lang]}</T>
              </Row>
            </Pressable>
          ))}
        </View>
      </Section>

      <Section title={t('madhab')}>
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          <Chip label={t('madhab_shafi')} active={settings.madhab === 'shafi'} onPress={() => update({ madhab: 'shafi' })} />
          <Chip label={t('madhab_hanafi')} active={settings.madhab === 'hanafi'} onPress={() => update({ madhab: 'hanafi' })} />
        </Row>
      </Section>

      <Section title={t('adjustments')}>
        {PRAYER_KEYS.map((k) => (
          <Row key={k} style={{ justifyContent: 'space-between' }}>
            <T>{t(k as StringKey)}</T>
            <Stepper lang={lang} value={settings.adjustments[k]} onChange={(v) => update({ adjustments: { ...settings.adjustments, [k]: v } })} />
          </Row>
        ))}
        <Row style={{ justifyContent: 'space-between' }}>
          <T>{lang === 'ar' ? 'تعديل التاريخ الهجري (أيام)' : lang === 'fr' ? 'Décalage date hégirienne (jours)' : 'Hijri date offset (days)'}</T>
          <Stepper lang={lang} value={settings.hijriOffset} onChange={(v) => update({ hijriOffset: Math.max(-2, Math.min(2, v)) })} />
        </Row>
      </Section>

      <Section title={t('notifications')}>
        {PRAYER_KEYS.map((k: PrayerKey) => (
          <Row key={k} style={{ justifyContent: 'space-between' }}>
            <T>{t(k as StringKey)}</T>
            <Switch
              value={settings.notify[k]}
              onValueChange={(v) => update({ notify: { ...settings.notify, [k]: v } })}
              trackColor={{ true: c.primary, false: c.border }}
              thumbColor="#fff"
            />
          </Row>
        ))}
        <T muted style={{ marginTop: 6 }}>
          {t('reminder_before')}
        </T>
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          {[0, 5, 10, 15, 30].map((m) => (
            <Chip
              key={m}
              label={m === 0 ? t('off') : `${num(lang, m)} ${t('minutes')}`}
              active={settings.reminderBefore === m}
              onPress={() => update({ reminderBefore: m })}
            />
          ))}
        </Row>
      </Section>

      <Section title={t('sound')}>
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          <Chip label={t('sound_chime')} active={settings.sound === 'chime'} onPress={() => update({ sound: 'chime' })} />
          <Chip label={t('sound_default')} active={settings.sound === 'default'} onPress={() => update({ sound: 'default' })} />
        </Row>
      </Section>

      <Section title={t('theme')}>
        <Row style={{ gap: 8, flexWrap: 'wrap' }}>
          <Chip label={t('theme_system')} active={settings.theme === 'system'} onPress={() => update({ theme: 'system' })} />
          <Chip label={t('theme_light')} active={settings.theme === 'light'} onPress={() => update({ theme: 'light' })} />
          <Chip label={t('theme_dark')} active={settings.theme === 'dark'} onPress={() => update({ theme: 'dark' })} />
        </Row>
        <Row style={{ justifyContent: 'space-between' }}>
          <T>24h</T>
          <Switch value={settings.use24h} onValueChange={(v) => update({ use24h: v })} trackColor={{ true: c.primary, false: c.border }} thumbColor="#fff" />
        </Row>
      </Section>

      <Section title={t('privacy')}>
        <Row style={{ gap: 10, alignItems: 'flex-start' }}>
          <ShieldIcon color={c.primary} />
          <T muted style={{ flex: 1, lineHeight: 21 }}>
            {t('privacy_short')}
          </T>
        </Row>
        <Pressable onPress={() => Linking.openURL(PRIVACY_URL).catch(() => {})} accessibilityRole="link">
          <T style={{ color: c.primary }} bold>
            {t('privacy')} ↗
          </T>
        </Pressable>
      </Section>

      <Section title={t('about')}>
        <T style={{ color: c.gold }}>{t('name_hadith')}</T>
        <T muted>{t('about_text')}</T>
        <T muted>{t('review_note')}</T>
        <T muted style={{ fontSize: 12, lineHeight: 18 }}>
          Djamil {Constants.expoConfig?.version ?? ''}
          {'\n'}Qur’an: quran-json (CC BY 4.0) · Fonts: Amiri, Amiri Quran (SIL OFL 1.1) · Prayer times: adhan-js (MIT)
        </T>
      </Section>
    </Screen>
  );
}
