import { useEffect } from 'react';
import { useTutorialStore } from '../state/tutorial.store';
import { TUTORIAL_TASKS } from '../lib/tasks';

export function useTutorial() {
  const store = useTutorialStore();

  useEffect(() => {
    if (!store.loaded) void store.load();
  }, [store]);

  const progress = store.progress;
  const completedSet = new Set(progress?.completedSteps ?? []);

  const tasks = TUTORIAL_TASKS.map((t) => ({
    ...t,
    completed: completedSet.has(t.id),
  }));

  const requiredTasks = tasks.filter((t) => !t.optional);
  const requiredCompleted = requiredTasks.filter((t) => t.completed).length;
  const allRequiredDone = requiredCompleted === requiredTasks.length;

  const shouldShow =
    progress?.mode === 'beginner' &&
    !progress.skipped &&
    !allRequiredDone &&
    progress.completedSteps.length < TUTORIAL_TASKS.length;

  return {
    progress,
    tasks,
    requiredCompleted,
    requiredTotal: requiredTasks.length,
    allDone: requiredTasks.length === requiredCompleted,
    shouldShow,
    setMode: store.setMode,
    markComplete: store.markComplete,
    skip: store.skip,
    markExpertDialogShown: store.markExpertDialogShown,
    reset: store.reset,
  };
}