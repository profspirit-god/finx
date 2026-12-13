let audioCtx: AudioContext | null = null;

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
  // Bright ascending arpeggio — like a small fanfare
  playTones([
    { freq: 660, duration: 0.15, delay: 0, gain: 0.05 },
    { freq: 880, duration: 0.15, delay: 0.08, gain: 0.05 },
    { freq: 1100, duration: 0.3, delay: 0.16, gain: 0.06 },
  ]);
}

export function playStreakLitSound(): void {
  // Warm two-tone chime — satisfying "day is done"
  playTones([
    { freq: 523, duration: 0.2, delay: 0, gain: 0.05 },
    { freq: 784, duration: 0.3, delay: 0.1, gain: 0.05 },
  ]);
}

export function playRecordSavedSound(): void {
  // Single soft click — subtle acknowledgement
  playTones([{ freq: 440, duration: 0.08, gain: 0.04 }]);
}