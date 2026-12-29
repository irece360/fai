import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BANNERS, BannerItem } from '../data/faiData';

interface BannerCarouselProps {
  onSelectBanner: (banner: BannerItem) => void;
}

const themeClasses: Record<BannerItem['theme'], string> = {
  forest: 'fai-deep-gradient text-[#FAFCFC] border border-white/14',
  coral: 'bg-gradient-to-br from-[#EE6E45] to-[#D6542B] text-white',
  emerald: 'bg-gradient-to-br from-[#053D3B] via-[#0A635F] to-[#12938D] text-[#FAFCFC] border border-white/14',
  sand: 'bg-[#FAFCFC] text-[#0A2625]',
};

const ctaClasses: Record<BannerItem['theme'], string> = {
  forest: 'bg-[#EE6E45] text-white hover:bg-[#DC5D35]',
  coral: 'fai-deep-gradient text-white hover:opacity-95',
  emerald: 'bg-[#FAFCFC] text-[#07524F] hover:bg-[#E7F2F1]',
  sand: 'fai-deep-gradient text-[#FAFCFC] hover:opacity-95',
};

const mutedClasses: Record<BannerItem['theme'], string> = {
  forest: 'text-[#D6F0EE]',
  coral: 'text-white/92',
  emerald: 'text-[#D6F0EE]',
  sand: 'text-[#4E6766]',
};

export const BannerCarousel: React.FC<BannerCarouselProps> = ({ onSelectBanner }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = BANNERS[activeIndex];
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % BANNERS.length);

  return (
    <section
      aria-label="Banners institucionais"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[13px] font-semibold tracking-tight text-[#FAFCFC]">
          Destaques Institucionais
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Banner anterior"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAFCFC] text-[#07524F] soft-btn-shadow transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo banner"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAFCFC] text-[#07524F] soft-btn-shadow transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectBanner(current)}
        className={`group soft-card-shadow relative w-full overflow-hidden rounded-[22px] p-5 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] ${themeClasses[current.theme]}`}
      >
        {/* Subtle hexagonal geometric pattern echoing the new brand texture */}
        <svg
          viewBox="0 0 360 140"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-22"
          aria-hidden="true"
        >
          <path d="M308 -10L364 22V86L308 118L252 86V22L308 -10Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M254 58L298 84V136L254 162L210 136V84L254 58Z" fill="currentColor" fillOpacity="0.16" />
          <path d="M342 78L374 96V132L342 150L310 132V96L342 78Z" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex flex-col gap-3">
          <div className="max-w-[92%] space-y-1">
            <p className={`text-[11px] font-medium ${mutedClasses[current.theme]}`}>
              {current.eyebrow}
            </p>
            <h3 className="font-display text-[20px] leading-tight font-bold tracking-tight text-balance">
              {current.title}
            </h3>
            <p className={`text-[12.5px] leading-snug line-clamp-2 ${mutedClasses[current.theme]}`}>
              {current.subtitle}
            </p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full px-4 py-2 text-[12px] font-semibold transition-colors whitespace-nowrap ${ctaClasses[current.theme]}`}
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </button>

      {/* Clean horizontal pagination bars */}
      <div className="flex items-center justify-center gap-2 pt-0.5" role="tablist" aria-label="Selecionar banner">
        {BANNERS.map((banner, idx) => (
          <button
            key={banner.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={banner.title}
            onClick={() => setActiveIndex(idx)}
            className={`h-1 rounded-full transition-all duration-200 ${
              idx === activeIndex ? 'w-7 bg-[#FAFCFC]' : 'w-4 bg-white/30 hover:bg-white/55'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
