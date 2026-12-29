import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEOS, VideoItem } from '../data/faiData';
import { TikTokGlyph, VideoThumbnailArtwork, YouTubeGlyph } from './OrganicArtwork';

interface VideosSectionProps {
  onSelectVideo: (video: VideoItem) => void;
}

type VideoFilter = 'todos' | 'shorts' | 'tiktok';

export const VideosSection: React.FC<VideosSectionProps> = ({ onSelectVideo }) => {
  const [filter, setFilter] = useState<VideoFilter>('todos');

  const filtered = VIDEOS.filter((v) => (filter === 'todos' ? true : v.platform === filter));

  return (
    <section id="videos" aria-label="Vídeos Shorts e TikTok" className="space-y-3">
      <div className="flex items-center justify-between gap-2 px-1">
        <h2 className="text-[13px] font-semibold tracking-tight text-[#FAFCFC]">
          Shorts & TikTok
        </h2>
        <div
          className="flex items-center gap-1 rounded-full bg-[#05413E]/60 border border-white/15 p-0.5 backdrop-blur-xs"
          role="group"
          aria-label="Filtrar vídeos por plataforma"
        >
          {(
            [
              { id: 'todos', label: 'Todos' },
              { id: 'shorts', label: 'Shorts' },
              { id: 'tiktok', label: 'TikTok' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[#FAFCFC] text-[#07524F] shadow-xs'
                  : 'text-[#D6F0EE] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-2.5 ${filtered.length <= 2 ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {filtered.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => onSelectVideo(video)}
            className="group relative aspect-square overflow-hidden rounded-[18px] soft-card-shadow text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
            aria-label={`Assistir ${video.title} (${video.platform === 'shorts' ? 'YouTube Shorts' : 'TikTok'})`}
          >
            <VideoThumbnailArtwork video={video} />

            <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#07524F]/72 text-white backdrop-blur-xs">
              {video.platform === 'shorts' ? (
                <YouTubeGlyph className="w-2.5 h-2.5" />
              ) : (
                <TikTokGlyph className="w-2.5 h-2.5" />
              )}
            </span>

            <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EE6E45] text-white shadow-md">
                <Play className="w-3.5 h-3.5 ml-0.5 fill-white" />
              </span>
            </span>

            <div className="absolute inset-x-0 bottom-0 p-2">
              <p className="text-[10.5px] font-semibold leading-tight text-white line-clamp-2">
                {video.title}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
