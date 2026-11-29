import { Shield, Cloud, Server, Lock } from 'lucide-react';
import { Notice } from '@/ui';

export default function PrivacySection() {
  return (
    <div className="space-y-4">
      <Notice variant="success" title="Local-first by design">
        FinX is a local-first app. Your financial data lives on your device and is never automatically sent anywhere.
      </Notice>

      <div className="space-y-3">
        <PrivacyCard
          icon={<Lock size={18} strokeWidth={1.75} className="text-[var(--sys-green)]" />}
          title="Stays on this device"
          tone="green"
          items={[
            'All wallet data (names, balances, types, goals)',
            'All record data (amounts, dates, notes, categories)',
            'Receipt files and images',
            'Your PIN (hashed, stored locally)',
            'Your password (hashed, stored locally)',
            'AI API keys (encrypted, stored locally)',
            'AI chat history (when enabled, stored locally)',
            'All app settings',
          ]}
        />

        <PrivacyCard
          icon={<Server size={18} strokeWidth={1.75} className="text-[var(--sys-blue)]" />}
          title="Goes to servers only when you act"
          tone="blue"
          items={[
            'AI chat messages — sent to your chosen AI provider when you send a message',
            'AI context data — only when "Allow AI to read my financial summary" is enabled',
            'Bug reports and ideas — sent to Supabase when you submit via the feedback button',
            'App version and user agent — attached to feedback submissions (no personal data)',
          ]}
        />

        <PrivacyCard
          icon={<Cloud size={18} strokeWidth={1.75} className="text-[var(--sys-orange)]" />}
          title="Never sent anywhere"
          tone="orange"
          items={[
            'Wallet, record, and receipt data (unless you attach a summary to an AI message)',
            'Your PIN or password',
            'Your AI API key (never transmitted to any server other than the AI provider\'s standard auth)',
            'Your display name (unless you type it in a feedback message)',
            'Any other FinX user\'s data',
          ]}
        />
      </div>

      <div className="glass p-4 space-y-2">
        <h3 className="text-sm font-medium">You control every transmission</h3>
        <ul className="text-xs text-dim space-y-1 list-disc list-inside">
          <li><strong>AI context consent</strong> is off by default — you opt in explicitly in AI Settings.</li>
          <li><strong>Feedback</strong> is voluntary — you choose what to type and whether to send.</li>
          <li><strong>Backups</strong> are manual — you decide when to export and where to store the file.</li>
          <li><strong>No telemetry</strong> — FinX does not collect usage statistics, device IDs, or analytics.</li>
        </ul>
      </div>

      <div className="glass p-4 space-y-2">
        <h3 className="text-sm font-medium">Data portability</h3>
        <p className="text-xs text-dim">
          You can export your complete data at any time from Data Tools → Download full backup.
          The file is plain JSON — no lock-in. You can inspect it, edit it, or import it into a
          future version of FinX on any device.
        </p>
      </div>
    </div>
  );
}

function PrivacyCard({
  icon,
  title,
  tone,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  tone: 'green' | 'blue' | 'orange';
  items: string[];
}) {
  const bg = `bg-[var(--sys-${tone})]/10`;
  const border = `border-[var(--sys-${tone})]/30`;
  return (
    <div className={`glass p-4 border ${border}`}>
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="text-sm font-medium">{title}</h3>
      </div>
      <ul className="text-xs text-dim space-y-1 list-disc list-inside">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}