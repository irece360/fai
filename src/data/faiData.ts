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
  {
    id: 'pos',
    name: 'Pós-Graduação e Extensão',
    subtitle: 'Especializações presenciais e híbridas',
    phone: '5574999316209',
    message: 'Olá! Quero saber mais sobre os cursos de Pós-Graduação da FAI.',
  },
];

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
    highlights: ['Prova online ou presencial', 'Condições especiais para ingressantes', '16 cursos de graduação'],
  },
  {
    id: 'enem',
    eyebrow: 'Ingresso Direto',
    title: 'Sua nota do ENEM vale vaga',
    subtitle: 'Aproveite seu desempenho nas edições recentes e garanta matrícula rápida sem nova prova.',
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
  {
    id: 'pos-graduacao',
    eyebrow: 'Educação Continuada',
    title: 'Pós-Graduação e Extensão',
    subtitle: 'Especializações voltadas à saúde, direito, gestão e agronegócio para acelerar sua carreira.',
    ctaLabel: 'Ver cursos',
    ctaAction: 'courses',
    theme: 'sand',
    highlights: ['Aulas presenciais e híbridas', 'Professores especialistas e mestres', 'Certificação reconhecida'],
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
    url: 'https://www.youtube.com/playlist?list=PL5lSev_rvCitMWwC8naDAmr7IkggrLben',
    youtubePlaylistId: 'PL5lSev_rvCitMWwC8naDAmr7IkggrLben',
    palette: 'coral',
    motif: 'student',
  },
  {
    id: 'vid-odonto',
    title: 'Clínica de Odontologia',
    subtitle: 'Bastidores da aula prática supervisionada',
    platform: 'tiktok',
    category: 'pratica',
    duration: '0:44',
    views: '9,8 mil',
    handle: '@faifaculdade',
    url: 'https://www.tiktok.com/@faifaculdade',
    palette: 'emerald',
    motif: 'health',
  },
  {
    id: 'vid-agro',
    title: 'Agronomia em campo',
    subtitle: 'Tecnologia e irrigação na prática',
    platform: 'shorts',
    category: 'pratica',
    duration: '0:58',
    views: '11,5 mil',
    handle: '@faculdadeirece',
    url: 'https://www.youtube.com/@faculdadeirece/shorts',
    palette: 'sand',
    motif: 'engineering',
  },
  {
    id: 'vid-campus',
    title: 'Semana Acadêmica FAI',
    subtitle: 'Palestras, oficinas e integração no campus',
    platform: 'shorts',
    category: 'evento',
    duration: '0:52',
    views: '14,2 mil',
    handle: '@faculdadeirece',
    url: 'https://www.youtube.com/@faculdadeirece/shorts',
    palette: 'forest',
    motif: 'campus',
  },
  {
    id: 'vid-vet',
    title: 'Feira & Mostra de Cursos',
    subtitle: 'Vivências e atividades abertas à comunidade',
    platform: 'tiktok',
    category: 'evento',
    duration: '0:39',
    views: '18,4 mil',
    handle: '@faifaculdade',
    url: 'https://www.tiktok.com/@faifaculdade',
    palette: 'coral',
    motif: 'vet',
  },
];

export function buildWhatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
