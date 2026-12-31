import React from 'react';
import { VideoItem } from '../data/faiData';

/** Hexagonal brand mark matching the #0d827d teal gradient aesthetic. */
export const FaiLogoMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="faiLogoTealGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#07524F" />
        <stop offset="60%" stopColor="#0D827D" />
        <stop offset="100%" stopColor="#16A39D" />
      </linearGradient>
    </defs>
    <path
      d="M16 2.2L27.8 9V23L16 29.8L4.2 23V9L16 2.2Z"
      fill="url(#faiLogoTealGrad)"
    />
    <path
      d="M16 8.2L22.7 12.1V19.9L16 23.8L9.3 19.9V12.1L16 8.2Z"
      stroke="#FAFCFC"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="16" r="2.7" fill="#EE6E45" />
  </svg>
);

export const SparkStar: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-4 h-4',
  fill = 'currentColor',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5C12.3 7.8 16.2 11.7 21.5 12C16.2 12.3 12.3 16.2 12 21.5C11.7 16.2 7.8 12.3 2.5 12C7.8 11.7 11.7 7.8 12 2.5Z"
      fill={fill}
    />
  </svg>
);

export const TikTokGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.37-2.47V9.68a5.69 5.69 0 0 0-6.47 5.63A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.04a7.34 7.34 0 0 0 4.29 1.38V7.33a4.28 4.28 0 0 1-3.24-1.51Z" />
  </svg>
);

export const InstagramGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const YouTubeGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM10 15.2V8.8L15.4 12 10 15.2Z" />
  </svg>
);

export const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2a9.93 9.93 0 0 0-8.44 15.16L2 22l4.98-1.56A9.93 9.93 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.96 1.36-.5.06-1.12.09-1.8-.11a16.4 16.4 0 0 1-1.63-.6c-2.87-1.24-4.74-4.14-4.88-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.1 1-2.39.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.6 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.62-.07.17-.19.72-.84.91-1.12.19-.29.38-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
  </svg>
);

export const FacebookGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.6 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.54-1.5h1.64V3.62A22 22 0 0 0 14.4 3.5c-2.37 0-3.99 1.44-3.99 4.1v2.3H7.7v3.1h2.7V21h3.2Z" />
  </svg>
);

/** Rich #0d827d teal gradient page backdrop with subtle hexagonal honeycomb texture. */
export const OrganicPageBackdrop: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10" aria-hidden="true">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          'linear-gradient(160deg, #07524F 0%, #0D827D 42%, #0F8F89 68%, #064643 100%)',
      }}
    />
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 25%, rgba(92, 224, 216, 0.2) 0%, transparent 50%), radial-gradient(circle at 85% 75%, rgba(4, 52, 50, 0.45) 0%, transparent 55%)',
      }}
    />
    <svg className="h-full w-full opacity-[0.38]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern
          id="faiHexGridBg"
          width="56"
          height="97"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.92)"
        >
          <path
            d="M28 0L56 16.2V48.5L28 64.7L0 48.5V16.2L28 0Z M28 64.7V97 M0 48.5L28 64.7L56 48.5"
            fill="none"
            stroke="#C9F3F0"
            strokeWidth="0.9"
            strokeOpacity="0.34"
          />
          <path
            d="M28 11L46 21.5V42.5L28 53L10 42.5V21.5L28 11Z"
            fill="#FFFFFF"
            fillOpacity="0.035"
          />
        </pattern>
        <radialGradient id="hexFadeMask" cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
        </radialGradient>
        <mask id="faiHexSoftMask">
          <rect width="100%" height="100%" fill="url(#hexFadeMask)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#faiHexGridBg)" mask="url(#faiHexSoftMask)" />
    </svg>
  </div>
);

