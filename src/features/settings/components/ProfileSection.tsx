import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { Button, Input, useToast } from '@/ui';
import { useAuthStore } from '@/features/auth';
import { getDB } from '@/lib/db/idb';
import { formatDate } from '@/lib/format/date';
import type { User } from '@/types/user';
import SettingsSection from './SettingsSection';

export default function ProfileSection() {
  const toast = useToast();
  const authState = useAuthStore((s) => s.state);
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
    </SettingsSection>
  );
}