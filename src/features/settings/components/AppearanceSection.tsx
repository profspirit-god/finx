import { Switch, Notice } from '@/ui';
import { useReduceMotion } from '@/lib/hooks/useReduceMotion';
import SettingsSection from './SettingsSection';

export default function AppearanceSection() {
  const motion = useReduceMotion();

  return (
    <SettingsSection
      title="Appearance"
      description="Customize how FinX looks and animates."
    >
      <Notice variant="info" title="Theme">
        FinX is designed for dark mode. Additional themes will arrive in a later version.
      </Notice>

      <div className="space-y-2">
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