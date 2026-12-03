import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  CircleCheck,
  CircleHelp,
  CirclePause,
  Compass,
  Eye,
  Gauge,
  HeartPulse,
  Layers,
  MessageSquareWarning,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Shuffle,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import heroBrainImg from '../assets/images/zine_brain_trick_cover_1794772696500.jpg';
import { RESCUE_TOOLS } from '../data/workshopData';
import {
  BrainTricksSlide,
  ClosingCatVideoSlide,
  PerceptionDuckRabbitSlide,
  StroopSlide,
} from './InteractiveSlides';

interface SlidesViewProps {
  currentSlide: number;
  trainerNames: string[];
  onNext: () => void;
}

export function SlidesView({ currentSlide, trainerNames, onNext }: SlidesViewProps) {
  const [showStaticProof, setShowStaticProof] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [introMuted, setIntroMuted] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const introVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleIntroPlayback = () => {
    const video = introVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.volume = 1;
      video.muted = false;
      setIntroMuted(false);
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  useEffect(() => {
    const video = introVideoRef.current;
    if (currentSlide !== 0 || !video) return;

    video.pause();
    video.currentTime = 0;
    video.volume = 1;
    video.muted = false;
    setIntroMuted(false);
    setIntroPlaying(false);
  }, [currentSlide]);

  useEffect(() => {
    if (currentSlide !== 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.key !== ' ') return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      e.preventDefault();
      e.stopPropagation();
      toggleIntroPlayback();
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.key !== ' ') return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      e.preventDefault();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [currentSlide]);

  const handleToggleIntroSound = () => {
    const video = introVideoRef.current;
    if (!video) return;
    const nextMuted = !introMuted;
    video.volume = 1;
    video.muted = nextMuted;
    setIntroMuted(nextMuted);
  };

  switch (currentSlide) {
    /* Slide 1: Opening Intro Video -> Starts on Spacebar, auto-turns to Slide 2 onEnded */
    case 0:
      return (
        <div className="w-full h-full relative overflow-hidden bg-[#13161F] flex items-center justify-center">
          <video
            ref={introVideoRef}
            data-testid="intro-video-slide"
            src="/assets/aistudio/video_320738c4.mp4"
            muted={introMuted}
            playsInline
            preload="auto"
            onPlay={() => setIntroPlaying(true)}
            onPause={() => setIntroPlaying(false)}
            onEnded={() => {
              setIntroPlaying(false);
              onNext();
            }}
            onClick={toggleIntroPlayback}
            aria-label="فيديو افتتاح الورشة: عقلك ممكن يكدب عليك"
            className="w-full h-full object-contain block cursor-pointer"
          />
          {!introPlaying && (
            <button
              type="button"
              onClick={toggleIntroPlayback}
              aria-label="تشغيل فيديو البداية بمسطرة المسافات"
              className="absolute inset-0 m-auto w-fit h-fit zine-btn bg-[#FFE14D] text-[#1A1A1F] px-6 py-3.5 text-base sm:text-lg font-extrabold inline-flex items-center gap-3 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
              <span>اضغط Space للتشغيل</span>
            </button>
          )}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleIntroSound}
              aria-label={introMuted ? 'تشغيل صوت فيديو البداية' : 'كتم صوت فيديو البداية'}
              className="zine-btn bg-[#FFE14D] text-[#1A1A1F] px-3 py-1.5 text-xs font-extrabold cursor-pointer"
            >
              {introMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!introVideoRef.current) return;
                introVideoRef.current.currentTime = 0;
                introVideoRef.current.volume = 1;
                introVideoRef.current.muted = false;
                setIntroMuted(false);
                introVideoRef.current.play().catch(() => {});
              }}
              aria-label="إعادة تشغيل فيديو البداية"
              className="zine-btn bg-white/90 text-[#1A1A1F] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              إعادة
            </button>
          </div>
        </div>
      );

    /* Slide 2: Full-Stage Static Optical Illusion Slide (Trainer 1 - Malak) */
    case 1:
      return (
        <div className="w-full h-full relative overflow-hidden bg-[#13161F]">
          <button
            type="button"
            data-testid="cold-open-illusion-card"
            onClick={() => setShowStaticProof((prev) => !prev)}
            aria-pressed={showStaticProof}
            aria-label="اضغط على الصورة لإظهار أو إخفاء الخطوط الشفافة التي تثبت أنها ثابتة"
            className="w-full h-full relative block cursor-pointer p-0 border-0 bg-[#13161F] focus:outline-none"
          >
            <img
              src="/assets/aistudio/.temp-22-56-1-WhatsApp_Image_2026-11-13_at_10.45.48_PM_upscayl_1x_ultrasharp-4x_upscayl_4x_ultrasharp-4x_31090900.png"
              alt="خدعة بصرية ثابتة تمامًا تبدو وكأنها تتحرك"
              className="w-full h-full object-cover object-center select-none block"
            />

            {showStaticProof && (
              <svg
                data-testid="cold-open-proof-lines"
                viewBox="0 0 1200 800"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <rect
                  x="16"
                  y="16"
                  width="1168"
                  height="768"
                  fill="rgba(19, 22, 31, 0.14)"
                  stroke="rgba(34, 211, 238, 0.9)"
                  strokeWidth="5"
                />
                <line
                  x1="600"
                  y1="0"
                  x2="600"
                  y2="800"
                  stroke="rgba(34, 211, 238, 0.9)"
                  strokeWidth="5"
                  strokeDasharray="16 12"
                />
                <line
                  x1="0"
                  y1="400"
                  x2="1200"
                  y2="400"
                  stroke="rgba(34, 211, 238, 0.9)"
                  strokeWidth="5"
                  strokeDasharray="16 12"
                />
                <line
                  x1="300"
                  y1="0"
                  x2="300"
                  y2="800"
                  stroke="rgba(255, 255, 255, 0.72)"
                  strokeWidth="3"
                  strokeDasharray="12 12"
                />
                <line
                  x1="900"
                  y1="0"
                  x2="900"
                  y2="800"
                  stroke="rgba(255, 255, 255, 0.72)"
                  strokeWidth="3"
                  strokeDasharray="12 12"
                />
                <line
                  x1="0"
                  y1="200"
                  x2="1200"
                  y2="200"
                  stroke="rgba(255, 255, 255, 0.72)"
                  strokeWidth="3"
                  strokeDasharray="12 12"
                />
                <line
                  x1="0"
                  y1="600"
                  x2="1200"
                  y2="600"
                  stroke="rgba(255, 255, 255, 0.72)"
                  strokeWidth="3"
                  strokeDasharray="12 12"
                />
              </svg>
            )}
          </button>

          <div className="absolute bottom-4 sm:bottom-5 inset-x-0 flex justify-center px-4 pointer-events-none">
            <p className="text-sm sm:text-lg font-extrabold text-[#1A1A1F] bg-white/95 border-2 border-[#1A1A1F] rounded-full px-6 py-1.5 shadow-[4px_4px_0_#1A1A1F]">
              الصورة دي مش بتتحرك
            </p>
          </div>
        </div>
      );

    /* Slide 3: Balanced, Viewport-Safe Cover Slide (Trainer 1 - Malak) */
    case 2:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-4 lg:gap-5 max-w-6xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
                <div className="text-xs sm:text-sm font-extrabold text-[#4F46E5]">
                  ورشة تفاعلية · 30 دقيقة · 6 مدربين
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] text-[#1A1A1F] zine-title-shadow">
                  هل عقلك بيكدب عليك؟
                </h1>

                <div>
                  <span className="inline-block bg-[#FFE14D] text-[#1A1A1F] border-2 border-[#1A1A1F] rounded-xl px-4 py-1 text-xl sm:text-2xl lg:text-3xl font-extrabold shadow-[3px_3px_0_#1A1A1F]">
                    الأكاذيب المستخبية جوه عقلك
                  </span>
                </div>

                <p className="text-sm sm:text-base lg:text-lg text-[#3F3F46] leading-relaxed max-w-xl font-medium pt-0.5">
                  <strong className="text-[#1A1A1F]">مين بيثق في دماغه 100%؟</strong>{' '}
                  لو مخك قالك إنك شوفت حاجة بتتحرك أو افتكرت موقف، بتصدقه على طول؟ خلّوا
                  سؤالنا الكبير ده في بالكم لآخر الورشة:{' '}
                  <strong className="inline-block text-[#6D28D9]">
                    هل فعلًا عقلنا بيكدب علينا؟
                  </strong>
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onNext}
                    className="zine-btn bg-[#1A1A1F] text-[#FFE14D] px-6 py-2.5 text-sm sm:text-base font-extrabold inline-flex items-center gap-2 cursor-pointer"
                  >
                    يلا نبدأ
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="sketch-pill bg-[#BEF264] text-[#1A1A1F] px-3.5 py-1.5 text-xs sm:text-sm font-extrabold">
                    ممنوع حد يقول: «أنا مخي مبيتضحكش عليّ»!
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[330px] border-2 border-[#1A1A1F] rounded-2xl overflow-hidden shadow-[6px_6px_0_#1A1A1F] bg-[#FAF8F3]">
                  {!imgError ? (
                    <img
                      src={heroBrainImg}
                      alt="رسمة فنية ساخرة لعقل يطل من باب هندسي خادع مع عدسة مكبرة تعكس أشكالاً بصرية"
                      onError={() => setImgError(true)}
                      className="w-full aspect-[3/4] max-h-[44vh] lg:max-h-[52vh] object-cover block"
                    />
                  ) : (
                    <div className="w-full h-64 flex flex-col items-center justify-center gap-3 bg-[#EDE9FE]">
                      <Brain className="w-16 h-16 text-[#6D28D9]" aria-hidden="true" />
                      <span className="font-extrabold text-[#1A1A1F]">
                        الأكاذيب المستخبية جوه عقلك
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="hidden sm:grid grid-cols-4 gap-3">
              {[
                { num: '01', text: 'مخك مش كاميرا', color: 'text-[#6D28D9]' },
                { num: '02', text: 'وقّف 5 ثواني', color: 'text-[#0284C7]' },
                { num: '03', text: 'اسأل: إيه الدليل؟', color: 'text-[#E11D48]' },
                { num: '04', text: 'راجع قبل ما تصدّق', color: 'text-[#15803D]' },
              ].map((item) => (
                <div
                  key={item.num}
                  className="bg-white border-2 border-[#1A1A1F] rounded-xl px-3 py-2 flex items-center justify-center gap-2 shadow-[2.5px_2.5px_0_#1A1A1F]"
                >
                  <span className={`font-mono-num text-xs font-extrabold ${item.color}`}>
                    {item.num}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#1A1A1F]">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    /* Slide 4: Double Face Illusion (Trainer 1) */
    case 3:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center h-full max-w-6xl mx-auto w-full">
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[500px] lg:max-w-[540px]">
                <div className="sketch-tape w-24 h-5 mx-auto -mb-2.5 relative z-10 -rotate-2" />
                <div className="zine-card-white p-2.5 lg:p-3">
                  <img
                    alt="صورة الوجه المزدوج: هل تراه من الأمام أم من الجانب؟"
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[62vh] lg:max-h-[70vh] object-contain"
                    src="/assets/double-face.png"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block sketch-pill bg-[#6D28D9] text-white px-3.5 py-1 text-sm font-extrabold">
                خدعة 01 · الصورة المزدوجة
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                بصّوا على الصورة كويس… شايفين إيه؟
              </h2>
              <div className="zine-card p-5 space-y-2.5 text-lg lg:text-xl font-bold">
                <p>• مين شايف الوش من قدام؟</p>
                <p>• مين شايفه من الجنب (بروفايل)؟</p>
                <p>• ومين شايف الاتنين مع بعض؟</p>
              </div>
              <div className="sketch-pill bg-[#BEF264] text-[#1A1A1F] p-4 text-lg font-extrabold">
                محدش فيكم غلطان! الصورة واحدة وكلكم شايفين صح… الفرق إن كل مخ اختار تفسير،
                ومقالهوش إنه اختار.
              </div>
            </div>
          </div>
        </div>
      );

    /* Slide 5: Perception + Duck-Rabbit Illusion (Trainer 1) */
    case 4:
      return <PerceptionDuckRabbitSlide />;

    /* Slide 6: How the Brain Works — 3 Ops + System 1 & 2 (Trainer 2) */
    case 5:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-6 max-w-6xl mx-auto w-full">
            <div>
              <span className="inline-block sketch-pill bg-[#0284C7] text-white px-3.5 py-1 text-sm font-extrabold mb-2">
                الكواليس · إزاي عقلك بيشتغل؟
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1A1A1F]">
                العقل بيعمل{' '}
                <span className="sketch-pill bg-[#BAE6FD] text-[#1A1A1F] px-3 py-0.5 inline-block">
                  3 حاجات
                </span>{' '}
                في كل ثانية
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="zine-card p-6 space-y-2.5">
                <div className="flex items-center gap-2.5 font-extrabold text-2xl text-[#0284C7]">
                  <Compass className="w-7 h-7" aria-hidden="true" />
                  <span>1. بيختصر</span>
                </div>
                <p className="text-lg text-[#27272A] leading-relaxed">
                  بيتجاهل أغلب التفاصيل لأن وعيك مبيلاحقش غير جزء صغير جدًا.
                </p>
              </div>

              <div className="zine-card p-6 space-y-2.5 bg-[#CFFAFE]!">
                <div className="flex items-center gap-2.5 font-extrabold text-2xl text-[#0E7490]">
                  <Zap className="w-7 h-7" aria-hidden="true" />
                  <span>2. بيتوقع</span>
                </div>
                <p className="text-lg text-[#164E63] font-medium leading-relaxed">
                  زي سواق أوبر سريع معاه خريطة قديمة وواثق جدًا في الطريق: غالبًا صح، لكن أحيانًا
                  بيودّيك مكان غلط وهو واثق!
                </p>
              </div>

              <div className="zine-card p-6 space-y-2.5">
                <div className="flex items-center gap-2.5 font-extrabold text-2xl text-[#6D28D9]">
                  <Layers className="w-7 h-7" aria-hidden="true" />
                  <span>3. بيكمّل الناقص</span>
                </div>
                <p className="text-lg text-[#27272A] leading-relaxed">
                  بيملى الفراغات من عنده عشان الصورة تبان منطقية.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="sketch-pill bg-[#FF4F9A] text-white p-6 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold">
                    النظام 1: تفكير سريع وتلقائي
                  </span>
                  <Gauge className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="text-lg font-bold text-white/95">
                  بيحب الراحة وشغال أغلب اليوم… وده اللي بيضحك علينا.
                </p>
              </div>

              <div className="zine-card-white p-6 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#0284C7]">
                    النظام 2: تفكير بطيء وتحليلي
                  </span>
                  <Brain className="w-7 h-7 text-[#0284C7]" aria-hidden="true" />
                </div>
                <p className="text-lg text-[#27272A]">
                  بيفكر وبيتعب… ومحتاج قرار واعي عشان يشتغل.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    /* Slide 7: 3 or 4 Illusion (Trainer 2) */
    case 6:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full max-w-6xl mx-auto w-full">
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full">
                <div className="sketch-tape w-28 h-5 mx-auto -mb-2.5 relative z-10 rotate-1" />
                <div className="zine-card-white p-4 lg:p-6 w-full flex items-center justify-center">
                  <img
                    alt="رسمة 3 ولا 4: شكل مستحيل هندسيًا بثلاثة عيدان من جهة وأربعة من الجهة الأخرى"
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[54vh] lg:max-h-[60vh] object-contain"
                    src="/assets/three-or-four.png"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block sketch-pill bg-[#0284C7] text-white px-3.5 py-1 text-sm font-extrabold">
                خدعة 02 · وهم الأجزاء
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow">
                عدّوا العيدان: 3 ولا 4؟
              </h2>
              <div className="space-y-3 text-xl font-extrabold">
                <div className="zine-card px-5 py-3.5 flex items-center gap-3">
                  <span className="bg-[#0284C7] text-white border-2 border-[#1A1A1F] px-3.5 py-0.5 rounded-md font-mono-num">
                    3
                  </span>
                  <span>لو عدّيت من الشمال</span>
                </div>
                <div className="zine-card bg-[#CFFAFE]! px-5 py-3.5 flex items-center gap-3">
                  <span className="bg-white text-[#1A1A1F] border-2 border-[#1A1A1F] px-3.5 py-0.5 rounded-md font-mono-num">
                    4
                  </span>
                  <span className="text-[#164E63]">لو عدّيت من اليمين</span>
                </div>
              </div>
              <div className="sketch-pill bg-[#FF4F9A] text-white p-5">
                <p className="text-lg lg:text-xl font-extrabold leading-relaxed">
                  المخ بيصدّق كل جزء لوحده… ومبيراجعش هل الكل ممكن يوجد أصلًا!
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    /* Slide 8: Schroeder Stairs Video (Trainer 3) */
    case 7:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full max-w-6xl mx-auto w-full">
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full">
                <div className="sketch-tape w-28 h-5 mx-auto -mb-2.5 relative z-10 -rotate-1" />
                <div className="zine-card-white p-3 lg:p-4 w-full">
                  <video
                    src="/assets/schroeder-stairs.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    preload="auto"
                    aria-label="فيديو سلم شرودر لمدة 7 ثوانٍ والراجل الأزرق يضغط الزر"
                    className="w-full max-h-[54vh] lg:max-h-[60vh] bg-black/5 object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block sketch-pill bg-[#E11D48] text-white px-3.5 py-1 text-sm font-extrabold">
                خدعة 03 · السلم المحيّر
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                السلم ده طالع ولا نازل؟
              </h2>
              <div className="zine-card p-5 space-y-2 text-lg lg:text-xl font-bold">
                <p>• مين شايف السلم طالع؟</p>
                <p>• مين شافه نازل؟</p>
                <p>• ومين شافه بيتقلّب قدّامه فجأة؟</p>
              </div>
              <div className="sketch-pill bg-[#22D3EE] text-[#1A1A1F] p-5 space-y-1.5">
                <div className="text-lg font-extrabold">نفس الرسمة… بس عقلك بيبدّلها</div>
                <p className="text-base font-bold leading-relaxed">
                  نفس الخطوط بالظبط، بس عقلك مش بيعرف يشوف الاتنين مع بعض: يا طالع، يا نازل!
                </p>
                <p className="text-sm font-extrabold leading-relaxed text-[#1A1A1F]">
                  والعجيب هو الشخص الأزرق في الفيديو: ضغط الزر والمشهد اتغير، ومع ذلك لسه عقله
                  مقتنع إنه واقف على السلم.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    /* Slide 9: Stroop Game (Trainer 3) */
    case 8:
      return <StroopSlide />;

    /* Slide 10: Memory & False Memories (Trainer 3) */
    case 9:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-6 max-w-6xl mx-auto w-full">
            <div>
              <span className="inline-block sketch-pill bg-[#0284C7] text-white px-3.5 py-1 text-sm font-extrabold mb-2">
                المحور 02 · الذاكرة والذكريات الكاذبة
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                الذاكرة{' '}
                <span className="sketch-pill bg-[#FFE14D] px-3 py-0.5 inline-block [text-shadow:none]">
                  مش كاميرا
                </span>{' '}
                بتسجّل كل حاجة!
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="zine-card-white p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#0284C7]">
                    إزاي المخ بيفتكر؟
                  </span>
                  <Brain className="w-7 h-7 text-[#0284C7]" aria-hidden="true" />
                </div>
                <p className="text-lg text-[#27272A] leading-relaxed font-medium">
                  المخ بيخزّن أجزاء متفرقة، ولما تيجي تفتكر موقف، بيعيد بناء الذكرى من جديد… ولو
                  فيه فجوة بيكمّلها بتوقعاته من غير ما يقولنا!
                </p>
              </div>

              <div className="zine-card bg-[#FFE4E6]! p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#E11D48]">
                    الذكريات الكاذبة (مثال الحفلة)
                  </span>
                  <Users className="w-7 h-7 text-[#E11D48]" aria-hidden="true" />
                </div>
                <p className="text-lg text-[#1A1A1F] font-bold leading-relaxed">
                  أصحاب كانوا في حفلة؛ بعد فترة واحد حكى إن أغنية معينة كانت شغالة… الباقيين
                  يتأثروا بكلامه ويفتكروا نفس الأغنية بثقة رغم إنها ما اشتغلتش أصلًا!
                </p>
              </div>
            </div>

            <div className="sketch-pill bg-[#BEF264] text-[#1A1A1F] p-5 flex items-center justify-between gap-4">
              <p className="text-lg sm:text-xl font-extrabold">
                وكم مرة كنا واثقين إننا حطينا الموبايل أو المفاتيح في مكان محدد، وبعدين طلعوا في
                مكان تاني تمامًا؟
              </p>
              <ArrowLeft className="w-6 h-6 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      );

    /* Slide 11: Cognitive Biases & Everyday Life (Trainer 4) */
    case 10:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-5 max-w-6xl mx-auto w-full">
            <div>
              <span className="inline-block sketch-pill bg-[#D97706] text-white px-3.5 py-1 text-sm font-extrabold mb-2">
                المحور 03 · التحيزات المعرفية وحياتنا اليومية
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                لو مخك مبيوقفش قراية… هيوقف حكمه على الناس إزاي؟
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="zine-card p-6 space-y-3 bg-[#FEF3C7]!">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#B45309]">
                    1. تحيّز التأكيد
                  </span>
                  <Search className="w-7 h-7 text-[#B45309]" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg font-bold text-[#1A1A1F]">
                  بندوّر على اللي يأكد فكرتنا ونتجاهل العكس — وساعات نرفض فكرة حلوة لمجرد إن اللي
                  قالها حد مش بنحبه!
                </p>
                <div className="bg-white border-2 border-[#1A1A1F] rounded-xl p-3 text-sm sm:text-base font-bold text-[#27272A]">
                  مثال: مقتنع إن شخص مش بيحبك وبعتله رسالة → مردش = «أهو بيكرهني!» · رد = «أكيد
                  مجاملة!»
                </div>
              </div>

              <div className="zine-card-white p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#6D28D9]">
                    2. تحيّز الانطباع الأول
                  </span>
                  <UserCheck className="w-7 h-7 text-[#6D28D9]" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg font-bold text-[#1A1A1F]">
                  في أول 10 ثواني من نظرة واحدة: زميل جديد ساكت في المكان… عقلنا يثبّت حكم إنه
                  «متكبر»!
                </p>
                <div className="bg-[#EDE9FE] border-2 border-[#1A1A1F] rounded-xl p-3 text-sm sm:text-base font-bold text-[#1A1A1F]">
                  مع إنه ممكن يكون خجول أو متوتر أو لسه مش مرتاح للمكان — أول انطباع مش كفاية!
                </div>
              </div>
            </div>

            <div className="sketch-pill bg-[#1A1A1F] text-[#FFE14D] p-5 flex items-center justify-between gap-4">
              <p className="text-lg sm:text-xl font-extrabold">
                سؤال للجمهور: لو شخص جاب درجة وحشة في امتحان واحد… هل ده معناه إنه شخص فاشل؟
              </p>
              <CircleHelp className="w-6 h-6 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      );

    /* Slide 12: Emotions + Reality vs Interpretation (Trainer 4) */
    case 11:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-5 max-w-6xl mx-auto w-full">
            <div>
              <span className="inline-block sketch-pill bg-[#6D28D9] text-white px-3.5 py-1 text-sm font-extrabold mb-2">
                المحور 04 · المشاعر والواقع مقابل التفسير
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                ليه الإحساس بالثقة{' '}
                <span className="sketch-pill bg-[#7DD3FC] px-3 py-0.5 inline-block [text-shadow:none]">
                  مش دليل كفاية؟
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="zine-card-white p-6 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#0284C7]">
                    الواقع (اللي حصل فعلًا)
                  </span>
                  <Eye className="w-7 h-7 text-[#0284C7]" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg text-[#27272A] leading-relaxed font-medium">
                  مجرد معطيات أو جزء من الصورة: صاحبك شاف الرسالة ومردش — ممكن مشغول، نسي، أو
                  عنده مشكلة. والخوف من الامتحان مجرد إحساس… مش دليل إنك هتفشل!
                </p>
              </div>

              <div className="zine-card bg-[#FFE4E6]! p-6 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#E11D48]">
                    التفسير (التفكير العاطفي)
                  </span>
                  <HeartPulse className="w-7 h-7 text-[#E11D48]" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg text-[#1A1A1F] font-bold leading-relaxed">
                  قصة جاهزة ألّفها النظام السريع في ثانية: حوّلت إحساس الزعل أو الخوف إلى
                  حقيقة («بيتجاهلني» أو «هفشل»)، عشان يديك راحة وهمية إنك فاهم كل حاجة!
                </p>
              </div>
            </div>

            <div className="sketch-pill bg-[#FF4F9A] text-white p-5 flex items-center justify-between gap-4">
              <p className="text-base sm:text-xl font-extrabold">
                نشاط سريع: افتكروا موقف اتصرفتوا فيه بسرعة بسبب غضب أو خوف واكتشفتوا بعدين إن كان
                ممكن تتصرفوا أحسن… عقلك مصمم يشتغل بسرعة عشان يحميك، مش عشان يطلع دايمًا صح!
              </p>
              <MessageSquareWarning className="w-6 h-6 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      );

    /* Slide 13: Brain Tricks Challenge — Don't Trust Your First Thought (Trainer 5) */
    case 12:
      return <BrainTricksSlide />;

    /* Slide 14: 4 Rescue Tools & Critical Thinking (Trainer 5) */
    case 13: {
      const icons = [CirclePause, Search, Shuffle, ShieldCheck];
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-5 max-w-6xl mx-auto w-full">
            <div>
              <span className="inline-block sketch-pill bg-[#16A34A] text-white px-3.5 py-1 text-sm font-extrabold mb-2">
                خطة الإنقاذ · التفكير النقدي
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow">
                نحمي نفسنا إزاي؟ 4 أدوات صغيرة
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {RESCUE_TOOLS.map((tool, i) => {
                const Icon = icons[i];
                return (
                  <div
                    key={tool.num}
                    className={`zine-card p-5 sm:p-6 flex items-start gap-4 ${tool.cardBgClass}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl border-2 border-[#1A1A1F] text-white flex items-center justify-center shrink-0 ${tool.iconBgClass}`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-mono-num font-extrabold text-[#52525B]">
                        {tool.num} · {tool.kicker}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold">{tool.title}</h3>
                      <p className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="sketch-pill bg-[#1A1A1F] text-[#FFE14D] px-6 py-4 text-center text-base sm:text-xl font-extrabold">
              وأهم حاجة: متخافش تغير رأيك لما تكتشف إنك كنت غلطان — ده مش ضعف، دي علامة إنك
              بتفكر بشكل أفضل!
            </div>
          </div>
        </div>
      );
    }

    /* Slide 15: Big Question & Closing Slide (Trainer 6) */
    case 14:
      return (
        <div className="w-full my-auto flex items-center justify-center">
          <div className="flex flex-col justify-center gap-4 sm:gap-5 max-w-6xl mx-auto w-full">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-block sketch-pill bg-[#4F46E5] text-white px-3.5 py-1 text-sm font-extrabold">
                  السؤال الكبير والختام
                </span>
                <div className="sketch-pill bg-[#FFE14D] text-[#1A1A1F] px-4 py-1.5 text-sm lg:text-base font-extrabold">
                  التفسير اتغير… والصورة زي ما هي
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
                هل فعلًا عقلنا{' '}
                <span className="inline-block sketch-pill bg-[#6D28D9] text-white px-4 py-0.5 [text-shadow:none]">
                  بيكدب علينا؟
                </span>
              </h2>
              <p className="text-base sm:text-lg font-bold text-[#3F3F46]">
                مين شايف إن دماغنا بتخدعنا؟ وليه؟ — الخلاصة في 3 جمل:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="zine-card p-5 space-y-2 bg-[#EDE9FE]!">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-sm font-extrabold text-[#6D28D9]">
                    01
                  </span>
                  <CircleCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                </div>
                <p className="text-lg lg:text-xl font-extrabold text-[#1A1A1F]">
                  مخكم مش كاميرا… ومش بيكذب بقصد لكنه بيغلط في التفسير.
                </p>
              </div>

              <div className="zine-card p-5 space-y-2 bg-[#FFE4E6]!">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-sm font-extrabold text-[#E11D48]">
                    02
                  </span>
                  <CircleCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                </div>
                <p className="text-lg lg:text-xl font-extrabold text-[#1A1A1F]">
                  المخ بيصدّق الجزء ومبيراجعش الكل أو يتأثر بالمشاعر.
                </p>
              </div>

              <div className="zine-card p-5 space-y-2 bg-[#ECFCCB]!">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-sm font-extrabold text-[#15803D]">
                    03
                  </span>
                  <CircleCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                </div>
                <p className="text-lg lg:text-xl font-extrabold text-[#1A1A1F]">
                  والحل إنك توقّف وتراجع وتسأل على الدليل.
                </p>
              </div>
            </div>

            <div className="sketch-pill bg-[#FF4F9A] text-white p-5 flex items-center gap-4">
              <CircleHelp className="w-7 h-7 shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <div className="text-xs sm:text-sm font-extrabold opacity-90">
                  وآخر قاعدة في الورشة
                </div>
                <p className="text-lg lg:text-xl font-extrabold leading-relaxed">
                  لو مخكم قالكم دلوقتي إن دي أحلى ورشة في حياتكم… اسألوه الأول: «إيه الدليل؟»
                </p>
              </div>
            </div>

            <div className="zine-card px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-base lg:text-lg font-extrabold text-[#1A1A1F]">
                شكرًا ليكم جدًا… ومخكم يبقى معاكم النهاردة، مش عليكم!
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#52525B]">
                فريق الورشة: {trainerNames.join(' · ')}
              </span>
            </div>
          </div>
        </div>
      );

    /* Slide 16: Closing Cat Video + Disclaimer Slide (Trainer 6) */
    case 15:
    default:
      return <ClosingCatVideoSlide />;
  }
}
