import { AudioTrack } from '../types';
import { getAudioBlob } from './audioStorage';

let activeAudioEl: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let synthTimer: number | null = null;
let synthCtx: AudioContext | null = null;
let currentTrackId: string | null = null;

function ensureCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!synthCtx) synthCtx = new AudioCtx();
  if (synthCtx.state === 'suspended') {
    synthCtx.resume().catch(() => {});
  }
  return synthCtx;
}

function playSynthStep(notes: number[], idx: number, volume: number, type: OscillatorType) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const freq = notes[idx % notes.length];
  if (!freq) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  const peak = Math.max(0.005, Math.min(0.08, volume * 0.08));
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(peak, ctx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.42);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.45);
}

export function stopBackgroundMusic(): void {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (synthTimer !== null) {
    window.clearInterval(synthTimer);
    synthTimer = null;
  }
  currentTrackId = null;
}

export function playBackgroundTrack(track: AudioTrack): void {
  if (currentTrackId === track.id) {
    if (activeAudioEl && activeAudioEl.paused) {
      activeAudioEl.volume = Math.max(0, Math.min(1, track.volume));
      activeAudioEl.loop = track.loop;
      activeAudioEl.play().catch(() => {
        // Autoplay may wait for next user click.
      });
    }
    return;
  }
  stopBackgroundMusic();
  currentTrackId = track.id;

  if (track.sourceType === 'synth') {
    const isPlayful = track.src === 'playful-marimba';
    const notes = isPlayful
      ? [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46]
      : [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
    let step = 0;
    const tempoMs = isPlayful ? 340 : 520;
    const oscType: OscillatorType = isPlayful ? 'triangle' : 'sine';
    playSynthStep(notes, step++, track.volume, oscType);
    synthTimer = window.setInterval(() => {
      if (!track.loop && step >= notes.length) {
        stopBackgroundMusic();
        return;
      }
      playSynthStep(notes, step++, track.volume, oscType);
    }, tempoMs);
    return;
  }

  // Device upload stored in IndexedDB (`idb:<key>`)
  if (track.sourceType === 'upload' && track.src.startsWith('idb:')) {
    const dbKey = track.src.slice(4);
    const requestedId = track.id;
    getAudioBlob(dbKey)
      .then((blob) => {
        if (!blob || currentTrackId !== requestedId) return;
        const objectUrl = URL.createObjectURL(blob);
        activeObjectUrl = objectUrl;
        const audio = new Audio(objectUrl);
        audio.preload = 'auto';
        audio.volume = Math.max(0, Math.min(1, track.volume));
        audio.loop = track.loop;
        activeAudioEl = audio;
        audio.play().catch(() => {
          // Autoplay may wait for next user click.
        });
      })
      .catch(() => {
        if (currentTrackId === requestedId) currentTrackId = null;
      });
    return;
  }

  try {
    const audio = new Audio(track.src);
    audio.preload = 'auto';
    audio.volume = Math.max(0, Math.min(1, track.volume));
    audio.loop = track.loop;
    activeAudioEl = audio;
    audio.play().catch(() => {
      // Browser autoplay may require a user click; fails quietly.
    });
  } catch {
    currentTrackId = null;
  }
}

export function getActiveTrackId(): string | null {
  return currentTrackId;
}
