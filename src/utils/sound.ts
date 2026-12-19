type SoundCue =
  | 'click'
  | 'login'
  | 'qrSuccess'
  | 'correct'
  | 'wrong'
  | 'win'
  | 'levelUp'
  | 'flip'
  | 'match';

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.055
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSound(cue: SoundCue, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  switch (cue) {
    case 'click':
      playTone(ctx, 520, 0, 0.08, 'triangle', 0.035);
      break;
    case 'flip':
      playTone(ctx, 410, 0, 0.07, 'sine', 0.03);
      break;
    case 'login':
      playTone(ctx, 523.25, 0, 0.14, 'sine', 0.05);
      playTone(ctx, 659.25, 0.09, 0.18, 'sine', 0.05);
      break;
    case 'qrSuccess':
      playTone(ctx, 587.33, 0, 0.12, 'triangle', 0.05);
      playTone(ctx, 880, 0.09, 0.22, 'sine', 0.055);
      break;
    case 'correct':
    case 'match':
      playTone(ctx, 659.25, 0, 0.13, 'sine', 0.05);
      playTone(ctx, 783.99, 0.08, 0.18, 'sine', 0.045);
      break;
    case 'wrong':
      playTone(ctx, 260, 0, 0.15, 'triangle', 0.045);
      playTone(ctx, 210, 0.1, 0.18, 'triangle', 0.04);
      break;
    case 'win':
      playTone(ctx, 523.25, 0, 0.14, 'sine', 0.05);
      playTone(ctx, 659.25, 0.1, 0.14, 'sine', 0.05);
      playTone(ctx, 783.99, 0.2, 0.16, 'sine', 0.05);
      playTone(ctx, 1046.5, 0.32, 0.32, 'sine', 0.06);
      break;
    case 'levelUp':
      playTone(ctx, 523.25, 0, 0.12, 'triangle', 0.055);
      playTone(ctx, 659.25, 0.09, 0.12, 'triangle', 0.055);
      playTone(ctx, 783.99, 0.18, 0.12, 'triangle', 0.055);
      playTone(ctx, 1046.5, 0.27, 0.18, 'sine', 0.06);
      playTone(ctx, 1318.5, 0.4, 0.36, 'sine', 0.055);
      break;
  }
}
