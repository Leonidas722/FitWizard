// src/lib/storage/mmkv.ts
import { MMKV } from 'react-native-mmkv';

export const mmkv = new MMKV({ id: 'fitwizard' });

export const mmkvStorage = {
  getItem: (name: string) => {
    const v = mmkv.getString(name);
    return v ?? null;
  },
  setItem: (name: string, value: string) => {
    mmkv.set(name, value);
  },
  removeItem: (name: string) => {
    mmkv.delete(name);
  },
};
