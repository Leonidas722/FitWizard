import React from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import type { PersonStats } from '../types/user';

type Props = {
  value: PersonStats;
  onChange: (next: PersonStats) => void;
};

export default function UserForm({ value, onChange }: Props) {
  const set = (patch: Partial<PersonStats>) => onChange({ ...value, ...patch });

  const setNum =
    <K extends keyof PersonStats>(key: K) =>
    (txt: string) => {
      const n = Number(txt.replace(/[^\d.]/g, ''));
      set({ [key]: Number.isFinite(n) ? (n as any) : 0 } as Partial<PersonStats>);
    };

  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>Your details</Text>

      {/* Sex toggle */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {(['male', 'female'] as const).map((s) => {
          const active = value.sex === s;
          return (
            <Pressable
              key={s}
              onPress={() => set({ sex: s })}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: active ? '#333' : '#ccc',
                backgroundColor: active ? '#eee' : '#fff',
              }}
            >
              <Text style={{ fontWeight: active ? '700' : '400' }}>{s}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Numbers */}
      <LabeledNumber
        label="Age (years)"
        value={String(value.age || '')}
        onChangeText={setNum('age')}
      />
      <LabeledNumber
        label="Height (cm)"
        value={String(value.heightCm || '')}
        onChangeText={setNum('heightCm')}
      />
      <LabeledNumber
        label="Weight (kg)"
        value={String(value.weightKg || '')}
        onChangeText={setNum('weightKg')}
      />
    </View>
  );
}

function LabeledNumber({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ fontSize: 14 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="number-pad"
        returnKeyType="done"
        inputMode="numeric"
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          paddingHorizontal: 10,
          paddingVertical: 8,
          fontSize: 16,
        }}
        placeholder="0"
      />
    </View>
  );
}
