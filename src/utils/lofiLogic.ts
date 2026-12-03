export const DEFAULT_LOFI_VOLUME = 0.35;
export const LOFI_BPM = 72;

export interface LofiChord {
  name: string;
  bassHz: number;
  notesHz: number[];
}

// Warm Neo-Soul / Lo-fi progression in C Major / A Minor (Fmaj9 -> Em7 -> Dm9 -> Cmaj9)
export const LOFI_CHORD_PROGRESSION: LofiChord[] = [
  {
    name: 'Fmaj9',
    bassHz: 87.31, // F2
    notesHz: [174.61, 220.0, 261.63, 329.63, 392.0], // F3, A3, C4, E4, G4
  },
  {
    name: 'Em7',
    bassHz: 82.41, // E2
    notesHz: [164.81, 196.0, 246.94, 293.66, 392.0], // E3, G3, B3, D4, G4
  },
  {
    name: 'Dm9',
    bassHz: 73.42, // D2
    notesHz: [146.83, 174.61, 220.0, 261.63, 329.63], // D3, F3, A3, C4, E4
  },
  {
    name: 'Cmaj9',
    bassHz: 65.41, // C2
    notesHz: [130.81, 196.0, 246.94, 293.66, 329.63], // C3, G3, B3, D4, E4
  },
];

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_LOFI_VOLUME;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return Math.round(value * 100) / 100;
}

// Perceptual quadratic curve so low slider positions remain subtle and musical for speech
export function volumeToGain(volume: number, muted: boolean): number {
  if (muted) return 0;
  const clamped = clampVolume(volume);
  return Math.round(clamped * clamped * 0.65 * 10000) / 10000;
}

export function formatVolumePercent(volume: number, muted: boolean): string {
  if (muted) return '0%';
  const pct = Math.round(clampVolume(volume) * 100);
  return `${pct}%`;
}
