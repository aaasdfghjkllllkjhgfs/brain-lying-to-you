import { useState } from 'react';
import {
  Compass,
  Ear,
  Eye,
  Hand,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BRAIN_TRICKS_CHALLENGES } from '../data/workshopData';

export function PerceptionDuckRabbitSlide() {
  const [hint, setHint] = useState<'none' | 'duck' | 'rabbit'>('none');

  return (
    <div className="w-full my-auto flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center h-full max-w-6xl mx-auto w-full">
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-full max-w-[520px] lg:max-w-[560px]">
            <div className="sketch-tape w-24 h-5 mx-auto -mb-2.5 relative z-10 -rotate-2" />
            <div className="zine-card-white p-3.5 sm:p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="sketch-pill bg-[#6D28D9] text-white px-3 py-0.5 text-xs font-extrabold">
                  تجربة · البطة والأرنب
                </span>
                <span className="text-xs font-extrabold text-[#52525B]">
                  مين شايف بطة؟ ومين شايف أرنب؟
                </span>
              </div>

              <div className="relative rounded-xl border-2 border-[#1A1A1F] bg-[#FAF8F5] p-3 flex items-center justify-center">
                <div className="relative w-full aspect-[519/350] max-h-[40vh] lg:max-h-[46vh] flex items-center justify-center">
                  <img
                    src="/assets/duck-rabbit.jpg"
                    alt="خدعة بصرية مزدوجة: صورة يمكن رؤيتها كبطة تنظر لليسار أو أرنب ينظر لليمين"
                    className="w-full h-full object-contain mix-blend-multiply select-none"
                  />

                  {hint !== 'none' && (
                    <svg
                      viewBox="0 0 519 350"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      {hint === 'duck' && (
                        <g>
                          <rect
                            x="4"
                            y="88"
                            width="234"
                            height="116"
                            rx="16"
                            fill="none"
                            stroke="#0284C7"
                            strokeWidth="4"
                            strokeDasharray="8 6"
                          />
                          <text
                            x="121"
                            y="72"
                            textAnchor="middle"
                            fill="#0284C7"
                            fontSize="20"
                            fontWeight="800"
                          >
                            منقار البطة ←
                          </text>
                        </g>
                      )}

                      {hint === 'rabbit' && (
                        <g>
                          <rect
                            x="4"
                            y="88"
                            width="234"
                            height="116"
                            rx="16"
                            fill="none"
                            stroke="#E11D48"
                            strokeWidth="4"
                            strokeDasharray="8 6"
                          />
                          <circle
                            cx="462"
                            cy="130"
                            r="24"
                            fill="none"
                            stroke="#E11D48"
                            strokeWidth="4"
                            strokeDasharray="7 5"
                          />
                          <text
                            x="121"
                            y="72"
                            textAnchor="middle"
                            fill="#E11D48"
                            fontSize="20"
                            fontWeight="800"
                          >
                            ودان الأرنب
                          </text>
                          <text
                            x="462"
                            y="70"
                            textAnchor="middle"
                            fill="#E11D48"
                            stroke="#FAF8F5"
                            strokeWidth="5"
                            paintOrder="stroke"
                            fontSize="19"
                            fontWeight="800"
                          >
                            أنف الأرنب
                          </text>
                        </g>
                      )}
                    </svg>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setHint((prev) => (prev === 'duck' ? 'none' : 'duck'))}
                  className={`zine-btn px-3.5 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer ${
                    hint === 'duck' ? 'bg-[#0284C7] text-white' : 'bg-[#E0F2FE] text-[#1A1A1F]'
                  }`}
                >
                  وضّح البطة
                </button>
                <button
                  type="button"
                  onClick={() => setHint((prev) => (prev === 'rabbit' ? 'none' : 'rabbit'))}
                  className={`zine-btn px-3.5 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer ${
                    hint === 'rabbit'
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-[#FFE4E6] text-[#1A1A1F]'
                  }`}
                >
                  وضّح الأرنب
                </button>
                {hint !== 'none' && (
                  <button
                    type="button"
                    onClick={() => setHint('none')}
                    className="zine-btn bg-white text-[#1A1A1F] px-3 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    إخفاء التوضيح
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <span className="inline-block sketch-pill bg-[#0284C7] text-white px-3.5 py-1 text-sm font-extrabold">
            يعني إيه الإدراك؟
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1F] zine-title-shadow leading-tight">
            حواسك بتستقبل…{' '}
            <span className="sketch-pill bg-[#FFE14D] px-3 py-0.5 inline-block [text-shadow:none]">
              ومخك بيفسّر!
            </span>
          </h2>

          <div className="zine-card p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-base font-extrabold text-[#0284C7]">
              <Compass className="w-5 h-5" aria-hidden="true" />
              <span>الـ 5 حواس بتبعت إشارة والمخ يعالجها:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'النظر', icon: Eye },
                { label: 'السمع', icon: Ear },
                { label: 'الشم', icon: Sparkles },
                { label: 'التذوق', icon: Sparkles },
                { label: 'اللمس', icon: Hand },
              ].map((sense) => (
                <span
                  key={sense.label}
                  className="sketch-pill bg-[#E0F2FE] text-[#1A1A1F] px-3 py-1 text-xs font-extrabold inline-flex items-center gap-1"
                >
                  <sense.icon className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                  {sense.label}
                </span>
              ))}
            </div>
          </div>

          <div className="zine-card bg-[#CFFAFE]! p-4 space-y-1.5">
            <div className="text-sm font-extrabold text-[#0E7490]">مثال الشارع بالليل:</div>
            <p className="text-base font-bold text-[#164E63] leading-relaxed">
              تشوف ظل بعيد تفتكره شخص واقف وتخاف… ولما تقرّب يطلع شجرة أو عمود! عينك استقبلت
              صورة مش واضحة، ومخك فسّرها بسرعة من توقعاته.
            </p>
          </div>

          <div className="sketch-pill bg-[#BEF264] text-[#1A1A1F] p-4 text-base font-extrabold leading-relaxed">
            المخ مش بيكذب علينا بقصد، لكنه بيحاول يفهم بسرعة باستخدام الخبرات القديمة والتوقعات!
          </div>
        </div>
      </div>
    </div>
  );
}

