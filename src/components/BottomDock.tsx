import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Menu,
  Minimize2,
  Music,
  Pause,
  Users,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatVolumePercent } from '../utils/lofiLogic';

interface BottomDockProps {
  currentSlide: number;
  totalSlides: number;
  textZoom: boolean;
  isFullscreen: boolean;
  isMusicPlaying: boolean;
  musicVolume: number;
  isMusicMuted: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleZoom: () => void;
  onOpenTeamGuide: () => void;
  onToggleFullscreen: () => void;
  onToggleMusic: () => void;
  onChangeMusicVolume: (volume: number) => void;
  onToggleMusicMute: () => void;
}

export function BottomDock({
  currentSlide,
  totalSlides,
  textZoom,
  isFullscreen,
  isMusicPlaying,
  musicVolume,
  isMusicMuted,
  onPrev,
  onNext,
  onToggleZoom,
  onOpenTeamGuide,
  onToggleFullscreen,
  onToggleMusic,
  onChangeMusicVolume,
  onToggleMusicMute,
}: BottomDockProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const effectivePercent = isMusicMuted ? 0 : Math.round(musicVolume * 100);
  const VolumeIcon =
    isMusicMuted || musicVolume === 0 ? VolumeX : musicVolume < 0.5 ? Volume1 : Volume2;

  return (
    <nav
      aria-label="التنقل بين الشرائح"
      className="no-print relative flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 sm:py-3 shrink-0"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={currentSlide === 0}
        aria-label="الشريحة السابقة"
        className="zine-btn bg-white text-[#1A1A1F] px-3 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base font-extrabold inline-flex items-center gap-1.5 sm:gap-2 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
      >
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
        السابق
      </button>

      <div ref={menuContainerRef} className="flex items-center gap-2 justify-center min-w-0">
        <span className="bg-white border-2 border-[#1A1A1F] rounded-lg px-3 sm:px-3.5 py-1.5 sm:py-2 font-mono-num text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0">
          {currentSlide + 1}/{totalSlides}
        </span>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="قائمة أدوات الورشة"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          className={`zine-btn px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
            menuOpen ? 'bg-[#FFE14D] text-[#1A1A1F]' : 'bg-white text-[#1A1A1F]'
          }`}
        >
          {menuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />
          )}
          <span>القائمة</span>
          {isMusicPlaying && !menuOpen && (
            <span
              className="w-2 h-2 rounded-full bg-[#16A34A] border border-[#1A1A1F]"
              aria-hidden="true"
            />
          )}
        </button>

        {menuOpen && (
          <div
            role="dialog"
            aria-label="قائمة أدوات الورشة"
            className="zine-card-white absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-[calc(100vw-1.5rem)] max-w-[320px] sm:w-80 p-3.5 z-50 space-y-2.5"
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenTeamGuide();
              }}
              className="zine-btn w-full bg-[#EDE9FE] text-[#1A1A1F] px-3.5 py-2.5 text-sm font-extrabold flex items-center justify-between cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />
                الفريق والسكريبت
              </span>
              <ArrowLeft className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onToggleZoom}
                aria-label="تكبير النص"
                aria-pressed={textZoom}
                className={`zine-btn px-3 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  textZoom ? 'bg-[#FFE14D] text-[#1A1A1F]' : 'bg-white text-[#1A1A1F]'
                }`}
              >
                <span className="font-mono-num">A+</span>
                <span>تكبير النص</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void onToggleFullscreen();
                }}
                aria-label="ملء الشاشة"
                className="zine-btn bg-white text-[#1A1A1F] px-3 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{isFullscreen ? 'إنهاء العرض' : 'ملء الشاشة'}</span>
              </button>
            </div>

            <div className="bg-[#FAF8F5] border-2 border-[#1A1A1F] rounded-xl p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-label={
                    isMusicPlaying ? 'إيقاف موسيقى الخلفية الهادئة' : 'تشغيل موسيقى خلفية هادئة'
                  }
                  aria-pressed={isMusicPlaying}
                  className={`zine-btn px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                    isMusicPlaying ? 'bg-[#BEF264] text-[#1A1A1F]' : 'bg-white text-[#1A1A1F]'
                  }`}
                >
                  {isMusicPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Music className="w-3.5 h-3.5 text-[#6D28D9]" aria-hidden="true" />
                  )}
                  <span>{isMusicPlaying ? 'إيقاف الموسيقى' : 'موسيقى هادئة'}</span>
                </button>

                <span className="font-mono-num text-xs font-extrabold text-[#6D28D9]">
                  {formatVolumePercent(musicVolume, isMusicMuted)}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleMusicMute}
                  aria-label={isMusicMuted ? 'إلغاء كتم صوت الموسيقى' : 'كتم صوت الموسيقى'}
                  aria-pressed={isMusicMuted}
                  className="zine-btn bg-white text-[#1A1A1F] p-1.5 cursor-pointer shrink-0"
                >
                  <VolumeIcon className="w-4 h-4" aria-hidden="true" />
                </button>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={effectivePercent}
                  onChange={(e) => onChangeMusicVolume(Number(e.target.value) / 100)}
                  aria-label="مستوى صوت موسيقى الخلفية"
                  className="w-full accent-[#6D28D9] cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        aria-label="الشريحة التالية"
        className="zine-btn bg-[#FFE14D] text-[#1A1A1F] px-3 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-extrabold inline-flex items-center gap-1.5 sm:gap-2 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
      >
        التالي
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
