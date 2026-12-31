export type CourseArea = 'Todos' | 'Saúde' | 'Engenharia' | 'Direito & Negócios';

export interface CourseItem {
  id: string;
  name: string;
  area: Exclude<CourseArea, 'Todos'>;
  degree: string;
  duration: string;
  modality: string;
  shift: string;
  description: string;
  highlight?: boolean;
  thumbnail: string;
  gallery: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  platform: 'instagram' | 'shorts' | 'tiktok' | 'youtube';
  category: 'pratica' | 'evento';
  duration: string;
  views: string;
  handle: string;
  url: string;
  youtubePlaylistId?: string;
  palette: 'emerald' | 'coral' | 'forest' | 'sand';
  motif: 'campus' | 'health' | 'vet' | 'student' | 'engineering' | 'law';
}

export interface BannerItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: 'whatsapp' | 'external' | 'courses';
  ctaUrl?: string;
  whatsappPreset?: string;
  theme: 'forest' | 'coral' | 'emerald' | 'sand';
  highlights: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  kind: 'instagram' | 'tiktok' | 'youtube' | 'whatsapp' | 'facebook' | 'portal';
  accent?: boolean;
}

export interface WhatsappDepartment {
  id: string;
  name: string;
  subtitle: string;
  phone: string;
  message: string;
}

export const FAI_INSTITUTIONAL = {
  name: 'Faculdade Irecê',
  shortName: 'FAI',
  brandMark: 'Faculdade Irecê',
  tagline: 'Graduação · Pós-Graduação · Extensão',
  bio: 'AQUI VOCÊ VIVE A PROFISSÃO!',
  sealText: 'Nota 4\nno MEC',
  address: 'Rua Rio Iguaçu, nº 397 — Recanto das Árvores, Irecê - BA · CEP 44900-000',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Faculdade+Irec%C3%AA+FAI+Rua+Rio+Igua%C3%A7u+397+Recanto+das+%C3%81rvores+Irec%C3%AA+BA+44900-000',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Faculdade+Irec%C3%AA+FAI,+Rua+Rio+Igua%C3%A7u,+397,+Irec%C3%AA+-+BA,+44900-000&t=&z=16&ie=UTF8&iwloc=&output=embed',
  phone: '(74) 3641-8000',
  whatsappMain: '5574999316209',
  whatsappAlt: '5574998067813',
  email: 'faleconosco@faifaculdade.com.br',
  website: 'https://faifaculdade.com.br/',
  portalUrl: 'https://fai.jacad.com.br/academico/aluno-v2/login',
  hours: 'Segunda a sexta, 08h às 21h · Sábado, 08h às 12h',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@faifaculdade',
    url: 'https://www.instagram.com/faifaculdade',
    kind: 'instagram',
    accent: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@faifaculdade',
    url: 'https://www.tiktok.com/@faifaculdade',
    kind: 'tiktok',
  },
  {
    id: 'youtube',
    label: 'YouTube Shorts',
    handle: '@faculdadeirece',
    url: 'https://www.youtube.com/@faculdadeirece/shorts',
    kind: 'youtube',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '(74) 99931-6209',
    url: 'https://wa.me/5574999316209?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20os%20cursos%20da%20Faculdade%20Irec%C3%AA.',
    kind: 'whatsapp',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '/faifaculdade',
    url: 'https://www.facebook.com/faifaculdade',
    kind: 'facebook',
  },
  {
    id: 'portal',
    label: 'Site Oficial',
    handle: 'faifaculdade.com.br',
    url: 'https://faifaculdade.com.br/',
    kind: 'portal',
  },
];

export const WHATSAPP_DEPARTMENTS: WhatsappDepartment[] = [
  {
    id: 'vestibular',
    name: 'Vestibular e Matrículas',
    subtitle: 'Inscrições, ENEM, bolsas e transferência',
    phone: '5574999316209',
    message: 'Olá! Quero informações sobre o Vestibular e matrículas na Faculdade Irecê.',
  },
  {
    id: 'secretaria',
    name: 'Secretaria Acadêmica',
    subtitle: 'Documentos, histórico, declarações e diplomas',
    phone: '5574998067813',
    message: 'Olá! Preciso de atendimento na Secretaria Acadêmica da FAI.',
  },
  {
    id: 'financeiro',
    name: 'Atendimento Financeiro',
    subtitle: 'Boletos, negociação e financiamento estudantil',
    phone: '5574998067813',
    message: 'Olá! Gostaria de falar com o setor financeiro da Faculdade Irecê.',
  },
];

