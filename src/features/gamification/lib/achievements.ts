export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  tier: 'bronze' | 'silver' | 'gold';
};

export const ACHIEVEMENTS: Achievement[] = [
  // Onboarding
  { id: 'first-steps', title: 'First Steps', description: 'Create your first wallet', icon: 'Wallet', tier: 'bronze' },
  { id: 'money-in-motion', title: 'Money in Motion', description: 'Record your first transaction', icon: 'Receipt', tier: 'bronze' },

  // Volume
  { id: 'ten-records', title: 'Double Digits', description: 'Record 10 transactions', icon: 'TrendingUp', tier: 'bronze' },
  { id: 'fifty-records', title: 'Half Century', description: 'Record 50 transactions', icon: 'TrendingUp', tier: 'silver' },
  { id: 'hundred-records', title: 'Century Club', description: 'Record 100 transactions', icon: 'TrendingUp', tier: 'gold' },

  // Wallet diversity
  { id: 'three-wallets', title: 'Diversified', description: 'Create 3 wallets', icon: 'Wallet', tier: 'bronze' },
  { id: 'five-wallets', title: 'Portfolio', description: 'Create 5 wallets', icon: 'Wallet', tier: 'silver' },

  // Streaks
  { id: 'streak-3', title: 'Spark', description: '3-day streak', icon: 'Flame', tier: 'bronze' },
  { id: 'streak-7', title: 'Kindled', description: '7-day streak', icon: 'Flame', tier: 'silver' },
  { id: 'streak-30', title: 'Eternal Flame', description: '30-day streak', icon: 'Flame', tier: 'gold' },

  // Features used
  { id: 'backup-master', title: 'Backup Master', description: 'Create your first full backup', icon: 'Shield', tier: 'bronze' },
  { id: 'goal-setter', title: 'Goal Setter', description: 'Set a savings goal on a wallet', icon: 'Target', tier: 'bronze' },
  { id: 'transfer-pro', title: 'Transfer Pro', description: 'Record your first transfer', icon: 'ArrowRightLeft', tier: 'bronze' },

  // AI
  { id: 'conversationalist', title: 'Conversationalist', description: 'Send your first message to the AI assistant', icon: 'Sparkles', tier: 'bronze' },
  { id: 'ai-commander', title: 'Commander', description: 'Use a slash command in the AI assistant', icon: 'Terminal', tier: 'silver' },
];

export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}