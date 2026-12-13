import { Flame } from 'lucide-react';
import { useStreak } from '@/features/gamification';

export default function StreakCard() {
  const { current, longest, relightsRemaining } = useStreak();

  const isHot = current >= 7;
  const isWarm = current >= 3 && current < 7;
  const isLit = current >= 1;
  
  return (
    <div className="glass-strong p-5 flex items-start gap-4 relative overflow-hidden">
      {/* Background glow when hot */}
      {isHot && (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--sys-red)]/10 via-transparent to-transparent pointer-events-none" />
      )}

      <div
        className={[
          'w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-colors',
          isHot ? 'bg-[var(--sys-red)]/20'
            : isWarm ? 'bg-[var(--sys-orange)]/20'
              : isLit ? 'bg-gold-400/15'
                : 'bg-white/10',
        ].join(' ')}
      >
        <Flame
          size={32}
          strokeWidth={1.75}
          className={
            isHot
              ? 'text-[var(--sys-red)]'
              : isWarm
                ? 'text-[var(--sys-orange)]'
                : isLit
                  ? 'text-gold-400'
                  : 'text-dim'
          }
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-semibold">{current}</p>
          <p className="text-sm text-dim">{current === 1 ? 'day' : 'days'}</p>
        </div>
        <p className="text-xs text-mute mt-1">
          {current === 0
            ? 'Record a transaction today to start a streak.'
            : current === 1
              ? 'Streak started. Record again tomorrow to keep it alive.'
              : `Longest: ${longest} days · ${relightsRemaining} relight${relightsRemaining === 1 ? '' : 's'} remaining`}
        </p>

        {/* Relight indicators */}
        {current > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={[
                  'w-2 h-2 rounded-full',
                  i < relightsRemaining ? 'bg-gold-400' : 'bg-white/10',
                ].join(' ')}
                title={i < relightsRemaining ? 'Relight available' : 'Relight used'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}