export type SkillCategory = 'frontend' | 'backend' | 'desktop';
export type SkillFilter = 'all' | SkillCategory;
export type SkillTier = 'Expert' | 'Advanced';

export type Skill = {
  name: string;
  code: string;
  category: SkillCategory;
  level: number;
  tier: SkillTier;
  detail: string;
};

export const categoryLabels: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend & DB',
  desktop: 'Desktop & Tools',
};

export const skillFilters: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Database' },
  { id: 'desktop', label: 'Desktop & Tools' },
];

export const skills: Skill[] = [
  { name: 'HTML', code: 'H5', category: 'frontend', level: 95, tier: 'Expert', detail: 'Semantic markup, accessibility & SEO structure' },
  { name: 'CSS', code: 'CS', category: 'frontend', level: 92, tier: 'Expert', detail: 'Modern Grid, Flexbox & fluid animations' },
  { name: 'JavaScript', code: 'JS', category: 'frontend', level: 90, tier: 'Expert', detail: 'ES6+, async workflows & clean state logic' },
  { name: 'React', code: 'RC', category: 'frontend', level: 90, tier: 'Expert', detail: 'Component architecture, hooks & performance' },
  { name: 'Next.js', code: 'NX', category: 'frontend', level: 88, tier: 'Advanced', detail: 'App Router, SSR, API routes & optimization' },
  { name: 'Tailwind CSS', code: 'TW', category: 'frontend', level: 94, tier: 'Expert', detail: 'Design tokens, dark/light themes & rapid UI' },
  { name: 'Node.js', code: 'ND', category: 'backend', level: 85, tier: 'Advanced', detail: 'Scalable REST APIs & backend services' },
  { name: 'MySQL', code: 'MQ', category: 'backend', level: 85, tier: 'Advanced', detail: 'Relational schemas, joins & query indexing' },
  { name: 'SQLite', code: 'SQ', category: 'backend', level: 82, tier: 'Advanced', detail: 'Zero-config embedded storage for desktop apps' },
  { name: 'Supabase', code: 'SB', category: 'backend', level: 84, tier: 'Advanced', detail: 'Postgres, auth, storage & realtime APIs' },
  { name: 'Python', code: 'PY', category: 'desktop', level: 88, tier: 'Advanced', detail: 'Automation scripts, data tooling & GUI apps' },
  { name: 'Tkinter', code: 'TK', category: 'desktop', level: 86, tier: 'Advanced', detail: 'Native cross-platform desktop interfaces' },
  { name: 'Git & GitHub', code: 'GT', category: 'desktop', level: 90, tier: 'Expert', detail: 'Branching workflows, PR reviews & releases' },
  { name: 'VS Code', code: 'VS', category: 'desktop', level: 94, tier: 'Expert', detail: 'Debugging, linting & high-velocity dev setup' },
];

export type Pillar = {
  id: SkillCategory;
  title: string;
  description: string;
  stackLine: string;
  icon: 'monitor' | 'database' | 'terminal';
};

export const pillars: Pillar[] = [
  {
    id: 'frontend',
    title: 'Frontend Architecture',
    description: 'Responsive, accessible UI systems built with React, Next.js, and modern Tailwind CSS.',
    stackLine: 'React · Next.js · Tailwind',
    icon: 'monitor',
  },
  {
    id: 'backend',
    title: 'Backend & Data Layer',
    description: 'Clean REST APIs, relational data modeling, authentication, and realtime sync pipelines.',
    stackLine: 'Node.js · MySQL · Supabase',
    icon: 'database',
  },
  {
    id: 'desktop',
    title: 'Desktop & Dev Workflow',
    description: 'Fast offline-ready Python desktop utilities backed by disciplined version control & tooling.',
    stackLine: 'Python · Tkinter · Git',
    icon: 'terminal',
  },
];

export const ecosystemTools = ['TypeScript', 'REST APIs', 'Firebase', 'Vercel', 'Figma', 'Agile / Sprints', 'CI/CD'];

const average = (values: number[]): number =>
  values.length === 0 ? 0 : Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);

export const skillsIn = (filter: SkillFilter): Skill[] =>
  filter === 'all' ? skills : skills.filter((s) => s.category === filter);

export const averageLevel = (filter: SkillFilter): number => average(skillsIn(filter).map((s) => s.level));
