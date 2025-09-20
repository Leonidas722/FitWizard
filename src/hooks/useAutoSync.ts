// src/hooks/useAutoSync.ts
import { useEffect } from 'react';
import { supabase } from '@/services/supabaseClient';
import { useProfileStore } from '@/lib/store/profileStore';

export function useAutoSync() {
  const profile = useProfileStore((s) => s.profile);
  const setLastSynced = useProfileStore((s) => s.setLastSynced);

  useEffect(() => {
    async function run() {
      try {
        if (!supabase) return; // skip if not configured
        if (!profile.user_id) return; // nothing to sync yet

        const { error } = await supabase.from('user_profile').upsert({
          user_id: profile.user_id,
          weight_kg: profile.weightKg,
          height_cm: profile.heightCm,
          gender: profile.gender,
          dob: profile.dob,
        });
        if (error) {
          console.warn('Auto-sync failed:', error.message);
          return;
        }
        setLastSynced(new Date().toISOString());
      } catch (e: any) {
        console.warn('Auto-sync exception:', e.message);
      }
    }
    run();
  }, [profile, setLastSynced]);
}
