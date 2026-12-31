import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEOS, VideoItem } from '../data/faiData';
import {
  InstagramGlyph,
  TikTokGlyph,
  VideoThumbnailArtwork,
  YouTubeGlyph,
} from './OrganicArtwork';

interface VideosSectionProps {
  onSelectVideo: (video: VideoItem) => void;
}

type VideoFilter = 'pratica' | 'evento';

export const VideosSection: React.FC<VideosSectionProps> = ({ onSelectVideo }) => {
  const [filter, setFilter] = useState<VideoFilter>('pratica');

  const filtered = VIDEOS.filter((v) => v.category === filter);
  const embeddedPlaylists = filtered.filter((v) => Boolean(v.youtubePlaylistId));
  const cardItems = filtered.filter((v) => !v.youtubePlaylistId);

  return (
    <section id="videos" aria-label="Aulas Práticas e Eventos" className="space-y-3">
      {/* Title and Todos tab removed; full-width 2-tab segmented switcher */}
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
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
              filter === tab.id
                ? 'bg-[#FAFCFC] text-[#07524F] shadow-xs'
                : 'text-[#D6F0EE] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {embeddedPlaylists.map((playlist) => (
        <div
          key={playlist.id}
          className="fai-teal-gradient-bar soft-card-shadow overflow-hidden rounded-[22px] border border-white/14 text-[#FAFCFC]"
        >
          <div className="relative aspect-video w-full bg-[#042927]">
            <iframe
              src={`https://www.youtube.com/embed/videoseries?list=${playlist.youtubePlaylistId}&rel=0&modestbranding=1&playsinline=1`}
              title={playlist.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EE6E45] text-white">
                <YouTubeGlyph className="w-3.5 h-3.5" />
              </span>
              <p className="truncate text-[12px] font-semibold text-white">
                {playlist.title}
              </p>
            </div>
            <a
              href={playlist.url}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 text-[11px] font-semibold text-[#D6F0EE] underline-offset-2 hover:text-white hover:underline whitespace-nowrap"
            >
              Ver playlist
            </a>
          </div>
        </div>
      ))}

      {cardItems.length > 0 && (
        <div className={`grid gap-2.5 ${cardItems.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {cardItems.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => onSelectVideo(video)}
              className="group relative aspect-square overflow-hidden rounded-[18px] soft-card-shadow text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
              aria-label={`Abrir ${video.title}`}
            >
              <VideoThumbnailArtwork video={video} />

              <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#07524F]/72 text-white backdrop-blur-xs">
                {video.platform === 'instagram' ? (
                  <InstagramGlyph className="w-2.5 h-2.5" />
                ) : video.platform === 'shorts' || video.platform === 'youtube' ? (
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
      )}
    </section>
  );
};
