import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { FASTS } from '../data/fasting';
import { upcomingFasts } from './fasting';
import { translate } from './i18n';
import { computeTimes } from './prayer';
import { PRAYER_KEYS, Settings } from './settings';

// One Android channel per sound: a channel's sound can't change once created.
export const CHANNEL_CHIME = 'adhan-chime';
export const CHANNEL_DEFAULT = 'adhan-default';
export const CHANNEL_REMINDER = 'reminder';
export const CHANNEL_FASTING = 'fasting';
const CHIME_FILE = 'chime.wav'; // listed in app.json → expo-notifications → sounds

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

async function setupChannels() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_CHIME, {
    name: 'Adhan — Djamil',
    importance: Notifications.AndroidImportance.HIGH,
    sound: CHIME_FILE,
    vibrationPattern: [0, 300, 150, 300],
    lightColor: '#C9A227',
  });
  await Notifications.setNotificationChannelAsync(CHANNEL_DEFAULT, {
    name: 'Adhan — son du téléphone',
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 300, 150, 300],
    lightColor: '#C9A227',
  });
  await Notifications.setNotificationChannelAsync(CHANNEL_REMINDER, {
    name: 'Rappels / Reminders',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
  await Notifications.setNotificationChannelAsync(CHANNEL_FASTING, {
    name: 'Jeûne / الصيام / Fasting',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

/** Asks for permission. Call only after a user action (onboarding button, bell tap). */
export async function ensureNotificationSetup(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  await setupChannels();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const req = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: false, allowSound: true },
  });
  return req.granted;
}

async function hasPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const p = await Notifications.getPermissionsAsync();
  return p.granted;
}

/**
 * Re-schedules local notifications for the coming days (never asks for permission).
 * iOS keeps at most 64 pending local notifications, so the number of days is
 * computed to stay under that limit. Called on start/resume and on settings changes.
 */
export async function scheduleAdhanNotifications(settings: Settings): Promise<number> {
  if (!(await hasPermission())) return 0;
  await setupChannels();
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!settings.location) return 0;

  const now = Date.now();
  const lang = settings.lang;
  const chime = settings.sound === 'chime';
  const channelId = chime ? CHANNEL_CHIME : CHANNEL_DEFAULT;
  let count = 0;

  // 1) Fasting reminders first (they look further ahead), within their own budget.
  const fastingBudget = Platform.OS === 'ios' ? 12 : 40;
  count += await scheduleFasting(settings, fastingBudget, now);

  // 2) Prayer notifications fill the rest (iOS keeps at most 64 pending).
  const enabled = PRAYER_KEYS.filter((k) => settings.notify[k]);
  if (enabled.length === 0) return count;
  const perDay = enabled.length * (settings.reminderBefore > 0 ? 2 : 1);
  const maxDays = Platform.OS === 'ios' ? Math.max(1, Math.floor((60 - count) / perDay)) : 14;

  for (let d = 0; d < maxDays; d++) {
    const day = new Date();
    day.setDate(day.getDate() + d);
    const times = computeTimes(settings, day);
    if (!times) break;

    for (const key of enabled) {
      const at = times[key];
      const name = translate(lang, key);

      if (settings.reminderBefore > 0) {
        const before = new Date(at.getTime() - settings.reminderBefore * 60000);
        if (before.getTime() > now) {
          await Notifications.scheduleNotificationAsync({
            content: {
              title: `${translate(lang, 'notif_before_title')} · ${name}`,
              body: `${settings.reminderBefore} ${translate(lang, 'notif_before_body')} ${name}`,
              sound: false,
            },
            trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: before, channelId: CHANNEL_REMINDER },
          });
          count++;
        }
      }

      if (at.getTime() > now) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `${translate(lang, 'notif_title')} ${name}`,
            body: translate(lang, 'notif_body'),
            sound: chime ? CHIME_FILE : 'default',
          },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId },
        });
        count++;
      }
    }
  }
  return count;
}

const fastTitle = (lang: Settings['lang'], id: string) => FASTS.find((f) => f.id === id)?.title[lang] ?? id;

async function scheduleFasting(settings: Settings, budget: number, now: number): Promise<number> {
  const prefs = settings.fasting;
  if (!prefs.enabled) return 0;
  const lang = settings.lang;
  const days = upcomingFasts(prefs, settings.hijriOffset, new Date(), 60);
  let n = 0;

  for (const day of days) {
    if (n >= budget) break;
    // Evening before, at the chosen hour.
    const evening = new Date(day.date.getFullYear(), day.date.getMonth(), day.date.getDate() - 1, prefs.reminderHour, 0, 0);
    if (evening.getTime() > now) {
      const names = [...day.types, ...day.starts].map((x) => fastTitle(lang, x)).join(' · ');
      const title = day.types.length ? translate(lang, 'fast_notif_tomorrow') : translate(lang, 'fast_notif_starts');
      await Notifications.scheduleNotificationAsync({
        content: { title: `${title} : ${names}`, body: translate(lang, 'fast_notif_body'), sound: 'default' },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: evening, channelId: CHANNEL_FASTING },
      });
      n++;
    }
    // Suhur reminder before Fajr on fasting days.
    if (prefs.suhur && day.types.length && n < budget) {
      const times = computeTimes(settings, day.date);
      if (times) {
        const at = new Date(times.fajr.getTime() - prefs.suhurMinutes * 60000);
        if (at.getTime() > now) {
          await Notifications.scheduleNotificationAsync({
            content: { title: translate(lang, 'suhur_title'), body: translate(lang, 'suhur_body'), sound: 'default' },
            trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: CHANNEL_FASTING },
          });
          n++;
        }
      }
    }
  }
  return n;
}
