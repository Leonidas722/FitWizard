// src/screens/SettingsScreen.tsx
import React, { useCallback } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useProfileStore } from '@/lib/store/profileStore';
import { supabase } from '@/services/supabaseClient';
import {
  ensureNotifPermission,
  scheduleWeeklyReminder,
  scheduleMonthlyReminder,
  cancelReminder,
} from '@/utils/notifications';

export default function SettingsScreen() {
  const {
    reminders,
    units,
    setReminders,
    toggleUnits,
    profile,
    lastSynced,
    setLastSynced,
  } = useProfileStore();

  // Toggle: Weight reminder (weekly)
  const onToggleWeight = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        const ok = await ensureNotifPermission();
        if (!ok) {
          Alert.alert('Permission needed', 'Enable notifications in Settings to get reminders.');
          setReminders({ weight: false });
          return;
        }
        const id = await scheduleWeeklyReminder({
          weekday: reminders.weightTime.weekday,
          hour: reminders.weightTime.hour,
          minute: reminders.weightTime.minute,
          title: 'Weight check-in',
          body: 'Log your weight and keep your plan on track 💪',
        });
        setReminders({ weight: true, weightNotifId: id });
      } else {
        await cancelReminder(reminders.weightNotifId);
        setReminders({ weight: false, weightNotifId: null });
      }
    },
    [reminders.weightTime, reminders.weightNotifId, setReminders]
  );

  // Toggle: Selfie reminder (monthly)
  const onToggleSelfie = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        const ok = await ensureNotifPermission();
        if (!ok) {
          Alert.alert('Permission needed', 'Enable notifications in Settings to get reminders.');
          setReminders({ selfie: false });
          return;
        }
        const id = await scheduleMonthlyReminder({
          day: reminders.selfieTime.day,
          hour: reminders.selfieTime.hour,
          minute: reminders.selfieTime.minute,
          title: 'Progress selfie',
          body: 'Snap your monthly progress photo 📸',
        });
        setReminders({ selfie: true, selfieNotifId: id });
      } else {
        await cancelReminder(reminders.selfieNotifId);
        setReminders({ selfie: false, selfieNotifId: null });
      }
    },
    [reminders.selfieTime, reminders.selfieNotifId, setReminders]
  );

  // Force backup to Supabase
  async function handleSync() {
    try {
      if (!supabase) {
        throw new Error(
          'Supabase not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in your .env, then restart with `npx expo start -c`.'
        );
      }
      const { error } = await supabase.from('user_profile').upsert({
        user_id: profile.user_id,
        weight_kg: profile.weightKg,
        height_cm: profile.heightCm,
        gender: profile.gender,
        dob: profile.dob,
      });
      if (error) throw error;

      const ts = new Date().toISOString();
      setLastSynced(ts);

      Alert.alert('✅ Synced', `Profile backed up at ${new Date(ts).toLocaleString()}`);
    } catch (e: any) {
      Alert.alert('❌ Sync failed', String(e?.message ?? e));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Reminders</Text>
      <Row label="Weight Update Reminder" value={reminders.weight} onValueChange={onToggleWeight} />
      <Row label="Selfie Update Reminder" value={reminders.selfie} onValueChange={onToggleSelfie} />

      <Text style={styles.sectionTitle}>Units</Text>
      <Row
        label={`Use Imperial (lbs/in): ${units === 'imperial' ? 'On' : 'Off'}`}
        value={units === 'imperial'}
        onValueChange={toggleUnits}
      />

      <Text style={styles.sectionTitle}>Backup</Text>
      <TouchableOpacity style={styles.syncBtn} onPress={handleSync}>
        <Text style={styles.syncText}>Force Sync Now</Text>
      </TouchableOpacity>
      {lastSynced && (
        <Text style={styles.lastSynced}>
          Last synced: {new Date(lastSynced).toLocaleString()}
        </Text>
      )}
    </View>
  );
}

function Row({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void | Promise<void>;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: { fontSize: 14, flexShrink: 1, paddingRight: 12 },
  syncBtn: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#2563eb',
    alignItems: 'center',
  },
  syncText: { color: '#fff', fontWeight: '600' },
  lastSynced: {
    marginTop: 8,
    fontSize: 12,
    color: '#6b7280',
  },
});
