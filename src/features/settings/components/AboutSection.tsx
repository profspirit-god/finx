import { useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, Info } from 'lucide-react';
import { Button, Notice, useToast } from '@/ui';
import { formatDate } from '@/lib/format/date';
import SettingsSection from './SettingsSection';

import { APP_VERSION } from '@/lib/version';

export default function AboutSection() {
  const toast = useToast();
  const [checking, setChecking] = useState(false);
  const [lastCheck, setLastCheck] = useState<number | null>(null);
  const [swStatus, setSwStatus] = useState<'unknown' | 'active' | 'waiting' | 'none'>('unknown');

  useEffect(() => {
    void (async () => {
      if (!('serviceWorker' in navigator)) {
        setSwStatus('none');
        return;
      }
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) { setSwStatus('none'); return; }
      if (reg.waiting) setSwStatus('waiting');
      else if (reg.active) setSwStatus('active');
      else setSwStatus('unknown');
    })();
  }, []);

  const checkForUpdates = async () => {
    setChecking(true);
    setLastCheck(Date.now());
    try {
      if (!('serviceWorker' in navigator)) {
        toast.push({ variant: 'warning', title: 'Updates unsupported', message: 'Your browser does not support service workers.' });
        return;
      }
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) {
        toast.push({ variant: 'warning', title: 'No service worker', message: 'The app is not registered for offline use.' });
        return;
      }
      await reg.update();
      // Wait a moment for the update to be detected
      await new Promise((r) => setTimeout(r, 800));
      const updated = await navigator.serviceWorker.getRegistration();
      if (updated?.waiting || updated?.installing) {
        setSwStatus('waiting');
        toast.push({
          variant: 'success',
          title: 'Update available',
          message: 'Reload the page to apply the latest version.',
        });
      } else {
        setSwStatus('active');
        toast.push({
          variant: 'info',
          title: 'You\'re up to date',
          message: 'No newer version is available.',
        });
      }
    } catch (err) {
      toast.push({ variant: 'error', title: 'Update check failed', message: (err as Error).message });
    } finally {
      setChecking(false);
    }
  };

  const applyUpdate = async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg?.waiting) {
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      setTimeout(() => window.location.reload(), 300);
    } else {
      window.location.reload();
    }
  };

  return (
    <SettingsSection
      title="About"
      description="App information, version, and updates."
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Info size={16} className="text-gold-400" />
          <div>
            <p className="text-sm font-medium">FinX</p>
            <p className="text-xs text-mute font-mono">{APP_VERSION}</p>
          </div>
        </div>
        <p className="text-xs text-mute">By profspirit-god studio, 2026</p>
      </div>

      <div className="border-t border-[var(--line)] pt-4 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-sm font-medium">Check for updates</p>
            <p className="text-xs text-mute mt-0.5">
              {lastCheck
                ? `Last checked ${formatDate(lastCheck)}`
                : 'Verify you have the latest version'}
            </p>
          </div>
          {swStatus === 'waiting' ? (
            <Button onClick={applyUpdate} leftIcon={<RefreshCw size={14} />}>
              Apply update
            </Button>
          ) : (
            <Button variant="secondary" onClick={checkForUpdates} loading={checking} leftIcon={<RefreshCw size={14} />}>
              {checking ? 'Checking…' : 'Check now'}
            </Button>
          )}
        </div>

        {swStatus === 'waiting' && (
          <Notice variant="info" title="Update ready">
            A newer version is available. Click "Apply update" to reload with the latest code.
          </Notice>
        )}

        {swStatus === 'none' && (
          <Notice variant="warning" title="No service worker">
            This build isn't running as an installed PWA. Update checks only work when installed.
          </Notice>
        )}
      </div>

      <div className="border-t border-[var(--line)] pt-4 space-y-2">
        <p className="text-sm font-medium">Links</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a
            href="https://github.com/profspirit-god/finx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 transition-colors"
          >
            Source code on GitHub <ExternalLink size={12} />
          </a>
          <a
            href="https://github.com/profspirit-god/finx/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 transition-colors"
          >
            Report an issue <ExternalLink size={12} />
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--line)] pt-4 text-xs text-mute space-y-1">
        <p>FinX is local-first: your financial data never leaves this device.</p>
        <p>Bug reports and ideas you submit are sent to the developer via Supabase. See the Help page for details.</p>
      </div>
    </SettingsSection>
  );
}