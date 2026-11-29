import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    id: 'faq-data',
    question: 'Where is my data stored?',
    answer: 'All financial data (wallets, records, receipts, settings) lives in your browser\'s IndexedDB on this device. It never leaves your device. Only two things go to servers: (1) AI requests you send to your chosen AI provider, using your own API key, and (2) feedback you voluntarily submit through the floating button.',
  },
  {
    id: 'faq-backup',
    question: 'What happens if I clear my browser data?',
    answer: 'Everything is deleted. There is no recovery unless you have a full backup file saved elsewhere. Back up regularly from Data Tools → Download full backup. Store it in a safe place (cloud drive, email to yourself, external drive).',
  },
  {
    id: 'faq-multi-device',
    question: 'Can I use FinX on multiple devices?',
    answer: 'Yes — export a full backup from one device, then import it on another via Data Tools → Import. There is no automatic sync between devices; the data is local to each browser.',
  },
  {
    id: 'faq-forgot-pin',
    question: 'I forgot my PIN. Can I reset it?',
    answer: 'If you remember your password, you can log in with password at the lock screen and change the PIN from Settings → Security. If you remember neither, the only recovery is wiping local data (Settings → Security → Wipe all data) and reimporting a backup. Data without a backup is unrecoverable.',
  },
  {
    id: 'faq-currency-change',
    question: 'What happens when I change currency?',
    answer: 'FinX converts every wallet balance, record amount, and goal target using an exchange rate you provide. It shows a preview first. This is a one-time conversion — there is no automatic undo, so make a full backup before converting if you\'re unsure.',
  },
  {
    id: 'faq-ai-cost',
    question: 'Does the AI assistant cost me money?',
    answer: 'Only if your AI provider charges. FinX doesn\'t add any fees. Groq, Google Gemini, and OpenRouter all offer free tiers that work fine for normal use. You provide your own API key from whichever provider you choose.',
  },
  {
    id: 'faq-offline',
    question: 'Does FinX work offline?',
    answer: 'Yes. Once the app has loaded (or been installed as a PWA), everything except AI requests, feedback submission, and update checks works without an internet connection. Your wallets, records, and dashboard are fully functional offline.',
  },
  {
    id: 'faq-install',
    question: 'How do I install FinX as an app?',
    answer: 'In Chrome or Edge, open FinX in a tab and look for the install icon in the address bar (a small monitor or arrow icon). Click it → "Install." On mobile, use the browser menu → "Add to Home Screen." Once installed, FinX opens in its own window and works offline.',
  },
  {
    id: 'faq-password-recovery',
    question: 'What\'s the difference between my PIN and password?',
    answer: 'Both protect your account, but they serve different purposes. The PIN is 4 digits — you enter it each time you unlock the app. The password is longer and used for account recovery if you forget your PIN. Both are hashed and stored locally; neither is ever sent to a server.',
  },
  {
    id: 'faq-export-import',
    question: 'What\'s the difference between Export and Backup?',
    answer: 'A backup (Download full backup) is a complete JSON snapshot that can be re-imported to restore your data. Export (CSV/JSON/XLSX/PDF) produces a table of records for external analysis — it can be opened in spreadsheets but cannot be re-imported. Both are useful, for different purposes.',
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {FAQS.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className="glass">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-white/[0.03] transition-colors"
              aria-expanded={isOpen}
            >
              <p className="text-sm font-medium">{item.question}</p>
              <ChevronDown
                size={16}
                className={['text-dim transition-transform shrink-0', isOpen ? 'rotate-180' : ''].join(' ')}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-4 -mt-1">
                <p className="text-sm text-dim whitespace-pre-wrap leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}