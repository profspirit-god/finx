import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ExternalLink } from 'lucide-react';
import { Button, Dialog } from '@/ui';
import { useTutorial } from '../hooks/useTutorial';

export default function ExpertWelcomeDialog() {
  const { progress, markExpertDialogShown } = useTutorial();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!progress) return;
    if (progress.mode === 'expert' && !progress.expertDialogShown) {
      setOpen(true);
    }
  }, [progress]);

  const close = () => {
    setOpen(false);
    void markExpertDialogShown();
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      title="Welcome to FinX"
      description="You're all set. Here's where to find things."
      footer={
        <>
          <Link to="/help" onClick={close}>
            <Button variant="secondary" rightIcon={<ExternalLink size={12} />}>
              Open Help
            </Button>
          </Link>
          <Button onClick={close}>Got it</Button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-400/15 flex items-center justify-center shrink-0">
            <Zap size={14} className="text-gold-400" />
          </div>
          <div className="text-sm text-dim space-y-1.5">
            <p><strong className="text-white">Wallets</strong> hold your money. Create one per account or category.</p>
            <p><strong className="text-white">Records</strong> track income, expenses, transfers, and adjustments.</p>
            <p><strong className="text-white">Dashboard</strong> summarizes everything with charts and rates.</p>
            <p><strong className="text-white">Data Tools</strong> exports and backs up your data — use it often.</p>
            <p><strong className="text-white">Help</strong> has a full guide, FAQ, and troubleshooting for every feature.</p>
          </div>
        </div>
      </div>
    </Dialog>
  );
}