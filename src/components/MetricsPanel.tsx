// src/components/MetricsPanel.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { PersonStats } from '../types/user';
import type { PlannedSession } from '../types/exercise';
import { bmi, bmr } from '../lib/math/body';
import { dailyAvgPlanKcal, weeklyPlanKcal, tdeeFromPlan } from '../lib/math/energy';

type Props = {
  stats: PersonStats;
  plan: PlannedSession[];
};

function fmt(n: number, digits = 0) {
  return Number.isFinite(n) ? n.toFixed(digits) : '—';
}

export default function MetricsPanel({ stats, plan }: Props) {
  const bmiRes = stats.heightCm > 0 && stats.weightKg > 0 ? bmi(stats.heightCm, stats.weightKg) : null;
  const bmrVal = stats.heightCm > 0 && stats.weightKg > 0 && stats.age > 0 ? bmr(stats) : NaN;

  const dailyEx = dailyAvgPlanKcal(plan, stats.weightKg || 0);
  const weeklyEx = weeklyPlanKcal(plan, stats.weightKg || 0);
  const tdee = tdeeFromPlan(bmrVal || 0, plan, stats.weightKg || 0);

  return (
    <View style={styles.card}>
      <Text style={styles.header}>Your numbers</Text>

      <Row label="BMI">
        <Text style={styles.value}>
          {bmiRes ? `${fmt(bmiRes.value, 1)} (${bmiRes.category})` : '—'}
        </Text>
      </Row>

      <Row label="BMR (kcal/day)">
        <Text style={styles.value}>{fmt(bmrVal)}</Text>
      </Row>

      <Row label="Exercise (kcal/day avg)">
        <Text style={styles.value}>{fmt(dailyEx)}</Text>
      </Row>

      <Row label="Exercise (kcal/week)">
        <Text style={styles.value}>{fmt(weeklyEx)}</Text>
      </Row>

      <Row label="TDEE (kcal/day)">
        <Text style={[styles.value, styles.em]}>{fmt(tdee)}</Text>
      </Row>

      <Text style={styles.note}>
        TDEE = BMR + average daily exercise. No generic “activity level” needed — it’s derived from your plan.
      </Text>
    </View>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={{ flex: 1, alignItems: 'flex-end' }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  header: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  label: { fontSize: 13, color: '#666' },
  value: { fontSize: 15, fontWeight: '600' },
  em: { fontSize: 16 },
  note: { marginTop: 10, fontSize: 12, color: '#666' },
});
