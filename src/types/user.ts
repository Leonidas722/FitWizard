export type Sex = 'male' | 'female';

export interface PersonStats {
  sex: Sex;
  age: number;       // years
  heightCm: number;  // centimeters
  weightKg: number;  // kilograms
}
