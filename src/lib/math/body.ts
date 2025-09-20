// src/lib/math/body.ts
import { PersonStats } from '../../types/user';
import { cmToM } from './units';

export function bmi(heightCm: number, weightKg: number) {
  if (heightCm <= 0 || weightKg <= 0) {
    return { value: 0, category: 'underweight' as const };
  }
  const h = cmToM(heightCm);
  const value = weightKg / (h * h);

  let category: 'underweight' | 'normal' | 'overweight' | 'obese';
  if (value < 18.5) category = 'underweight';
  else if (value < 25) category = 'normal';
  else if (value < 30) category = 'overweight';
  else category = 'obese';

  return { value, category };
}

// Mifflin–St Jeor BMR (return 0 if any required input is 0/invalid)
export function bmr({ sex, age, heightCm, weightKg }: PersonStats) {
  if (age <= 0 || heightCm <= 0 || weightKg <= 0) return 0;
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === 'male' ? base + 5 : base - 161;
}
