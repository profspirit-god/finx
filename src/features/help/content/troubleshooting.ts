import type { HelpCategory } from '../types';

export const TROUBLESHOOTING_CATEGORY: HelpCategory = {
  id: 'troubleshooting',
  title: 'Troubleshooting',
  description: 'What to do when something goes wrong.',
  sections: [
    {
      id: 'errors-url',
      title: 'URL errors (URL1–URL3)',
      icon: 'AlertTriangle',
      tags: ['error', 'url', 'not found', 'URL1', 'URL2', 'URL3', 'page'],
      content: `**URL1 — Wallet not found**
The wallet ID in the URL doesn't exist or was deleted. Go back to Wallets and pick a valid one.

**URL2 — Record not found**
The record ID in the URL doesn't exist or was deleted. Go back to Records and pick a valid one.

**URL3 — Page not found**
The route you tried doesn't exist in FinX. Use the sidebar to navigate to a valid page.`,
    },
    {
      id: 'errors-data',
      title: 'Data errors (DATA1–DATA3)',
      icon: 'AlertTriangle',
      tags: ['error', 'data', 'database', 'DATA1', 'DATA2', 'DATA3', 'storage'],
      content: `**DATA1 — Wallet load failed**
Your browser's IndexedDB couldn't be read for wallet data. Try again. If it keeps failing, export via Data Tools and reimport.

**DATA2 — Record load failed**
Same cause as DATA1 but for records. Try again, then check Data Tools.

**DATA3 — Local storage corrupted**
FinX cannot open its local database. Go to Settings → Security → Wipe all data, then reimport a backup from Data Tools.

**Important:** if you have a full backup saved elsewhere, restore it immediately after wiping.`,
    },
    {
      id: 'errors-auth',
      title: 'Auth errors (AUTH1–AUTH2)',
      icon: 'AlertTriangle',
      tags: ['error', 'auth', 'pin', 'password', 'AUTH1', 'AUTH2', 'login'],
      content: `**AUTH1 — Session expired**
Your session was cleared (tab was closed or timed out). Unlock with your PIN to continue.

**AUTH2 — Incorrect PIN**
The PIN you entered doesn't match. Try again. After several failures, use your password via Settings → Security → Change PIN if you remember it.

If you've forgotten both the PIN and the password, the only recovery is wiping local data (data is unrecoverable in that case — this is why backups matter).`,
    },
    {
      id: 'errors-system',
      title: 'System errors (SYS1–SYS3)',
      icon: 'AlertTriangle',
      tags: ['error', 'system', 'SYS1', 'SYS2', 'SYS3', 'offline', 'storage full'],
      content: `**SYS1 — Unexpected error**
Something went wrong inside FinX. Reload the page. If it persists, check the browser console for details and report via the feedback button.

**SYS2 — Offline**
This action requires a connection (AI requests, feedback submission, update check). Reconnect and try again. Everything else in FinX works offline.

**SYS3 — Storage full**
Your browser's local storage quota is full. Go to Settings → Data to see how much you're using. Export old data and delete records or receipts you don't need, or export a full backup and wipe.`,
    },
    {
      id: 'errors-feedback-offline',
      title: 'Feedback or AI not working',
      icon: 'MessageSquare',
      tags: ['feedback', 'ai', 'offline', 'supabase', 'paused', 'network'],
      content: `**Feedback button does nothing or shows an error**
- Check your internet connection
- The Supabase project may be paused (free tier pauses after ~1 week of inactivity). The developer must visit the Supabase dashboard to unpause it.
- If it keeps failing, copy your message with the "Copy" button and send it to the developer directly.

**AI Assistant returns errors**
- **401 Unauthorized:** Your API key is invalid or expired. Get a new one from your provider and update in AI Settings.
- **429 Too Many Requests:** You've hit the provider's rate limit. Wait a few minutes or switch providers.
- **Streaming fails silently:** Check the browser console. The provider's server may be down — try again later.
- **"AI locked" message:** Your session ended. Lock and unlock the app with your PIN to re-derive the encryption key.`,
    },
  ],
};