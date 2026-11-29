import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { Button, Input, Select, useToast } from '@/ui';
import { useAuthStore } from '@/features/auth';
import { getDB } from '@/lib/db/idb';
import { formatDate } from '@/lib/format/date';
import { useTutorial } from '@/features/tutorial';
import type { User } from '@/types/user';
import SettingsSection from './SettingsSection';

export default function ProfileSection() {
  const toast = useToast();
  const authState = useAuthStore((s) => s.state);
  const { progress, setMode, reset } = useTutorial();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const db = await getDB();
      const existing = await db.get('users', 'primary');
      if (existing) {
        setUser(existing);
        setName(existing.displayName);
      }
    })();
  }, [authState]);

  if (!user) return null;

  const dirty = name.trim() !== user.displayName && name.trim().length >= 2;

  const save = async () => {
    if (!dirty) return;
    setSaving(true);
    try {
      const db = await getDB();
      const next: User = { ...user, displayName: name.trim(), updatedAt: Date.now() };
      await db.put('users', next);
      setUser(next);
      toast.push({ variant: 'success', title: 'Profile updated', message: 'Your display name was saved.' });
    } catch (err) {
      toast.push({ variant: 'error', title: 'Could not save', message: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const changeTutorialMode = async (mode: 'beginner' | 'expert') => {
    if (mode === progress?.mode) return;
    await setMode(mode);
    toast.push({
      variant: 'success',
      title: 'Tutorial preference saved',
      message: mode === 'beginner'
        ? 'The getting-started checklist will appear on your dashboard.'
        : 'The tutorial is off. You can re-enable it anytime here.',
    });
  };

  const restartTutorial = async () => {
    await reset();
    toast.push({ variant: 'success', title: 'Tutorial reset', message: 'Progress cleared. Go to the dashboard to see the checklist again.' });
  };

  return (
    <SettingsSection
      title="Profile"
      description="Your display name appears in the app and on feedback submissions."
    >
      <Input
        label="Display name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        hint={`Account created ${formatDate(user.createdAt)}`}
      />
      <div className="flex justify-end">
        <Button onClick={save} loading={saving} disabled={!dirty} leftIcon={<Save size={14} />}>
          Save
        </Button>
      </div>

      <div className="border-t border-[var(--line)] pt-4 space-y-3">
        <div>
          <p className="text-sm font-medium">Tutorial preference</p>
          <p className="text-xs text-mute mt-0.5">
            Choose how FinX welcomes you. You can change this anytime.
          </p>
        </div>

        <Select
          value={progress?.mode ?? 'expert'}
          onChange={(e) => void changeTutorialMode(e.target.value as 'beginner' | 'expert')}
          options={[
            { value: 'beginner', label: 'Guided — show me a getting-started checklist' },
            { value: 'expert', label: 'Expert — no checklist, just point me to help' },
          ]}
        />

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-mute">
              {progress?.completedSteps.length
                ? `${progress.completedSteps.length} of 8 tutorial steps completed`
                : 'No progress recorded yet'}
            </p>
          </div>
          {progress?.mode === 'beginner' && (
            <Button variant="ghost" size="sm" onClick={restartTutorial}>
              Restart tutorial
            </Button>
          )}
        </div>
      </div>
    </SettingsSection>
  );
}