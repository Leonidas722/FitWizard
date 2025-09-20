// src/utils/calories.ts
/**
 * Kcal = MET * 3.5 * weight(kg) / 200 * minutes
 * hoursPerWeek is in hours. Returns weekly kcal.
 */
export function kcalFromMET(hoursPerWeek: number, met: number, weightKg: number): number {
  const minutes = hoursPerWeek * 60;
  return (met * 3.5 * weightKg / 200) * minutes;
}
