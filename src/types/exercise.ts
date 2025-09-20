// src/types/exercise.ts
export type ExerciseKey =
  | 'running'
  | 'walking'
  | 'cycling'
  | 'strength'
  | 'hiit'
  | 'pilates'
  | 'cross_training'
  | 'yoga'
  | 'elliptical'
  | 'rowing'
  | 'swimming'
  | 'tennis';

export interface Exercise {
  key: ExerciseKey;
  name: string;
  met: number;
}

/** Weekly plan item (0.5h steps) */
export interface WeeklyPlanItem {
  exercise: Exercise;
  hoursPerWeek: number;
}

/** Central exercise list (one place only) */
export const EXERCISES: Exercise[] = [
  { key: 'running', name: 'Running', met: 9.8 },
  { key: 'walking', name: 'Walking', met: 3.5 },
  { key: 'cycling', name: 'Cycling', met: 7.5 },
  { key: 'strength', name: 'Strength Training', met: 6.0 },
  { key: 'hiit', name: 'HIIT', met: 10.0 },
  { key: 'pilates', name: 'Pilates', met: 3.0 },
  { key: 'cross_training', name: 'Cross Training', met: 8.0 },
  { key: 'yoga', name: 'Yoga', met: 2.5 },
  { key: 'elliptical', name: 'Elliptical', met: 5.0 },
  { key: 'rowing', name: 'Rowing', met: 7.0 },
  { key: 'swimming', name: 'Swimming', met: 8.0 },
  { key: 'tennis', name: 'Tennis', met: 7.3 },
];
