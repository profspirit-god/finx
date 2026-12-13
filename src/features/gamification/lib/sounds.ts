let audioCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  try {
    const v = localStorage.getItem('finx_sound_enabled');
    return v !== 'false'; // Default: enabled
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem('finx_sound_enabled', String(enabled));
    window.dispatchEvent(new CustomEvent('finx-sound-change', { detail: enabled }));
  } catch {
    /* ignore */
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

type Tone = { freq: number; duration: number; delay?: number; gain?: number };

function playTones(tones: Tone[]): void {
  if (!isSoundEnabled()) return; // Respect preference

  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();

  const now = ctx.currentTime;
  for (const t of tones) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = t.freq;
    const g = t.gain ?? 0.06;
    gain.gain.setValueAtTime(0, now + (t.delay ?? 0));
    gain.gain.linearRampToValueAtTime(g, now + (t.delay ?? 0) + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (t.delay ?? 0) + t.duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + (t.delay ?? 0));
    osc.stop(now + (t.delay ?? 0) + t.duration);
  }
}

export function playAchievementSound(): void {
  playTones([
    { freq: 660, duration: 0.15, delay: 0, gain: 0.05 },
    { freq: 880, duration: 0.15, delay: 0.08, gain: 0.05 },
    { freq: 1100, duration: 0.3, delay: 0.16, gain: 0.06 },
  ]);
}

export function playStreakLitSound(): void {
  playTones([
    { freq: 523, duration: 0.2, delay: 0, gain: 0.05 },
    { freq: 784, duration: 0.3, delay: 0.1, gain: 0.05 },
  ]);
}

export function playRecordSavedSound(): void {
  playTones([{ freq: 440, duration: 0.08, gain: 0.04 }]);
}