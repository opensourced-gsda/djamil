import { router, Stack } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BellIcon, PinIcon } from '../components/Icons';
import { GeometricPattern } from '../components/Pattern';
import { Chip, Row, T } from '../components/ui';
import { locateDevice, patchForLocation } from '../lib/location';
import { ensureNotificationSetup } from '../lib/notifications';
import { useSettings } from '../lib/settings';
import { fonts, useColors } from '../lib/theme';

export default function Onboarding() {
  const c = useColors();
  const { settings, update, t, rtl } = useSettings();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);

  const finish = () => {
    update({ onboarded: true });
    router.replace('/');
  };

  const askLocation = async () => {
    setBusy(true);
    const res = await locateDevice();
    setBusy(false);
    if (res.ok) {
      update(patchForLocation(settings, res.location));
      setStep(2);
    } else {
      router.push('/cities');
      setStep(2);
    }
  };

  const askNotifications = async () => {
    setBusy(true);
    await ensureNotificationSetup().catch(() => false);
    setBusy(false);
    finish();
  };

  const Primary = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <Pressable
      onPress={onPress}
      disabled={busy}
      style={({ pressed }) => ({
        backgroundColor: c.gold,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        opacity: pressed || busy ? 0.8 : 1,
      })}
    >
      {busy ? (
        <ActivityIndicator color={c.primaryDark} />
      ) : (
        <Text style={{ color: c.primaryDark, fontWeight: '800', fontSize: 17, fontFamily: rtl ? fonts.arabicBold : undefined }}>{label}</Text>
      )}
    </Pressable>
  );
  const Secondary = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <Pressable onPress={onPress} style={{ paddingVertical: 14, alignItems: 'center' }}>
      <Text style={{ color: '#E8D9A8', fontSize: 16, fontFamily: rtl ? fonts.arabic : undefined }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.primaryDark }}>
      <Stack.Screen options={{ headerShown: false }} />
      <GeometricPattern color={c.gold} opacity={0.1} size={72} />
      <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: 'space-between' }}>
        <Row style={{ gap: 6, justifyContent: 'center', marginTop: 8 }}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={{ height: 4, width: i === step ? 28 : 12, borderRadius: 2, backgroundColor: i <= step ? c.gold : 'rgba(255,255,255,0.25)' }} />
          ))}
        </Row>

        <View style={{ alignItems: 'center', gap: 18 }}>
          {step === 0 && (
            <>
              <Image source={require('../../assets/icon.png')} style={{ width: 112, height: 112, borderRadius: 28 }} />
              <Text style={{ fontFamily: fonts.arabicBold, color: c.gold, fontSize: 34 }}>جَمِيل</Text>
              <T style={{ color: '#E8D9A8', fontSize: 13, textAlign: 'center', marginTop: -10 }}>{t('name_hadith')}</T>
              <T bold style={{ color: '#fff', fontSize: 26, textAlign: 'center' }}>
                {t('ob_welcome')}
              </T>
              <T style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 23 }}>{t('ob_welcome_text')}</T>
              <Row style={{ gap: 8, marginTop: 6 }}>
                <Chip label="العربية" active={settings.lang === 'ar'} onPress={() => update({ lang: 'ar' })} />
                <Chip label="Français" active={settings.lang === 'fr'} onPress={() => update({ lang: 'fr' })} />
                <Chip label="English" active={settings.lang === 'en'} onPress={() => update({ lang: 'en' })} />
              </Row>
            </>
          )}
          {step === 1 && (
            <>
              <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}>
                <PinIcon color={c.gold} size={44} />
              </View>
              <T bold style={{ color: '#fff', fontSize: 26, textAlign: 'center' }}>
                {t('ob_location')}
              </T>
              <T style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 23 }}>{t('ob_location_text')}</T>
            </>
          )}
          {step === 2 && (
            <>
              <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}>
                <BellIcon color={c.gold} size={44} />
              </View>
              <T bold style={{ color: '#fff', fontSize: 26, textAlign: 'center' }}>
                {t('ob_notif')}
              </T>
              <T style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 23 }}>{t('ob_notif_text')}</T>
            </>
          )}
        </View>

        <View>
          {step === 0 && <Primary label={t('next')} onPress={() => setStep(1)} />}
          {step === 1 && (
            <>
              <Primary label={t('ob_allow_location')} onPress={askLocation} />
              <Secondary
                label={t('choose_city')}
                onPress={() => {
                  router.push('/cities');
                  setStep(2);
                }}
              />
            </>
          )}
          {step === 2 && (
            <>
              <Primary label={t('ob_allow_notif')} onPress={askNotifications} />
              <Secondary label={t('later')} onPress={finish} />
            </>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}
