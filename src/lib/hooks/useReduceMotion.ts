import { useEffect, useState } from 'react';

const STORAGE_KEY = 'finx_reduce_motion';

export function useReduceMotion() {
  const [osReduced, setOsReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [manualOverride, setManualOverride] = useState<boolean | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'true') return true;
      if (stored === 'false') return false;
      return null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setOsReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Apply to <html> so CSS can react
  useEffect(() => {
    const effective = manualOverride ?? osReduced;
    const root = document.documentElement;
    if (effective) {
      root.setAttribute('data-reduce-motion', 'true');
    } else {
      root.removeAttribute('data-reduce-motion');
    }
  }, [manualOverride, osReduced]);

  const setOverride = (value: boolean | null) => {
    setManualOverride(value);
    try {
      if (value === null) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      /* ignore */
    }
  };

  return {
    effective: manualOverride ?? osReduced,
    osReduced,
    manualOverride,
    setOverride,
  };
}