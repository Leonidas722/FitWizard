// src/utils/notifications.ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Ask once, reuse result
export async function ensureNotifPermission(): Promise<boolean> {
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return true;
  }
  const req = await Notifications.requestPermissionsAsync();
  return !!req.granted || req.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

// Weekly: e.g., Sunday 09:00 local time
export async function scheduleWeeklyReminder(opts: {
  weekday: number;        // 1=Sun ... 7=Sat (Expo convention)
  hour: number;           // 0-23
  minute?: number;        // 0-59
  title: string;
  body: string;
}) {
  const id = await Notifications.scheduleNotificationAsync({
    content: { title: opts.title, body: opts.body, sound: true },
    trigger: {
      repeats: true,
      weekday: opts.weekday,
      hour: opts.hour,
      minute: opts.minute ?? 0,
    },
  });
  return id;
}

// Monthly: e.g., day 1 at 09:00 (Expo’s calendar trigger)
export async function scheduleMonthlyReminder(opts: {
  day: number;            // 1..31
  hour: number;           // 0-23
  minute?: number;
  title: string;
  body: string;
}) {
  const id = await Notifications.scheduleNotificationAsync({
    content: { title: opts.title, body: opts.body, sound: true },
    trigger: {
      repeats: true,
      day: opts.day,
      hour: opts.hour,
      minute: opts.minute ?? 0,
    },
  });
  return id;
}

export async function cancelReminder(id?: string | null) {
  if (id) {
    try { await Notifications.cancelScheduledNotificationAsync(id); } catch {}
  }
}

export async function cancelAllReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// Optional: global handler (fallback)
export function initNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: Platform.OS === 'ios', // iOS plays sound only if true
      shouldSetBadge: false,
    }),
  });
}
