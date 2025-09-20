import type { WeeklyPlanItem, Exercise } from '../../types/exercise';

// Standard MET → kcal formula:
// kcal = MET * 3.5 * weightKg / 200 * minutes
export function kcalFromMET(met: number, weightKg: number, minutes: number) {
  return met * 3.5 * weightKg / 200 * minutes;
}

// Sum total weekly calories for a weekly-hours plan
export function weeklyPlanKcal(plan: WeeklyPlanItem[], weightKg: number) {
  return plan.reduce((sum, item) => {
    const minutes = item.hoursPerWeek * 60;
    return sum + kcalFromMET(item.exercise.met, weightKg, minutes);
  }, 0);
}

// Average per day from a weekly plan
export function dailyAvgPlanKcal(plan: WeeklyPlanItem[], weightKg: number) {
  return weeklyPlanKcal(plan, weightKg) / 7;
}

// TDEE from BMR + avg daily exercise kcal
export function tdeeFromPlan(bmrValue: number, plan: WeeklyPlanItem[], weightKg: number) {
  return bmrValue + dailyAvgPlanKcal(plan, weightKg);
}

// Catalog requested by you:
export const METS: Record<string, Exercise> = {
  cross_training: { key: 'cross_training', name: 'Cross Training', met: 8.0 },
  yoga:           { key: 'yoga',           name: 'Yoga',           met: 3.0 },
  elliptical:     { key: 'elliptical',     name: 'Elliptical',     met: 5.0 },
  rowing:         { key: 'rowing',         name: 'Rowing',         met: 7.0 },
  swimming:       { key: 'swimming',       name: 'Swimming',       met: 6.0 },
};
