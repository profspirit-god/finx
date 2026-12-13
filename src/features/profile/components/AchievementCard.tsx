import {
  Wallet, Receipt, TrendingUp, Flame, Shield, Target, ArrowRightLeft, Sparkles, Terminal,
} from 'lucide-react';
import type { Achievement } from '@/features/gamification';

const ICONS = {
  Wallet, Receipt, TrendingUp, Flame, Shield, Target, ArrowRightLeft, Sparkles, Terminal,
};

const TIER_STYLES = {
  bronze: {
    bg: 'bg-[#CD7F32]/15',
    border: 'border-[#CD7F32]/30',
    text: 'text-[#E5B080]',
  },
  silver: {
    bg: 'bg-[#C0C0C0]/15',
    border: 'border-[#C0C0C0]/30',
    text: 'text-[#E0E0E0]',
  },
  gold: {
    bg: 'bg-gold-400/15',
    border: 'border-gold-400/30',
    text: 'text-gold-400',
  },
};

type Props = {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: number;
};

export default function AchievementCard({ achievement, unlocked, unlockedAt }: Props) {
  const Icon = ICONS[achievement.icon as keyof typeof ICONS] ?? Wallet;
  const tier = TIER_STYLES[achievement.tier];

  return (
    <div
      className={[
        'p-3 rounded-xl border transition-all',
        unlocked
          ? `${tier.bg} ${tier.border}`
          : 'bg-white/[0.02] border-[var(--line)] opacity-50',
      ].join(' ')}
    >
      <div className="flex items-start gap-2.5">
        <div
          className={[
            'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
            unlocked ? tier.bg : 'bg-white/5',
          ].join(' ')}
        >
          <Icon
            size={18}
            strokeWidth={1.75}
            className={unlocked ? tier.text : 'text-dim'}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className={`text-sm font-medium truncate ${unlocked ? 'text-white' : 'text-dim'}`}>
              {achievement.title}
            </p>
            <span className={`text-[10px] uppercase tracking-wide ${unlocked ? tier.text : 'text-mute'}`}>
              {achievement.tier}
            </span>
          </div>
          <p className="text-xs text-mute mt-0.5 line-clamp-2">
            {unlocked ? achievement.description : 'Locked'}
          </p>
          {unlocked && unlockedAt && (
            <p className="text-[10px] text-mute mt-1">
              Unlocked {new Date(unlockedAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}