export interface StroopCardItem {
  id: string;
  word: string;
  inkColor: string;
  inkLabel: string;
}

export function formatTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return index;
}

export function shouldAutoHideMemoryBoard(timeLeft: number, isRunning: boolean): boolean {
  return isRunning && timeLeft <= 0;
}

export function formatScriptWithTrainerNames(text: string, trainerNames: string[]): string {
  return text.replace(/\[المدرب (\d)\]/g, (_, numStr: string) => {
    const idx = Number(numStr) - 1;
    const name = trainerNames[idx]?.trim();
    return name && name.length > 0 ? name : `المدرب ${numStr}`;
  });
}

const STROOP_PALETTE: Array<{ color: string; label: string; word: string }> = [
  { word: 'أحمر', color: '#E11D48', label: 'أحمر' },
  { word: 'أخضر', color: '#15803D', label: 'أخضر' },
  { word: 'أزرق', color: '#1D4ED8', label: 'أزرق' },
  { word: 'أصفر', color: '#CA8A04', label: 'أصفر' },
  { word: 'برتقالي', color: '#EA580C', label: 'برتقالي' },
  { word: 'بنفسجي', color: '#6D28D9', label: 'بنفسجي' },
];

export function generateMismatchedStroopDeck(
  randomFn: () => number = Math.random
): StroopCardItem[] {
  const words = [...STROOP_PALETTE];
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  const colors = [...STROOP_PALETTE];
  for (let attempt = 0; attempt < 20; attempt++) {
    for (let i = colors.length - 1; i > 0; i--) {
      const j = Math.floor(randomFn() * (i + 1));
      [colors[i], colors[j]] = [colors[j], colors[i]];
    }
    const allMismatch = words.every((w, idx) => w.word !== colors[idx].label);
    if (allMismatch) break;
  }
  return words.map((w, idx) => {
    let colorObj = colors[idx];
    if (colorObj.label === w.word) {
      colorObj = colors[(idx + 1) % colors.length];
    }
    return {
      id: `stroop-${idx}-${w.word}`,
      word: w.word,
      inkColor: colorObj.color,
      inkLabel: colorObj.label,
    };
  });
}

export function getStationIndexForSlide(slideIndex: number): number {
  if (slideIndex <= 4) return 0; // المدرب 1 (ملك): فيديو البداية + الصورة الثابتة + الغلاف + الوجه المزدوج + البطة والأرنب (Slides 1-5)
  if (slideIndex <= 6) return 1; // المدرب 2: إزاي المخ بيشتغل + 3 ولا 4 (Slides 6-7)
  if (slideIndex <= 9) return 2; // المدرب 3: سلم شرودر + ستروب + الذاكرة الكاذبة (Slides 8-10)
  if (slideIndex <= 11) return 3; // المدرب 4: التحيزات + المشاعر والواقع مقابل التفسير (Slides 11-12)
  if (slideIndex <= 13) return 4; // المدرب 5: تحدي خدع المخ + خطة الإنقاذ والتفكير النقدي (Slides 13-14)
  return 5; // المدرب 6: السؤال الكبير والختام + الفيديو الختامي (Slides 15-16)
}
