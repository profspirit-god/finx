/**
 * The current app version, injected from package.json at build time via
 * Vite's `define` in vite.config.ts.
 *
 * Single source of truth: package.json.
 * Use this everywhere instead of hardcoding version strings.
 */
export const APP_VERSION: string = __APP_VERSION__;