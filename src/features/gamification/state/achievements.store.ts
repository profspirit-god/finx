import { create } from 'zustand';
import { getDB } from '@/lib/db/idb';
import type { AchievementRecord } from '@/lib/db/schema';
import { ACHIEVEMENTS } from '../lib/achievements';

type Store = {
  unlocked: Set<string>;
  loaded: boolean;
  pendingPopup: string | null; // achievement id awaiting popup display
  load: () => Promise<void>;
  unlock: (id: string) => Promise<boolean>; // returns true if newly unlocked
  markSeen: (id: string) => Promise<void>;
  showPopup: (id: string) => void;
  dismissPopup: () => void;
};

export const useAchievementsStore = create<Store>((set, get) => ({
  unlocked: new Set(),
  loaded: false,
  pendingPopup: null,

  load: async () => {
    const db = await getDB();
    const records = await db.getAll('achievements');
    set({ unlocked: new Set(records.map((r) => r.id)), loaded: true });
  },

  unlock: async (id) => {
    const current = get().unlocked;
    if (current.has(id)) return false;
    if (!ACHIEVEMENTS.some((a) => a.id === id)) return false; // unknown achievement

    const db = await getDB();
    const record: AchievementRecord = {
      id,
      unlockedAt: Date.now(),
      seen: false,
    };
    await db.put('achievements', record);

    const next = new Set(current);
    next.add(id);
    set({ unlocked: next, pendingPopup: id });
    return true;
  },

  markSeen: async (id) => {
    const db = await getDB();
    const existing = await db.get('achievements', id);
    if (!existing || existing.seen) return;
    await db.put('achievements', { ...existing, seen: true });
  },

  showPopup: (id) => set({ pendingPopup: id }),

  dismissPopup: async () => {
    const id = get().pendingPopup;
    if (id) await get().markSeen(id);
    set({ pendingPopup: null });
  },
}));