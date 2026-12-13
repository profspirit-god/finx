import { useEffect, useState } from 'react';
import { Switch, Notice, Tabs } from '@/ui';
import { useReduceMotion } from '@/lib/hooks/useReduceMotion';
import { useFontSize, setFontSize, type FontSize } from '@/lib/hooks/useFontSize';
import { useTutorial } from '@/features/tutorial';
import { isSoundEnabled, setSoundEnabled } from '@/features/gamification/lib/sounds';
import SettingsSection from './SettingsSection';

type Density = 'standard' | 'minimal' | 'detailed';

const STORAGE_KEY = 'finx_ui_density';

export function getUIDensity(): Density {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'minimal' || v === 'detailed' || v === 'standard') return v;
  } catch { /* ignore */ }
  return 'standard';
}

export function setUIDensity(d: Density) {
  try {
    localStorage.setItem(STORAGE_KEY, d);
    window.dispatchEvent(new CustomEvent('finx-density-change', { detail: d }));
  } catch { /* ignore */ }
}

export function useUIDensity(): Density {
  const [density, setLocal] = useState<Density>(getUIDensity);

  useEffect(() => {
    const handler = (e: Event) => setLocal((e as CustomEvent).detail);
    window.addEventListener('finx-density-change', handler);
    return () => window.removeEventListener('finx-density-change', handler);
  }, []);

  return density;
}

export default function AppearanceSection() {
  const motion = useReduceMotion();
  const density = useUIDensity();
  const fontSize = useFontSize();
  const { progress: tutorialProgress, setMode: setTutorialMode } = useTutorial();
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  return (
    <SettingsSection
      title="Appearance"
      description="Customize how FinX looks, animates, and how much text it shows."
    >
      <Notice variant="info" title="Theme">
        FinX is designed for dark mode. Additional themes will arrive in a later version.
      </Notice>

      <div>
        <p className="text-sm font-medium mb-2">Font size</p>
        <Tabs
          tabs={[
            { id: 'small', label: 'Small' },
            { id: 'standard', label: 'Standard' },
            { id: 'large', label: 'Large' },
          ]}
          active={fontSize}
          onChange={(id) => setFontSize(id as FontSize)}
        />
        <p className="text-xs text-mute mt-2">
          Changes take effect immediately. Larger text can help with reading comfort.
        </p>
      </div>

      <div className="border-t border-[var(--line)] pt-4">
        <p className="text-sm font-medium mb-2">UI density</p>
        <Tabs
          tabs={[
            { id: 'minimal', label: 'Minimal' },
            { id: 'standard', label: 'Standard' },
            { id: 'detailed', label: 'Detailed' },
          ]}
          active={density}
          onChange={(id) => setUIDensity(id as Density)}
        />
        <p className="text-xs text-mute mt-2">
          {density === 'minimal' && 'Only essentials are shown. Expert mode — hides helper text and hints.'}
          {density === 'standard' && 'Balanced. Helpful hints show where they matter.'}
          {density === 'detailed' && 'Maximum context. Shows extra descriptions and tips everywhere.'}
        </p>
      </div>

      <div className="border-t border-[var(--line)] pt-4">
        <p className="text-sm font-medium mb-2">Tutorial preference</p>
        <Tabs
          tabs={[
            { id: 'beginner', label: 'Guided' },
            { id: 'expert', label: 'Expert' },
          ]}
          active={tutorialProgress?.mode ?? 'expert'}
          onChange={(id) => void setTutorialMode(id as 'beginner' | 'expert')}
        />
      </div>

      <div className="border-t border-[var(--line)] pt-4 space-y-4">
        <Switch
          checked={soundOn}
          onChange={(v) => {
            setSoundOn(v);
            setSoundEnabled(v);
          }}
          label="Enable celebration sounds"
          hint="Chimes play when you unlock achievements or light your streak."
        />
        <Switch
          checked={motion.effective}
          onChange={(v) => motion.setOverride(v)}
          label="Reduce animations"
          hint={
            motion.manualOverride === null
              ? `Following system preference (${motion.osReduced ? 'currently on' : 'currently off'})`
              : `Manually ${motion.effective ? 'enabled' : 'disabled'}`
          }
        />
        {motion.manualOverride !== null && (
          <button
            type="button"
            onClick={() => motion.setOverride(null)}
            className="text-xs text-gold-400 hover:text-gold-300"
          >
            Reset to system default
          </button>
        )}
      </div>
    </SettingsSection>
  );
}