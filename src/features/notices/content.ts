import type { Notice } from './types';

/**
 * All in-app notices, newest first. Add a new notice by prepending an entry.
 *
 * Rules:
 *  - `id` must be unique and stable forever (once users have read/dismissed it,
 *    the id is what's stored in IndexedDB).
 *  - `date` is a Unix millisecond timestamp. Use Date.now() at the time you
 *    write the notice, not the deploy date.
 *  - `version` is the app version the notice is about (e.g., '1.6.0.0').
 *  - Notices are bundled in the app — they ship with each deploy. There is no
 *    backend. To push a notice without a code change, that capability is not
 *    available in v1.7.0.0 and is not planned.
 */
export const NOTICES: Notice[] = [
    {
      id: 'n-2026-12-13-heart-and-soul',
      version: '1.11.0.0-rc',
      date: new Date('2026-12-13T12:00:00Z').getTime(),
      category: 'feature',
      title: 'The Heart & Soul Update is here',
      body:
        'FinX just got a whole lot more rewarding. We\'ve added a completely new way to interact with your finances.\n\n' +
        '**Profile Tab** — Check out the new Profile tab in the sidebar. Here you\'ll find your daily recording streak, your longest streak, and a collection of 15 achievements to unlock.\n\n' +
        '**Dokkaebi Mascot** — Your AI assistant now has a physical form. Meet the Dokkaebi, a formal-wearing, golden-horned guide. You can even give it a custom name in AI Settings.\n\n' +
        '**Dopamine & Polish** — We added subtle sounds and confetti-style popups when you unlock achievements. Not a fan of the noise? You can turn it off in Settings.\n\n' +
        '**Faster & Cleaner** — The app should feel significantly snappier on mobile now, and we\'ve decluttered the Records and Dashboard pages.\n\n' +
        'Thank you for tracking with us. Let us know what you think of the new look!',
      actionLabel: 'Check Profile',
      actionHref: '/profile',
      dismissable: true,
    },
    {
      id: 'n-2026-11-30-rc1-polish',
      version: '1.10.0.0-rc',
      date: new Date('2026-11-30T12:00:00Z').getTime(),
      category: 'feature',
      title: 'Release Candidate: Performance & Polish',
      body:
        'We are in the final stretch! This update focuses entirely on making FinX feel faster, cleaner, and more customizable.\n\n' +
        '**Performance** — We fixed the mobile scrolling lag. FinX now runs at a smooth 60fps on phones by optimizing heavy visual effects.\n\n' +
        '**Cleaner UI** — The Dashboard and Records pages are less cluttered. Filters and time ranges are now hidden behind toggle buttons.\n\n' +
        '**Accessibility** — You can now change the font size (Small / Standard / Large) and set the UI density (Minimal / Standard / Detailed) in Settings.\n\n' +
        '**Mobile Feedback** — The floating feedback button is now desktop-only. On mobile, you can report bugs and suggest ideas from inside the Help tab to save screen space.\n\n' +
        '**Sidebar** — We reorganized the menu based on what you use most. Settings is now pinned to the bottom.\n\n' +
        'Please test the new scrolling performance and let us know what you think!',
      actionLabel: 'Check Settings',
      actionHref: '/settings',
      dismissable: true,
    },
    {
      id: 'n-2026-11-29-tutorial-settings-help',
      version: '1.9.0.0-beta',
      date: new Date('2026-11-29T20:00:00Z').getTime(),
      category: 'feature',
      title: 'Settings, Help guide, and a guided tutorial',
      body:
        'Big update — three new features landed together.\n\n' +
        '**Settings** — Full control panel: edit your name, change PIN or password, see how much local storage you use, migrate to a new currency, and toggle reduced animations.\n\n' +
        '**Help guide** — Searchable guides for every feature, troubleshooting by error code, FAQ, keyboard shortcuts, and a privacy breakdown of what stays on your device.\n\n' +
        '**Guided tutorial** — New users now get a getting-started checklist on the dashboard that walks through wallets, records, backups, and more. Already familiar with budgeting? Pick "Expert" during onboarding to skip straight to a welcome dialog.\n\n' +
        '**Fixes** — Feedback submissions now report the correct app version. Chat history on mobile no longer breaks the layout. Currency migration is preview-first and atomic.\n\n' +
        'Explore the new tabs in the sidebar or open the Help guide to learn more.',
      actionLabel: 'Open Help',
      actionHref: '/help',
      dismissable: true,
    },
    {
    id: 'n-2026-11-27-ai-history',
    version: '1.7.2.0-beta',
    date: new Date('2026-11-27T12:00:00Z').getTime(),
    category: 'feature',
    title: 'AI Assistant now remembers your chats',
    body:
      'You can now save your AI conversations across sessions. Turn on "Save chat history to this device" in AI Settings and your past conversations will appear in a sidebar — switch between them anytime. Off by default: if you don\'t enable it, chat clears when you close the tab. Your data stays on this device.',
    actionLabel: 'Open AI Assistant',
    actionHref: '/ai',
    dismissable: true,
    },
    {
    id: 'n-2026-11-26-ai-assistant',
    version: '1.7.1.0-beta',
    date: new Date('2026-11-26T12:00:00Z').getTime(),
    category: 'feature',
    title: 'AI Assistant is here',
    body:
      'You can now chat with an AI assistant right inside FinX. Bring your own API key from Groq, Google Gemini, or OpenRouter — or any OpenAI-compatible provider. Use slash commands like /report, /rankexpense, or /budget to get instant summaries of your finances. Your API key is encrypted and stays on this device. Your wallet and record data is only sent if you explicitly enable "context consent" in AI settings.',
    actionLabel: 'Open AI Assistant',
    actionHref: '/ai',
    dismissable: true,
  },
  {
    id: 'n-2026-11-23-feedback-live',
    version: '1.6.0.0-alpha',
    date: new Date('2026-11-23T00:00:00Z').getTime(),
    category: 'feature',
    title: 'Bug reports and ideas are live',
    body:
      'You can now send bug reports and feature suggestions straight from the app. Tap the gold button at the bottom right of any screen. Everything else about FinX stays local — your wallets, records, and receipts never leave your device.',
    dismissable: true,
  },
  {
    id: 'n-2026-11-23-dashboard',
    version: '1.4.0.0-alpha',
    date: new Date('2026-11-22T00:00:00Z').getTime(),
    category: 'feature',
    title: 'Dashboard is here',
    body:
      'See everything at a glance — total money, income and expense rates, net worth over time, cashflow trends, investment breakdown, and your 5 most recent records. Use the range selector at the top right to switch between this month, 3 months, 6 months, and this year.',
    actionLabel: 'Open Dashboard',
    actionHref: '/dashboard',
    dismissable: true,
  },
  {
    id: 'n-2026-11-22-records',
    version: '1.3.0.0-alpha',
    date: new Date('2026-11-22T00:00:00Z').getTime(),
    category: 'feature',
    title: 'Record money movements',
    body:
      'Add income, expenses, transfers, and adjustments with optional receipts. Wallet balances update automatically. Every wallet now shows a live audit log of every record linked to it.',
    actionLabel: 'Open Records',
    actionHref: '/records',
    dismissable: true,
  },
  {
    id: 'n-2026-11-21-data-tools',
    version: '1.5.0.0-alpha',
    date: new Date('2026-11-21T00:00:00Z').getTime(),
    category: 'feature',
    title: 'Full backups and exports',
    body:
      'Data Tools can now create a full FinX backup (all wallets, records, receipts, and settings) as a single JSON file you can restore anywhere. You can also export records to CSV, Excel, or PDF for analysis.',
    actionLabel: 'Open Data Tools',
    actionHref: '/data-tools',
    dismissable: true,
  },
  {
    id: 'n-2026-11-20-beta',
    version: '1.6.0.0-alpha',
    date: new Date('2026-11-20T00:00:00Z').getTime(),
    category: 'announcement',
    title: 'FinX beta — thank you',
    body:
      'You are using an early build of FinX. Please report anything that looks wrong using the feedback button. Your bug reports and ideas directly shape what gets built next.',
    dismissable: false,
  },
];