// App.tsx
import React, { useEffect } from 'react';
import { Text, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

import { initNotificationHandler } from '@/utils/notifications';
import ExercisePicker from '@/components/ExercisePicker';
import SettingsScreen from '@/screens/SettingsScreen';
import type { WeeklyPlanItem } from '@/types/exercise';
import { kcalFromMET } from '@/utils/calories';
import { useAutoSync } from '@/hooks/useAutoSync'; // 👈 auto-sync hook

// --- Simple Exercise screen wrapper ---
function ExerciseScreen() {
  const [plan, setPlan] = React.useState<WeeklyPlanItem[]>([]);

  const totalHours = React.useMemo(
    () => plan.reduce((sum, p) => sum + p.hoursPerWeek, 0),
    [plan]
  );

  // For now: fixed 70kg, later: pull from profile store
  const weeklyKcal = React.useMemo(
    () =>
      plan.reduce(
        (sum, p) => sum + kcalFromMET(p.hoursPerWeek, p.exercise.met, 70),
        0
      ),
    [plan]
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ExercisePicker value={plan} onChange={setPlan} />
      <SafeAreaView
        style={{
          marginTop: 8,
          marginHorizontal: 16,
          padding: 12,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: '#e5e7eb',
          backgroundColor: '#f8fafc',
          gap: 6,
        }}
      >
        <Text style={{ fontWeight: '700' }}>
          Total weekly hours: {totalHours.toFixed(1)}
        </Text>
        <Text style={{ fontWeight: '700' }}>
          Estimated weekly calories: {Math.round(weeklyKcal).toLocaleString()} kcal
        </Text>
      </SafeAreaView>
    </SafeAreaView>
  );
}

// --- Navigation setup ---
const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    initNotificationHandler();

    (async () => {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    })();
  }, []);

  useAutoSync(); // 👈 runs on mount to auto-sync profile → Supabase

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Exercise"
          component={ExerciseScreen}
          options={{ title: 'Weekly Plan' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
