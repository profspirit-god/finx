import { useState } from 'react';
import { Lock, KeyRound, ShieldCheck, Trash2, RotateCcw } from 'lucide-react';
import { Button, Dialog, Input, Notice, useToast } from '@/ui';
import { useAuthStore } from '@/features/auth';
import { getDB } from '@/lib/db/idb';
import { generateSalt, hashSecret, verifySecret } from '@/lib/crypto/hash';
import type { User } from '@/types/user';
import SettingsSection from './SettingsSection';

type Mode = 'pin' | 'password' | 'reset' | 'wipe' | null;

export default function SecuritySection() {
  const toast = useToast();
  const authState = useAuthStore((s) => s.state);
  const lock = useAuthStore((s) => s.lock);
  const reset = useAuthStore((s) => s.reset);
  const [mode, setMode] = useState<Mode>(null);
  const [busy, setBusy] = useState(false);

  // PIN change state
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  // Password change state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setCurrentPwd('');
    setNewPwd('');
    setConfirmPwd('');
    setError(null);
  };

  const close = () => {
    resetForm();
    setMode(null);
  };

  const changePin = async () => {
    setError(null);
    if (newPin.length !== 4 || !/^\d+$/.test(newPin)) return setError('New PIN must be 4 digits.');
    if (newPin !== confirmPin) return setError('New PINs do not match.');
    if (authState.status !== 'unlocked') return setError('App must be unlocked.');

    setBusy(true);
    try {
      const user = authState.user;
      const ok = await verifySecret(currentPin, user.pinSalt, user.pinHash);
      if (!ok) { setError('Current PIN is incorrect.'); return; }

      const db = await getDB();
      const pinSalt = generateSalt();
      const pinHash = await hashSecret(newPin, pinSalt);
      await db.put('users', { ...user, pinSalt, pinHash, updatedAt: Date.now() });

      toast.push({ variant: 'success', title: 'PIN changed', message: 'Use your new PIN next time.' });
      close();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const changePassword = async () => {
    setError(null);
    if (newPwd.length < 6) return setError('Password must be at least 6 characters.');
    if (newPwd !== confirmPwd) return setError('Passwords do not match.');
    if (authState.status !== 'unlocked') return setError('App must be unlocked.');

    setBusy(true);
    try {
      const user = authState.user;
      const ok = await verifySecret(currentPwd, user.passwordSalt, user.passwordHash);
      if (!ok) { setError('Current password is incorrect.'); return; }

      const db = await getDB();
      const passwordSalt = generateSalt();
      const passwordHash = await hashSecret(newPwd, passwordSalt);
      await db.put('users', { ...user, passwordSalt, passwordHash, updatedAt: Date.now() });

      toast.push({ variant: 'success', title: 'Password changed', message: 'Use your new password next time.' });
      close();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const runReset = async () => {
    setBusy(true);
    await reset();
    window.location.href = '/onboarding';
  };

  const runWipe = async () => {
    setBusy(true);
    const { dbClearAll } = await import('@/lib/db/idb');
    await dbClearAll();
    try {
      localStorage.removeItem('finx_reduce_motion');
    } catch { /* ignore */ }
    window.location.href = '/';
  };

  return (
    <SettingsSection
      title="Security"
      description="Manage how you access FinX. Your PIN and password never leave this device."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Button
          variant="secondary"
          leftIcon={<KeyRound size={14} />}
          onClick={() => { resetForm(); setMode('pin'); }}
        >
          Change PIN
        </Button>
        <Button
          variant="secondary"
          leftIcon={<ShieldCheck size={14} />}
          onClick={() => { resetForm(); setMode('password'); }}
        >
          Change password
        </Button>
        <Button
          variant="secondary"
          leftIcon={<Lock size={14} />}
          onClick={lock}
        >
          Lock app now
        </Button>
        <Button
          variant="ghost"
          leftIcon={<RotateCcw size={14} />}
          onClick={() => setMode('reset')}
        >
          Reset onboarding
        </Button>
      </div>

      <div className="border-t border-[var(--line)] pt-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-sm font-medium text-[var(--sys-red)]">Danger zone</p>
            <p className="text-xs text-mute mt-0.5">Delete all wallets, records, receipts, and the user profile. Cannot be undone.</p>
          </div>
          <Button variant="danger" leftIcon={<Trash2 size={14} />} onClick={() => setMode('wipe')}>
            Wipe all data
          </Button>
        </div>
      </div>

      {/* PIN change dialog */}
      <Dialog
        open={mode === 'pin'}
        onClose={close}
        title="Change PIN"
        description="Enter your current PIN, then choose a new 4-digit PIN."
        footer={
          <>
            <Button variant="ghost" onClick={close} disabled={busy}>Cancel</Button>
            <Button onClick={changePin} loading={busy}>Change PIN</Button>
          </>
        }
      >
        <div className="space-y-3">
          {error && <Notice variant="error">{error}</Notice>}
          <Input label="Current PIN" type="password" inputMode="numeric" maxLength={4} value={currentPin} onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))} />
          <Input label="New PIN" type="password" inputMode="numeric" maxLength={4} value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} />
          <Input label="Confirm new PIN" type="password" inputMode="numeric" maxLength={4} value={confirmPin} onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))} />
        </div>
      </Dialog>

      {/* Password change dialog */}
      <Dialog
        open={mode === 'password'}
        onClose={close}
        title="Change password"
        description="Your password is used for account recovery when PIN is unavailable."
        footer={
          <>
            <Button variant="ghost" onClick={close} disabled={busy}>Cancel</Button>
            <Button onClick={changePassword} loading={busy}>Change password</Button>
          </>
        }
      >
        <div className="space-y-3">
          {error && <Notice variant="error">{error}</Notice>}
          <Input label="Current password" type="password" value={currentPwd} onChange={(e) => setCurrentPwd(e.target.value)} />
          <Input label="New password" type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} hint="At least 6 characters" />
          <Input label="Confirm new password" type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} />
        </div>
      </Dialog>

      {/* Reset onboarding dialog */}
      <Dialog
        open={mode === 'reset'}
        onClose={close}
        title="Reset onboarding?"
        description="Your profile will be removed and you'll redo the setup wizard. All wallets, records, and receipts are kept."
        footer={
          <>
            <Button variant="ghost" onClick={close} disabled={busy}>Cancel</Button>
            <Button onClick={runReset} loading={busy}>Reset onboarding</Button>
          </>
        }
      >
        <p className="text-sm text-dim">You will need to enter a new name, password, and PIN.</p>
      </Dialog>

      {/* Wipe all data dialog */}
      <Dialog
        open={mode === 'wipe'}
        onClose={close}
        title="Wipe all data?"
        description="Every wallet, record, receipt, and the current user will be permanently deleted from this device."
        footer={
          <>
            <Button variant="ghost" onClick={close} disabled={busy}>Cancel</Button>
            <Button variant="danger" onClick={runWipe} loading={busy}>Yes, wipe everything</Button>
          </>
        }
      >
        <p className="text-sm text-[var(--sys-red)]">
          This cannot be undone. Export a full backup first if you want to keep your data.
        </p>
      </Dialog>
    </SettingsSection>
  );
}