const STROOP_CARDS = [
  { word: 'أحمر', colorClass: 'text-[#1D4ED8]' },
  { word: 'أخضر', colorClass: 'text-[#DC2626]' },
  { word: 'أزرق', colorClass: 'text-[#CA8A04]' },
  { word: 'أصفر', colorClass: 'text-[#15803D]' },
  { word: 'برتقالي', colorClass: 'text-[#1D4ED8]' },
  { word: 'بنفسجي', colorClass: 'text-[#15803D]' },
];

export function StroopSlide() {
  const [round, setRound] = useState<'word' | 'ink'>('word');
  const [p1Errors, setP1Errors] = useState(0);
  const [p2Errors, setP2Errors] = useState(0);

  return (
    <div className="w-full my-auto flex items-center justify-center">
      <div className="flex flex-col justify-between gap-5 lg:h-full max-w-6xl mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block sketch-pill bg-[#E11D48] text-white px-3.5 py-0.5 text-xs font-extrabold mb-1.5">
              خدعة 04 · لعبة الألوان (ستروب)
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-[#1A1A1F] zine-title-shadow">
              {round === 'word'
                ? 'الجولة 1: اقرأ الكلمة بسرعة!'
                : 'الجولة 2: قول لون الحبر بسرعة!'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRound('word')}
              className={`zine-btn px-4 py-2 text-sm font-extrabold cursor-pointer ${
                round === 'word' ? 'bg-[#6D28D9] text-white' : 'bg-white text-[#1A1A1F]'
              }`}
            >
              الجولة 1: الكلمة
            </button>
            <button
              type="button"
              onClick={() => setRound('ink')}
              className={`zine-btn px-4 py-2 text-sm font-extrabold cursor-pointer ${
                round === 'ink' ? 'bg-[#6D28D9] text-white' : 'bg-white text-[#1A1A1F]'
              }`}
            >
              الجولة 2: لون الحبر
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 flex-1 items-center">
          {STROOP_CARDS.map((card) => (
            <div
              key={card.word}
              className="zine-card-white py-9 lg:py-11 px-4 flex flex-col items-center justify-center text-center"
            >
              <span className={`font-display text-5xl lg:text-6xl font-extrabold ${card.colorClass}`}>
                {card.word}
              </span>
            </div>
          ))}
        </div>

        <div className="zine-card px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-extrabold text-[#52525B]">
            تحدي بين شخصين · عدّاد الأخطاء
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white border-2 border-[#1A1A1F] rounded-lg px-3 py-1.5">
              <span className="text-sm font-extrabold">الشخص 1:</span>
              <span
                data-testid="stroop-p1-count"
                className="font-mono-num text-xl font-extrabold text-[#0284C7]"
              >
                {p1Errors}
              </span>
              <button
                type="button"
                aria-label="إضافة خطأ للشخص 1"
                onClick={() => setP1Errors((c) => c + 1)}
                className="px-2.5 py-0.5 text-xs font-extrabold bg-[#22D3EE] border-2 border-[#1A1A1F] rounded cursor-pointer"
              >
                +1
              </button>
            </div>

            <div className="flex items-center gap-2 bg-white border-2 border-[#1A1A1F] rounded-lg px-3 py-1.5">
              <span className="text-sm font-extrabold">الشخص 2:</span>
              <span
                data-testid="stroop-p2-count"
                className="font-mono-num text-xl font-extrabold text-[#E11D48]"
              >
                {p2Errors}
              </span>
              <button
                type="button"
                aria-label="إضافة خطأ للشخص 2"
                onClick={() => setP2Errors((c) => c + 1)}
                className="px-2.5 py-0.5 text-xs font-extrabold bg-[#FFE14D] border-2 border-[#1A1A1F] rounded cursor-pointer"
              >
                +1
              </button>
            </div>

            <button
              type="button"
              aria-label="تصفير نتيجة الشخصين"
              onClick={() => {
                setP1Errors(0);
                setP2Errors(0);
              }}
              className="p-2 bg-white border-2 border-[#1A1A1F] rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrainTricksSlide() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const challenge = BRAIN_TRICKS_CHALLENGES[activeIdx];
  const isRevealed = revealedIds.includes(challenge.id);

  const toggleReveal = () => {
    setRevealedIds((prev) =>
      prev.includes(challenge.id)
        ? prev.filter((id) => id !== challenge.id)
        : [...prev, challenge.id]
    );
  };

  return (
    <div className="w-full my-auto flex items-center justify-center">
      <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:h-full max-w-6xl mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block sketch-pill bg-[#6D28D9] text-white px-3.5 py-0.5 text-xs sm:text-sm font-extrabold mb-1.5">
              تحدي خدع المخ
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A1A1F] zine-title-shadow">
              متثقش في أول فكرة تجيلك!
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BRAIN_TRICKS_CHALLENGES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`zine-btn px-3.5 py-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#FFE14D] text-[#1A1A1F]'
                    : 'bg-white text-[#1A1A1F]'
                }`}
              >
                تحدي {item.id}: {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4">
          <div className={`zine-card p-6 sm:p-8 space-y-4 ${challenge.accentBg}!`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sketch-pill bg-white text-[#1A1A1F] px-3.5 py-1 text-xs sm:text-sm font-extrabold font-mono-num">
                {challenge.badge}
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#3F3F46]">
                فكّروا قبل ما تجاوبوا…
              </span>
            </div>

            <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1A1A1F] leading-snug">
              «{challenge.question}»
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={toggleReveal}
                className="zine-btn bg-[#1A1A1F] text-[#FFE14D] px-5 py-2.5 text-sm sm:text-base font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                {isRevealed ? 'إخفاء التفسير' : 'اكشف التفسير بعد إجابة الجمهور'}
              </button>
            </div>
          </div>

          {isRevealed ? (
            <div
              data-testid="challenge-reveal-box"
              className="zine-card-white p-5 sm:p-6 space-y-2 border-[#16A34A] bg-[#ECFCCB]!"
            >
              <div className="text-lg sm:text-xl font-extrabold text-[#15803D]">
                التفسير: {challenge.explanation}
              </div>
              <p className="text-base sm:text-lg font-bold text-[#1A1A1F]">
                الدرس: {challenge.lesson}
              </p>
            </div>
          ) : (
            <div className="sketch-pill bg-white text-[#52525B] px-5 py-3.5 text-sm sm:text-base font-bold text-center">
              اسمع إجابات الجمهور الأول — مش عايزين إجابة سريعة، عايزين إجابة مبنية على التفكير!
            </div>
          )}
        </div>

        <div className="sketch-pill bg-[#1A1A1F] text-[#FFE14D] px-5 py-3 text-center text-sm sm:text-lg font-extrabold">
          أول فكرة بتيجي في دماغنا مش لازم تكون صح… لازم نسأل ونفكر ونتأكد!
        </div>
      </div>
    </div>
  );
}

export function ClosingCatVideoSlide() {
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);

  const toggleMute = () => {
    if (!videoEl) return;
    const nextMuted = !muted;
    videoEl.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && videoEl.paused) {
      void videoEl.play();
      setPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!videoEl) return;
    if (videoEl.paused) {
      void videoEl.play();
      setPlaying(true);
    } else {
      videoEl.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="w-full my-auto flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center max-w-6xl mx-auto w-full h-full">
        {/* Right side in RTL: Disclaimer Text */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="px-4 py-4 text-center flex flex-col items-center justify-center gap-5 w-full max-w-xl">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1F] leading-relaxed">
              الفريق غير مسئول عن هذا الفيديو، المسئول القانوني هو{' '}
            </p>
            <div className="relative inline-block mt-4">
              <span className="inline-block zine-card-white bg-[#FF4F9A]! text-white! px-12 py-3.5 sm:px-14 sm:py-4 text-5xl sm:text-6xl lg:text-7xl font-black leading-none -rotate-1">
                هنا
              </span>
              <img
                src="/assets/coquette-bow.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-7 -left-14 w-24 h-24 sm:w-28 sm:h-28 object-contain -rotate-12 drop-shadow-[2px_3px_0px_rgba(26,26,31,0.28)]"
              />
            </div>
          </div>
        </div>

        {/* Left side in RTL: Dancing Cat Video */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative h-[52vh] sm:h-[60vh] lg:h-[66vh] max-w-full aspect-square flex flex-col">
            <div className="sketch-tape w-28 h-5 mx-auto -mb-2.5 relative z-10 -rotate-2 shrink-0" />
            <div className="flex-1 min-h-0 w-full zine-card-white p-2 sm:p-2.5 flex flex-col">
              <div className="relative w-full h-full overflow-hidden rounded-lg bg-white flex items-center justify-center">
                <video
                  ref={setVideoEl}
                  src="/assets/aistudio/WhatsApp_Video_2026-11-12_at_11.00.10_PM_b5b0db1e.mp4"
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="auto"
                  aria-label="فيديو ختامي للورشة"
                  onClick={togglePlay}
                  className="w-full h-full object-contain scale-[3.25] origin-[50%_67%] cursor-pointer"
                />

                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="zine-btn bg-[#FFE14D] text-[#1A1A1F] px-3 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    {muted ? 'تشغيل الصوت' : 'كتم الصوت'}
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="zine-btn bg-white text-[#1A1A1F] px-3 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    {playing ? 'إيقاف' : 'تشغيل'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
