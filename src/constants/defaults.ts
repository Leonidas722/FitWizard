import type { PersonStats } from '../types/user';
import type { WeeklyPlanItem } from '../types/exercise';

export const ZERO_STATS: PersonStats = {
  sex: 'male',
  age: 0,
  heightCm: 0,
  weightKg: 0,
};

export const ZERO_PLAN: WeeklyPlanItem[] = [];
