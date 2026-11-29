import { create } from 'zustand';
import { getDB } from '@/lib/db/idb';
import type { TutorialProgress, TutorialMode } from '@/lib/db/schema';

const STORE_ID = 'tutorial_progress' as const;

type Store = {
  progress: TutorialProgress | null;
  loaded: boolean;
  load: () => Promise<void>;
  setMode: (mode: TutorialMode) => Promise<void>;
  markComplete: (taskId: string) => Promise<void>;
  skip: () => Promise<void>;
  markExpertDialogShown: () => Promise<void>;
  reset: () => Promise<void>;
};

async function readProgress(): Promise<TutorialProgress> {
  const db = await getDB();
  const existing = await db.get('tutorial_progress', STORE_ID);
  if (existing) return existing;
  const initial: TutorialProgress = {
    id: STORE_ID,
    mode: null,
    completedSteps: [],
    skipped: false,
    startedAt: null,
    completedAt: null,
    expertDialogShown: false,
    updatedAt: Date.now(),
  };
  await db.put('tutorial_progress', initial);
  return initial;
}

async function writeProgress(p: TutorialProgress): Promise<void> {
  const db = await getDB();
  await db.put('tutorial_progress', { ...p, updatedAt: Date.now() });
}

export const useTutorialStore = create<Store>((set, get) => ({
  progress: null,
  loaded: false,

  load: async () => {
    const p = await readProgress();
    set({ progress: p, loaded: true });
  },

  setMode: async (mode) => {
    const p = await readProgress();
    const next: TutorialProgress = {
      ...p,
      mode,
      startedAt: mode === 'beginner' && !p.startedAt ? Date.now() : p.startedAt,
    };
    await writeProgress(next);
    set({ progress: next });
  },

  markComplete: async (taskId) => {
    const p = await readProgress();
    if (p.completedSteps.includes(taskId)) return;
    const completedSteps = [...p.completedSteps, taskId];
    const allRequiredDone = ['create-wallet', 'record-transaction', 'explore-dashboard', 'set-goal']
      .every((id) => completedSteps.includes(id));
    const next: TutorialProgress = {
      ...p,
      completedSteps,
      completedAt: allRequiredDone && !p.completedAt ? Date.now() : p.completedAt,
    };
    await writeProgress(next);
    set({ progress: next });
  },

  skip: async () => {
    const p = await readProgress();
    const next: TutorialProgress = { ...p, skipped: true, completedAt: Date.now() };
    await writeProgress(next);
    set({ progress: next });
  },

  markExpertDialogShown: async () => {
    const p = await readProgress();
    const next: TutorialProgress = { ...p, expertDialogShown: true };
    await writeProgress(next);
    set({ progress: next });
  },

  reset: async () => {
    const p = await readProgress();
    const next: TutorialProgress = {
      ...p,
      completedSteps: [],
      skipped: false,
      completedAt: null,
      startedAt: null,
      updatedAt: Date.now(),
    };
    await writeProgress(next);
    set({ progress: next });
  },
}));