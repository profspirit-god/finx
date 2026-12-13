# FinX — Roadmap

## Index

- [v2.0.0.0 — Stable Release](#v2000)

## v2.0.0.0 — Stable Release

Final stable release. Focus areas:

### Performance & Polish

- Lazy-load heavy routes (Data Tools, Dev Mode, AI) to reduce main bundle size below 500 KB.
- Clean up AI Assistant system prompt to prevent "thinking" text from leaking into final reports.
- Real PWA icon set — generate 192/512/maskable PNGs from the golden FX logo.
- Live cross-tab sync via `BroadcastChannel` (wallets, records, settings).
- Keyboard shortcuts — wire up nav shortcuts documented in Help (Ctrl+Shift+L, D, W, R).

### Accessibility

- Full a11y audit: focus order, ARIA labels, color contrast on gold accents.
- Screen reader test on Onboarding, Wallets, Records, and the new Profile tab.

### Docs & Release

- Docs freeze — all markdown files reviewed and consistent.
- `docs/proposal-supabase-feedback.md` archived as `archive/` (historical).
- README updated for public release.
- Tag `v2.0.0.0` (stable, no suffix).
