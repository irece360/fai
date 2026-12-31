import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToSlide = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
    setActiveIndex(index);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const next = (activeIndex + 1) % BANNERS.length;
      scrollToSlide(next);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeIndex, paused]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < BANNERS.length) {
      setActiveIndex(nextIdx);
    }
  };

  return (
    <section
      aria-label="Banners institucionais"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-2.5"
    >
      {/* Touch-swipeable horizontal scroll-snap carousel (title removed) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-[22px]"
      >
        {BANNERS.map((banner) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => onSelectBanner(banner)}
            className={`group soft-card-shadow relative w-full shrink-0 snap-center overflow-hidden rounded-[22px] p-5 text-left transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] ${themeClasses[banner.theme]}`}
          >
            {/* Subtle hexagonal geometric pattern */}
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
              <div className="max-w-[94%] space-y-1">
                <p className={`text-[11px] font-medium ${mutedClasses[banner.theme]}`}>
                  {banner.eyebrow}
                </p>
                <h3 className="font-display text-[20px] leading-tight font-bold tracking-tight text-balance">
                  {banner.title}
                </h3>
                <p className={`text-[12.5px] leading-snug line-clamp-2 ${mutedClasses[banner.theme]}`}>
                  {banner.subtitle}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full px-4 py-2 text-[12px] font-semibold transition-colors whitespace-nowrap ${ctaClasses[banner.theme]}`}
              >
                <span>{banner.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Horizontal pagination bars */}
      <div className="flex items-center justify-center gap-2 pt-0.5" role="tablist" aria-label="Selecionar banner">
        {BANNERS.map((banner, idx) => (
          <button
            key={banner.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={banner.title}
            onClick={() => scrollToSlide(idx)}
            className={`h-1 rounded-full transition-all duration-200 ${
              idx === activeIndex ? 'w-7 bg-[#FAFCFC]' : 'w-4 bg-white/30 hover:bg-white/55'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
