import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  Send,
  UserRound,
} from 'lucide-react';
import {
  BannerItem,
  FAI_INSTITUTIONAL,
  FEATURED_MEDIA_TRACKS,
} from './data/faiData';
import {
  HexagonalGridPeeks,
  OrganicPageBackdrop,
  WhatsAppGlyph,
} from './components/OrganicArtwork';
import { SocialDock } from './components/SocialDock';
import { BannerCarousel } from './components/BannerCarousel';
import { VideosSection } from './components/VideosSection';
import { CleanYouTubePlayer } from './components/CleanYouTubePlayer';
import {
  AboutModal,
  AdmissionModal,
  BannerDetailModal,
  CoursesModal,
  EmbeddedPageConfig,
  EmbeddedPageModal,
  WhatsappModal,
} from './components/Modals';

const EMBEDDED_PAGES = {
  vocacional: {
    title: 'Teste Vocacional',
    subtitle: 'Descubra a carreira ideal para você na FAI',
    url: 'https://faifaculdade.github.io/vocacional/',
    loadingLabel: 'Carregando teste vocacional...',
  },
  tour: {
    title: 'Tour Virtual',
    subtitle: 'Explore o campus da Faculdade Irecê',
    url: 'https://faifaculdade.github.io/faivirtual/',
    loadingLabel: 'Carregando tour virtual...',
  },
} satisfies Record<string, EmbeddedPageConfig>;

