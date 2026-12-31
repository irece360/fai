import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface CleanYouTubePlayerProps {
  videoId: string;
  title: string;
  /** Starts playing muted automatically (used when scrolled into view). */
  autoPlayMuted?: boolean;
  /** Smaller button styling for compact Shorts cards. */
  compact?: boolean;
  /** Use vertical Shorts thumbnail (oar2.jpg) when available. */
  isPortrait?: boolean;
  /** Called once when the video finishes playing. */
  onEnded?: () => void;
  className?: string;
}

export const CleanYouTubePlayer: React.FC<CleanYouTubePlayerProps> = ({
  videoId,
  title,
  autoPlayMuted = false,
  compact = false,
  isPortrait = false,
  onEnded,
  className = '',
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const onEndedRef = useRef(onEnded);
  const endedFiredRef = useRef(false);
  const [started, setStarted] = useState(autoPlayMuted);
  const [playing, setPlaying] = useState(autoPlayMuted);
  const [thumbStep, setThumbStep] = useState(0);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    endedFiredRef.current = false;
  }, [videoId]);

  const thumbCandidates = useMemo(
    () =>
      isPortrait
        ? [
            `https://i.ytimg.com/vi/${videoId}/oar2.jpg`,
            `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          ]
        : [
            `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          ],
    [videoId, isPortrait]
  );

  // If the parent flips autoPlayMuted to true (e.g. IntersectionObserver), boot playback.
  useEffect(() => {
    if (autoPlayMuted && !started) {
      setStarted(true);
      setPlaying(true);
    }
  }, [autoPlayMuted, started]);

  // Listen for YouTube player state changes so ending a video restores the thumbnail or advances to the next video.
  useEffect(() => {
    if (!started) return;
    const handlePlayerState = (state: number) => {
      // 0 = ended, 1 = playing, 2 = paused
      if (state === 0) {
        setPlaying(false);
        if (!endedFiredRef.current) {
          endedFiredRef.current = true;
          onEndedRef.current?.();
        }
      } else if (state === 2) {
        setPlaying(false);
      } else if (state === 1) {
        endedFiredRef.current = false;
        setPlaying(true);
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data?.event === 'infoDelivery' && typeof data?.info?.playerState === 'number') {
          handlePlayerState(data.info.playerState);
        } else if (data?.event === 'onStateChange' && typeof data?.info === 'number') {
          handlePlayerState(data.info);
        }
      } catch {
        // Ignore unrelated postMessage payloads.
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [started]);

  const sendCommand = (func: 'playVideo' | 'pauseVideo') => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      '*'
    );
  };

  const handleToggle = () => {
    if (!started) {
      endedFiredRef.current = false;
      setStarted(true);
      setPlaying(true);
      return;
    }
    if (playing) {
      sendCommand('pauseVideo');
      setPlaying(false);
    } else {
      endedFiredRef.current = false;
      sendCommand('playVideo');
      setPlaying(true);
    }
  };

  const handleIframeLoad = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening', id: videoId, channel: 'widget' }),
      '*'
    );
  };

  const originParam =
    typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  const embedSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=${
    autoPlayMuted ? 1 : 0
  }&controls=0&rel=0&playsinline=1&fs=0&disablekb=1&iv_load_policy=3&enablejsapi=1${originParam}`;

  const currentThumb = thumbCandidates[Math.min(thumbStep, thumbCandidates.length - 1)];

  return (
    <div className={`group relative overflow-hidden bg-[#042927] ${className}`}>
      {/* Real YouTube iframe mounted only when playback starts (keeps controls=0 and no extra UI) */}
      {started && (
        <iframe
          ref={iframeRef}
          src={embedSrc}
          title={title}
          onLoad={handleIframeLoad}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="h-full w-full border-0 pointer-events-none"
        />
      )}

      {/* Clean thumbnail cover displayed while idle or paused — hides YouTube title/channel overlays */}
      {!playing && (
        <img
          src={currentThumb}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => {
            if (thumbStep < thumbCandidates.length - 1) {
              setThumbStep((s) => s + 1);
            }
          }}
          className="absolute inset-0 z-10 h-full w-full object-cover object-center"
        />
      )}

      {/* Subtle scrim only when paused so the Play icon pops cleanly */}
      {!playing && (
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-black/25"
          aria-hidden="true"
        />
      )}

      {/* Single minimal Play / Pause button covering tap area */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={playing ? `Pausar ${title}` : `Reproduzir ${title}`}
        className="absolute inset-0 z-20 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EE6E45]"
      >
        <span
          className={`flex items-center justify-center rounded-full text-white transition-all duration-200 ${
            compact ? 'h-9 w-9' : 'h-12 w-12'
          } ${
            playing
              ? 'bg-[#042927]/45 backdrop-blur-xs opacity-65 group-hover:opacity-100'
              : 'bg-[#EE6E45]/95 shadow-lg group-hover:scale-105'
          }`}
        >
          {playing ? (
            <Pause className={compact ? 'h-4 w-4 fill-white' : 'h-5 w-5 fill-white'} />
          ) : (
            <Play
              className={
                compact ? 'h-4 w-4 ml-0.5 fill-white' : 'h-5 w-5 ml-0.5 fill-white'
              }
            />
          )}
        </span>
      </button>
    </div>
  );
};
