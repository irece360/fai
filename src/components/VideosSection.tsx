import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EVENTS_PLAYLIST_VIDEOS,
  PRACTICE_PLAYLIST_VIDEOS,
  YOUTUBE_CHANNEL_URL,
} from '../data/faiData';
import { YouTubeGlyph } from './OrganicArtwork';
import { CleanYouTubePlayer } from './CleanYouTubePlayer';

type VideoTab = 'pratica' | 'evento';

interface VideoSlide {
  videoId: string;
  title: string;
  isPortrait: boolean;
}

const PRATICA_SLIDES: VideoSlide[] = PRACTICE_PLAYLIST_VIDEOS.map((video) => ({
  videoId: video.id,
  title: video.title,
  isPortrait: true,
}));

const EVENTO_SLIDES: VideoSlide[] = EVENTS_PLAYLIST_VIDEOS.map((video) => ({
  videoId: video.id,
  title: video.title,
  isPortrait: true,
}));

export const VideosSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VideoTab>('pratica');
  const rowRef = useRef<HTMLDivElement>(null);

  const slides = activeTab === 'pratica' ? PRATICA_SLIDES : EVENTO_SLIDES;

  const handleTabChange = (tab: VideoTab) => {
    setActiveTab(tab);
    if (rowRef.current) {
      rowRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="videos" aria-label="Aulas Práticas e Eventos" className="space-y-3">
      {/* 2-tab segmented switcher: Aulas Práticas & Eventos */}
      <div
        className="grid w-full grid-cols-2 gap-1 rounded-full bg-[#05413E]/60 border border-white/15 p-1 backdrop-blur-xs"
        role="group"
        aria-label="Filtrar por categoria"
      >
        {(
          [
            { id: 'pratica', label: 'Aulas Práticas' },
            { id: 'evento', label: 'Eventos' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#FAFCFC] text-[#07524F] shadow-xs'
                : 'text-[#D6F0EE] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Horizontal row: 3 compact vertical Shorts frames in line + 4th CTA card peeking ahead */}
      <div
        ref={rowRef}
        className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1"
      >
        {slides.map((slide) => (
          <CleanYouTubePlayer
            key={`${activeTab}-${slide.videoId}`}
            videoId={slide.videoId}
            title={slide.title}
            isPortrait={slide.isPortrait}
            compact
            className="soft-card-shadow aspect-[9/16] w-[104px] sm:w-[108px] shrink-0 snap-start rounded-[16px] border border-white/14"
          />
        ))}

        {/* 4th card: CTA to open YouTube channel and watch more videos */}
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="fai-deep-gradient soft-card-shadow group flex aspect-[9/16] w-[104px] sm:w-[108px] shrink-0 snap-start flex-col items-center justify-center gap-2.5 rounded-[16px] border border-white/18 p-2.5 text-center text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EE6E45] text-white shadow-md transition-transform group-hover:scale-105">
            <YouTubeGlyph className="w-5 h-5" />
          </span>
          <span className="text-[11px] font-bold leading-tight text-white">
            Ver mais no YouTube
          </span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
};
