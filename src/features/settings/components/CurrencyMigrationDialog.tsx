import { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Button, Dialog, Input, Notice, Select, useToast } from '@/ui';
import { getDB } from '@/lib/db/idb';
import { formatMinor } from '@/lib/format/currency';
import type { Settings } from '@/types/settings';
import type { Wallet } from '@/types/wallet';
import type { Record } from '@/types/record';

type Props = {
  open: boolean;
  onClose: () => void;
  onMigrated: () => void;
};

const CURRENCIES = [
  { value: 'USD', label: 'USD — US Dollar' },
  { value: 'PHP', label: 'PHP — Philippine Peso' },
  { value: 'EUR', label: 'EUR — Euro' },
  { value: 'GBP', label: 'GBP — Pound Sterling' },
  { value: 'JPY', label: 'JPY — Japanese Yen' },
  { value: 'AUD', label: 'AUD — Australian Dollar' },
  { value: 'CAD', label: 'CAD — Canadian Dollar' },
  { value: 'SGD', label: 'SGD — Singapore Dollar' },
];

type Preview = {
  walletCount: number;
  recordCount: number;
  totalBefore: number;
  totalAfter: number;
};

export default function CurrencyMigrationDialog({ open, onClose, onMigrated }: Props) {
  const toast = useToast();
  const [targetCurrency, setTargetCurrency] = useState('');
  const [rateRaw, setRateRaw] = useState('');
  const [preview, setPreview] = useState<Preview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setTargetCurrency('');
    setRateRaw('');
    setPreview(null);
    setError(null);
  };

  const close = () => {
    reset();
    onClose();
  };

  const buildPreview = async () => {
    setError(null);
    const rate = parseFloat(rateRaw);
    if (!targetCurrency) return setError('Pick a target currency.');
    if (!Number.isFinite(rate) || rate <= 0) return setError('Enter a positive exchange rate.');

    const db = await getDB();
    const settings = await db.get('settings', 'settings');
    if (!settings) return setError('Settings not found.');
    if (settings.currency === targetCurrency) {
      return setError(`Already using ${targetCurrency}.`);
    }

    const [wallets, records] = await Promise.all([
      db.getAll('wallets'),
      db.getAll('records'),
    ]);
    const activeWallets = wallets.filter((w) => !w.archived);
    const totalBefore = activeWallets.reduce((s, w) => s + w.currentBalanceMinor, 0);
    const totalAfter = Math.round(totalBefore * rate);

    setPreview({
      walletCount: activeWallets.length,
      recordCount: records.filter((r) => r.deletedAt === null).length,
      totalBefore,
      totalAfter,
    });
  };

  const apply = async () => {
    if (!preview) return;
    const rate = parseFloat(rateRaw);
    if (!Number.isFinite(rate) || rate <= 0) return;
    setBusy(true);
    try {
      const db = await getDB();
      const settings = await db.get('settings', 'settings') as Settings | undefined;
      if (!settings) throw new Error('Settings not found.');

      const [wallets, records] = await Promise.all([
        db.getAll('wallets'),
        db.getAll('records'),
      ]);

      const tx = db.transaction(['wallets', 'records', 'settings'], 'readwrite');
      const walletStore = tx.objectStore('wallets');
      const recordStore = tx.objectStore('records');
      const settingsStore = tx.objectStore('settings');

      const now = Date.now();
      for (const w of wallets) {
        const next: Wallet = {
          ...w,
          currentBalanceMinor: Math.round(w.currentBalanceMinor * rate),
          startingBalanceMinor: Math.round(w.startingBalanceMinor * rate),
          targetAmountMinor: w.targetAmountMinor !== null ? Math.round(w.targetAmountMinor * rate) : null,
          currency: targetCurrency,
          updatedAt: now,
        };
        await walletStore.put(next);
      }
      for (const r of records) {
        if (r.deletedAt !== null) continue;
        const next: Record = {
          ...r,
          amountMinor: Math.round(r.amountMinor * rate),
          updatedAt: now,
        };
        await recordStore.put(next);
      }
      await settingsStore.put({ ...settings, currency: targetCurrency, updatedAt: now });
      await tx.done;

      const { invalidateCurrencyCache } = await import('@/lib/hooks/useCurrency');
      invalidateCurrencyCache();

      toast.push({
        variant: 'success',
        title: 'Currency migrated',
        message: `All wallets and records converted to ${targetCurrency} at rate ${rate}.`,
      });
      onMigrated();
      close();
    } catch (err) {
      toast.push({ variant: 'error', title: 'Migration failed', message: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const rate = parseFloat(rateRaw);

  return (
    <Dialog
      open={open}
      onClose={close}
      title="Change currency"
      description="FinX can convert all existing wallet balances and record amounts to a new currency at a rate you specify."
      size="md"
      footer={
        preview ? (
          <>
            <Button variant="ghost" onClick={() => setPreview(null)} disabled={busy}>
              Back
            </Button>
            <Button variant="danger" onClick={apply} loading={busy}>
              Yes, convert everything
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button onClick={buildPreview}>Preview conversion</Button>
          </>
        )
      }
    >
      {error && <div className="mb-3"><Notice variant="error">{error}</Notice></div>}

      {!preview ? (
        <div className="space-y-3">
          <Select
            label="New currency"
            placeholder="Choose…"
            value={targetCurrency}
            onChange={(e) => setTargetCurrency(e.target.value)}
            options={CURRENCIES}
          />
          <Input
            label="Exchange rate"
            placeholder="e.g. 56.5"
            hint="How many new-currency units equal 1 unit of the current currency."
            value={rateRaw}
            onChange={(e) => setRateRaw(e.target.value)}
            inputMode="decimal"
          />
          <Notice variant="warning" title="Preview first">
            You'll see a summary of what will change before anything is applied.
          </Notice>
        </div>
      ) : (
        <div className="space-y-3">
          <Notice variant="warning" title="Confirm conversion">
            This will convert every wallet, record, and goal amount. There is no automatic undo.
          </Notice>

          <div className="bg-white/5 rounded-lg p-3 space-y-1.5 text-sm">
            <Row label="Wallets affected" value={String(preview.walletCount)} />
            <Row label="Records affected" value={String(preview.recordCount)} />
            <div className="border-t border-[var(--line)] pt-1.5 mt-1.5">
              <p className="text-xs text-mute mb-1.5">Total balance</p>
              <div className="flex items-center gap-2 text-base">
                <span className="text-dim line-through">
                  {formatMinor(preview.totalBefore, 'USD')}
                </span>
                <ArrowRight size={14} className="text-gold-400" />
                <span className="font-semibold text-gold-400">
                  {formatMinor(preview.totalAfter, targetCurrency)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-[var(--sys-orange)]">
            <AlertTriangle size={14} className="shrink-0 mt-0.5" />
            <p>Rate used: 1 current unit = {rate} {targetCurrency}</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-dim">{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  );
}