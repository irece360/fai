import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  ADMISSION_DOCS,
  ADMISSION_METHODS,
  BannerItem,
  COURSES,
  CourseArea,
  CourseItem,
  FAI_ABOUT_GALLERY,
  FAI_INSTITUTIONAL,
  VideoItem,
  WHATSAPP_DEPARTMENTS,
  buildWhatsappUrl,
} from '../data/faiData';
import {
  FaiLogoMark,
  InstagramGlyph,
  TikTokGlyph,
  VideoThumbnailArtwork,
  WhatsAppGlyph,
  YouTubeGlyph,
} from './OrganicArtwork';

interface SheetShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  headerContent?: React.ReactNode;
  maxWidth?: string;
  overlayClassName?: string;
  shellClassName?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

const SheetShell: React.FC<SheetShellProps> = ({
  open,
  onClose,
  title,
  subtitle,
  headerContent,
  maxWidth = 'max-w-[430px]',
  overlayClassName = 'items-end pt-4',
  shellClassName = 'max-h-[88dvh] rounded-t-[28px]',
  contentClassName = 'overflow-y-auto px-5 py-4',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center bg-[#063A38]/55 backdrop-blur-xs ${overlayClassName}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex w-full flex-col overflow-hidden bg-[#F2F6F6] soft-card-shadow ${shellClassName} ${maxWidth}`}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-[#0D827D]/25" aria-hidden="true" />
        <div className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-b border-[#0D827D]/10 bg-[#F2F6F6] px-5 pt-3.5 pb-3">
          {headerContent ? (
            <div className="min-w-0 flex-1">{headerContent}</div>
          ) : (
            <div className="min-w-0">
              <h3 className="font-display text-[20px] sm:text-[22px] font-bold leading-tight text-[#0A2625] truncate">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-0.5 text-[12px] sm:text-[12.5px] text-[#4E6766] truncate">{subtitle}</p>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAFCFC] text-[#07524F] soft-btn-shadow transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className={contentClassName}>{children}</div>
      </div>
    </div>
  );
};

const ImageSlider: React.FC<{
  images: string[];
  altPrefix: string;
  resetKey: string;
}> = ({ images, altPrefix, resetKey }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [resetKey]);

  const goTo = (index: number) => {
    const el = scrollRef.current;
    if (!el || images.length === 0) return;
    const bounded = (index + images.length) % images.length;
    el.scrollTo({ left: bounded * el.clientWidth, behavior: 'smooth' });
    setActiveSlide(bounded);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next !== activeSlide && next >= 0 && next < images.length) {
      setActiveSlide(next);
    }
  };

  const compactDots = images.length > 8;

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-[20px] bg-[#042927] soft-card-shadow">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {images.map((imgUrl, idx) => (
            <div
              key={`${resetKey}-slide-${idx}`}
              className="relative aspect-[2/1] w-full shrink-0 snap-center overflow-hidden bg-[#063A38]"
            >
              <img
                src={imgUrl}
                alt={`${altPrefix} — imagem ${idx + 1} de ${images.length}`}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-[#042927]/70 px-2.5 py-0.5 text-[10.5px] font-semibold tabular-nums text-white backdrop-blur-xs">
          {activeSlide + 1} / {images.length}
        </span>

        <button
          type="button"
          onClick={() => goTo(activeSlide - 1)}
          aria-label="Imagem anterior"
          className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#042927]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#042927]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => goTo(activeSlide + 1)}
          aria-label="Próxima imagem"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#042927]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#042927]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div
        className={`flex items-center ${compactDots ? 'justify-start overflow-x-auto no-scrollbar gap-1 px-1' : 'justify-center gap-1.5'}`}
        role="tablist"
        aria-label={`Imagens de ${altPrefix}`}
      >
        {images.map((_, idx) => (
          <button
            key={`${resetKey}-dot-${idx}`}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Ver imagem ${idx + 1} de ${images.length}`}
            onClick={() => goTo(idx)}
            className={`shrink-0 rounded-full transition-all duration-200 ${
              compactDots
                ? idx === activeSlide
                  ? 'h-1.5 w-4 bg-[#0D827D]'
                  : 'h-1.5 w-1.5 bg-[#0D827D]/25 hover:bg-[#0D827D]/50'
                : idx === activeSlide
                ? 'h-1 w-6 bg-[#0D827D]'
                : 'h-1 w-3 bg-[#0D827D]/25 hover:bg-[#0D827D]/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* ---------------- Courses Modal ---------------- */
export const CoursesModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [area, setArea] = useState<CourseArea>('Todos');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CourseItem | null>(null);

  const areas: CourseArea[] = ['Todos', 'Saúde', 'Engenharia', 'Direito & Negócios'];

  const filtered = COURSES.filter((course) => {
    const matchArea = area === 'Todos' || course.area === area;
    const matchQuery =
      query.trim() === '' ||
      course.name.toLowerCase().includes(query.toLowerCase()) ||
      course.description.toLowerCase().includes(query.toLowerCase());
    return matchArea && matchQuery;
  });

  return (
    <SheetShell
      open={open}
      onClose={() => {
        setSelected(null);
        onClose();
      }}
      title={selected ? selected.name : 'Cursos de Graduação'}
      subtitle="16 formações reconhecidas na Faculdade Irecê · Nota 4 no MEC"
      headerContent={
        selected ? (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#07524F] transition-colors hover:text-[#0D827D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] rounded-full py-1"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>Voltar à lista de Cursos</span>
          </button>
        ) : undefined
      }
    >
      <div className="space-y-4">
        {selected ? (
          <div className="space-y-3.5">
            {/* 5-image slide positioned at top of course detail view (20% shorter) */}
            <ImageSlider
              images={selected.gallery.slice(0, 5)}
              altPrefix={selected.name}
              resetKey={selected.id}
            />

            <div className="space-y-4 rounded-[22px] bg-[#FAFCFC] p-5 soft-card-shadow">
              <div>
                <p className="text-[12px] text-[#4E6766]">
                  {selected.area} · {selected.degree} · {selected.modality}
                </p>
                <h4 className="mt-1 font-display text-[24px] font-bold text-[#0A2625]">
                  {selected.name}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#2D4746]">
                  {selected.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#0D827D]/10 pt-3 text-[12.5px] text-[#4E6766]">
                <span>Duração: <strong className="text-[#0A2625]">{selected.duration}</strong></span>
                <span>Turno: <strong className="text-[#0A2625]">{selected.shift}</strong></span>
              </div>
              <a
                href={buildWhatsappUrl(
                  FAI_INSTITUTIONAL.whatsappMain,
                  `Olá! Gostaria de saber mais sobre o curso de ${selected.name} na Faculdade Irecê.`
                )}
                target="_blank"
                rel="noreferrer"
                className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
              >
                <WhatsAppGlyph className="w-4 h-4 text-[#EE6E45]" />
                <span>Saiba mais sobre {selected.name}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4E6766]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar curso (ex: Direito, Odontologia...)"
                className="w-full rounded-full bg-[#FAFCFC] py-2.5 pl-10 pr-4 text-[13px] text-[#0A2625] placeholder:text-[#4E6766]/80 border border-[#0D827D]/15 focus:border-[#0D827D] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {areas.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setArea(item)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    area === item
                      ? 'fai-teal-gradient text-[#FAFCFC]'
                      : 'bg-[#FAFCFC] text-[#4E6766] hover:text-[#0A2625] border border-[#0D827D]/12'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filtered.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelected(course)}
                  className="group flex w-full items-center gap-3 rounded-[18px] bg-[#FAFCFC] p-2.5 pr-3.5 text-left soft-btn-shadow transition-transform hover:-translate-y-0.5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#0D827D]/10">
                    <img
                      src={course.thumbnail}
                      alt={course.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-[#0A2625] truncate">
                      {course.name}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#4E6766] truncate">
                      {course.area} · {course.duration} · {course.shift}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E4F0EF] text-[#07524F] transition-colors group-hover:bg-[#EE6E45] group-hover:text-white">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-6 text-center text-[13px] text-[#4E6766]">
                  Nenhum curso encontrado para &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </SheetShell>
  );
};

/* ---------------- WhatsApp Modal ---------------- */
export const WhatsappModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => (
  <SheetShell
    open={open}
    onClose={onClose}
    title="Fale pelo WhatsApp"
    subtitle="Escolha o setor da Faculdade Irecê para iniciar a conversa"
  >
    <div className="space-y-2.5">
      {WHATSAPP_DEPARTMENTS.map((dept) => (
        <a
          key={dept.id}
          href={buildWhatsappUrl(dept.phone, dept.message)}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3.5 rounded-[20px] bg-[#FAFCFC] p-4 soft-btn-shadow transition-transform hover:-translate-y-0.5"
        >
          <span className="fai-teal-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#FAFCFC] transition-transform group-hover:scale-105">
            <WhatsAppGlyph className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-[#0A2625] truncate">{dept.name}</p>
            <p className="text-[12px] text-[#4E6766] truncate">{dept.subtitle}</p>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0D827D]" />
        </a>
      ))}

      <div className="mt-4 flex items-center justify-between rounded-[18px] bg-[#E2EEED] px-4 py-3 text-[12px] text-[#4E6766]">
        <span className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#0D827D]" />
          {FAI_INSTITUTIONAL.hours}
        </span>
      </div>
    </div>
  </SheetShell>
);

/* ---------------- About & Share Modal ---------------- */
export const AboutModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onOpenMap?: () => void;
}> = ({ open, onClose, onOpenMap }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SheetShell
      open={open}
      onClose={onClose}
      title="Sobre a Faculdade Irecê"
      subtitle="Referência em ensino superior no centro-norte baiano"
    >
      <div className="space-y-4">
        {/* 20-image slide at top of About modal matching individual course detail view */}
        <ImageSlider
          images={FAI_ABOUT_GALLERY}
          altPrefix="Faculdade Irecê"
          resetKey={open ? 'about-open' : 'about-closed'}
        />

        <div className="rounded-[22px] bg-[#FAFCFC] p-5 text-[#0A2625] soft-btn-shadow">
          <div className="flex items-center gap-3">
            <FaiLogoMark className="w-9 h-9 shrink-0" />
            <div>
              <h4 className="font-display text-[20px] font-bold text-[#0A2625]">Faculdade Irecê — FAI</h4>
              <p className="text-[12px] text-[#4E6766]">Nota 4 no MEC · 16 cursos de graduação</p>
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-[#2D4746]">
            A Faculdade Irecê, FAI, é uma instituição particular de Ensino Superior com sede no município de Irecê/BA e mantida pelo Grupo Cometa de Educação.
          </p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-[#2D4746]">
            Nossa missão é ofertar à sociedade uma educação superior qualificada para o mundo do trabalho, pautada em princípios éticos, para a formação de profissionais críticos que possam contribuir para a transformação, desenvolvimento econômico e social da região e do país.
          </p>
        </div>

        <div className="px-1 text-[13px] text-[#0A2625]">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EE6E45]" />
            <div className="min-w-0 flex-1 space-y-1">
              <button
                type="button"
                onClick={onOpenMap}
                className="text-left leading-snug text-[#0A2625] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] rounded-xs"
              >
                {FAI_INSTITUTIONAL.address}
              </button>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold">
                {onOpenMap && (
                  <button
                    type="button"
                    onClick={onOpenMap}
                    className="inline-flex items-center gap-1 text-[#0D827D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] rounded-xs"
                  >
                    <span>Ver mapa aqui</span>
                  </button>
                )}
                <a
                  href={FAI_INSTITUTIONAL.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#EE6E45] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] rounded-xs"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-2 rounded-full bg-[#FAFCFC] px-4 py-2.5 text-[12.5px] font-semibold text-[#0A2625] soft-btn-shadow transition-colors hover:bg-[#E4F0EF]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#0D827D]" />
                <span>Link copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#0D827D]" />
                <span>Copiar link</span>
              </>
            )}
          </button>
          <a
            href={FAI_INSTITUTIONAL.website}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#EE6E45] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#D9572F]"
          >
            <Share2 className="w-4 h-4" />
            <span>Visitar site</span>
          </a>
        </div>
      </div>
    </SheetShell>
  );
};

/* ---------------- Video Preview Modal ---------------- */
export const VideoModal: React.FC<{
  video: VideoItem | null;
  onClose: () => void;
}> = ({ video, onClose }) => {
  const platformName =
    video?.platform === 'instagram'
      ? 'Instagram'
      : video?.platform === 'youtube'
      ? 'YouTube'
      : video?.platform === 'shorts'
      ? 'YouTube Shorts'
      : 'TikTok';

  return (
    <SheetShell
      open={Boolean(video)}
      onClose={onClose}
      title={video ? video.title : ''}
      subtitle={video ? `${platformName} · ${video.handle}` : ''}
      maxWidth={video?.youtubePlaylistId ? 'max-w-[430px]' : 'max-w-[390px]'}
    >
      {video && (
        <div className="space-y-4">
          {video.youtubePlaylistId ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-[#042927] soft-card-shadow">
              <iframe
                src={`https://www.youtube.com/embed/videoseries?list=${video.youtubePlaylistId}&rel=0&modestbranding=1&playsinline=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="relative mx-auto aspect-[9/13] w-full max-w-[270px] overflow-hidden rounded-[24px] soft-card-shadow">
              <VideoThumbnailArtwork video={video} />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 text-white">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold">
                  {video.platform === 'instagram' ? (
                    <InstagramGlyph className="w-4 h-4" />
                  ) : video.platform === 'shorts' || video.platform === 'youtube' ? (
                    <YouTubeGlyph className="w-4 h-4" />
                  ) : (
                    <TikTokGlyph className="w-4 h-4" />
                  )}
                  {video.platform === 'instagram'
                    ? 'Instagram'
                    : video.platform === 'youtube'
                    ? 'YouTube'
                    : video.platform === 'shorts'
                    ? 'Shorts'
                    : 'TikTok'}
                </span>
                <span className="text-[11.5px] font-medium tabular-nums text-white/90">
                  {video.duration}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-[20px] leading-tight font-bold">
                  {video.title}
                </p>
                <p className="mt-1 text-[12px] text-white/85">{video.subtitle}</p>
                <p className="mt-2 text-[11px] text-white/75 tabular-nums">
                  {video.platform === 'instagram'
                    ? `Destaque · ${video.handle}`
                    : `${video.views} visualizações · ${video.handle}`}
                </p>
              </div>
            </div>
          )}

          <a
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
          >
            <span>Abrir no {platformName}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </SheetShell>
  );
};

/* ---------------- Banner Detail Modal ---------------- */
export const BannerDetailModal: React.FC<{
  banner: BannerItem | null;
  onClose: () => void;
  onOpenCourses: () => void;
}> = ({ banner, onClose, onOpenCourses }) => (
  <SheetShell
    open={Boolean(banner)}
    onClose={onClose}
    title={banner ? banner.title : ''}
    subtitle={banner ? banner.eyebrow : ''}
  >
    {banner && (
      <div className="space-y-4">
        <p className="text-[14px] leading-relaxed text-[#2D4746]">{banner.subtitle}</p>
        <ul className="space-y-2 rounded-[20px] bg-[#FAFCFC] p-4 soft-btn-shadow">
          {banner.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[13px] text-[#0A2625]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D827D]/14 text-[#0D827D]">
                <Check className="w-3 h-3" strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {banner.ctaAction === 'courses' ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCourses();
            }}
            className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
          >
            <span>Explorar cursos da FAI</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <a
            href={
              banner.ctaAction === 'whatsapp'
                ? buildWhatsappUrl(
                    FAI_INSTITUTIONAL.whatsappMain,
                    banner.whatsappPreset ?? 'Olá! Gostaria de mais informações sobre a Faculdade Irecê.'
                  )
                : banner.ctaUrl || FAI_INSTITUTIONAL.website
            }
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EE6E45] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#D9572F]"
          >
            <WhatsAppGlyph className="w-4 h-4" />
            <span>{banner.ctaLabel} pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        )}
      </div>
    )}
  </SheetShell>
);

/* ---------------- Embedded Short / Event Video Modal ---------------- */
export interface ShortVideoItem {
  videoId: string;
  title: string;
}

export const ShortVideoModal: React.FC<{
  video: ShortVideoItem | null;
  onClose: () => void;
}> = ({ video, onClose }) => {
  const originParam =
    typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  return (
    <SheetShell
      open={Boolean(video)}
      onClose={onClose}
      title={video?.title ?? ''}
      subtitle="Faculdade Irecê · YouTube"
      maxWidth="max-w-[390px]"
      overlayClassName="items-center p-3 sm:p-6"
      shellClassName="max-h-[calc(100dvh-24px)] rounded-[28px]"
      contentClassName="flex flex-col items-center gap-3 overflow-y-auto px-4 py-4"
    >
      {video && (
        <>
          <div className="relative aspect-[9/16] w-full max-w-[320px] max-h-[66dvh] overflow-hidden rounded-[20px] bg-[#042927] soft-card-shadow">
            <iframe
              key={video.videoId}
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=0&controls=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${originParam}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <a
            href={`https://www.youtube.com/shorts/${video.videoId}`}
            target="_blank"
            rel="noreferrer"
            className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
          >
            <span>Abrir no YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </>
      )}
    </SheetShell>
  );
};

/* ---------------- Embedded Internal Page Modal ---------------- */
export interface EmbeddedPageConfig {
  title: string;
  subtitle: string;
  url: string;
  externalUrl?: string;
  loadingLabel: string;
  externalLabel?: string;
  maxWidth?: string;
  virtualWidth?: number;
  centered?: boolean;
}

export const EmbeddedPageModal: React.FC<{
  page: EmbeddedPageConfig | null;
  onClose: () => void;
}> = ({ page, onClose }) => {
  const [loaded, setLoaded] = useState(false);
  const frameBoxRef = useRef<HTMLDivElement>(null);
  const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setLoaded(false);
  }, [page?.url]);

  useEffect(() => {
    const el = frameBoxRef.current;
    if (!el || !page) return;
    const updateSize = () => {
      setBoxSize({ width: el.clientWidth, height: el.clientHeight });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [page]);

  const virtualWidth = page?.virtualWidth;
  const shouldZoom =
    Boolean(virtualWidth) && boxSize.width > 0 && boxSize.width < (virtualWidth ?? 0);
  const scale = shouldZoom && virtualWidth ? boxSize.width / virtualWidth : 1;
  const iframeStyle: React.CSSProperties | undefined =
    shouldZoom && virtualWidth
      ? {
          width: `${virtualWidth}px`,
          height: `${boxSize.height > 0 ? Math.ceil(boxSize.height / scale) : 640}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }
      : undefined;

  return (
    <SheetShell
      open={Boolean(page)}
      onClose={onClose}
      title={page?.title ?? ''}
      subtitle={page?.subtitle}
      maxWidth={page?.maxWidth ?? 'max-w-[430px]'}
      overlayClassName={
        page?.centered ? 'items-center p-2.5 sm:p-6' : 'items-end pt-4 sm:items-center sm:p-6'
      }
      shellClassName={
        page?.centered
          ? 'h-[min(86dvh,780px)] max-h-[calc(100dvh-20px)] rounded-[24px] sm:rounded-[28px]'
          : 'h-[min(88dvh,780px)] max-h-[calc(100dvh-20px)] rounded-t-[28px] sm:rounded-[28px]'
      }
      contentClassName="flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      {page && (
        <>
          <div
            ref={frameBoxRef}
            className="relative z-0 min-h-0 w-full flex-1 overflow-hidden isolate bg-[#042927]"
          >
            {!loaded && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 text-[#D6F0EE]">
                <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#D6F0EE]/30 border-t-[#EE6E45]" />
                <span className="text-[12px] font-medium">{page.loadingLabel}</span>
              </div>
            )}
            <iframe
              key={page.url}
              src={page.url}
              title={page.title}
              onLoad={() => setLoaded(true)}
              allow="fullscreen; accelerometer; gyroscope; magnetometer; xr-spatial-tracking"
              allowFullScreen
              style={iframeStyle}
              className={
                shouldZoom
                  ? 'absolute left-0 top-0 z-10 border-0'
                  : 'relative z-10 block h-full w-full border-0'
              }
            />
          </div>

          <div className="relative z-30 shrink-0 border-t border-[#0D827D]/10 bg-[#F2F6F6] px-4 py-2.5">
            <a
              href={page.externalUrl ?? page.url}
              target="_blank"
              rel="noreferrer"
              className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
            >
              <span>{page.externalLabel ?? 'Abrir em tela cheia'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </>
      )}
    </SheetShell>
  );
};

/* ---------------- Admission Modal (Como Ingressar) ---------------- */
export const AdmissionModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => (
  <SheetShell
    open={open}
    onClose={onClose}
    title="Como Ingressar na FAI"
    subtitle="Escolha a melhor forma de começar sua graduação"
  >
    <div className="space-y-3.5">
      {ADMISSION_METHODS.map((method) => (
        <div
          key={method.id}
          className="space-y-3 rounded-[20px] bg-[#FAFCFC] p-4 soft-btn-shadow"
        >
          <div className="space-y-1">
            <h4 className="font-display text-[19px] font-bold leading-tight text-[#0A2625]">
              {method.title}
            </h4>
            <p className="text-[12.5px] leading-relaxed text-[#4E6766]">
              {method.description}
            </p>
          </div>

          <ul className="space-y-1.5">
            {method.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[12px] text-[#0A2625]">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0D827D]/14 text-[#0D827D]">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.8} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={buildWhatsappUrl(FAI_INSTITUTIONAL.whatsappMain, method.whatsappMessage)}
            target="_blank"
            rel="noreferrer"
            className="fai-teal-gradient flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] font-semibold text-[#FAFCFC] transition-opacity hover:opacity-95"
          >
            <WhatsAppGlyph className="w-3.5 h-3.5 text-[#EE6E45]" />
            <span>{method.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      ))}

      <div className="space-y-2.5 rounded-[20px] bg-[#E2EEED] p-4">
        <div className="flex items-center gap-2 text-[#07524F]">
          <GraduationCap className="w-4 h-4 shrink-0" />
          <p className="text-[12.5px] font-bold">Documentos para matrícula</p>
        </div>
        <ul className="space-y-1.5">
          {ADMISSION_DOCS.map((doc) => (
            <li key={doc} className="flex items-start gap-2 text-[12px] text-[#2D4746]">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D827D]" aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={buildWhatsappUrl(
          FAI_INSTITUTIONAL.whatsappMain,
          'Olá! Gostaria de falar com a equipe de matrículas da Faculdade Irecê.'
        )}
        target="_blank"
        rel="noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EE6E45] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#D9572F]"
      >
        <WhatsAppGlyph className="w-4 h-4" />
        <span>Falar com a equipe de matrículas</span>
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  </SheetShell>
);



