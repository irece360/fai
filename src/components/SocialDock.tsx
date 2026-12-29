import React from 'react';
import { Globe } from 'lucide-react';
import { SOCIAL_LINKS, SocialLink } from '../data/faiData';
import {
  FacebookGlyph,
  InstagramGlyph,
  TikTokGlyph,
  WhatsAppGlyph,
  YouTubeGlyph,
} from './OrganicArtwork';

interface SocialDockProps {
  onOpenWhatsapp: () => void;
}

const renderIcon = (kind: SocialLink['kind']) => {
  switch (kind) {
    case 'instagram':
      return <InstagramGlyph className="w-[18px] h-[18px]" />;
    case 'tiktok':
      return <TikTokGlyph className="w-[18px] h-[18px]" />;
    case 'youtube':
      return <YouTubeGlyph className="w-[18px] h-[18px]" />;
    case 'whatsapp':
      return <WhatsAppGlyph className="w-[18px] h-[18px]" />;
    case 'facebook':
      return <FacebookGlyph className="w-[18px] h-[18px]" />;
    case 'portal':
      return <Globe className="w-[18px] h-[18px]" strokeWidth={1.75} />;
  }
};

export const SocialDock: React.FC<SocialDockProps> = ({ onOpenWhatsapp }) => {
  const mainSocials = SOCIAL_LINKS.slice(0, 5);
  const bottomPortal = SOCIAL_LINKS[5];

  return (
    <nav
      aria-label="Redes sociais da Faculdade Irecê"
      className="dock-shadow fai-teal-gradient-vertical relative flex flex-col items-center rounded-full p-1.5 border border-[#EE6E45]/60"
    >
      <div className="flex flex-col items-center gap-1.5">
        {mainSocials.map((item) => {
          const isAccent = item.accent;
          const commonClass = `group relative flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D827D] ${
            isAccent
              ? 'bg-[#EE6E45] text-white shadow-sm'
              : 'text-[#FAFCFC] hover:bg-white/15'
          }`;

          if (item.kind === 'whatsapp') {
            return (
              <button
                key={item.id}
                type="button"
                onClick={onOpenWhatsapp}
                title={`${item.label} (${item.handle})`}
                aria-label={`${item.label} (${item.handle})`}
                className={commonClass}
              >
                {renderIcon(item.kind)}
              </button>
            );
          }

          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              title={`${item.label} (${item.handle})`}
              aria-label={`${item.label} (${item.handle})`}
              className={commonClass}
            >
              {renderIcon(item.kind)}
            </a>
          );
        })}
      </div>

      <div className="my-2 h-px w-6 bg-white/20" aria-hidden="true" />

      <a
        href={bottomPortal.url}
        target="_blank"
        rel="noreferrer"
        title={`${bottomPortal.label} (${bottomPortal.handle})`}
        aria-label={`${bottomPortal.label} (${bottomPortal.handle})`}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-[#FAFCFC] transition-transform duration-150 hover:scale-105 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
      >
        {renderIcon(bottomPortal.kind)}
      </a>
    </nav>
  );
};
