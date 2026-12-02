import { CollectionInfo } from '../types';

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'jardim-lunar',
    name: 'Jardim Lunar',
    subtitle: 'Coleção I • Flores Noturnas & Constelações',
    tagline: 'Luminosidade celestial para todas as peles sob a luz da lua.',
    description:
      'Inspirada em jardins que florescem apenas à noite, onde orquídeas prateadas, lírios noturnos e fadas silenciosas refletem o brilho das constelações.',
    inspiration:
      'Frascos foscos em lavanda translúcida, medalhões gravados com fases da lua e pigmentos de alta fidelidade pensados especialmente para brilhar desde peles alabastro até tons ébano profundos.',
    palette: [
      { name: 'Lavanda Lunar', hex: '#DCCBFF' },
      { name: 'Lilás Etéreo', hex: '#B69AE8' },
      { name: 'Violeta Noturno', hex: '#4A3260' },
      { name: 'Prata Suave', hex: '#E6E2EE' },
      { name: 'Dourado Estelar', hex: '#D4AF6A' },
    ],
    botanicalElements: [
      'Flores noturnas (dama-da-noite e íris violeta)',
      'Luas crescentes e estrelas em relevo',
      'Mapas de constelações gravados a ouro',
      'Fadas noturnas com asas iridescentes',
    ],
    packagingTheme:
      'Acabamento perolado lavanda, tampas facetadas com lua crescente e detalhes em ouro branco e dourado suave.',
    accentGradient: 'from-[#DCCBFF]/70 via-[#B69AE8]/40 to-[#342344]/15',
    badgeColor: 'bg-[#DCCBFF]/60 text-[#342344] border-[#B69AE8]',
    textColor: 'text-[#342344]',
  },
  {
    slug: 'jardim-das-rosas',
    name: 'Jardim das Rosas',
    subtitle: 'Coleção II • Pétalas, Borboletas & Romance',
    tagline: 'Suavidade romântica em relevos florais dignos de colecionador.',
    description:
      'Inspirada em roseirais antigos ao amanhecer, onde borboletas douradas pousam sobre pétalas aveludadas e espelhos de moldura clássica.',
    inspiration:
      'Estojos em forma de medalhões antigos com rosas esculpidas, texturas sedosas e pigmentos construíveis que respeitam tanto peles muito claras quanto peles retintas sem esbranquiçar.',
    palette: [
      { name: 'Rosa Antigo', hex: '#C9899B' },
      { name: 'Rosa Pastel', hex: '#F7DDEB' },
      { name: 'Creme Marfim', hex: '#FDF8F4' },
      { name: 'Dourado Clássico', hex: '#D4AF6A' },
      { name: 'Vermelho Rosado', hex: '#A4425B' },
    ],
    botanicalElements: [
      'Rosas centifólias e peônias em relevo',
      'Borboletas com asas rendadas',
      'Pétalas em movimento e arabescos',
      'Molduras ornamentadas estilo joalheria vintage',
    ],
    packagingTheme:
      'Medalhões rosa pastel e creme marfim com arabescos dourados, dobradiças joalheria e rosas em alto-relevo.',
    accentGradient: 'from-[#F7DDEB]/85 via-[#FDF8F4] to-[#C9899B]/25',
    badgeColor: 'bg-[#F7DDEB]/80 text-[#342344] border-[#C9899B]/60',
    textColor: 'text-[#342344]',
  },
  {
    slug: 'jardim-secreto',
    name: 'Jardim Secreto',
    subtitle: 'Coleção III • Botânica Silvestre & Magia Oculta',
    tagline: 'Um refúgio encantado de folhagens, ameixa e ouro envelhecido.',
    description:
      'Inspirada em clareiras escondidas entre samambaias, flores silvestres, cogumelos ornamentais e pequenas fadas guardiãs dos segredos botânicos.',
    inspiration:
      'Embalagens com estética de herbário mágico e livros de contos encantados, combinando verde sálvia, lilás, ameixa profunda e dourado envelhecido.',
    palette: [
      { name: 'Verde Sálvia', hex: '#9DB8A0' },
      { name: 'Lilás Silvestre', hex: '#B69AE8' },
      { name: 'Ameixa Profunda', hex: '#4F315B' },
      { name: 'Creme Botânico', hex: '#F5EFE6' },
      { name: 'Dourado Envelhecido', hex: '#C39A52' },
    ],
    botanicalElements: [
      'Flores silvestres e ramos botânicos',
      'Folhagens delicadas e samambaias',
      'Pequenas fadas guardiãs e borboletas',
      'Cogumelos ornamentais de conto de fadas',
    ],
    packagingTheme:
      'Capas estilo grimório botânico em verde sálvia e creme, selos de ouro envelhecido e ilustrações silvestres.',
    accentGradient: 'from-[#9DB8A0]/45 via-[#F5EFE6] to-[#B69AE8]/35',
    badgeColor: 'bg-[#9DB8A0]/35 text-[#342344] border-[#9DB8A0]',
    textColor: 'text-[#342344]',
  },
];

export const getCollectionBySlug = (slug: string): CollectionInfo | undefined =>
  COLLECTIONS.find((c) => c.slug === slug);
