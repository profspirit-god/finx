import { useEffect, useState } from 'react';

export type FontSize = 'small' | 'standard' | 'large';

const STORAGE_KEY = 'finx_font_size';
const ROOT_PX: Record<FontSize, number> = {
  small: 14,
  standard: 16,
  large: 18,
};

export function getFontSize(): FontSize {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'small' || v === 'large' || v === 'standard') return v;
  } catch { /* ignore */ }
  return 'standard';
}

export function setFontSize(size: FontSize) {
  try {
    localStorage.setItem(STORAGE_KEY, size);
    applyFontSize(size);
    window.dispatchEvent(new CustomEvent('finx-font-size-change', { detail: size }));
  } catch { /* ignore */ }
}

function applyFontSize(size: FontSize) {
  document.documentElement.style.fontSize = `${ROOT_PX[size]}px`;
}

export function useFontSize(): FontSize {
  const [size, setLocal] = useState<FontSize>(getFontSize);

  useEffect(() => {
    applyFontSize(size);
    const handler = (e: Event) => {
      setLocal((e as CustomEvent).detail);
    };
    window.addEventListener('finx-font-size-change', handler);
    return () => window.removeEventListener('finx-font-size-change', handler);
  }, [size]);

  return size;
}

/** Apply the saved font size to the document root on app boot. */
export function applySavedFontSize() {
  applyFontSize(getFontSize());
}