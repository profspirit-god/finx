export { useStreak } from './hooks/useStreak';
export { useAchievements } from './hooks/useAchievements';
export { useStreakStore } from './state/streak.store';
export { useAchievementsStore } from './state/achievements.store';
export { ACHIEVEMENTS, getAchievement } from './lib/achievements';
export type { Achievement } from './lib/achievements';
export { playAchievementSound, playStreakLitSound, playRecordSavedSound } from './lib/sounds';
export type { StreakState, AchievementRecord } from '@/lib/db/schema';