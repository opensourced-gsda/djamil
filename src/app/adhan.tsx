import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Share, Switch, Text, View, Pressable } from 'react-native';
import { ShareIcon, SpeakerIcon } from '../components/Icons';
import { GeometricPattern } from '../components/Pattern';
import { Chip, Row, T } from '../components/ui';
import { ADHAN, ADHAN_HADITHS, ADHAN_NOTE, ADHAN_SUNNAS, AdhanPhrase, Hadith, IQAMA, PRAYER_HADITHS } from '../data/adhan';
import { num } from '../lib/i18n';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

function SectionTitle({ children }: { children: string }) {
  const c = useColors();
  return (
    <T bold style={{ fontSize: 13, color: c.muted, marginTop: 10 }}>
      {children}
    </T>
  );
}

function PhraseTable({ phrases, fajr }: { phrases: AdhanPhrase[]; fajr: boolean }) {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const rows = phrases.filter((p) => !p.fajrOnly || fajr);
  return (
    <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, overflow: 'hidden' }}>
      {rows.map((p, i) => (
        <View key={i} style={{ padding: 14, borderTopWidth: i ? 1 : 0, borderTopColor: c.border, backgroundColor: p.fajrOnly ? c.cardAlt : 'transparent' }}>
          <Row style={{ gap: 10 }}>
            <View style={{ minWidth: 34, paddingVertical: 3, borderRadius: 8, backgroundColor: c.primary, alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>×{num(lang, p.times)}</Text>
            </View>
            <Text style={{ flex: 1, fontFamily: fonts.arabicBold, fontSize: 24, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}>{p.ar}</Text>
          </Row>
          {lang !== 'ar' && (
            <T muted style={{ marginTop: 4, fontSize: 13 }}>
              {lang === 'fr' ? p.fr : p.en}
              {p.fajrOnly ? ` · ${t('fajr_only')}` : ''}
            </T>
          )}
          {lang === 'ar' && p.fajrOnly && <T muted style={{ fontSize: 13 }}>{t('fajr_only')}</T>}
          {p.answer && (
            <Row style={{ gap: 8, marginTop: 8, backgroundColor: c.cardAlt, borderRadius: 12, padding: 10 }}>
              <T style={{ color: c.gold, fontSize: rtl ? 14 : 12 }} bold>
                {t('you_answer')}
              </T>
              <Text style={{ flex: 1, fontFamily: fonts.arabic, fontSize: 18, color: c.primary, textAlign: 'right', writingDirection: 'rtl' }}>
                {p.answer.ar}
              </Text>
            </Row>
          )}
        </View>
      ))}
    </View>
  );
}

function HadithCard({ h }: { h: Hadith }) {
  const c = useColors();
  const { settings, t } = useSettings();
  const lang = settings.lang;
  return (
    <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, padding: 18, gap: 8 }}>
      <T muted style={{ fontSize: 12 }}>{h.narrator[lang]}</T>
      <Text selectable style={{ fontFamily: fonts.arabic, fontSize: 21, lineHeight: 42, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}>
        {h.ar}
      </Text>
      {lang !== 'ar' && <T muted selectable style={{ lineHeight: 22 }}>{lang === 'fr' ? h.fr : h.en}</T>}
      <Row style={{ gap: 10, marginTop: 4 }}>
        <View style={{ flex: 1 }}>
          <T style={{ color: c.gold, fontSize: 12 }} bold>
            {t('source')} · {h.source}
          </T>
        </View>
        <Pressable
          hitSlop={10}
          accessibilityLabel={t('share')}
          onPress={() =>
            Share.share({ message: `${h.ar}${lang === 'ar' ? '' : `\n\n${lang === 'fr' ? h.fr : h.en}`}\n\n— ${h.source}\n\nDjamil` }).catch(() => {})
          }
        >
          <ShareIcon color={c.muted} />
        </Pressable>
      </Row>
    </View>
  );
}

export default function AdhanScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;
  const [tab, setTab] = useState<'adhan' | 'iqama'>('adhan');
  const [fajr, setFajr] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Stack.Screen options={{ title: t('adhan_title') }} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 60 }}>
        <View style={{ backgroundColor: c.primaryDark, borderRadius: 24, padding: 20, overflow: 'hidden', gap: 8 }}>
          <GeometricPattern color={c.gold} opacity={0.14} />
          <SpeakerIcon color={c.gold} size={30} />
          <Text style={{ fontFamily: fonts.arabicBold, color: '#fff', fontSize: 30, textAlign: rtl ? 'right' : 'left' }}>الأذان</Text>
          <T style={{ color: '#E8D9A8' }}>{t('adhan_sub')}</T>
        </View>

        <Row style={{ gap: 8 }}>
          <Chip label={t('adhan_words')} active={tab === 'adhan'} onPress={() => setTab('adhan')} />
          <Chip label={t('iqama')} active={tab === 'iqama'} onPress={() => setTab('iqama')} />
        </Row>

        {tab === 'adhan' && (
          <Row style={{ justifyContent: 'space-between' }}>
            <T>{t('show_fajr')}</T>
            <Switch value={fajr} onValueChange={setFajr} trackColor={{ true: c.primary, false: c.border }} thumbColor="#fff" />
          </Row>
        )}
        <PhraseTable phrases={tab === 'adhan' ? ADHAN : IQAMA} fajr={fajr} />
        <T muted style={{ fontSize: 12, lineHeight: 18 }}>{ADHAN_NOTE[lang]}</T>

        <SectionTitle>{t('sunnas_title')}</SectionTitle>
        {ADHAN_SUNNAS.map((s, i) => (
          <View key={i} style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, padding: 16, gap: 8 }}>
            <Row style={{ gap: 10 }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: c.gold, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>{num(lang, i + 1)}</Text>
              </View>
              <T bold style={{ flex: 1, color: c.primary, fontSize: rtl ? 18 : 16 }}>
                {s.title[lang]}
              </T>
            </Row>
            <Text selectable style={{ fontFamily: fonts.arabic, fontSize: 20, lineHeight: 40, color: c.text, textAlign: 'right', writingDirection: 'rtl' }}>
              {s.ar}
            </Text>
            {lang !== 'ar' && <T muted style={{ lineHeight: 22 }}>{lang === 'fr' ? s.fr : s.en}</T>}
            <T style={{ color: c.gold, fontSize: 12 }} bold>
              {t('source')} · {s.source}
            </T>
          </View>
        ))}

        <SectionTitle>{t('hadiths_adhan')}</SectionTitle>
        {ADHAN_HADITHS.map((h, i) => (
          <HadithCard key={i} h={h} />
        ))}

        <SectionTitle>{t('hadiths_prayer')}</SectionTitle>
        {PRAYER_HADITHS.map((h, i) => (
          <HadithCard key={i} h={h} />
        ))}
      </ScrollView>
    </View>
  );
}
