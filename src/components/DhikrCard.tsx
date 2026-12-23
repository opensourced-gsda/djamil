import * as Haptics from 'expo-haptics';
import React, { memo } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { Dhikr } from '../data/adhkar';
import { arabicOf } from '../lib/dhikr';
import { num } from '../lib/i18n';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';
import { ShareIcon, StarIcon } from './Icons';
import { Row, T } from './ui';

type Props = {
  item: Dhikr;
  count?: number;
  onCount?: () => void;
};

function DhikrCardInner({ item, count = 0, onCount }: Props) {
  const c = useColors();
  const { settings, toggleFavorite, t, rtl } = useSettings();
  const lang = settings.lang;
  const arabic = arabicOf(item);
  const translation = lang === 'fr' ? item.fr : lang === 'en' ? item.en : '';
  const done = count >= item.repeat;
  const fav = settings.favorites.includes(item.id);
  const counts = item.repeat > 1 || !!onCount;

  const share = () => {
    const title = item.title ? `${item.title[lang]}\n\n` : '';
    const tr = lang === 'ar' ? '' : `\n\n${lang === 'fr' ? item.fr : item.en}`;
    Share.share({ message: `${title}${arabic}${tr}\n\n— ${item.source}\n\nDjamil` }).catch(() => {});
  };

  const tap = () => {
    if (!onCount || done) return;
    onCount();
    if (count + 1 >= item.repeat) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  return (
    <Pressable
      onPress={tap}
      accessibilityRole={onCount ? 'button' : undefined}
      accessibilityLabel={item.title?.[lang]}
      style={{
        backgroundColor: c.card,
        borderRadius: 20,
        borderWidth: done ? 1.5 : 1,
        borderColor: done ? c.gold : c.border,
        overflow: 'hidden',
      }}
    >
      {item.title && (
        <Row style={{ paddingHorizontal: 18, paddingTop: 14, gap: 8 }}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.gold }} />
          <T bold style={{ flex: 1, color: c.primary, fontSize: rtl ? 17 : 14 }}>
            {item.title[lang]}
          </T>
        </Row>
      )}
      <View style={{ paddingHorizontal: 18, paddingTop: item.title ? 8 : 18, paddingBottom: 6 }}>
        <Text
          selectable
          style={{
            fontFamily: item.quran ? fonts.quran : fonts.arabic,
            fontSize: 23,
            lineHeight: 46,
            color: c.text,
            textAlign: 'right',
            writingDirection: 'rtl',
          }}
        >
          {arabic}
        </Text>
        {!!translation && (
          <T muted selectable style={{ lineHeight: 22, marginTop: 6 }}>
            {translation}
          </T>
        )}
      </View>
      <Row style={{ paddingHorizontal: 14, paddingVertical: 10, gap: 10, borderTopWidth: 1, borderTopColor: c.border, marginTop: 8 }}>
        <T muted style={{ flex: 1, fontSize: rtl ? 13 : 11 }} numberOfLines={2}>
          {t('source')} · {item.source}
        </T>
        <Pressable hitSlop={10} onPress={share} accessibilityLabel={t('share')}>
          <ShareIcon color={c.muted} />
        </Pressable>
        <Pressable hitSlop={10} onPress={() => toggleFavorite(item.id)} accessibilityLabel={t('favorites')}>
          <StarIcon color={fav ? c.gold : c.muted} filled={fav} />
        </Pressable>
        {counts && (
          <View
            style={{
              backgroundColor: done ? c.gold : c.primary,
              borderRadius: 999,
              paddingHorizontal: 12,
              paddingVertical: 5,
              minWidth: 56,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>
              {done ? '✓' : onCount ? `${num(lang, count)}/${num(lang, item.repeat)}` : `×${num(lang, item.repeat)}`}
            </Text>
          </View>
        )}
      </Row>
    </Pressable>
  );
}

export const DhikrCard = memo(DhikrCardInner);
