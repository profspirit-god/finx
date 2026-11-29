import type { HelpCategory } from '../types';

export const FEATURE_CATEGORIES: HelpCategory[] = [
  {
    id: 'wallets',
    title: 'Wallets',
    description: 'How to track where your money lives.',
    sections: [
      {
        id: 'wallets-create',
        title: 'Create a wallet',
        icon: 'Wallet',
        tags: ['create', 'new', 'add', 'wallet'],
        content: `A wallet represents money you're tracking — like cash on hand, a bank account, or GCash.

To create one:
1. Go to Wallets from the sidebar
2. Tap "Add wallet" (or "Create your first wallet" if none exist)
3. The wizard walks through 5 steps: Name, Description, Starting Money, Goal (optional), and Review
4. Tap "Create wallet" on the review step

You can edit the wallet details later from its detail page.`,
      },
      {
        id: 'wallets-balance',
        title: 'How balances update',
        icon: 'Wallet',
        tags: ['balance', 'update', 'automatically'],
        content: `Wallet balances update automatically based on the records you add:

- Income records increase the balance
- Expense records decrease it
- Transfers move money between two wallets (one decrease, one increase)
- Adjustments can be positive or negative

The "starting balance" you set during creation is only the initial value. After that, balance = starting + sum of all record effects.`,
      },
      {
        id: 'wallets-goals',
        title: 'Savings goals',
        icon: 'TrendingUp',
        tags: ['goal', 'savings', 'target', 'progress'],
        content: `A wallet can have an optional savings goal — a target amount (and optional deadline) shown as a progress bar.

Set it during wallet creation or from the wallet detail page. The progress bar updates as the wallet balance grows toward the target.

Goals are visual only — FinX doesn't automatically reserve money or lock the wallet.`,
      },
    ],
  },
  {
    id: 'records',
    title: 'Records',
    description: 'How to log money movements.',
    sections: [
      {
        id: 'records-create',
        title: 'Record a transaction',
        icon: 'Receipt',
        tags: ['record', 'add', 'income', 'expense', 'transaction'],
        content: `To record money moving in or out:

1. Go to Records
2. Tap "New record"
3. Choose Standard (income/expense/adjustment) or Transfer
4. Fill in the amount, date, wallet, counterparty, and optional note
5. Attach a receipt image if you have one
6. Tap "Save record"

Each record appears in the Records list and in the linked wallet's audit log.`,
      },
      {
        id: 'records-transfers',
        title: 'Transfers between wallets',
        icon: 'ArrowRightLeft',
        tags: ['transfer', 'move', 'between', 'wallets'],
        content: `A transfer moves money from one wallet to another in a single action.

Use the Transfer mode when creating a record. Pick source and destination wallets, enter the amount — FinX creates two paired records (one "out" from the source, one "in" to the destination).

Transfers are linked: deleting one side deletes both, so your balances stay consistent.`,
      },
      {
        id: 'records-receipts',
        title: 'Receipt attachments',
        icon: 'FileText',
        tags: ['receipt', 'image', 'photo', 'attachment'],
        content: `You can attach an image or PDF to any record.

- Images are previewed inside the app
- PDFs open in a viewer
- Both can be downloaded from the record detail view

Receipts stay on your device — they're not uploaded anywhere. They count toward your local storage quota.`,
      },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Understanding your financial snapshot.',
    sections: [
      {
        id: 'dashboard-metrics',
        title: 'What each metric means',
        icon: 'LayoutDashboard',
        tags: ['dashboard', 'total', 'income', 'expense', 'rate', 'metrics'],
        content: `The Dashboard shows a snapshot of your money at a glance:

- **Total Money** — sum of all active wallet balances
- **Income** — total money in for the selected period
- **Expenses** — total money out for the selected period
- **Investments** — balance in wallets marked "investment"

The rate cards (Monthly/Daily/Yearly) show income and expense averages, calculated from the same data.`,
      },
      {
        id: 'dashboard-ranges',
        title: 'Time range selector',
        icon: 'Calendar',
        tags: ['range', 'period', 'month', 'year', 'filter'],
        content: `The selector at the top right of the Dashboard switches the period:

- This month (default)
- Last 3 months
- Last 6 months
- This year

Charts and rate calculations adapt to the selected range. The Total Money card always shows the current total — it's not affected by the range.`,
      },
      {
        id: 'dashboard-charts',
        title: 'Reading the charts',
        icon: 'TrendingUp',
        tags: ['chart', 'graph', 'trend', 'cashflow'],
        content: `**Net worth chart** shows your total balance over time (monthly snapshots), reconstructed from your current balance and past records.

**Cashflow chart** compares income (green) and expenses (red) per month. Rising expenses vs. flat income = tightening budget.

**Investment donut** appears only if you have at least one wallet with type "investment" and a positive balance.`,
      },
    ],
  },
  {
    id: 'data-tools',
    title: 'Data Tools',
    description: 'Backup, export, and restore your data.',
    sections: [
      {
        id: 'data-backup',
        title: 'Full backup (restore-anywhere)',
        icon: 'Shield',
        tags: ['backup', 'export', 'restore', 'json'],
        content: `A full backup is a single JSON file containing everything: wallets, records, receipts, settings, and the user profile.

Use "Download full backup" from the Data Tools page. Save it somewhere safe (cloud storage, email, external drive).

To restore, use "Import" on the same page — pick the file, choose Merge (combine with current data) or Replace (wipe and restore).`,
      },
      {
        id: 'data-export',
        title: 'Export for analysis',
        icon: 'FileSpreadsheet',
        tags: ['export', 'csv', 'excel', 'pdf', 'analysis'],
        content: `For spreadsheets or analysis, use the Export section. Choose CSV, JSON, XLSX (Excel), or PDF, then pick which fields and filters to include.

Exports are not backups — they can't be re-imported. Use them for external tools, tax purposes, or sharing with an accountant.`,
      },
      {
        id: 'data-currency',
        title: 'Changing currency',
        icon: 'Coins',
        tags: ['currency', 'convert', 'migrate'],
        content: `If you need to switch currencies (e.g., USD to PHP), use Settings → Data → Change currency.

You provide an exchange rate, and FinX previews the conversion (before → after) before applying it to all wallets, records, and goals.

This is a one-time conversion. Set a reasonable rate — there's no automatic undo.`,
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Assistant',
    description: 'Using AI to analyze your finances.',
    sections: [
      {
        id: 'ai-setup',
        title: 'Setting up AI',
        icon: 'Sparkles',
        tags: ['ai', 'setup', 'provider', 'api key', 'groq', 'openrouter', 'gemini'],
        content: `FinX doesn't include its own AI — you bring your own API key from a provider like Groq, Google Gemini, or OpenRouter. All three offer free tiers.

1. Sign up at your chosen provider (links in the settings form)
2. Copy your API key
3. Go to AI Assistant → Settings
4. Pick provider, paste API key, save

Your API key is encrypted with a key derived from your PIN and stored only on your device. It's never sent to any server except the AI provider.`,
      },
      {
        id: 'ai-commands',
        title: 'Slash commands',
        icon: 'Terminal',
        tags: ['command', 'slash', 'report', 'budget', 'rank'],
        content: `Type / in the chat input to see available commands:

- **/report** — brief financial summary
- **/reportshort** — 3-bullet executive summary
- **/reportlong** — full report with analysis
- **/rankincome** — top income sources
- **/rankexpense** — top expense categories
- **/budget** — budget suggestions from your spending
- **/trend** — cashflow analysis
- **/goals** — savings goals progress
- **/wallets** — wallet health summary
- **/help** — show this list in chat

Commands send a pre-built prompt to the AI plus a compact summary of your financial data (only if you enable "Allow AI to read my financial summary" in settings).`,
      },
      {
        id: 'ai-privacy',
        title: 'Privacy — what gets sent',
        icon: 'Shield',
        tags: ['privacy', 'consent', 'context', 'data'],
        content: `**Never sent to the AI:**
- Your PIN or password
- Receipt files or images
- Individual record IDs
- Anything from Supabase or other apps

**Sent only when you enable "context consent":**
- Wallet names and current balances
- Recent 60 days of income/expense aggregated by counterparty
- Up to 20 recent records (date, class, counterparty, amount)

Toggle context consent off in AI Settings if you want only chat-based answers without your data.

Chat history is opt-in: with "Save chat history" off, conversations clear on tab close. With it on, they're stored only on your device.`,
      },
    ],
  },
];