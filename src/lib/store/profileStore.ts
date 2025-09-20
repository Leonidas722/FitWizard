// src/lib/store/profileStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvStorage } from '@/lib/storage/mmkv';

type Units = 'metric' | 'imperial';

type ReminderState = {
  weight: boolean;
  selfie: boolean;
  weightNotifId: string | null;
  selfieNotifId: string | null;
  weightTime: { weekday: number; hour: number; minute: number };
  selfieTime: { day: number; hour: number; minute: number };
};

type Profile = {
  user_id: string;
  weightKg: number | null;
  heightCm: number | null;
  gender: string | null;
  dob: string | null;
};

type ProfileStore = {
  profile: Profile;
  reminders: ReminderState;
  units: Units;
  lastSynced: string | null; // ISO string of last backup
  setReminders: (r: Partial<ReminderState>) => void;
  toggleUnits: () => void;
  setProfile: (p: Partial<Profile>) => void;
  setLastSynced: (ts: string | null) => void;
  _hydrated: boolean; // hydration flag
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set, get) => ({
      profile: {
        user_id: '',
        weightKg: null,
        heightCm: null,
        gender: null,
        dob: null,
      },
      reminders: {
        weight: true,
        selfie: true,
        weightNotifId: null,
        selfieNotifId: null,
        weightTime: { weekday: 1, hour: 9, minute: 0 },
        selfieTime: { day: 1, hour: 9, minute: 0 },
      },
      units: 'metric',
      lastSynced: null,
      setReminders: (r) => set((s) => ({ reminders: { ...s.reminders, ...r } })),
      toggleUnits: () => set((s) => ({ units: s.units === 'metric' ? 'imperial' : 'metric' })),
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      setLastSynced: (ts) => set({ lastSynced: ts }),
      _hydrated: false,
    }),
    {
      name: 'fitwizard/profile',
      storage: createJSONStorage(() => mmkvStorage),
      onRehydrateStorage: () => (state) => {
        state && (state._hydrated = true);
      },
      version: 1,
    }
  )
);
