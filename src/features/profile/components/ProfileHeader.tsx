import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User as UserIcon, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/ui';
import { getDB } from '@/lib/db/idb';
import { formatDate } from '@/lib/format/date';
import { useRecords } from '@/features/records';
import type { User } from '@/types/user';

export default function ProfileHeader() {
  const [user, setUser] = useState<User | null>(null);
  const { records } = useRecords();

  useEffect(() => {
    void (async () => {
      const db = await getDB();
      const u = await db.get('users', 'primary');
      setUser(u ?? null);
    })();
  }, []);

  if (!user) return null;

  const activeRecords = records.filter((r) => r.deletedAt === null).length;
  const initial = user.displayName.trim().charAt(0).toUpperCase() || '?';

  return (
    <div className="glass-strong p-5 flex items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-gold-400/15 border border-gold-400/30 flex items-center justify-center shrink-0">
        <span className="text-2xl font-semibold text-gold-400">{initial}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-semibold truncate">{user.displayName}</h1>
        <p className="text-xs text-mute mt-0.5">
          {activeRecords} {activeRecords === 1 ? 'transaction' : 'transactions'} recorded
        </p>
        <p className="text-xs text-mute">Joined {formatDate(user.createdAt)}</p>
      </div>
      <Link to="/settings">
        <Button variant="ghost" size="sm" leftIcon={<SettingsIcon size={14} />}>
          Edit
        </Button>
      </Link>
    </div>
  );
}