const FAI_CAMPUS_GALLERY = {
  institucional: 'https://faifaculdade.com.br/wp-content/uploads/2026/05/capa-FAI_inst-scaled.jpeg',
  youtube: 'https://faifaculdade.com.br/wp-content/uploads/2025/12/youtube-1920x1080-1.png',
  campus1: 'https://faifaculdade.com.br/wp-content/uploads/2023/03/1-2.png',
  campus2: 'https://faifaculdade.com.br/wp-content/uploads/2023/03/2-2.png',
  campus3: 'https://faifaculdade.com.br/wp-content/uploads/2023/03/3-2.png',
  campus4: 'https://faifaculdade.com.br/wp-content/uploads/2023/03/4-1.png',
  campus5: 'https://faifaculdade.com.br/wp-content/uploads/2023/03/5-1.png',
};

export const COURSES: CourseItem[] = [
  {
    id: 'direito',
    name: 'Direito',
    area: 'Direito & Negócios',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Matutino · Noturno',
    description: 'Núcleo de Prática Jurídica ativo, corpo docente atuante e foco em preparação para OAB e carreiras públicas.',
    highlight: true,
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/direito2.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/direito2.png',
      'https://faifaculdade.com.br/wp-content/uploads/2023/03/Direito-Mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus1,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'med-vet',
    name: 'Medicina Veterinária',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Matutino · Noturno',
    description: 'Práticas em clínica-escola, grandes e pequenos animais e atuação integrada com o agronegócio regional.',
    highlight: true,
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/veterinaria.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/veterinaria.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus2,
      FAI_CAMPUS_GALLERY.campus3,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'odontologia',
    name: 'Odontologia',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Matutino · Noturno',
    description: 'Clínica odontológica completa com equipamentos modernos e atendimento supervisionado à comunidade.',
    highlight: true,
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2026/10/capa-de-video-odonto.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2026/10/capa-de-video-odonto.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/10/odonto_mobile.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/10/capa-de-video-odonto-1.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'psicologia',
    name: 'Psicologia',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Matutino · Noturno',
    description: 'Serviço-escola de psicologia com atuação clínica, organizacional, social e educacional.',
    highlight: true,
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/psicologia.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/psicologia.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus1,
      FAI_CAMPUS_GALLERY.campus4,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'enfermagem',
    name: 'Enfermagem',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Laboratórios de simulação clínica e estágios em hospitais e unidades de saúde da região.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/enfermagem.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/enfermagem.png',
      'https://faifaculdade.com.br/wp-content/uploads/2023/03/Enfermagem-Mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus2,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'farmacia',
    name: 'Farmácia',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Formação completa em análises clínicas, farmácia hospitalar, manipulação e vigilância sanitária.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/farmacia-1.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/farmacia-1.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus3,
      FAI_CAMPUS_GALLERY.campus5,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'biomedicina',
    name: 'Biomedicina',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Atuação em diagnóstico laboratorial, imagem, pesquisa biomédica e estética avançada.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-BIO.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-BIO.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/bio-mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus2,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'fisioterapia',
    name: 'Fisioterapia',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Clínica-escola equipada para reabilitação ortopédica, neurológica, respiratória e esportiva.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/fisioterapia-1.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/fisioterapia-1.png',
      'https://faifaculdade.com.br/wp-content/uploads/2023/03/Fisioterapia-Mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus4,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'nutricao',
    name: 'Nutrição',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Práticas em técnica dietética, nutrição clínica, esportiva e segurança alimentar.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/nutricao.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/nutricao.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus5,
      FAI_CAMPUS_GALLERY.campus1,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'fonoaudiologia',
    name: 'Fonoaudiologia',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Cuidado em comunicação humana, audiologia, voz, linguagem e reabilitação orofacial.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-FONO.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-FONO.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/fono-mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus3,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'terapia-ocupacional',
    name: 'Terapia Ocupacional',
    area: 'Saúde',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Formação humanizada para promoção de autonomia em saúde mental, pediatria e reabilitação.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-TO.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-TO.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/11/TO-mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus4,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'eng-agronomica',
    name: 'Engenharia Agronômica',
    area: 'Engenharia',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Conectada à força produtiva de Irecê, com foco em irrigação, solos, gestão e sustentabilidade.',
    highlight: true,
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/agronomia.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/agronomia.png',
      'https://faifaculdade.com.br/wp-content/uploads/2023/03/Eng-Agronomica-Mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus5,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'eng-civil',
    name: 'Engenharia Civil',
    area: 'Engenharia',
    degree: 'Bacharelado',
    duration: '10 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Laboratórios de materiais, topografia e projetos estruturais alinhados às demandas urbanas.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/civil.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/civil.png',
      'https://faifaculdade.com.br/wp-content/uploads/2023/03/Engenharia-Civil-Mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus2,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'administracao',
    name: 'Administração',
    area: 'Direito & Negócios',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial · Flex',
    shift: 'Noturno · Flex',
    description: 'Gestão estratégica, empreendedorismo, finanças e liderança para empresas da região.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/administracao.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/administracao.png',
      'https://faifaculdade.com.br/wp-content/uploads/2026/10/adm-flex-mobile.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus1,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
  {
    id: 'ciencias-contabeis',
    name: 'Ciências Contábeis',
    area: 'Direito & Negócios',
    degree: 'Bacharelado',
    duration: '8 semestres',
    modality: 'Presencial',
    shift: 'Noturno',
    description: 'Auditoria, perícia, controladoria e planejamento tributário com prática em sistemas atuais.',
    thumbnail: 'https://faifaculdade.com.br/wp-content/uploads/2023/05/contabeis.png',
    gallery: [
      'https://faifaculdade.com.br/wp-content/uploads/2023/05/contabeis.png',
      FAI_CAMPUS_GALLERY.institucional,
      FAI_CAMPUS_GALLERY.campus3,
      FAI_CAMPUS_GALLERY.campus4,
      FAI_CAMPUS_GALLERY.youtube,
    ],
  },
];

export const BANNERS: BannerItem[] = [
  {
    id: 'vestibular-2027',
    eyebrow: 'Processo Seletivo Aberto',
    title: 'Vestibular Online 2027.1',
    subtitle: 'Escolha o melhor dia para sua prova ou utilize sua nota do ENEM para ingressar com bolsa.',
    ctaLabel: 'Inscrever-se',
    ctaAction: 'whatsapp',
    whatsappPreset: 'Olá! Quero me inscrever no Vestibular Online 2027.1 da FAI.',
    theme: 'forest',
    highlights: ['Prova Online', 'Condições especiais para ingressantes', '16 cursos de graduação'],
  },
  {
    id: 'enem',
    eyebrow: 'Ingresso Direto',
    title: 'Até 60% de bolsa com ENEM',
    subtitle: 'Sua média de 2010 a 2025 te garante matrícula rápida sem nova prova.',
    ctaLabel: 'Avaliar nota',
    ctaAction: 'whatsapp',
    whatsappPreset: 'Olá! Gostaria de usar minha nota do ENEM para ingressar na Faculdade Irecê.',
    theme: 'coral',
    highlights: ['Análise ágil pelo WhatsApp', 'Descontos por desempenho', 'Início no próximo semestre'],
  },
  {
    id: 'transferencia',
    eyebrow: 'Segunda Graduação',
    title: 'Transferência e Portador de Diploma',
    subtitle: 'Aproveite disciplinas já cursadas e conclua sua formação com a estrutura completa da FAI.',
    ctaLabel: 'Solicitar análise',
    ctaAction: 'whatsapp',
    whatsappPreset: 'Olá! Tenho interesse em transferência externa ou segunda graduação na FAI.',
    theme: 'emerald',
    highlights: ['Dispensa de disciplinas compatíveis', 'Clínicas-escola e laboratórios', 'Apoio da coordenação'],
  },
];

export const FEATURED_MEDIA_TRACKS = [
  {
    id: 'yt-1',
    videoId: 'KHd782VCOUU',
    kicker: 'YouTube · 1 de 3',
    title: 'Faculdade Irecê em vídeo',
    subtitle: 'Toque para assistir no YouTube',
    url: 'https://www.youtube.com/watch?v=KHd782VCOUU',
  },
  {
    id: 'yt-2',
    videoId: 'G28FvzCtRSA',
    kicker: 'YouTube · 2 de 3',
    title: 'Conheça nossa estrutura',
    subtitle: 'Toque para assistir no YouTube',
    url: 'https://www.youtube.com/watch?v=G28FvzCtRSA',
  },
  {
    id: 'yt-3',
    videoId: '8ttteVpCBsk',
    kicker: 'YouTube · 3 de 3',
    title: 'Viva a profissão na FAI',
    subtitle: 'Toque para assistir no YouTube',
    url: 'https://www.youtube.com/watch?v=8ttteVpCBsk',
  },
];

export const PRACTICE_PLAYLIST_ID = 'PL5lSev_rvCitMWwC8naDAmr7IkggrLben';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@faculdadeirece';

export const PRACTICE_PLAYLIST_VIDEOS = [
  {
    id: '54f8df-jW7g',
    title: 'Administração — Aula Prática',
  },
  {
    id: 'mu6-y47_11E',
    title: 'Fisioterapia — Aula Prática',
  },
  {
    id: '9T3FJKX1jCI',
    title: 'Nutrição — Aula Prática',
  },
] as const;

export const EVENTS_PLAYLIST_ID = 'PL5lSev_rvCitwO5fAnv5GrDVnhuzvhwqN';

export const EVENTS_PLAYLIST_VIDEOS = [
  {
    id: 'JhcGtqAWPOw',
    title: 'Lançamento do Curso de Odontologia',
  },
  {
    id: 'vSTs5xS2Tfk',
    title: 'VII Jornada Jurídica da FAI',
  },
  {
    id: 'DrDfns9pZR4',
    title: 'FERNACC 2026',
  },
] as const;

export const VIDEOS: VideoItem[] = [
  {
    id: 'vid-pratica-yt',
    title: 'Aulas Práticas FAI',
    subtitle: 'Playlist de aulas práticas no YouTube',
    platform: 'youtube',
    category: 'pratica',
    duration: 'Playlist',
    views: 'YouTube',
    handle: '@faculdadeirece',
    url: `https://www.youtube.com/playlist?list=${PRACTICE_PLAYLIST_ID}`,
    youtubePlaylistId: PRACTICE_PLAYLIST_ID,
    palette: 'coral',
    motif: 'student',
  },
];

export const FAI_ABOUT_GALLERY: string[] = [
  'https://faifaculdade.com.br/wp-content/uploads/2026/05/capa-FAI_inst-scaled.jpeg',
  'https://faifaculdade.com.br/wp-content/uploads/2025/12/youtube-1920x1080-1.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/03/1-2.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/03/2-2.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/03/3-2.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/03/4-1.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/03/5-1.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/direito2.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/veterinaria.png',
  'https://faifaculdade.com.br/wp-content/uploads/2026/10/capa-de-video-odonto.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/psicologia.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/enfermagem.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/farmacia-1.png',
  'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-BIO.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/fisioterapia-1.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/nutricao.png',
  'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-FONO.png',
  'https://faifaculdade.com.br/wp-content/uploads/2026/11/capa-de-video-TO.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/agronomia.png',
  'https://faifaculdade.com.br/wp-content/uploads/2023/05/civil.png',
];

export interface AdmissionMethod {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const ADMISSION_METHODS: AdmissionMethod[] = [
  {
    id: 'vestibular',
    tag: 'Processo Seletivo 2027.1',
    title: 'Vestibular Online',
    description:
      'Faça sua prova de onde estiver, com inscrição rápida e resultado ágil para garantir sua vaga.',
    highlights: [
      'Prova Online',
      'Condições especiais para ingressantes',
      '16 cursos de graduação',
    ],
    ctaLabel: 'Inscrever-se pelo WhatsApp',
    whatsappMessage: 'Olá! Quero me inscrever no Vestibular Online 2027.1 da Faculdade Irecê.',
  },
  {
    id: 'enem',
    tag: 'Até 60% de bolsa',
    title: 'Nota do ENEM',
    description:
      'Sua média de 2010 a 2025 te garante matrícula rápida sem nova prova e com descontos conforme seu desempenho.',
    highlights: [
      'Edições de 2010 a 2025',
      'Sem necessidade de nova prova',
      'Análise rápida pelo WhatsApp',
    ],
    ctaLabel: 'Avaliar minha nota',
    whatsappMessage: 'Olá! Quero usar minha nota do ENEM para ingressar na Faculdade Irecê.',
  },
  {
    id: 'transferencia',
    tag: 'Aproveitamento de disciplinas',
    title: 'Transferência Externa',
    description:
      'Venha para a estrutura de clínicas-escola e laboratórios da FAI aproveitando disciplinas já cursadas.',
    highlights: [
      'Análise de histórico escolar',
      'Dispensa de matérias compatíveis',
      'Apoio da coordenação do curso',
    ],
    ctaLabel: 'Solicitar transferência',
    whatsappMessage: 'Olá! Tenho interesse em transferência externa para a Faculdade Irecê.',
  },
  {
    id: 'diploma',
    tag: 'Segunda Graduação',
    title: 'Portador de Diploma',
    description:
      'Já concluiu um curso superior? Ingresse sem vestibular para ampliar sua atuação profissional.',
    highlights: [
      'Dispensa de vestibular',
      'Possibilidade de dispensa de disciplinas',
      'Condições especiais de matrícula',
    ],
    ctaLabel: 'Quero segunda graduação',
    whatsappMessage: 'Olá! Sou portador de diploma e quero iniciar uma segunda graduação na FAI.',
  },
];

export const ADMISSION_DOCS: string[] = [
  'RG e CPF',
  'Comprovante de residência atualizado',
  'Certidão de nascimento ou casamento',
  'Histórico e certificado do Ensino Médio (ou diploma superior)',
  'Boletim do ENEM (para ingresso pela nota) ou histórico acadêmico (transferência)',
];

export function buildWhatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
