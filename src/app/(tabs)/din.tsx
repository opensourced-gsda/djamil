import { Href, router } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { BeadsIcon, CategoryIcon, ChevronIcon, NamesIcon, SpeakerIcon, StarIcon } from '../../components/Icons';
import { GeometricPattern } from '../../components/Pattern';
import { Row, Screen, T, Title } from '../../components/ui';
import { ADHKAR, AdhkarCategory } from '../../data/adhkar';
import { DUA_CATEGORIES } from '../../data/duas';
import { num, StringKey } from '../../lib/i18n';
import { useSettings } from '../../lib/settings';
import { useColors } from '../../lib/theme';

const ADHKAR_CATS: { id: AdhkarCategory; key: StringKey; icon: string }[] = [
  { id: 'morning', key: 'adhkar_morning', icon: 'sunrise' },
  { id: 'evening', key: 'adhkar_evening', icon: 'sunset' },
  { id: 'after_prayer', key: 'adhkar_after_prayer', icon: 'mosque' },
  { id: 'sleep', key: 'adhkar_sleep', icon: 'moon' },
];

function Feature({ title, sub, icon, href, accent }: { title: string; sub: string; icon: React.ReactNode; href: Href; accent?: boolean }) {
  const c = useColors();
  const { rtl } = useSettings();
  return (
    <Pressable
      onPress={() => router.push(href)}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 128,
        borderRadius: 22,
        padding: 16,
        backgroundColor: accent ? c.primaryDark : c.card,
        borderWidth: accent ? 0 : 1,
        borderColor: c.border,
        overflow: 'hidden',
        opacity: pressed ? 0.85 : 1,
        justifyContent: 'space-between',
      })}
    >
      {accent && <GeometricPattern color={c.gold} opacity={0.14} />}
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: accent ? 'rgba(255,255,255,0.1)' : c.cardAlt,
          alignSelf: rtl ? 'flex-end' : 'flex-start',
        }}
      >
        {icon}
      </View>
      <View>
        <T bold style={{ color: accent ? '#fff' : c.text, fontSize: rtl ? 18 : 16 }}>
          {title}
        </T>
        <T style={{ color: accent ? '#E8D9A8' : c.muted, fontSize: rtl ? 13 : 12 }} numberOfLines={2}>
          {sub}
        </T>
      </View>
    </Pressable>
  );
}

export default function DinScreen() {
  const c = useColors();
  const { settings, t, rtl } = useSettings();
  const lang = settings.lang;

  return (
    <Screen>
      <View>
        <Title>{t('tab_din')}</Title>
        <T muted>{t('din_subtitle')}</T>
      </View>

      <Row style={{ gap: 12 }}>
        <Feature accent title={t('adhan_title')} sub={t('adhan_sub')} href="/adhan" icon={<SpeakerIcon color={c.gold} />} />
        <Feature title={t('duas_title')} sub={t('duas_sub')} href="/duas" icon={<CategoryIcon name="heart" color={c.primary} />} />
      </Row>
      <Row style={{ gap: 12 }}>
        <Feature title={t('fasting_title')} sub={t('fasting_sub')} href="/fasting" icon={<CategoryIcon name="crescent" color={c.primary} />} />
        <Feature title={t('tasbih')} sub={t('tasbih_sub')} href="/tasbih" icon={<BeadsIcon color={c.primary} />} />
      </Row>
      <Row style={{ gap: 12 }}>
        <Feature title={t('names_title')} sub={t('names_sub')} href="/names" icon={<NamesIcon color={c.primary} />} />
        <Feature title={t('favorites')} sub={`${num(lang, settings.favorites.length)} · ${t('duas_title')}`} href="/favorites" icon={<StarIcon color={c.gold} filled />} />
      </Row>

      <T muted bold style={{ marginTop: 6, fontSize: 13 }}>
        {t('adhkar_section')}
      </T>
      <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, overflow: 'hidden' }}>
        {ADHKAR_CATS.map((cat, i) => (
          <Pressable
            key={cat.id}
            onPress={() => router.push({ pathname: '/adhkar/[cat]', params: { cat: cat.id } })}
            style={({ pressed }) => ({ backgroundColor: pressed ? c.cardAlt : 'transparent' })}
          >
            <Row style={{ gap: 14, padding: 16, borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
              <CategoryIcon name={cat.icon} color={c.gold} />
              <T style={{ flex: 1, fontSize: rtl ? 18 : 16 }}>{t(cat.key)}</T>
              <T muted style={{ fontSize: 13 }}>
                {num(lang, ADHKAR[cat.id].length)}
              </T>
              <ChevronIcon color={c.muted} flip={rtl} />
            </Row>
          </Pressable>
        ))}
      </View>

      <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
        <T muted bold style={{ fontSize: 13 }}>
          {t('duas_title')}
        </T>
        <Pressable onPress={() => router.push('/favorites')} hitSlop={8}>
          <Row style={{ gap: 6 }}>
            <StarIcon color={c.gold} filled size={16} />
            <T style={{ color: c.primary, fontSize: 14 }}>
              {t('favorites')} ({num(lang, settings.favorites.length)})
            </T>
          </Row>
        </Pressable>
      </Row>
      <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', flexWrap: 'wrap', gap: 10 }}>
        {DUA_CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => router.push({ pathname: '/duas/[cat]', params: { cat: cat.id } })}
            style={({ pressed }) => ({
              width: '48%',
              flexGrow: 1,
              backgroundColor: c.card,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: c.border,
              padding: 14,
              gap: 10,
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <CategoryIcon name={cat.icon} color={c.primary} />
            <T bold style={{ fontSize: rtl ? 16 : 14 }} numberOfLines={2}>
              {cat.title[lang]}
            </T>
            <T muted style={{ fontSize: 12 }}>
              {num(lang, cat.items.length)}
            </T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
