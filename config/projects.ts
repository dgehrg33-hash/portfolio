export type ProjectVisualMotif =
  | 'stadium-arch'
  | 'editorial-campus'
  | 'sonic-waveform'
  | 'ember-craft'
  | 'cyber-grid'
  | 'clinical-glass'
  | 'aero-sculpt'
  | 'cinematic-castle'
  | 'botanical-villa'
  | 'winter-atelier'
  | 'silk-heritage'
  | 'arcane-crest'
  | 'orbital-telemetry'
  | 'meta-academy'
  | 'minimal-hardware'
  | 'blade-geometry';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  url: string;
  categoryKey: string;
  descriptionKey: string;
  contributionKey: string;
  accentColor: string;
  motif: ProjectVisualMotif;
  year: string;
  isArchive?: boolean;
}

/**
 * Centralized Portfolio Projects Configuration.
 * Edit descriptions, contributions, or order here without modifying UI components.
 * Note: Aurelia International Hospital is intentionally excluded per owner instruction.
 */
export const MAIN_PROJECTS: ProjectItem[] = [
  {
    id: 'allianz-arena',
    index: '01',
    title: 'Allianz Arena',
    url: 'https://arena-one-orcin.vercel.app/',
    categoryKey: 'projects.cat.architecture',
    descriptionKey: 'projects.allianz.desc',
    contributionKey: 'projects.allianz.role',
    accentColor: '#60a5fa',
    motif: 'stadium-arch',
    year: '2025',
  },
  {
    id: '24-school-official',
    index: '02',
    title: '24 School Official',
    url: 'https://24-school-offical.vercel.app/',
    categoryKey: 'projects.cat.education',
    descriptionKey: 'projects.school24.desc',
    contributionKey: 'projects.school24.role',
    accentColor: '#93c5fd',
    motif: 'editorial-campus',
    year: '2025',
  },
  {
    id: 'band-up-ai',
    index: '03',
    title: 'Band Up AI',
    url: 'https://bandup-ai.ai.studio/',
    categoryKey: 'projects.cat.interactiveAi',
    descriptionKey: 'projects.bandup.desc',
    contributionKey: 'projects.bandup.role',
    accentColor: '#818cf8',
    motif: 'sonic-waveform',
    year: '2025',
  },
  {
    id: 'artisanal-flame-kitchen',
    index: '04',
    title: 'Artisanal Flame Kitchen',
    url: 'https://fast-food-ngnb.vercel.app/',
    categoryKey: 'projects.cat.culinary',
    descriptionKey: 'projects.flame.desc',
    contributionKey: 'projects.flame.role',
    accentColor: '#cbd5e1',
    motif: 'ember-craft',
    year: '2025',
  },
  {
    id: 'nexus-arena',
    index: '05',
    title: 'NEXUS ARENA',
    url: 'https://game-arena-three-jet.vercel.app/',
    categoryKey: 'projects.cat.interactive',
    descriptionKey: 'projects.nexus.desc',
    contributionKey: 'projects.nexus.role',
    accentColor: '#3b82f6',
    motif: 'cyber-grid',
    year: '2025',
  },
  {
    id: 'curanova-pharmacy',
    index: '06',
    title: 'CuraNova Pharmacy',
    url: 'https://pharmacy-seven-black.vercel.app/',
    categoryKey: 'projects.cat.healthcare',
    descriptionKey: 'projects.curanova.desc',
    contributionKey: 'projects.curanova.role',
    accentColor: '#7dd3fc',
    motif: 'clinical-glass',
    year: '2025',
  },
  {
    id: 'valmora',
    index: '07',
    title: 'Valmora',
    url: 'https://lamborghini-n1.vercel.app/',
    categoryKey: 'projects.cat.automotive',
    descriptionKey: 'projects.valmora.desc',
    contributionKey: 'projects.valmora.role',
    accentColor: '#e2e8f0',
    motif: 'aero-sculpt',
    year: '2025',
  },
  {
    id: 'disney',
    index: '08',
    title: 'Disney',
    url: 'https://disney-nine-kappa.vercel.app/',
    categoryKey: 'projects.cat.storytelling',
    descriptionKey: 'projects.disney.desc',
    contributionKey: 'projects.disney.role',
    accentColor: '#60a5fa',
    motif: 'cinematic-castle',
    year: '2024',
  },
  {
    id: 'panda-villas',
    index: '09',
    title: 'Panda Villas',
    url: 'https://panda-vila.vercel.app/',
    categoryKey: 'projects.cat.hospitality',
    descriptionKey: 'projects.panda.desc',
    contributionKey: 'projects.panda.role',
    accentColor: '#94a3b8',
    motif: 'botanical-villa',
    year: '2024',
  },
  {
    id: 'new-year-shop',
    index: '10',
    title: 'New Year Shop',
    url: 'https://new-year-shop.vercel.app/',
    categoryKey: 'projects.cat.commerce',
    descriptionKey: 'projects.newyear.desc',
    contributionKey: 'projects.newyear.role',
    accentColor: '#bfdbfe',
    motif: 'winter-atelier',
    year: '2024',
  },
  {
    id: 'uzbekistan-national',
    index: '11',
    title: 'Uzbekistan National',
    url: 'https://uzbekistan-national-m84j.bolt.host/',
    categoryKey: 'projects.cat.cultural',
    descriptionKey: 'projects.uzbekistan.desc',
    contributionKey: 'projects.uzbekistan.role',
    accentColor: '#38bdf8',
    motif: 'silk-heritage',
    year: '2025',
  },
  {
    id: 'harry-potter',
    index: '12',
    title: 'Harry Potter',
    url: 'https://hary-poter1.vercel.app/',
    categoryKey: 'projects.cat.editorialExp',
    descriptionKey: 'projects.potter.desc',
    contributionKey: 'projects.potter.role',
    accentColor: '#a5b4fc',
    motif: 'arcane-crest',
    year: '2024',
  },
  {
    id: 'kestrel-systems',
    index: '13',
    title: 'Kestrel Systems',
    url: 'https://kestrel-systems-1.ai.studio/',
    categoryKey: 'projects.cat.systems',
    descriptionKey: 'projects.kestrel.desc',
    contributionKey: 'projects.kestrel.role',
    accentColor: '#60a5fa',
    motif: 'orbital-telemetry',
    year: '2026',
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'meta-it-school',
    index: '14',
    title: 'Meta IT School',
    url: 'https://meta-it-school1.ai.studio/',
    categoryKey: 'projects.cat.education',
    descriptionKey: 'projects.metaIt.desc',
    contributionKey: 'projects.metaIt.role',
    accentColor: '#60a5fa',
    motif: 'meta-academy',
    year: '2025',
    isArchive: true,
  },
  {
    id: 'apple-showcase',
    index: '15',
    title: 'Apple',
    url: 'https://apple-hkwbqoydb-dgehrg33-7536.vercel.app/',
    categoryKey: 'projects.cat.productStudy',
    descriptionKey: 'projects.apple.desc',
    contributionKey: 'projects.apple.role',
    accentColor: '#e2e8f0',
    motif: 'minimal-hardware',
    year: '2024',
    isArchive: true,
  },
  {
    id: 'saber-seven',
    index: '16',
    title: 'Saber Seven',
    url: 'https://saber-seven.ai.studio/',
    categoryKey: 'projects.cat.experimental',
    descriptionKey: 'projects.saber.desc',
    contributionKey: 'projects.saber.role',
    accentColor: '#818cf8',
    motif: 'blade-geometry',
    year: '2026',
    isArchive: true,
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...MAIN_PROJECTS, ...ARCHIVE_PROJECTS];
