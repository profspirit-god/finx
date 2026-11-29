import type { TutorialTask } from '../types';

export const TUTORIAL_TASKS: TutorialTask[] = [
  {
    id: 'create-wallet',
    title: 'Create your first wallet',
    description: 'A wallet represents money you track — cash, a bank account, or GCash.',
    href: '/wallets/new',
    optional: false,
  },
  {
    id: 'record-transaction',
    title: 'Record your first transaction',
    description: 'Log money going in or out, attach a receipt if you have one.',
    href: '/records/new',
    optional: false,
  },
  {
    id: 'explore-dashboard',
    title: 'Explore your dashboard',
    description: 'See your total money, rates, and cashflow trends at a glance.',
    href: '/dashboard',
    optional: false,
  },
  {
    id: 'set-goal',
    title: 'Set a savings goal',
    description: 'Optional: add a target amount to any wallet to track progress toward a purchase.',
    href: '/wallets',
    optional: false,
  },
  {
    id: 'backup',
    title: 'Make your first backup',
    description: 'A full backup is a single JSON file you can restore anywhere.',
    href: '/data-tools',
    optional: true,
  },
  {
    id: 'try-ai',
    title: 'Try the AI assistant',
    description: 'Bring your own API key and get instant summaries of your finances.',
    href: '/ai',
    optional: true,
  },
  {
    id: 'customize-settings',
    title: 'Customize a setting',
    description: 'Change your display name, reduce animations, or adjust your PIN.',
    href: '/settings',
    optional: true,
  },
  {
    id: 'read-help',
    title: 'Check the help guide',
    description: 'Guides and troubleshooting for every feature.',
    href: '/help',
    optional: true,
  },
];