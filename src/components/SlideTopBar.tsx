import { SLIDES } from '../data/workshopData';

interface SlideTopBarProps {
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

export function SlideTopBar({ currentSlide, onSelectSlide }: SlideTopBarProps) {
  const activeSlide = SLIDES[currentSlide];

  return (
    <header className="no-print flex flex-wrap items-center gap-3 px-4 pt-3 pb-2 shrink-0">
      <div
        className="flex-1 flex items-center gap-1 min-w-[180px]"
        role="tablist"
        aria-label="الشرائح"
      >
        {SLIDES.map((slide, idx) => {
          const isSelected = idx === currentSlide;
          const isVisited = idx < currentSlide;
          const bg = isSelected
            ? slide.activeColor
            : isVisited
            ? '#BEF264'
            : '#FFFFFF';

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={slide.tabLabel}
              onClick={() => onSelectSlide(idx)}
              className="flex-1 h-3 border-2 border-[#1A1A1F] rounded-sm transition-colors cursor-pointer"
              style={{ backgroundColor: bg }}
            />
          );
        })}
      </div>

      {currentSlide > 1 && (
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="border-2 border-[#1A1A1F] rounded-lg font-display font-extrabold text-xs sm:text-sm px-3 py-1 whitespace-nowrap"
            style={{
              backgroundColor: activeSlide.pillBg,
              color: activeSlide.pillText,
            }}
          >
            الأكاذيب المستخبية جوه عقلك
          </span>
        </div>
      )}
    </header>
  );
}
