import {
  AlertCircle,
  Brain,
  Check,
  CircleCheck,
  CirclePause,
  ClipboardList,
  Compass,
  Eye,
  FileText,
  Mic,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Shuffle,
  Users,
  Zap,
} from 'lucide-react';
import {
  CORE_PILLARS,
  RESCUE_TOOLS,
  ROOM_PREP_CHECKLIST,
  TRAINER_LABELS,
  TRAINER_SCRIPT_SECTIONS,
  TRAINER_STATIONS,
} from '../data/workshopData';
import { formatScriptWithTrainerNames } from '../utils/workshopLogic';

interface TeamGuideViewProps {
  trainerNames: string[];
  onChangeTrainerName: (index: number, value: string) => void;
  onResetTrainers: () => void;
  checkedPrepIds: string[];
  onTogglePrep: (id: string) => void;
  onBackToSlides: () => void;
}

export function TeamGuideView({
  trainerNames,
  onChangeTrainerName,
  onResetTrainers,
  checkedPrepIds,
  onTogglePrep,
  onBackToSlides,
}: TeamGuideViewProps) {
  const pillarIcons = [Eye, Zap, Brain, ShieldCheck];
  const toolIcons = [CirclePause, Search, Shuffle, ShieldCheck];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#18181B]">
      <header className="no-print md:sticky md:top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur border-b border-[#E6E1D6]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-8">
          <a
            href="#top"
            className="font-display text-base md:text-lg font-extrabold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
          >
            الأكاذيب المستخبية جوه عقلك
          </a>

          <nav
            aria-label="أقسام الحقيبة التدريبية"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={onBackToSlides}
              className="py-1 border-b-2 border-transparent text-[#52525B] hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              العرض التقديمي
            </button>
            <a
              href="#summary"
              className="py-1 border-b-2 border-[#EA580C] text-[#18181B] font-bold whitespace-nowrap shrink-0"
            >
              الملخص وأسماء الفريق
            </a>
            <a
              href="#script"
              className="py-1 border-b-2 border-transparent text-[#52525B] hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
            >
              السكريبت التنفيذي
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-lg text-xs font-semibold bg-[#18181B] text-white hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
              تصدير PDF
            </button>
          </div>
        </div>

        <nav
          aria-label="تنقل الجوال"
          className="flex md:hidden items-center justify-between gap-2 px-4 pb-2.5 text-xs font-medium border-t border-[#E6E1D6]/60 pt-2"
        >
          <button
            type="button"
            onClick={onBackToSlides}
            className="px-2.5 py-1.5 rounded-md text-[#52525B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            العرض التقديمي
          </button>
          <a
            href="#summary"
            className="px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 bg-[#18181B] text-white font-semibold"
          >
            الملخص والفريق
          </a>
          <a
            href="#script"
            className="px-2.5 py-1.5 rounded-md text-[#52525B] whitespace-nowrap shrink-0"
          >
            السكريبت الكامل
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="space-y-8">
          <section
            id="summary"
            className="bg-white border border-[#E6E1D6] rounded-2xl p-6 lg:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E1D6] pb-4">
              <div>
                <span className="text-xs font-semibold text-[#EA580C]">
                  دليل المدرب والسكريبت الموحّد (متطابق مع الـ 16 شريحة)
                </span>
                <h2 className="text-2xl font-bold text-[#18181B] mt-0.5">
                  ورشة «الأكاذيب المستخبية جوه عقلك» — هل عقلك بيكدب عليك؟
                </h2>
              </div>
              <span className="font-mono-num text-xs font-semibold text-[#52525B]">
                30 دقيقة · 6 مدربين · 16 شريحة
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {CORE_PILLARS.map((pillar, i) => {
                const Icon = pillarIcons[i];
                return (
                  <div
                    key={pillar.num}
                    className="bg-[#FAF8F5] border border-[#E6E1D6] rounded-xl p-4 space-y-2"
                  >
                    <div className={`flex items-center gap-2 font-bold text-sm ${pillar.colorClass}`}>
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{pillar.num}</span>
                    </div>
                    <p className="text-xs text-[#3F3F46] leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {RESCUE_TOOLS.map((tool, i) => {
                const Icon = toolIcons[i];
                return (
                  <div
                    key={tool.num}
                    className="border border-[#E6E1D6] rounded-xl p-4 bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-[#EA580C] font-mono-num font-bold">
                      <span>أداة {tool.num}</span>
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-[#18181B]">{tool.title}</h3>
                    <p className="text-xs text-[#52525B] leading-relaxed">{tool.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-[#18181B]">
                توزيع الفريق والشرائح والانتقالات (30 دقيقة)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TRAINER_STATIONS.map((station, idx) => {
                  const customName = trainerNames[idx]?.trim();
                  const showCustom = customName && customName !== station.defaultTrainer;
                  return (
                    <div
                      key={station.id}
                      className="bg-[#FAF8F5] border border-[#E6E1D6] rounded-xl p-4 space-y-2.5 print-avoid-break"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#18181B]">
                          {idx + 1}. {station.title}
                          {showCustom ? ` — ${customName}` : ''}
                        </span>
                        <span className="font-mono-num text-[#EA580C] font-semibold whitespace-nowrap">
                          {station.slideRange} · {station.timeRange} ({station.duration})
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs text-[#3F3F46]">
                        {station.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5">
                            <CircleCheck
                              className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="text-[11px] text-[#52525B] bg-white border border-[#E6E1D6] rounded-lg px-2.5 py-1.5">
                        <strong className="text-[#EA580C]">الانتقال:</strong> «
                        {formatScriptWithTrainerNames(station.transition, trainerNames)}»
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 bg-white border border-[#E6E1D6] rounded-2xl p-6 space-y-5 print-avoid-break">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D6] pb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <h2 className="text-lg font-bold text-[#18181B]">
                      تخصيص أسماء الفريق (6 مدربين)
                    </h2>
                    <p className="text-xs text-[#52525B]">
                      استبدل [المدرب 1]..[المدرب 6] بأسماء فريقك ليتم تحديث السكريبت والعرض
                      تلقائيًا.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onResetTrainers}
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E1D6] text-xs font-medium text-[#52525B] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  استعادة الافتراضي
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRAINER_STATIONS.map((station, idx) => {
                  const inputId = `trainer-name-${idx + 1}`;
                  return (
                    <div key={station.id} className="space-y-1.5">
                      <label
                        htmlFor={inputId}
                        className="flex items-center justify-between text-xs font-semibold text-[#3F3F46]"
                      >
                        <span>{TRAINER_LABELS[idx]}</span>
                        <span className="font-mono-num text-[#71717A]">
                          {station.durationShort}
                        </span>
                      </label>
                      <input
                        id={inputId}
                        type="text"
                        placeholder={station.defaultTrainer}
                        value={trainerNames[idx] ?? ''}
                        onChange={(e) => onChangeTrainerName(idx, e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3 py-2 text-sm text-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="lg:col-span-5 bg-white border border-[#E6E1D6] rounded-2xl p-6 space-y-4 print-avoid-break">
              <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3">
                <div className="flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[#18181B]">قائمة تجهيز القاعة</h2>
                </div>
                <span className="font-mono-num text-xs font-semibold text-[#52525B]">
                  {checkedPrepIds.length} / {ROOM_PREP_CHECKLIST.length}
                </span>
              </div>

              <div className="space-y-2">
                {ROOM_PREP_CHECKLIST.map((item) => {
                  const checked = checkedPrepIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onTogglePrep(item.id)}
                      className={`w-full text-right flex items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#ECFDF5] border-[#86EFAC] text-[#18181B]'
                          : 'bg-[#FAF8F5] border-[#E6E1D6] text-[#18181B] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-[#16A34A] border-[#16A34A] text-white'
                            : 'bg-white border-[#D6D3CD]'
                        }`}
                      >
                        {checked && (
                          <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-xs font-bold ${
                            checked ? 'line-through text-[#71717A]' : ''
                          }`}
                        >
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[#52525B] truncate">
                          {item.detail}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <section
            id="script"
            className="bg-white border border-[#E6E1D6] rounded-2xl p-6 lg:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E1D6] pb-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
                <div>
                  <span className="text-xs font-semibold text-[#EA580C]">
                    السكريبت التنفيذي الكامل (مُحدّث ومُطابق للشرائح 1 – 16)
                  </span>
                  <h2 className="text-2xl font-bold text-[#18181B]">
                    نص الإلقاء وتعليمات كل مدرب
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3 py-1.5 font-semibold">
                  <Mic className="w-3.5 h-3.5 text-[#18181B]" aria-hidden="true" />
                  الكلام العادي: يُقال للجمهور
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#FFF7ED] border border-[#FDBA74] text-[#9A3412] rounded-lg px-3 py-1.5 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                  المستطيل البرتقالي: تعليمات للمدرب فقط
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {TRAINER_SCRIPT_SECTIONS.map((sec) => {
                const displayName =
                  trainerNames[sec.stationIndex]?.trim() ||
                  TRAINER_STATIONS[sec.stationIndex]?.defaultTrainer;
                return (
                  <article
                    key={sec.stationIndex}
                    className="border border-[#E6E1D6] rounded-2xl p-5 lg:p-6 bg-[#FAF8F5]/60 space-y-4 print-avoid-break"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D6] pb-3">
                      <div>
                        <span className="text-xs font-bold text-[#EA580C]">
                          {displayName}
                        </span>
                        <h3 className="text-lg font-bold text-[#18181B]">{sec.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 font-mono-num text-xs font-semibold">
                        <span className="bg-white border border-[#E6E1D6] rounded-lg px-2.5 py-1 text-[#18181B]">
                          {sec.slideRange}
                        </span>
                        <span className="bg-[#FFF7ED] border border-[#FDBA74] rounded-lg px-2.5 py-1 text-[#9A3412]">
                          {sec.timeRange} · {sec.duration}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {sec.blocks.map((block, bIdx) => {
                        const text = formatScriptWithTrainerNames(block.text, trainerNames);
                        if (block.type === 'slide-ref') {
                          return (
                            <div
                              key={bIdx}
                              className="inline-flex items-center gap-1.5 bg-[#E0E7FF] text-[#3730A3] border border-[#C7D2FE] rounded-lg px-3 py-1 text-xs font-bold"
                            >
                              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                              {text}
                            </div>
                          );
                        }
                        if (block.type === 'cue') {
                          return (
                            <div
                              key={bIdx}
                              className="bg-[#FFF7ED] border border-[#FDBA74] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#9A3412] flex items-start gap-2"
                            >
                              <AlertCircle
                                className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <div>
                                <span className="font-bold">تعليمات للمدرب فقط: </span>
                                <span>{text}</span>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div
                            key={bIdx}
                            className="bg-white border border-[#E6E1D6] rounded-xl p-4 text-sm text-[#18181B] leading-relaxed whitespace-pre-line"
                          >
                            {text}
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <footer className="no-print border-t border-[#E6E1D6] py-4 px-4 sm:px-6 text-xs text-[#71717A]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>حقيبة ورشة «الأكاذيب المستخبية جوه عقلك» · المدة: 30 دقيقة · 6 مدربين</span>
          <span>جاهز للتقديم عبر البروجكتر والطباعة</span>
        </div>
      </footer>
    </div>
  );
}
