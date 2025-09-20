import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  FlatList,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import type { Exercise, WeeklyPlanItem } from '@/types/exercise';
import { EXERCISES } from '@/types/exercise';

type Props = { value: WeeklyPlanItem[]; onChange: (next: WeeklyPlanItem[]) => void };

export default function ExercisePicker({ value, onChange }: Props) {
  const [plan, setPlan] = useState<Map<string, WeeklyPlanItem>>(new Map());
  const { width } = useWindowDimensions();

  // 2 columns always; compute card width and a "compact" mode for tiny screens
  const screenPadding = 16;
  const gap = 12;
  const cardWidth = (width - screenPadding * 2 - gap) / 2;
  const compact = cardWidth < 190; // trigger compact UI on narrow phones

  useEffect(() => {
    const m = new Map<string, WeeklyPlanItem>();
    value.forEach((item) => m.set(item.exercise.key, item));
    setPlan(m);
  }, [value]);

  const setChecked = useCallback(
    (ex: Exercise, checked: boolean) => {
      setPlan((prev) => {
        const next = new Map(prev);
        if (checked) {
          if (!next.has(ex.key)) next.set(ex.key, { exercise: ex, hoursPerWeek: 0.5 });
        } else {
          next.delete(ex.key);
        }
        onChange(Array.from(next.values()));
        return next;
      });
    },
    [onChange]
  );

  const adjustHours = useCallback(
    (ex: Exercise, delta: number) => {
      setPlan((prev) => {
        const next = new Map(prev);
        const curr = next.get(ex.key);
        if (!curr) {
          if (delta > 0) next.set(ex.key, { exercise: ex, hoursPerWeek: 0.5 });
        } else {
          const newHours = Math.max(0, parseFloat((curr.hoursPerWeek + delta).toFixed(1)));
          if (newHours === 0) next.delete(ex.key);
          else next.set(ex.key, { ...curr, hoursPerWeek: newHours });
        }
        onChange(Array.from(next.values()));
        return next;
      });
    },
    [onChange]
  );

  return (
    <View style={{ gap: 12 }}>
      <Text style={styles.title}>Weekly Exercise Plan</Text>
      <Text style={styles.subtitle}>
        Select activities and set hours per week (0.5 steps).
      </Text>

      <FlatList
        data={EXERCISES}
        keyExtractor={(ex) => ex.key}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: screenPadding, paddingBottom: 8 }}
        columnWrapperStyle={{ gap }}
        renderItem={({ item: ex }) => {
          const selected = plan.has(ex.key);
          const hours = selected ? plan.get(ex.key)!.hoursPerWeek : 0;

          return (
            <View style={[styles.card, { width: cardWidth }]}>
              <View style={styles.headerRow}>
                <View style={{ flex: 1, paddingRight: 6 }}>
                  <Text style={[styles.cardTitle, compact && { fontSize: 13 }]} numberOfLines={1}>
                    {ex.name}
                  </Text>
                  <Text style={[styles.met, compact && { fontSize: 10 }]}>MET: {ex.met}</Text>
                </View>
                <Switch value={selected} onValueChange={(v) => setChecked(ex, v)} />
              </View>

              <View style={{ height: 8 }} />

              <View style={styles.footerRow}>
                <Text style={[styles.hoursLabel, compact && { fontSize: 11 }]}>Hours</Text>

                <View style={[styles.stepper, compact && styles.stepperCompact]}>
                  <StepButton
                    label={compact ? '–' : '-0.5'}
                    onPress={() => adjustHours(ex, -0.5)}
                    disabled={!selected}
                    compact={compact}
                  />
                  <Text style={[styles.hoursValue, compact && { minWidth: 26, fontSize: 12 }]}>
                    {hours.toFixed(1)}
                  </Text>
                  <StepButton
                    label={compact ? '+' : '+0.5'}
                    onPress={() => adjustHours(ex, +0.5)}
                    compact={compact}
                  />
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

function StepButton({
  label,
  onPress,
  disabled,
  compact,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  compact?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.stepButton,
        compact && styles.stepButtonCompact,
        disabled && { backgroundColor: '#f3f4f6', borderColor: '#e5e7eb' },
      ]}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
    >
      <Text style={[styles.stepText, compact && { fontSize: 13 }]} numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', marginBottom: 6, paddingHorizontal: 16 },
  subtitle: { fontSize: 12, opacity: 0.7, marginBottom: 8, paddingHorizontal: 16 },

  card: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '600' },
  met: { fontSize: 11, opacity: 0.7 },

  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  stepperCompact: {
    gap: 4,
  },
  stepButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    minWidth: 46,
    alignItems: 'center',
  },
  stepButtonCompact: {
    minWidth: 32,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  stepText: { fontWeight: '700', fontSize: 11 },

  hoursLabel: { fontSize: 12, opacity: 0.8 },
  hoursValue: { minWidth: 34, textAlign: 'center', fontWeight: '700' },
});
