export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  snappy: [0.16, 1, 0.3, 1] as const,
  curtain: [0.76, 0, 0.24, 1] as const,
};

export const MOTION_DURATION = {
  fast: 0.28,
  base: 0.56,
  editorial: 0.78,
  curtain: 0.6,
};

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
};

export const CHAPTERS = [
  { id: 'hero', code: '01', label: 'Intro', theme: 'dark' as const, bg: '#06070b' },
  { id: 'about', code: '02', label: 'About', theme: 'light' as const, bg: '#f6f1e7' },
  { id: 'skills', code: '03', label: 'Skills', theme: 'light' as const, bg: '#eef2ec' },
  { id: 'work', code: '04', label: 'Work', theme: 'dark' as const, bg: '#0e0f12' },
  { id: 'journey', code: '05', label: 'Journey', theme: 'light' as const, bg: '#f3ece2' },
  { id: 'credentials', code: '06', label: 'Credentials', theme: 'light' as const, bg: '#e4efea' },
  { id: 'contact', code: '07', label: 'Contact', theme: 'light' as const, bg: '#eef1f6' },
];

export const SECTION_COLORS = {
  hero: '#06070b',
  about: '#f6f1e7',
  skills: '#eef2ec',
  work: '#0e0f12',
  journey: '#f3ece2',
  credentials: '#e4efea',
  marquee: '#dfecfb',
  contact: '#eef1f6',
} as const;

export const JOURNEY_TINTS = [
  '#f3ece2',
  '#eef3f8',
  '#ebf5f0',
  '#f7efe6',
  '#efeff8',
  '#f2eee6',
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

export function scrollToChapter(id: string) {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    __scrollToSection?: (target: string | number) => void;
  };
  if (typeof win.__scrollToSection === 'function') {
    win.__scrollToSection(id);
    return;
  }
  if (id === 'hero' || id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
