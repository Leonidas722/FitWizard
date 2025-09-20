// src/lib/storage/kv.ts
// Convenience helpers built on top of mmkvStorage.
// Safe in Expo Go (AsyncStorage fallback) and Dev Client/Prod (MMKV).

import { mmkvStorage } from '@/lib/storage/mmkv';

// -----------------------------
// Strings
// -----------------------------
export async function setString(key: string, value: string) {
  await mmkvStorage.setItem(key, value);
}
export async function getString(key: string): Promise<string | null> {
  return await mmkvStorage.getItem(key);
}

// -----------------------------
// Booleans
// -----------------------------
export async function setBool(key: string, value: boolean) {
  await mmkvStorage.setItem(key, value ? '1' : '0');
}
export async function getBool(key: string): Promise<boolean | null> {
  const raw = await mmkvStorage.getItem(key);
  if (raw === null) return null;
  return raw === '1';
}

// -----------------------------
// Numbers
// -----------------------------
export async function setNumber(key: string, value: number) {
  await mmkvStorage.setItem(key, String(value));
}
export async function getNumber(key: string): Promise<number | null> {
  const raw = await mmkvStorage.getItem(key);
  if (raw === null) return null;
  const n = Number(raw);
  return isNaN(n) ? null : n;
}

// -----------------------------
// JSON (objects/arrays)
// -----------------------------
export async function setJSON<T>(key: string, value: T) {
  try {
    const raw = JSON.stringify(value);
    await mmkvStorage.setItem(key, raw);
  } catch {
    // ignore serialization errors
  }
}
export async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await mmkvStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

// -----------------------------
// Delete
// -----------------------------
export async function del(key: string) {
  await mmkvStorage.removeItem(key);
}
