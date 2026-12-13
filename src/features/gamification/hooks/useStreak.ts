import { useEffect } from 'react';
import { useStreakStore } from '../state/streak.store';

export function useStreak() {
  const state = useStreakStore((s) => s.state);
  const loaded = useStreakStore((s) => s.loaded);
  const load = useStreakStore((s) => s.load);
  const litToday = useStreakStore((s) => s.litToday);
  const relight = useStreakStore((s) => s.relight);

  // Re-load on every mount so the UI stays in sync with the DB.
  // Cheap read (single row) — safe to call often.
  useEffect(() => {
    void load();
  }, [load]);

  return {
    state,
    current: state?.currentStreak ?? 0,
    longest: state?.longestStreak ?? 0,
    relightsRemaining: state?.relightsRemaining ?? 3,
    litToday,
    relight,
  };
}