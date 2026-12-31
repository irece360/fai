import React, { useEffect, useRef, useState } from 'react';
import { Share2, X } from 'lucide-react';
import { SOCIAL_LINKS, SocialLink } from '../data/faiData';
import {
  FacebookGlyph,
  InstagramGlyph,
  TikTokGlyph,
  YouTubeGlyph,
} from './OrganicArtwork';

const renderIcon = (kind: SocialLink['kind']) => {
  switch (kind) {
    case 'instagram':
      return <InstagramGlyph className="w-[16px] h-[16px]" />;
    case 'tiktok':
      return <TikTokGlyph className="w-[16px] h-[16px]" />;
    case 'youtube':
      return <YouTubeGlyph className="w-[16px] h-[16px]" />;
    case 'facebook':
      return <FacebookGlyph className="w-[16px] h-[16px]" />;
    default:
      return null;
  }
};

export const SocialDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mainSocials = SOCIAL_LINKS.filter(
    (item) => item.kind !== 'whatsapp' && item.kind !== 'portal'
  );

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex flex-col items-end">
      {/* Social Menu Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Fechar redes sociais' : 'Abrir redes sociais'}
        title="Redes sociais"
        className={`dock-shadow flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] ${
          open
            ? 'bg-[#EE6E45] text-white'
            : 'bg-[#053A38]/58 text-[#FAFCFC]'
        }`}
      >
        {open ? <X className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
      </button>

      {/* Expandable translucent vertical social dock */}
      {open && (
        <nav
          aria-label="Redes sociais da Faculdade Irecê"
          className="dock-shadow mt-2 flex flex-col items-center gap-1.5 rounded-full bg-[#053A38]/68 p-1.5 backdrop-blur-md"
        >
          {mainSocials.map((item) => {
            const isAccent = item.accent;
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                title={`${item.label} (${item.handle})`}
                aria-label={`${item.label} (${item.handle})`}
                onClick={() => setOpen(false)}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] ${
                  isAccent
                    ? 'bg-[#EE6E45] text-white shadow-sm'
                    : 'text-[#FAFCFC] hover:bg-white/15'
                }`}
              >
                {renderIcon(item.kind)}
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
};
