# Changelog

## Index

- [v1.5.0.1](#v1501)
- [v1.5.0.0](#v1500)
- [v1.4.0.0](#v1400)
- [v1.3.0.0](#v1300)
- [v1.2.0.0](#v1200)
- [v1.1.0.0](#v1100)
- [v1.0.3.0](#v1030)
- [v1.0.2.0](#v1020)
- [v1.0.0.1](#v1001)
- [v1.0.0.0](#v1000)

## v1.11.0.0-rc

### Added

- **Gamification & Personality (The "Heart & Soul" Update)**:
  - **Profile Tab** (`/profile`) — New dedicated page for user info, streaks, and achievements. Moved out of Settings.
  - **Streaks** — Tracks consecutive days of recording at least one transaction. Features a fire icon that changes color (Gray → Gold → Orange → Red) based on streak length.
  - **Streak Relights** — If a day is missed, the streak doesn't immediately die. Users have 3 "relights" to revive it before it resets to zero.
  - **Achievements System** — 15 predefined milestones (bronze, silver, gold tiers) that unlock based on usage, data volume, and streaks.
  - **Global Achievement Popups** — Gold slide-in notifications with sound effects when an achievement is unlocked.
  - **The Dokkaebi Mascot** — A geometric, formal-wearing dokkaebi with a golden horn and red eyes, designed to act as the AI assistant's physical form.
  - **AI Naming** — Users can now name their AI assistant in Settings.
  - **Synthesized Sounds** — Web Audio API generated sound effects for achievement unlocks, streak lights, and UI clicks (no external files, works offline).
- **Performance & UX**:
  - **Infinite Scrolling** — Records and Wallets lists now render in chunks of 20 to prevent performance drops on large lists.
- **Settings & Accessibility**:
  - **UI Density** — Minimal / Standard / Detailed. Minimal hides helper text for power users.
  - **Font Size** — Small / Standard / Large for accessibility.
  - **Mobile FAB Relocation** — Floating feedback button is hidden on mobile to save space; moved into the Help tab.
  - **Collapsible Dashboard Controls** — Time range and rate granularity are hidden behind a toggle button.

### Changed

- Sidebar hierarchy reordered for financial workflow (Dashboard, Wallets, Records, Data Tools, AI, Help, Notices; Settings pinned to bottom).
- Mobile `backdrop-filter` disabled to fix 5fps scrolling (desktop retains full glassmorphism).
- Records filter panel collapsed by default behind a "Filter" button.

### Fixed

- **Performance:** Addressed heavy DOM rendering on large lists.
- **UI:** Fixed blank date inputs and the active-filter indicator dot on mobile.
- **Sync:** Streak and Achievement stores now properly sync with the DB on mount and re-render correctly.

## v1.10.0.0-rc

### Added

- **Release Candidate 1** — the polish phase before stable v2.0.0.0.
- **Boot splash screen** — pulsing FX logo shows while `initDB` runs, eliminating the white flash on first load.
- **Skeleton loaders on every page** — AuthGuard, Dashboard, Records, Wallets, and Help now show skeletons while data resolves.
- **Records filter toggle** — filter panel is collapsed by default, freeing vertical space. New "Filter" button in the header with a gold indicator dot when filters are active.
- **Collapsible dashboard controls** — time range and rate granularity are now inside a "Controls" panel to declutter the default view.
- **UI Density setting** — Minimal / Standard / Detailed. Minimal hides helper labels (useful for power users), Detailed shows extra hints.
- **Font size selector** — Small / Standard / Large. Applies immediately and persists across reloads (applied before first paint to avoid layout shift).
- **New sidebar hierarchy** — Dashboard, Wallets, Records, Data Tools, AI Assistant, Help, Notices; Settings pinned to the bottom below a divider.
- **Mobile performance fix** — `backdrop-filter` disabled on mobile (<=767px), replaced with solid semi-transparent background. Restores 60fps scrolling. Desktop retains full glassmorphism.
- **Feedback moved to Help on mobile** — the floating action button is now desktop-only. Mobile users access feedback via Help → Send feedback (Bug / Idea buttons).
- **Instant readability** — page subtitles now use icon-based counts (`4 [wallet icon]` instead of `4 active wallets`).

### Changed

- `ContextualNudge` is now full-width on all breakpoints.
- `RecordFilters` inputs have proper labels (fixes blank date inputs on mobile).
- `RateCards` no longer has redundant internal tabs — the mode is controlled from the dashboard Controls panel.
- `AppearanceSection` combines font size, density, and reduce-motion in one section.

### Design decisions

- **Blur removal is mobile-only.** Desktop keeps full glass. The visual difference on mobile is minimal — the shadow and border still convey the card.
- **Font size scaling uses `html { font-size: ... }`.** Tailwind's `rem`-based sizing scales proportionally. No per-component overrides needed.
- **FAB removal is mobile-only.** Desktop users still get the quick-access FAB. Mobile users go through Help (one extra tap, but gains screen real estate).
- **UI density and font size persist via localStorage**, not IndexedDB — they're UI preferences, not financial data, and localStorage reads are synchronous (no flash of unstyled content on boot).

### Known gaps

- Desktop and mobile use different feedback entry points (FAB vs Help) — could be unified in a future version by adding an icon button to the TopBar.
- UI density currently only affects `RecordFilters` labels. Expanding it to other components (buttons, hints) is future work.
- Rate granularity is set in Controls but the "Rates" card shows a small label instead of the interactive toggle. Functionality preserved, interaction pattern moved.

## v1.9.0.0-beta

### Added

- **Onboarding beginner/expert layer** (`src/features/tutorial/`):
  - New onboarding step (Step 5 of 6) — "How familiar are you with budgeting?" with two cards: beginner (guided tutorial) or expert (brief welcome + help pointers).
  - `TutorialProgress` store (IndexedDB v4 migration) tracking mode, completed steps, skipped state, expert dialog shown.
  - **Dashboard checklist** for beginners — 8 tasks (4 required, 4 optional) with progress bar, click to mark done, skip tutorial button.
  - **Contextual nudges** — small dismissable pills on Wallets, Records, Data Tools, and AI pages, shown once per session.
  - **Expert welcome dialog** — one-time shortcuts popup for expert users after first dashboard visit.
  - Settings → Profile: tutorial mode dropdown + restart tutorial button + progress indicator.
  - `useTutorial` hook — returns tasks with completion state, `shouldShow` flag, and all store actions.

### Changed

- `OnboardingWizard.tsx` — 6 steps (was 5), mode saved to tutorial_progress on finish.
- `StepFinish.tsx` — step counter updated to 6/6.
- `DashboardPage.tsx` — mounts `DashboardChecklist` and `ExpertWelcomeDialog` after the notice banner.
- `WalletList.tsx`, `RecordList.tsx`, `DataToolsPage.tsx`, `AIPage.tsx` — mount `ContextualNudge` (session-scoped).
- `ProfileSection.tsx` — tutorial preference controls added.

### Design decisions

- **Click-to-complete**: clicking a checklist task marks it done immediately (doesn't wait for wizard completion). Trade-off: users who click but don't finish still get credit. Acceptable for beta.
- **Session-scoped nudges**: use `sessionStorage` so dismissals last only for the current tab. No persistent tracking complexity.
- **Expert dialog shows once**: `expertDialogShown` boolean in tutorial_progress ensures it never reappears.
- **Restart tutorial**: clears progress but keeps mode. Dashboard checklist reappears with 0/8 progress.

### Known gaps

- Checklist "explore dashboard" marks complete on dashboard visit, which is where the checklist appears — so it's essentially auto-completed immediately. This is intentional (you're seeing the dashboard right now), but feels cheap. Future improvement: delay or remove that task.
- Optional tasks (backup, AI, settings, help) don't block tutorial completion.
- Nudges use sessionStorage, so they reset on every tab close. If this is too repetitive, switch to localStorage in a future version.

## v1.8.0.0-beta

### Added

- **Settings page** (`src/features/settings/`) — replaces the placeholder route.
  - Profile — editable display name, account creation date.
  - Security — Change PIN, Change Password, Lock now, Reset onboarding, Wipe all data. All use the app's custom `<Dialog>` (no native browser confirms).
  - Data — Local storage gauge (`navigator.storage.estimate` with row counts), last backup date, link to Data Tools, and **currency migration** with preview (`CurrencyMigrationDialog`).
  - Appearance — reduce-animations toggle (`useReduceMotion` hook + `data-reduce-motion` attribute) with OS override.
  - About — version display, check for updates (`reg.update()` + wait for SW state), GitHub links, credits.
- **Help page** (`src/features/help/`) — replaces the temporary testing page.
  - Search across all help content with tag-aware ranking.
  - 5 feature categories: Wallets, Records, Dashboard, Data Tools, AI Assistant, each with expandable sections.
  - Troubleshooting category with URL/Data/Auth/System error code tables.
  - FAQ accordion (10 common questions).
  - Keyboard shortcuts reference (Navigation, AI, General).
  - Privacy & Data section (green/blue/orange cards: stays on device, goes when you act, never sent).
  - "Still need help?" footer with feedback button pointer and GitHub link.
- `src/lib/hooks/useReduceMotion.ts` — manual override hook with `localStorage` persistence and `<html data-reduce-motion>` attribute.
- `src/features/settings/components/StorageGauge.tsx` — visual storage bar with per-store row counts.
- `src/features/settings/components/CurrencyMigrationDialog.tsx` — two-step modal (rate input → preview → apply) with atomic transaction.

### Changed

- `src/app/router/routes.tsx` — `/settings` and `/help` wired to real pages.
- `src/layout/Sidebar/Sidebar.tsx` — version label updated to `v1.8.0.0-beta`.
- `src/styles/animations.css` — added `data-reduce-motion` CSS override.
- Removed old temporary Help page test buttons (Lock now, Reset onboarding, Wipe all data) — moved to Settings → Security.

### Design decisions

- **Currency migration** is preview-first, atomic (transaction across `wallets`, `records`, `settings`), invalidates the currency cache, and requires a positive exchange rate. Cannot be undone without a backup.
- **Reduce animations** has three states: OS default, manual on, manual off. Reset button returns to OS default.
- **Storage gauge** counts all five stores: wallets, records, receipts, conversations, messages.
- **Check for updates** uses `ServiceWorkerRegistration.update()`; if no SW registered (dev mode), shows a warning.

### Known gaps

- FAQ and keyboard shortcuts are not included in Help search index (browsable only).
- Keyboard shortcuts are documented but not all are wired to actual handlers — nav shortcuts are future work.
- Storage gauge is display-only; no cleanup action yet (deferred to v1.8.1.0 if needed).

## v1.7.2.1-beta

### Fixed

- **Mobile AI chat layout** — when "Save chat history" was enabled, the conversation sidebar forced the chat area to shrink to a sliver on mobile, causing horizontal overflow and a 2-character-wide text input. Fix: hide the sidebar on mobile (`hidden md:flex`), add a hamburger button in the chat header, and a slide-in drawer for switching conversations. Reported by `userhidbyme`.

## v1.7.2.0-beta

### Added

- **Multi-conversation AI history** (`src/features/ai/`):
  - `lib/conversations.ts` — CRUD for conversations and messages, title derivation, clear-all.
  - **Opt-in persistence:** The "Save chat history" toggle in Settings now actually saves conversations to IndexedDB (v3 schema). Off by default (ephemeral, matches key security).
  - **Conversation sidebar:** When history is on, a left panel shows past chats. Click to switch, "New chat" to start fresh, auto-titles from the first message.
  - **Settings dialog:** Scrollable, uses the app's custom `<Dialog>` for "Clear all saved conversations" (no more native browser confirm).
- **IndexedDB schema v3:** Added `ai_conversations` store, linked `ai_messages` to conversations via `conversationId`, added `by-conversation` index. Migration wipes any existing ephemeral test messages (acceptable for beta).
- **New docs:** `docs/versioning.md` — defines the alpha/beta/rc/stable lifecycle suffixes.

### Changed

- `AIPage` passes `saveHistory` to `ChatView` and uses a `refreshKey` to force remount when history is cleared.
- Version format changed to include lifecycle suffixes (e.g., `-beta`). Historical tags remain as-is.
- Sidebar footer version label updated to `v1.7.2.0-beta`.

### Design decisions

- **No retroactive migration of old messages:** v2 `ai_messages` were ephemeral test data. Wiped cleanly rather than migrated.
- **Chat titles** are derived from the first user message (truncated at 40 chars), or `/help` → "Help". They can't be renamed yet (future).
- **Clear history** only deletes conversations and messages — AI settings (API key, toggles) are preserved.

## v1.7.1.0

### Added

- AI Assistant (`src/features/ai/`):
  - `lib/crypto.ts` — PBKDF2-derived AES-GCM encryption for API keys (100k iterations, SHA-256). Uses the user's PIN salt.
  - `lib/keyCache.ts` — in-memory only cache for the derived encryption key. Cleared on page refresh for max security.
  - `lib/providers.ts` — presets for Groq, Google Gemini, OpenRouter, and custom OpenAI-compatible endpoints.
  - `lib/client.ts` — streaming SSE client for OpenAI-compatible chat completions.
  - `lib/commands.ts` — slash command definitions, prompt builders, and context packer.
  - `lib/settings.ts` — IndexedDB persistence for AI settings (provider, model, encrypted key, consent).
  - `components/AISettingsForm.tsx` — setup/config UI. Validates and encrypts API keys before storing.
  - `components/ChatView.tsx` — streaming chat UI. Supports slash commands via dropdown menu. Ephemeral history (cleared on tab close).
  - `components/MessageBubble.tsx` — markdown-like bubble for user/assistant/error messages.
  - `components/CommandMenu.tsx` — autocomplete menu when typing `/`.
  - `components/ProviderSelector.tsx` — provider cards.
  - `AIPage.tsx` — orchestrates first-time setup vs chat view.
- IndexedDB schema bumped to v2 (`ai_settings`, `ai_messages`).
- Auth store now derives and caches the AI encryption key on successful PIN unlock.
- Slash commands: `/report`, `/reportshort`, `/reportlong`, `/rankincome`, `/rankexpense`, `/budget`, `/trend`, `/goals`, `/wallets`, `/help`.

### Changed

- `src/app/router/routes.tsx` — `/ai` now points to `AIPage`.

### Design decisions

- **In-memory only chat history:** Refreshing the page or closing the tab clears the chat log. This matches the in-memory encryption key policy. (Persistence will be added as an opt-in in v1.7.2.0).
- **Context Consent:** Users must explicitly toggle "Allow AI to read my financial summary" to enable commands like `/report`. Context is packed locally and sent only to the provider. No raw receipt files or IDs are sent.

## v1.7.0.0

### Added

- In-app Notice / Inbox (`src/features/notices/`):
  - `content.ts` — bundled notice list (newest first). Current notices: v1.6.0.0, v1.4.0.0, v1.3.0.0, v1.5.0.0 features + beta thank-you.
  - `types.ts` — `Notice`, `NoticeCategory`, `NoticeState`
  - `state/notices.store.ts` — Zustand store, read/dismiss state persisted to IndexedDB (`settings` store, id: `notices`)
  - `hooks/useNotices.ts` — returns visible list, unread list, unread count
  - `components/NoticesPage.tsx` — `/notices` list, category pills, read/unread state, "Mark all as read"
  - `components/NoticeDetailDialog.tsx` — modal with category banner, action link, dismiss button (if dismissable)
  - `components/DashboardNoticeBanner.tsx` — dashboard top banner showing the latest unread notice; dismissible for the session
- Sidebar "Notices" item with unread badge (gold pill when expanded, dot when collapsed)
- `/notices` route

### Changed

- `Sidebar.tsx` — added Notices nav item with `badgeKey`; `SidebarItem` accepts optional `badge` number
- `DashboardPage.tsx` — mounts `<DashboardNoticeBanner />` at the top
- Notice content is bundled with the app (not fetched from Supabase). To add a notice, edit `src/features/notices/content.ts` and deploy.

### Known gaps

- Notices are not pushable without a deploy (Supabase-backed notices deferred to later if needed)
- The beta thank-you notice is permanently unreadable-dismissible (`dismissable: false`); it stays in the list forever

## v1.6.0.0

### Added

- Supabase feedback sidecar (`src/lib/supabase.ts`, `src/features/feedback/`, `src/features/dev-mode/`):
  - `src/lib/supabase.ts` — client singleton scoped to `finx` schema, sessionStorage persistence (`finx_dev_session`), graceful null when env vars missing
  - `src/features/feedback/` — types, submit (with friendly error mapping), `FeedbackFab` (gold circular button + menu), `FeedbackForm` (modal with validation, counter, copy-to-clipboard fallback)
  - `src/features/dev-mode/` — `signInDev` / `signOutDev` / `getDevSession` / `isAdminSession` (calls `finx.is_admin()` RPC), `DevGuard`, `DevLogin`, `DevDashboard` (feedback inbox with type/handled filters, pagination, mark-handled toggle, `LocalStatsCard`, warning banner), `listFeedback`, `setHandled`
- `/dev-login` route (fullscreen, no sidebar, no FAB)
- `/dev` route (inside AppShell, guarded by `DevGuard`, no FAB)
- `.env.example` now includes `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` placeholders
- `@supabase/supabase-js` dependency

### Changed

- `src/layout/AppShell.tsx` — mounts `<FeedbackFab pathname={pathname} />` at shell level
- `src/App.tsx` — `/dev-login` added to `FULLSCREEN_ROUTES`
- `src/app/router/routes.tsx` — `/dev-login` and `/dev` wired to `DevLogin` and `DevGuard`+`DevDashboard`

### Architecture note

- **FinX now has a Supabase sidecar** for feedback only. All financial data remains device-local in IndexedDB. Only voluntary feedback submissions cross the network. See `docs/proposal-supabase-feedback.md` and `docs/ai-instructions.md §13` for the full model, constraints, and RLS design.

### Security

- `finx` schema isolated from Class Funds' `cf_*` namespace (shared Supabase project)
- `finx.is_admin()` is a `security definer` function with `execute` revoked from `anon` — required because `admin_users` RLS blocks direct `exists` subqueries
- Admin seeded once via SQL (`finx.admin_users`), not derived from email claim
- Session stored in `sessionStorage` (survives refresh, cleared on tab close)
- Password rotated after accidental chat exposure during setup

### Known gaps

- No in-app delete for feedback rows — admin uses SQL Editor (documented in dev dashboard)
- No rate limiting on feedback inserts — beta-scale acceptable, revisit if spam appears
- `handled` field only toggles; no "notes" field for triage
- D4 entry-point confirmed as floating action button (was ambiguous in initial proposal)

## v1.5.0.1

### Fixed

- `Cannot access 'h' before initialization` on first record creation — circular static import between `records.store`, `wallets.store`, and `auth.store`. Replaced with lazy `await import()` inside actions.
- `Cannot access 'walletId' before initialization` in `RecordForm` — `selectedWallet`/`currency` were declared before `walletId` state. Moved below the state declarations.
- Components `RecordDetail`, `RecordForm`, `RecordList` — removed unused `useWalletsStore` static imports; use `useWallets()` hook.

## v1.5.0.0

### Added

- Data Tools feature (`src/features/data-tools/`):
  - `lib/schema.ts` — `FinXBackup` shape (v1), `RECORD_FIELDS` catalog, `ExportOptions` types
  - `lib/export.ts` — `buildTabular`, `filterRecords`, `toCSV`, `toJSON`, `toXLSX`, `toPDF`, `downloadBlob`, `defaultFilename`
  - `lib/import.ts` — `parseBackupFile`, `validateBackup`, `writeBackup` (merge / replace modes), `exportFullBackup`, `updateBackupStamp`, base64 Blob serialization
  - `ExportPanel` — full-backup download card (separate from record export), 4-format record export, field picker (12 fields), wallet + date filters, include-archived toggle, live count, toast feedback
  - `ImportPanel` — JSON file picker, backup preview with counts, merge / replace mode picker, custom `<Dialog>` for replace confirmation
  - `FormatPicker`, `FieldPicker`, `BackupPreview`
  - `DataToolsPage` — Export / Import tabs
- `src/lib/hooks/useCurrency.ts` — cached settings-based currency reader with `invalidateCurrencyCache()`
- `Help` page: added **Wipe all data** action (destructive, custom Dialog); **Reset onboarding** clearly labeled "keep data"

### Changed

- Data Tools page mounted at `/data-tools` (was placeholder)
- Wizard `StepStartingMoney`, `StepGoal`, `StepReview` use active currency instead of hardcoded `'USD'`
- `RecordForm`, `RecordDetail`, `RecentActivity`, `DashboardPage` read currency from wallet / settings correctly
- `completePersonalization` invalidates currency cache after saving
- Native `confirm()` replaced with app `<Dialog>` in: import replace, reset onboarding, wipe data

### Fixed

- `StepGoal` / `StepReview` had `useCurrency()` at module scope → "Invalid hook call" runtime error; moved inside component body
- Full-backup export vs record export are now visually and textually distinct (record export is not importable)

### Known gaps

- Currency change is not retroactive — existing wallets keep their original currency (Settings migration arrives in v1.7.0.0)
- Bundle size warning (~1.5 MB main chunk, from xlsx + jspdf + html2canvas); lazy-loading `DataToolsPage` is a v2.0.0.0 polish item
- Import accepts only full-backup JSON, not record-array JSON (column-mapped CSV import is a later minor)

## v1.4.0.0

### Added

- Dashboard: stats layer, summary cards, rate cards (monthly/daily/yearly), net worth area chart, cashflow bar chart, investment donut, recent activity, time range selector

## v1.3.0.0

### Added

- Records: repo (CRUD + transfers + receipts), store, list with filters, create form (inline errors, sticky bar, toast, receipt upload), detail with inline edit + pair-aware delete + receipt viewer
- Wallet audit log wired to live records

### Fixed

- Wallets store hydration race on record pages after reload
- `Record` type collision with TS built-in
- Wizard Back preserved field edits

## v1.2.0.0

### Added

- Wallets: repo + store + 5-step progressive wizard, list, detail with goal bar, archive/delete
- Error code registry (11 codes), `ErrorPage`, Help reference tables

## v1.1.0.0

### Added

- Auth types, PBKDF2 user repo, Zustand auth store, AuthProvider, AuthGuard
- 5-step onboarding wizard, LockScreen + PinPad, Sidebar "Lock now"

## v1.0.3.0

### Added

- Domain types, IndexedDB schema, idb wrapper, PBKDF2 crypto, format helpers, common hooks
- Provider stack, bootstrap

## v1.0.2.0

### Added

- 15 design system primitives, barrel export

## v1.0.0.1

### Fixed

- Restored `package.json`, rewrote 26 truncated files, completed `.gitignore`

## v1.0.0.0

### Added

- Vite + React + TS + Tailwind scaffold, PWA, routing, AppShell, Sidebar, TopBar, design tokens
