import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, Coins, Calendar } from 'lucide-react';
import { Button } from '@/ui';
import { getDB } from '@/lib/db/idb';
import { formatDate } from '@/lib/format/date';
import type { Settings } from '@/types/settings';
import SettingsSection from './SettingsSection';
import StorageGauge from './StorageGauge';
import CurrencyMigrationDialog from './CurrencyMigrationDialog';

export default function DataSection() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [showMigration, setShowMigration] = useState(false);

  const reload = async () => {
    const db = await getDB();
    const s = await db.get('settings', 'settings');
    setSettings(s ?? null);
  };

  useEffect(() => {
    void reload();
  }, []);

  return (
    <SettingsSection
      title="Data"
      description="Your data lives on this device. Back it up regularly."
    >
      <StorageGauge />

      <div className="border-t border-[var(--line)] pt-4 space-y-3">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-dim" />
          <span className="text-sm text-dim">Last backup:</span>
          <span className="text-sm">
            {settings?.lastBackupAt ? formatDate(settings.lastBackupAt) : 'Never'}
          </span>
        </div>
        <Link to="/data-tools">
          <Button variant="secondary" leftIcon={<Database size={14} />}>
            Open Data Tools
          </Button>
        </Link>
      </div>

      <div className="border-t border-[var(--line)] pt-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Coins size={14} className="text-gold-400" />
              <p className="text-sm font-medium">Currency</p>
            </div>
            <p className="text-xs text-mute mt-1">
              Current: <strong className="text-white">{settings?.currency ?? '—'}</strong>
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setShowMigration(true)}
            leftIcon={<Coins size={14} />}
          >
            Change currency
          </Button>
        </div>
      </div>

      <CurrencyMigrationDialog
        open={showMigration}
        onClose={() => setShowMigration(false)}
        onMigrated={() => void reload()}
      />
    </SettingsSection>
  );
}