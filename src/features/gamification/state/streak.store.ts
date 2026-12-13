import { create } from 'zustand';
import { getDB } from '@/lib/db/idb';
import type { StreakState } from '@/lib/db/schema';

const STORE_ID = 'streak_state' as const;
const MAX_RELIGHTS = 3;

function todayString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dayDiff(a: string, b: string): number {
  // Returns whole days between two YYYY-MM-DD strings (b - a)
  const [ya, ma, da] = a.split('-').map(Number);
  const [yb, mb, db] = b.split('-').map(Number);
  const ta = new Date(ya, ma - 1, da).getTime();
  const tb = new Date(yb, mb - 1, db).getTime();
  return Math.round((tb - ta) / 86_400_000);
}

async function readState(): Promise<StreakState> {
  const db = await getDB();
  const existing = await db.get('streak_state', STORE_ID);
  if (existing) return existing;
  const initial: StreakState = {
    id: STORE_ID,
    currentStreak: 0,
    longestStreak: 0,
    relightsRemaining: MAX_RELIGHTS,
    lastLitDate: null,
    lastRelightDate: null,
    totalDaysLit: 0,
    updatedAt: Date.now(),
  };
  await db.put('streak_state', initial);
  return initial;
}

async function writeState(s: StreakState): Promise<void> {
  const db = await getDB();
  await db.put('streak_state', { ...s, updatedAt: Date.now() });
}

type Store = {
  state: StreakState | null;
  loaded: boolean;
  load: () => Promise<void>;
  /** Call when the user records a transaction. */
  litToday: () => Promise<{ streakContinued: boolean; relightConsumed: boolean; reset: boolean }>;
  /** Call when the user manually wants to relight after a miss. */
  relight: () => Promise<{ ok: boolean; reason?: string }>;
};

export const useStreakStore = create<Store>((set, get) => ({
  state: null,
  loaded: false,

  load: async () => {
    const s = await readState();
    set({ state: s, loaded: true });
  },

  litToday: async () => {
    const today = todayString();
    const s = await readState();

    if (s.lastLitDate === today) {
      // Already lit today, no change
      set({ state: s });
      return { streakContinued: false, relightConsumed: false, reset: false };
    }

    if (s.lastLitDate === null) {
      // First ever light
      const next: StreakState = {
        ...s,
        currentStreak: 1,
        longestStreak: Math.max(s.longestStreak, 1),
        lastLitDate: today,
        totalDaysLit: s.totalDaysLit + 1,
      };
      await writeState(next);
      set({ state: next });
      return { streakContinued: false, relightConsumed: false, reset: false };
    }

    const gap = dayDiff(s.lastLitDate, today);

    if (gap === 1) {
      // Consecutive day — streak continues
      const next: StreakState = {
        ...s,
        currentStreak: s.currentStreak + 1,
        longestStreak: Math.max(s.longestStreak, s.currentStreak + 1),
        lastLitDate: today,
        totalDaysLit: s.totalDaysLit + 1,
      };
      await writeState(next);
      set({ state: next });
      return { streakContinued: true, relightConsumed: false, reset: false };
    }

    if (gap > 1) {
      // Missed at least one day. Try to relight if relights remain.
      if (s.relightsRemaining > 0) {
        // Consume ONE relight per missed day? Or per miss event?
        // Per your spec: "every stage has a quantity of how many can you relight"
        // → one relight per miss event, not per missed day.
        const next: StreakState = {
          ...s,
          currentStreak: s.currentStreak + 1,
          longestStreak: Math.max(s.longestStreak, s.currentStreak + 1),
          relightsRemaining: s.relightsRemaining - 1,
          lastLitDate: today,
          lastRelightDate: today,
          totalDaysLit: s.totalDaysLit + 1,
        };
        await writeState(next);
        set({ state: next });
        return { streakContinued: true, relightConsumed: true, reset: false };
      } else {
        // No relights left — streak resets to 1 (today is a new first day)
        const next: StreakState = {
          ...s,
          currentStreak: 1,
          longestStreak: Math.max(s.longestStreak, 1),
          relightsRemaining: MAX_RELIGHTS,
          lastLitDate: today,
          totalDaysLit: s.totalDaysLit + 1,
        };
        await writeState(next);
        set({ state: next });
        return { streakContinued: false, relightConsumed: false, reset: true };
      }
    }

    // gap === 0 shouldn't happen (we checked lastLitDate === today above), but just in case
    set({ state: s });
    return { streakContinued: false, relightConsumed: false, reset: false };
  },

  relight: async () => {
    const s = get().state ?? (await readState());
    if (s.relightsRemaining <= 0) {
      return { ok: false, reason: 'No relights remaining' };
    }
    if (!s.lastLitDate) {
      return { ok: false, reason: 'No streak to relight yet' };
    }
    const today = todayString();
    if (s.lastRelightDate === today) {
      return { ok: false, reason: 'Already relit today' };
    }
    const next: StreakState = {
      ...s,
      relightsRemaining: s.relightsRemaining - 1,
      lastRelightDate: today,
    };
    await writeState(next);
    set({ state: next });
    return { ok: true };
  },
}));