import React, { useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import {
  EVENTS_PLAYLIST_VIDEOS,
  PRACTICE_PLAYLIST_VIDEOS,
  YOUTUBE_CHANNEL_URL,
} from '../data/faiData';
import { YouTubeGlyph } from './OrganicArtwork';

type VideoTab = 'pratica' | 'evento';

export interface VideoCardItem {
  videoId: string;
  title: string;
}

const PRATICA_SLIDES: VideoCardItem[] = PRACTICE_PLAYLIST_VIDEOS.map((video) => ({
  videoId: video.id,
  title: video.title,
}));

const EVENTO_SLIDES: VideoCardItem[] = EVENTS_PLAYLIST_VIDEOS.map((video) => ({
  videoId: video.id,
  title: video.title,
}));

const VideoThumbCard: React.FC<{
  video: VideoCardItem;
  onSelect: (video: VideoCardItem) => void;
}> = ({ video, onSelect }) => {
  const candidates = [
    `https://i.ytimg.com/vi/${video.videoId}/oar2.jpg`,
    `https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
  ];
  const [thumbStep, setThumbStep] = useState(0);

  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      aria-label={`Assistir ${video.title}`}
      className="soft-card-shadow group relative aspect-[9/16] w-[104px] sm:w-[108px] shrink-0 snap-start overflow-hidden rounded-[16px] border border-white/14 bg-[#042927] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
    >
      <img
        src={candidates[Math.min(thumbStep, candidates.length - 1)]}
        alt={video.title}
        referrerPolicy="no-referrer"
        onError={() => {
          if (thumbStep < candidates.length - 1) {
            setThumbStep((s) => s + 1);
          }
        }}
        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15"
        aria-hidden="true"
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EE6E45]/95 text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
          <Play className="h-4 w-4 ml-0.5 fill-white" />
        </span>
      </span>
    </button>
  );
};

export const VideosSection: React.FC<{
  onSelectVideo: (video: VideoCardItem) => void;
}> = ({ onSelectVideo }) => {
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
          <VideoThumbCard
            key={`${activeTab}-${slide.videoId}`}
            video={slide}
            onSelect={onSelectVideo}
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