export default function App() {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [embeddedPage, setEmbeddedPage] = useState<EmbeddedPageConfig | null>(null);
  const [selectedBanner, setSelectedBanner] = useState<BannerItem | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [videoInView, setVideoInView] = useState(false);
  const videoSectionRef = useRef<HTMLElement>(null);

  const activeMedia = FEATURED_MEDIA_TRACKS[mediaIndex];

  useEffect(() => {
    const node = videoSectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVideoInView(true);
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePrevMedia = () => {
    setVideoInView(true);
    setMediaIndex((prev) => (prev - 1 + FEATURED_MEDIA_TRACKS.length) % FEATURED_MEDIA_TRACKS.length);
  };

  const handleCycleMedia = () => {
    setVideoInView(true);
    setMediaIndex((prev) => (prev + 1) % FEATURED_MEDIA_TRACKS.length);
  };

  return (
    <div className="relative min-h-screen w-full text-[#FAFCFC]">
      <OrganicPageBackdrop />

      <div className="mx-auto w-full max-w-[430px] overflow-x-clip pb-8">
        <main id="inicio" className="relative w-full">
          {/* Full-width (100%) Profile Background Banner with bottom radius matching cards */}
          <div className="fai-teal-gradient soft-card-shadow relative h-[210px] w-full overflow-hidden rounded-b-[24px]">
            <img
              src="https://i.imgur.com/enFBx7O.jpeg"
              alt="Background da Faculdade Irecê"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07524F]/35 via-transparent to-[#07524F]/25"
              aria-hidden="true"
            />
          </div>

          {/* Collapsible Social Menu Toggle positioned outside overflow-hidden */}
          <div className="absolute right-4 top-4 z-30">
            <SocialDock />
          </div>

          {/* Profile Section: Circular Avatar overlapping bottom of background by EXACTLY 50% (48px of 96px) */}
          <section className="relative flow-root px-4">
            <div className="flex items-end gap-2.5">
              {/* 100% rounded circular profile image positioned on the left */}
              <div className="relative z-10 -mt-[48px] h-[96px] w-[96px] shrink-0 overflow-hidden rounded-full border-[4px] border-[#FAFCFC] bg-[#0D827D] soft-card-shadow">
                <img
                  src="https://i.imgur.com/1LHvIdm.jpeg"
                  alt="Imagem de perfil da Faculdade Irecê"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Compact action buttons aligned left right in front of the profile image */}
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-start gap-1.5 pb-1.5">
                <button
                  type="button"
                  onClick={() => setWhatsappOpen(true)}
                  className="soft-btn-shadow flex h-[28px] items-center gap-1 rounded-full bg-[#053A38]/88 px-2 text-[10px] font-semibold text-[#FAFCFC] transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] whitespace-nowrap"
                >
                  <WhatsAppGlyph className="w-3 h-3 text-[#EE6E45] shrink-0" />
                  <span>Contato</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAboutOpen(true)}
                  className="soft-btn-shadow flex h-[28px] items-center gap-1 rounded-full bg-[#FAFCFC] px-2 text-[10px] font-semibold text-[#07524F] transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] whitespace-nowrap"
                >
                  <UserRound className="w-3 h-3 text-[#0D827D] shrink-0" />
                  <span>Sobre</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAdmissionOpen(true)}
                  className="soft-btn-shadow flex h-[28px] items-center gap-1 rounded-full bg-[#EE6E45] px-2 text-[10px] font-semibold text-white transition-colors hover:bg-[#D9572F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFCFC] whitespace-nowrap"
                >
                  <GraduationCap className="w-3 h-3 shrink-0" />
                  <span>Como Ingressar</span>
                </button>
              </div>
            </div>

            {/* Identity Block */}
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-[32px] sm:text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-[#FFFFFF] text-balance drop-shadow-xs">
                  {FAI_INSTITUTIONAL.name}
                </h1>
                <span
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EE6E45] text-white shadow-xs"
                  title="Perfil Institucional Verificado"
                  aria-label="Perfil oficial verificado"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
              </div>
              <p className="max-w-[310px] text-[13.5px] font-bold tracking-[0.03em] leading-[1.4] text-[#EFFAF9] uppercase">
                {FAI_INSTITUTIONAL.bio}
              </p>
            </div>

            {/* Horizontal Institutional Banners Area moved here from below */}
            <div className="mt-5">
              <BannerCarousel onSelectBanner={(banner) => setSelectedBanner(banner)} />
            </div>
          </section>

          <div className="mt-5 space-y-5 px-4">
            {/* Asymmetric Bento Row with Hexagonal Geometric Peeks Behind */}
            <section aria-label="Principais acessos" className="relative pt-1">
              <HexagonalGridPeeks />

              <div className="relative z-10 grid grid-cols-[1.08fr_1fr] gap-2.5 items-stretch">
                {/* Left Tall Featured Card — Nossos Cursos */}
                <button
                  type="button"
                  onClick={() => setCoursesOpen(true)}
                  className="fai-deep-gradient group soft-card-shadow relative flex min-h-[244px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/18 p-4 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                >
                  <img
                    src="https://i.imgur.com/OGiSGtr.png"
                    alt="Cursos da Faculdade Irecê"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042624]/92 via-[#042624]/38 to-[#042624]/15"
                    aria-hidden="true"
                  />

                  {/* Orange arrow button moved to top-left (replaces Destaque pill) */}
                  <span
                    className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#EE6E45] text-white shadow-lg transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>

                  {/* Wrapped responsive title & description anchored at bottom */}
                  <div className="relative z-10 mt-auto space-y-1.5">
                    <h2 className="font-display text-[22px] sm:text-[24px] font-bold leading-[1.06] tracking-tight text-white">
                      Nossos
                      <br />
                      Cursos
                    </h2>
                    <p className="text-[11.5px] sm:text-[12px] font-medium leading-snug text-white/92">
                      16 graduações com prática real em Irecê.
                    </p>
                  </div>
                </button>

                {/* Right 4 Stacked Compact Link Cards sized evenly to match Destaque height */}
                <div className="flex flex-col justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(true)}
                    className="soft-card-shadow group flex flex-1 items-center gap-2.5 rounded-[18px] bg-[#FAFCFC]/95 px-2.5 py-2 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#EE6E45]">
                      <GraduationCap className="w-[18px] h-[18px]" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold leading-tight text-[#0A2625] truncate">
                        Vestibular
                      </p>
                      <p className="text-[10px] leading-tight text-[#4E6766] truncate">
                        Use sua nota do ENEM
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={FAI_INSTITUTIONAL.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="soft-card-shadow group flex flex-1 items-center gap-2.5 rounded-[18px] bg-[#FAFCFC]/95 px-2.5 py-2 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="fai-teal-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-[#FAFCFC]">
                      <Building2 className="w-4 h-4" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold leading-tight text-[#0A2625] truncate">
                        Portal do Aluno
                      </p>
                      <p className="text-[10px] leading-tight text-[#4E6766] truncate">
                        Aulas e secretaria
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setEmbeddedPage(EMBEDDED_PAGES.vocacional)}
                    className="soft-card-shadow group flex flex-1 items-center gap-2.5 rounded-[18px] bg-[#FAFCFC]/95 px-2.5 py-2 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#0D827D]">
                      <Compass className="w-[18px] h-[18px]" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold leading-tight text-[#0A2625] truncate">
                        Teste Vocacional
                      </p>
                      <p className="text-[10px] leading-tight text-[#4E6766] truncate">
                        Descubra sua carreira
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmbeddedPage(EMBEDDED_PAGES.tour)}
                    className="soft-card-shadow group flex flex-1 items-center gap-2.5 rounded-[18px] bg-[#FAFCFC]/95 px-2.5 py-2 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#07524F]">
                      <Camera className="w-[18px] h-[18px]" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold leading-tight text-[#0A2625] truncate">
                        Tour Virtual
                      </p>
                      <p className="text-[10px] leading-tight text-[#4E6766] truncate">
                        Conheça nosso campus
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Embedded Watchable 16:9 YouTube Player Card (no titles, no external button, autoplay on scroll) */}
            <section
              ref={videoSectionRef}
              aria-label="Vídeos do YouTube da Faculdade Irecê"
              className="fai-teal-gradient-bar soft-card-shadow overflow-hidden rounded-[22px] border border-white/14 text-[#FAFCFC]"
            >
              <CleanYouTubePlayer
                key={activeMedia.videoId}
                videoId={activeMedia.videoId}
                title={activeMedia.title}
                autoPlayMuted={videoInView}
                onEnded={handleCycleMedia}
                className="aspect-video w-full"
              />

              <div className="flex items-center justify-end gap-1.5 px-3.5 py-2">
                <button
                  type="button"
                  onClick={handlePrevMedia}
                  aria-label="Vídeo anterior"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCycleMedia}
                  aria-label="Próximo vídeo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EE6E45] text-white transition-colors hover:bg-[#D9572F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFCFC]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Editais e Novidades — Direct link to Instagram Channel */}
            <a
              href="https://www.instagram.com/channel/AbaYDNbJw6ezid38/"
              target="_blank"
              rel="noreferrer"
              className="group soft-card-shadow flex items-center gap-3 rounded-[22px] bg-[#FAFCFC] p-3 pl-4 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E3F2F1] text-[#0D827D]">
                <Send className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold text-[#0A2625] truncate">
                  Editais e Novidades
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#4E6766] truncate">
                  Canal oficial no Instagram
                </p>
              </div>
              <span className="flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#EE6E45] px-4 py-2 text-[12px] font-semibold text-white transition-colors group-hover:bg-[#D9572F] whitespace-nowrap">
                <span>Acessar</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>

            {/* Shorts-height YouTube Playlist Carousel */}
            <VideosSection />

            {/* Quiet Institutional Footer */}
            <footer className="pt-2 text-center text-[11.5px] text-[#D2EFED]">
              <p>
                {FAI_INSTITUTIONAL.name} · Irecê, Bahia ·{' '}
                <a
                  href={FAI_INSTITUTIONAL.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-white underline-offset-4 hover:underline"
                >
                  faifaculdade.com.br
                </a>
              </p>
            </footer>
          </div>
        </main>
      </div>

      {/* Interactive Modals / Bottom Sheets */}
      <CoursesModal open={coursesOpen} onClose={() => setCoursesOpen(false)} />
      <WhatsappModal open={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <AdmissionModal open={admissionOpen} onClose={() => setAdmissionOpen(false)} />
      <EmbeddedPageModal page={embeddedPage} onClose={() => setEmbeddedPage(null)} />
      <BannerDetailModal
        banner={selectedBanner}
        onClose={() => setSelectedBanner(null)}
        onOpenCourses={() => setCoursesOpen(true)}
      />
    </div>
  );
}
