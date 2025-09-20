// Basic unit helpers used across calculations

export const cmToM = (cm: number) => cm / 100;
export const mToCm = (m: number) => m * 100;

export const kgToLb = (kg: number) => kg * 2.2046226218;
export const lbToKg = (lb: number) => lb / 2.2046226218;

export const minToHour = (min: number) => min / 60;
export const hourToMin = (hr: number) => hr * 60;

export const kcalToKj = (kcal: number) => kcal * 4.184;
export const kjToKcal = (kj: number) => kj / 4.184;
