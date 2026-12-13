import { useEffect } from 'react';
import { useAchievementsStore } from '../state/achievements.store';
import { useWallets } from '@/features/wallets/hooks/useWallets';
import { useRecords } from '@/features/records/hooks/useRecords';
import { useStreak } from './useStreak';

export function useAchievements() {
  const store = useAchievementsStore();
  const { wallets, loaded: walletsLoaded } = useWallets();
  const { records, loaded: recordsLoaded } = useRecords();
  const { current: currentStreak, state: streakState } = useStreak();

  useEffect(() => {
    if (!store.loaded) void store.load();
  }, [store]);

  // Check unlock conditions whenever data changes
  useEffect(() => {
    if (!store.loaded) return;
    if (!walletsLoaded || !recordsLoaded) return;

    const activeWallets = wallets.filter((w) => !w.archived);
    const recordCount = records.filter((r) => r.deletedAt === null).length;

    const check = async () => {
      // Onboarding achievements
      if (activeWallets.length >= 1) await store.unlock('first-steps');
      if (recordCount >= 1) await store.unlock('money-in-motion');

      // Volume
      if (recordCount >= 10) await store.unlock('ten-records');
      if (recordCount >= 50) await store.unlock('fifty-records');
      if (recordCount >= 100) await store.unlock('hundred-records');

      // Wallets
      if (activeWallets.length >= 3) await store.unlock('three-wallets');
      if (activeWallets.length >= 5) await store.unlock('five-wallets');

      // Streaks
      if (currentStreak >= 3) await store.unlock('streak-3');
      if (currentStreak >= 7) await store.unlock('streak-7');
      if (currentStreak >= 30) await store.unlock('streak-30');

      // Goals
      if (activeWallets.some((w) => w.targetAmountMinor !== null)) {
        await store.unlock('goal-setter');
      }

      // Transfers
      if (records.some((r) => r.class === 'transfer' && r.deletedAt === null)) {
        await store.unlock('transfer-pro');
      }
    };

    void check();
  }, [wallets, records, walletsLoaded, recordsLoaded, currentStreak, streakState, store]);

  return {
    unlocked: store.unlocked,
    pendingPopup: store.pendingPopup,
    dismissPopup: store.dismissPopup,
    unlock: store.unlock,
  };
}