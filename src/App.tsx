import { useCallback, useEffect, useState } from 'react';
import { BottomDock } from './components/BottomDock';
import { SlideTopBar } from './components/SlideTopBar';
import { SlidesView } from './components/SlidesView';
import { TeamGuideView } from './components/TeamGuideView';
import { DEFAULT_TRAINER_NAMES, SLIDES } from './data/workshopData';
import { lofiAudio } from './utils/lofiAudio';
import { clampVolume, DEFAULT_LOFI_VOLUME } from './utils/lofiLogic';
import { clampSlideIndex } from './utils/workshopLogic';

const TRAINERS_STORAGE_KEY = 'brain-lies-trainer-names-v1';
const PREP_STORAGE_KEY = 'brain-lies-prep-checked-v1';
const MUSIC_VOLUME_STORAGE_KEY = 'brain-lies-lofi-volume-v1';

function loadSavedTrainers(): string[] {
  try {
    const raw = window.localStorage.getItem(TRAINERS_STORAGE_KEY);
    if (!raw) return DEFAULT_TRAINER_NAMES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === DEFAULT_TRAINER_NAMES.length) {
      return parsed.map((item, i) => {
        if (typeof item !== 'string') return DEFAULT_TRAINER_NAMES[i];
        if (i === 0 && item.trim() === 'المدرب 1') return DEFAULT_TRAINER_NAMES[0];
        return item;
      });
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_TRAINER_NAMES;
}

function loadSavedPrep(): string[] {
  try {
    const raw = window.localStorage.getItem(PREP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadSavedMusicVolume(): number {
  try {
    const raw = window.localStorage.getItem(MUSIC_VOLUME_STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        return clampVolume(parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LOFI_VOLUME;
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'slides' | 'guide'>('slides');
  const [textZoom, setTextZoom] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [trainerNames, setTrainerNames] = useState<string[]>(loadSavedTrainers);
  const [checkedPrepIds, setCheckedPrepIds] = useState<string[]>(loadSavedPrep);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState<number>(loadSavedMusicVolume);
  const [isMusicMuted, setIsMusicMuted] = useState(false);

  const goToSlide = useCallback((idx: number) => {
    setCurrentSlide(clampSlideIndex(idx, SLIDES.length));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => clampSlideIndex(prev + 1, SLIDES.length));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => clampSlideIndex(prev - 1, SLIDES.length));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRAINERS_STORAGE_KEY, JSON.stringify(trainerNames));
    } catch {
      // ignore storage errors
    }
  }, [trainerNames]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(checkedPrepIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedPrepIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MUSIC_VOLUME_STORAGE_KEY, String(musicVolume));
    } catch {
      // ignore storage errors
    }
  }, [musicVolume]);

  useEffect(() => {
    lofiAudio.setVolume(musicVolume, isMusicMuted);
  }, [musicVolume, isMusicMuted]);

  useEffect(() => {
    return () => {
      lofiAudio.dispose();
    };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (viewMode !== 'slides') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, handleNext, handlePrev]);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside sandboxed iframes
    }
  };

  const handleChangeTrainerName = (index: number, value: string) => {
    setTrainerNames((prev) => prev.map((name, i) => (i === index ? value : name)));
  };

  const handleTogglePrep = (id: string) => {
    setCheckedPrepIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      lofiAudio.pause();
      setIsMusicPlaying(false);
      return;
    }

    const nextVolume = musicVolume <= 0 ? DEFAULT_LOFI_VOLUME : musicVolume;
    if (musicVolume <= 0) {
      setMusicVolume(nextVolume);
    }
    if (isMusicMuted) {
      setIsMusicMuted(false);
    }
    lofiAudio.setVolume(nextVolume, false);
    void lofiAudio.start();
    setIsMusicPlaying(true);
  };

  const handleChangeMusicVolume = (nextVolume: number) => {
    const clamped = clampVolume(nextVolume);
    setMusicVolume(clamped);
    if (clamped > 0 && isMusicMuted) {
      setIsMusicMuted(false);
    }
  };

  const handleToggleMusicMute = () => {
    setIsMusicMuted((prev) => !prev);
  };

  if (viewMode === 'guide') {
    return (
      <TeamGuideView
        trainerNames={trainerNames}
        onChangeTrainerName={handleChangeTrainerName}
        onResetTrainers={() => setTrainerNames(DEFAULT_TRAINER_NAMES)}
        checkedPrepIds={checkedPrepIds}
        onTogglePrep={handleTogglePrep}
        onBackToSlides={() => setViewMode('slides')}
      />
    );
  }

  return (
    <div
      className="h-screen w-screen overflow-hidden flex flex-col justify-between zine-dots"
      style={{ fontSize: textZoom ? '112%' : '100%' }}
    >
      <SlideTopBar currentSlide={currentSlide} onSelectSlide={goToSlide} />

      <main
        className={
          currentSlide <= 1
            ? 'flex-1 min-h-0 overflow-hidden p-0 relative flex items-stretch justify-stretch'
            : 'flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-3 sm:py-4 flex flex-col'
        }
      >
        <SlidesView
          currentSlide={currentSlide}
          trainerNames={trainerNames}
          onNext={handleNext}
        />
      </main>

      <BottomDock
        currentSlide={currentSlide}
        totalSlides={SLIDES.length}
        textZoom={textZoom}
        isFullscreen={isFullscreen}
        isMusicPlaying={isMusicPlaying}
        musicVolume={musicVolume}
        isMusicMuted={isMusicMuted}
        onPrev={handlePrev}
        onNext={handleNext}
        onToggleZoom={() => setTextZoom((z) => !z)}
        onOpenTeamGuide={() => setViewMode('guide')}
        onToggleFullscreen={handleToggleFullscreen}
        onToggleMusic={handleToggleMusic}
        onChangeMusicVolume={handleChangeMusicVolume}
        onToggleMusicMute={handleToggleMusicMute}
      />
    </div>
  );
}
