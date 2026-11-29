import { useState } from 'react';
import { GraduationCap, Zap } from 'lucide-react';
import { Button } from '@/ui';
import OnboardingShell from './OnboardingShell';

type Props = {
  onNext: (mode: 'beginner' | 'expert') => void;
};

export default function StepExperience({ onNext }: Props) {
  const [mode, setMode] = useState<'beginner' | 'expert' | null>(null);

  return (
    <OnboardingShell
      step={5}
      totalSteps={6}
      title="How familiar are you with budgeting?"
      subtitle="This helps us tailor your first experience."
      footer={
        <Button onClick={() => mode && onNext(mode)} disabled={!mode}>
          Continue
        </Button>
      }
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setMode('beginner')}
          className={[
            'text-left p-4 rounded-xl border transition-colors w-full',
            mode === 'beginner'
              ? 'border-gold-400 bg-gold-400/10'
              : 'border-[var(--line)] glass hover:bg-white/[0.05]',
          ].join(' ')}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-gold-400/15 flex items-center justify-center shrink-0">
              <GraduationCap size={18} strokeWidth={1.75} className="text-gold-400" />
            </div>
            <div>
              <p className="text-sm font-medium">I'm new to budgeting</p>
              <p className="text-xs text-mute">Show me a guided tutorial</p>
            </div>
          </div>
          <p className="text-xs text-dim">
            After setup, you'll see a checklist of tasks that walks you through creating a wallet,
            recording money, and getting the most out of FinX.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setMode('expert')}
          className={[
            'text-left p-4 rounded-xl border transition-colors w-full',
            mode === 'expert'
              ? 'border-gold-400 bg-gold-400/10'
              : 'border-[var(--line)] glass hover:bg-white/[0.05]',
          ].join(' ')}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <Zap size={18} strokeWidth={1.75} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-medium">I know my way around</p>
              <p className="text-xs text-mute">Skip the tutorial, just point me to help</p>
            </div>
          </div>
          <p className="text-xs text-dim">
            You'll get a brief one-time dialog with links to the help guide. The app is yours —
            dive right in.
          </p>
        </button>
      </div>
    </OnboardingShell>
  );
}