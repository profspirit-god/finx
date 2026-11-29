import { useEffect, useState } from 'react';
import { HardDrive } from 'lucide-react';
import { getDB } from '@/lib/db/idb';

type Breakdown = {
  wallets: number;
  records: number;
  receipts: number;
  conversations: number;
  messages: number;
};

export default function StorageGauge() {
  const [usage, setUsage] = useState<number | null>(null);
  const [quota, setQuota] = useState<number | null>(null);
  const [breakdown, setBreakdown] = useState<Breakdown | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        if (!navigator.storage?.estimate) {
          setError('Storage estimate not available in this browser.');
          return;
        }
        const est = await navigator.storage.estimate();
        setUsage(est.usage ?? 0);
        setQuota(est.quota ?? 0);

        const db = await getDB();
        const [w, r, rc, c, m] = await Promise.all([
          db.count('wallets'),
          db.count('records'),
          db.count('receipts'),
          db.count('ai_conversations'),
          db.count('ai_messages'),
        ]);
        setBreakdown({ wallets: w, records: r, receipts: rc, conversations: c, messages: m });
      } catch (err) {
        setError((err as Error).message);
      }
    })();
  }, []);

  if (error) {
    return <p className="text-xs text-[var(--sys-orange)]">{error}</p>;
  }
  if (usage === null || quota === null) {
    return <p className="text-xs text-mute">Loading storage estimate…</p>;
  }

  const pct = quota > 0 ? Math.min(100, (usage / quota) * 100) : 0;
  const tone =
    pct < 50 ? 'bg-gold-400'
      : pct < 80 ? 'bg-[var(--sys-orange)]'
        : 'bg-[var(--sys-red)]';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HardDrive size={16} strokeWidth={1.75} className="text-gold-400" />
          <p className="text-sm font-medium">Local storage</p>
        </div>
        <p className="text-xs text-mute">
          {formatBytes(usage)} of {formatBytes(quota)}
        </p>
      </div>

      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-[width] duration-500 ease-out ${tone}`}
          style={{ width: `${Math.max(0.5, pct)}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-mute">
        <span>{pct.toFixed(1)}% of available quota</span>
        <span>Used by this origin</span>
      </div>

      {breakdown && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
          <Stat label="Wallets" value={breakdown.wallets} />
          <Stat label="Records" value={breakdown.records} />
          <Stat label="Receipts" value={breakdown.receipts} />
          <Stat label="Conversations" value={breakdown.conversations} />
          <Stat label="Messages" value={breakdown.messages} />
          <Stat label="Total rows" value={
            breakdown.wallets + breakdown.records + breakdown.receipts +
            breakdown.conversations + breakdown.messages
          } />
        </div>
      )}

      <p className="text-[11px] text-mute pt-1">
        This is the browser's local storage — not Supabase. Your financial data never leaves this device.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white/5 rounded-lg px-2 py-1.5">
      <p className="text-[11px] text-mute">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}