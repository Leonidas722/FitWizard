// src/lib/storage/mmkv.ts
// Safe MMKV wrapper with AsyncStorage fallback.
// - Dev Client / Production → MMKV (fast, JSI)
// - Expo Go / Remote Debug → AsyncStorage (safe fallback)

import Constants from 'expo-constants';

declare const global: any; // for Hermes detection

// Detect environments
const isExpoGo = Constants.appOwnership === 'expo';
const isRemoteDebug =
  __DEV__ && typeof global.HermesInternal === 'undefined';

// Lazy singletons
let _mmkv: any | null = null;
let _async: any | null = null;

function getAsync() {
  if (!_async) {
    // Lazy require (only if needed)
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    _async = require('@react-native-async-storage/async-storage').default;
  }
  return _async;
}

function getMMKV() {
  if (!_mmkv) {
    // Lazy require (only if needed)
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { MMKV } = require('react-native-mmkv');
    _mmkv = new MMKV({ id: 'fitwizard' });
  }
  return _mmkv;
}

const useAsync = isExpoGo || isRemoteDebug;

export const mmkvStorage = {
  async getItem(key: string): Promise<string | null> {
    if (useAsync) {
      return (await getAsync().getItem(key)) ?? null;
    }
    return getMMKV().getString(key) ?? null;
  },

  async setItem(key: string, value: string): Promise<void> {
    if (useAsync) {
      await getAsync().setItem(key, value);
    } else {
      getMMKV().set(key, value);
    }
  },

  async removeItem(key: string): Promise<void> {
    if (useAsync) {
      await getAsync().removeItem(key);
    } else {
      getMMKV().delete(key);
    }
  },
};

// Optional sync access (only in Dev Client/Prod)
// Returns undefined in Expo Go or Remote Debug
export const mmkvSync = {
  getString(key: string): string | undefined {
    if (useAsync) return undefined;
    return getMMKV().getString(key) ?? undefined;
  },
};