/** Crisp translucent luminous hexagonal clusters peeking behind the bento grid over #0d827d. */
export const HexagonalGridPeeks: React.FC = () => (
  <>
    <svg
      viewBox="0 0 130 160"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -left-6 -top-5 w-24 h-32 opacity-90 -z-0"
    >
      <defs>
        <linearGradient id="hexLeftGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8CEBE5" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M26 8L54 24V56L26 72L-2 56V24L26 8Z" fill="url(#hexLeftGrad)" stroke="#C8F5F2" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M56 54L80 68V96L56 110L32 96V68L56 54Z" fill="#043A38" fillOpacity="0.34" stroke="#8CEBE5" strokeOpacity="0.4" strokeWidth="1.1" />
      <path d="M22 76L44 89V115L22 128L0 115V89L22 76Z" fill="#054240" fillOpacity="0.48" />
      <path d="M74 16L90 25V43L74 52L58 43V25L74 16Z" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.1" />
    </svg>
    <svg
      viewBox="0 0 130 160"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -right-6 -top-6 w-24 h-32 opacity-90 -z-0"
    >
      <defs>
        <linearGradient id="hexRightGrad" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8CEBE5" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M104 6L132 22V54L104 70L76 54V22L104 6Z" fill="url(#hexRightGrad)" stroke="#C8F5F2" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M74 52L98 66V94L74 108L50 94V66L74 52Z" fill="#043A38" fillOpacity="0.3" stroke="#8CEBE5" strokeOpacity="0.38" strokeWidth="1.1" />
      <path d="M108 78L130 91V117L108 130L86 117V91L108 78Z" fill="#054240" fillOpacity="0.48" />
      <path d="M56 18L72 27V45L56 54L40 45V27L56 18Z" stroke="#EE6E45" strokeOpacity="0.58" strokeWidth="1.2" />
    </svg>
  </>
);

/** Refined hexagonal teal gradient cover graphic for the left Bento Featured card ("Nossos Cursos"). */
export const FeaturedCoursesCover: React.FC = () => (
  <svg
    viewBox="0 0 260 280"
    fill="none"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="courseTealBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#19ABA4" />
        <stop offset="45%" stopColor="#0D827D" />
        <stop offset="100%" stopColor="#053B39" />
      </linearGradient>
      <radialGradient id="courseCoralGlow" cx="82%" cy="20%" r="55%">
        <stop offset="0%" stopColor="#EE6E45" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#0D827D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="courseHexScrim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#063F3C" stopOpacity="0.08" />
        <stop offset="55%" stopColor="#063F3C" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#042927" stopOpacity="0.88" />
      </linearGradient>
    </defs>
    <rect width="260" height="280" fill="url(#courseTealBg)" />
    <rect width="260" height="280" fill="url(#courseCoralGlow)" />

    {/* Layered geometric hexagons inside cover */}
    <path d="M188 18L244 50V114L188 146L132 114V50L188 18Z" fill="#FFFFFF" fillOpacity="0.09" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2" />
    <path d="M132 92L180 120V176L132 204L84 176V120L132 92Z" fill="#07524F" fillOpacity="0.52" stroke="#5CE0D8" strokeOpacity="0.32" strokeWidth="1.2" />
    <path d="M74 14L118 40V92L74 118L30 92V40L74 14Z" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.1" />
    <path d="M214 128L254 151V197L214 220L174 197V151L214 128Z" fill="#17A59E" fillOpacity="0.28" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
    <path d="M46 124L82 145V187L46 208L10 187V145L46 124Z" stroke="#EE6E45" strokeOpacity="0.35" strokeWidth="1.2" />
    <path d="M188 44L221 63V101L188 120L155 101V63L188 44Z" stroke="#FFFFFF" strokeOpacity="0.26" strokeWidth="1" />

    <rect width="260" height="280" fill="url(#courseHexScrim)" />
  </svg>
);

/** Distinct hexagonal teal-harmonized cover artwork for the 4 bottom Shorts & TikTok thumbnails. */
export const VideoThumbnailArtwork: React.FC<{ video: VideoItem }> = ({ video }) => {
  const paletteMap = {
    forest: { bg1: '#074C49', bg2: '#0D827D', mid: '#14A39D', accent: '#EE6E45', light: '#EAF6F5' },
    emerald: { bg1: '#0B6662', bg2: '#16A39D', mid: '#48C4BE', accent: '#FAFCFC', light: '#E3F5F4' },
    sand: { bg1: '#D5E7E6', bg2: '#B6D3D2', mid: '#0D827D', accent: '#07524F', light: '#F5FAFA' },
    coral: { bg1: '#EE7D57', bg2: '#D05A34', mid: '#0D827D', accent: '#FAFCFC', light: '#FFEDE6' },
  };
  const c = paletteMap[video.palette];

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`thumbBg-${video.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.bg1} />
          <stop offset="100%" stopColor={c.bg2} />
        </linearGradient>
        <linearGradient id={`thumbScrim-${video.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#053836" stopOpacity="0.06" />
          <stop offset="60%" stopColor="#053836" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#042624" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" fill={`url(#thumbBg-${video.id})`} />
      {video.motif === 'campus' && (
        <>
          <path d="M80 18L128 46V102L80 130L32 102V46L80 18Z" fill={c.light} fillOpacity="0.14" stroke={c.light} strokeOpacity="0.3" strokeWidth="1.2" />
          <path d="M124 8L156 27V65L124 84L92 65V27L124 8Z" fill={c.accent} fillOpacity="0.45" />
          <path d="M36 74L68 92V128L36 146L4 128V92L36 74Z" stroke={c.mid} strokeOpacity="0.7" strokeWidth="1.5" />
        </>
      )}
      {video.motif === 'health' && (
        <>
          <path d="M80 24L122 48V96L80 120L38 96V48L80 24Z" fill={c.light} fillOpacity="0.18" stroke={c.light} strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M80 54V88M63 71H97" stroke={c.light} strokeWidth="6" strokeLinecap="round" />
          <path d="M24 10L50 25V55L24 70L-2 55V25L24 10Z" stroke={c.light} strokeOpacity="0.25" strokeWidth="1.2" />
        </>
      )}
      {video.motif === 'engineering' && (
        <>
          <path d="M80 20L122 44V92L80 116L38 92V44L80 20Z" fill={c.mid} fillOpacity="0.28" stroke={c.accent} strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M122 68L156 88V128L122 148L88 128V88L122 68Z" fill={c.accent} fillOpacity="0.38" />
          <path d="M38 68L72 88V128L38 148L4 128V88L38 68Z" stroke={c.accent} strokeOpacity="0.4" strokeWidth="1.2" />
        </>
      )}
      {video.motif === 'vet' && (
        <>
          <path d="M80 22L124 47V97L80 122L36 97V47L80 22Z" fill={c.mid} fillOpacity="0.34" stroke={c.light} strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M72 72C72 65 80 61 80 68C80 61 88 65 88 72C88 79 80 85 80 85C80 85 72 79 72 72Z" fill={c.light} />
          <path d="M128 8L156 24V56L128 72L100 56V24L128 8Z" stroke={c.light} strokeOpacity="0.3" strokeWidth="1.2" />
        </>
      )}
      {video.motif === 'student' && (
        <>
          <path d="M80 20L124 46V98L80 124L36 98V46L80 20Z" fill={c.light} fillOpacity="0.16" stroke={c.light} strokeOpacity="0.38" strokeWidth="1.4" />
          <path d="M52 64L80 50L108 64L80 78L52 64Z" fill={c.light} fillOpacity="0.9" />
          <path d="M62 71V83C62 86.5 70 91 80 91C90 91 98 86.5 98 83V71L80 80L62 71Z" fill={c.light} fillOpacity="0.72" />
          <path d="M22 10L50 26V58L22 74L-6 58V26L22 10Z" stroke={c.light} strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M132 82L158 97V127L132 142L106 127V97L132 82Z" fill={c.mid} fillOpacity="0.32" />
        </>
      )}
      <rect width="160" height="160" fill={`url(#thumbScrim-${video.id})`} />
    </svg>
  );
};
