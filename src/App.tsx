import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Camera,
  Check,
  ChevronRight,
  GraduationCap,
  MoreHorizontal,
  Send,
  UserRound,
} from 'lucide-react';
import {
  BannerItem,
  FAI_INSTITUTIONAL,
  FEATURED_MEDIA_TRACKS,
  VideoItem,
} from './data/faiData';
import {
  FeaturedCoursesCover,
  HexagonalGridPeeks,
  OrganicPageBackdrop,
  SparkStar,
  WhatsAppGlyph,
} from './components/OrganicArtwork';
import { SocialDock } from './components/SocialDock';
import { BannerCarousel } from './components/BannerCarousel';
import { VideosSection } from './components/VideosSection';
import {
  AboutModal,
  BannerDetailModal,
  CoursesModal,
  VideoModal,
  WhatsappModal,
} from './components/Modals';

export default function App() {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [selectedBanner, setSelectedBanner] = useState<BannerItem | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [newsletterContact, setNewsletterContact] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const activeMedia = FEATURED_MEDIA_TRACKS[mediaIndex];

  const handleCycleMedia = () => {
    setMediaIndex((prev) => (prev + 1) % FEATURED_MEDIA_TRACKS.length);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterContact.trim();
    if (!cleaned) {
      setWhatsappOpen(true);
      return;
    }
    setNewsletterSent(true);
    window.setTimeout(() => {
      setNewsletterSent(false);
      setNewsletterContact('');
    }, 3500);
  };

  return (
    <div className="relative min-h-screen w-full text-[#FAFCFC]">
      <OrganicPageBackdrop />

      <div className="mx-auto w-full max-w-[430px] overflow-x-clip pb-8">
        <main id="inicio" className="relative w-full">
          {/* Full-width (100%) Profile Background Banner ending at half the height of the profile avatar */}
          <div className="fai-teal-gradient relative h-[210px] w-full overflow-hidden">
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

            {/* Top Right Options Button (FAI Links removed) */}
            <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-end px-4 pt-3">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                aria-label="Mais opções e informações da FAI"
                className="soft-btn-shadow flex h-10 w-10 items-center justify-center rounded-full bg-[#FAFCFC]/92 text-[#07524F] backdrop-blur-md transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </header>
          </div>

          {/* Iconic Floating Right Vertical Social Dock */}
          <div className="absolute right-3 top-[64px] z-20">
            <SocialDock onOpenWhatsapp={() => setWhatsappOpen(true)} />
          </div>

          {/* Profile Section: Circular Avatar overlapping bottom of background by EXACTLY 50% (48px of 96px) */}
          <section className="relative flow-root px-4">
            {/* 100% rounded circular profile image positioned on the left */}
            <div className="relative z-10 -mt-[48px] h-[96px] w-[96px] overflow-hidden rounded-full border-[4px] border-[#FAFCFC] bg-[#0D827D] soft-card-shadow">
              <img
                src="https://i.imgur.com/1LHvIdm.jpeg"
                alt="Imagem de perfil da Faculdade Irecê"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Identity Block */}
            <div className="mt-3 space-y-1.5 pr-16">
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
              <p className="text-[13.5px] font-medium text-[#D8F2F0]">
                {FAI_INSTITUTIONAL.tagline}
              </p>
              <p className="max-w-[310px] pt-0.5 text-[13.5px] font-bold tracking-[0.03em] leading-[1.4] text-[#EFFAF9] uppercase">
                {FAI_INSTITUTIONAL.bio}
              </p>
            </div>

            {/* Primary Dual Action Pills */}
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setWhatsappOpen(true)}
                className="fai-deep-gradient soft-btn-shadow group flex min-h-[46px] flex-1 items-center justify-between gap-2 rounded-full border border-white/15 px-5 py-3 text-[13.5px] font-medium text-[#FAFCFC] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] whitespace-nowrap"
              >
                <span className="flex items-center gap-2">
                  <WhatsAppGlyph className="w-4 h-4 text-[#EE6E45] shrink-0" />
                  <span>Falar no WhatsApp</span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="soft-btn-shadow flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FAFCFC] px-5 py-3 text-[13.5px] font-medium text-[#07524F] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45] whitespace-nowrap shrink-0"
              >
                <UserRound className="w-4 h-4 text-[#0D827D] shrink-0" />
                <span>Sobre a FAI</span>
              </button>
            </div>
          </section>

          <div className="mt-5 space-y-5 px-4">
            {/* Asymmetric Bento Row with Hexagonal Geometric Peeks Behind */}
            <section aria-label="Principais acessos" className="relative pt-1">
              <HexagonalGridPeeks />

              <div className="relative z-10 grid grid-cols-[1.06fr_1fr] gap-3 items-stretch">
                {/* Left Tall Featured Card — Nossos Cursos */}
                <button
                  type="button"
                  onClick={() => setCoursesOpen(true)}
                  className="group soft-card-shadow relative flex min-h-[214px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/18 p-4 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                >
                  <FeaturedCoursesCover />

                  <div className="relative z-10 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FAFCFC]/92 px-2.5 py-1 text-[11px] font-semibold text-[#07524F] backdrop-blur-xs">
                    <SparkStar className="w-3 h-3 text-[#EE6E45]" />
                    <span>Destaque</span>
                  </div>

                  <div className="relative z-10 space-y-1 pr-10">
                    <h2 className="font-display text-[22px] font-bold leading-[1.08] tracking-tight text-white">
                      Nossos
                      <br />
                      Cursos
                    </h2>
                    <p className="text-[11px] leading-snug text-white/88">
                      16 graduações com prática real em Irecê.
                    </p>
                  </div>

                  <span
                    className="absolute bottom-3.5 right-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#EE6E45] text-white shadow-lg transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>

                {/* Right 3 Stacked Compact Link Cards */}
                <div className="flex flex-col justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(true)}
                    className="soft-card-shadow group flex flex-1 items-center gap-3 rounded-[20px] bg-[#FAFCFC]/95 px-3.5 py-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#EE6E45]">
                      <GraduationCap className="w-5 h-5" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold leading-tight text-[#0A2625] truncate">
                        Vestibular
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#4E6766] truncate">
                        Use sua nota do ENEM
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={FAI_INSTITUTIONAL.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="soft-card-shadow group flex flex-1 items-center gap-3 rounded-[20px] bg-[#FAFCFC]/95 px-3.5 py-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="fai-teal-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[#FAFCFC]">
                      <Building2 className="w-5 h-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold leading-tight text-[#0A2625] truncate">
                        Portal do Aluno
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#4E6766] truncate">
                        Aulas e secretaria
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('videos');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="soft-card-shadow group flex flex-1 items-center gap-3 rounded-[20px] bg-[#FAFCFC]/95 px-3.5 py-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#0D827D]">
                      <Camera className="w-5 h-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold leading-tight text-[#0A2625] truncate">
                        Campus & Vídeos
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#4E6766] truncate">
                        Shorts e TikTok FAI
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 text-[#4E6766] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Teal Gradient Featured Media Bar */}
            <div className="fai-teal-gradient-bar soft-card-shadow flex items-center gap-3 rounded-[22px] border border-white/14 p-3 text-[#FAFCFC]">
              <a
                href={activeMedia.url}
                target="_blank"
                rel="noreferrer"
                className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-gradient-to-br from-[#EE6E45] to-[#0D827D]"
                aria-label={activeMedia.title}
              >
                <SparkStar className="w-5 h-5 text-white" />
              </a>
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-medium text-[#D6F0EE] truncate">
                  {activeMedia.kicker}
                </p>
                <p className="text-[14.5px] font-semibold leading-tight text-white truncate">
                  {activeMedia.title}
                </p>
                <p className="text-[11px] text-[#C4E7E4] truncate">{activeMedia.subtitle}</p>
              </div>
              <div className="hidden sm:flex items-center gap-[3px] h-7 px-1" aria-hidden="true">
                {[0.45, 0.9, 0.65, 1, 0.5, 0.85, 0.4, 0.72, 0.55, 0.35].map((scale, i) => (
                  <span
                    key={i}
                    className={`animate-eq-bar w-[2.5px] rounded-full ${
                      i < 4 ? 'bg-[#EE6E45]' : 'bg-[#8BD4D0]'
                    }`}
                    style={{
                      height: `${Math.round(scale * 22)}px`,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleCycleMedia}
                aria-label="Alternar destaque"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE6E45]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontal Institutional Banners Area */}
            <BannerCarousel onSelectBanner={(banner) => setSelectedBanner(banner)} />

            {/* Compact Newsletter / WhatsApp Alert Strip */}
            <form
              onSubmit={handleNewsletterSubmit}
              className="soft-card-shadow flex items-center gap-3 rounded-[22px] bg-[#FAFCFC] p-3 pl-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E3F2F1] text-[#0D827D]">
                <Send className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <label htmlFor="fai-alert" className="block text-[13px] font-semibold text-[#0A2625] truncate">
                  {newsletterSent ? 'Recebido com sucesso' : 'Editais e Novidades'}
                </label>
                <input
                  id="fai-alert"
                  type="text"
                  value={newsletterContact}
                  onChange={(e) => setNewsletterContact(e.target.value)}
                  placeholder="Seu WhatsApp ou e-mail"
                  className="mt-0.5 w-full bg-transparent text-[11.5px] text-[#2B4645] placeholder:text-[#6B8584] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#EE6E45] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#D9572F] whitespace-nowrap"
              >
                <span>{newsletterSent ? 'Pronto' : 'Receber'}</span>
                {newsletterSent ? <Check className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>

            {/* Bottom 4-Up Shorts & TikTok Grid */}
            <VideosSection onSelectVideo={(video) => setSelectedVideo(video)} />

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
      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      <BannerDetailModal
        banner={selectedBanner}
        onClose={() => setSelectedBanner(null)}
        onOpenCourses={() => setCoursesOpen(true)}
      />
    </div>
  );
}
