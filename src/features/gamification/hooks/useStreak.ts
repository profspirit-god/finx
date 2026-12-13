import { useEffect } from 'react';
import { useStreakStore } from '../state/streak.store';

export function useStreak() {
  const store = useStreakStore();

  useEffect(() => {
    if (!store.loaded) void store.load();
  }, [store]);

  return {
    state: store.state,
    current: store.state?.currentStreak ?? 0,
    longest: store.state?.longestStreak ?? 0,
    relightsRemaining: store.state?.relightsRemaining ?? 3,
    litToday: store.litToday,
    relight: store.relight,
  };
}