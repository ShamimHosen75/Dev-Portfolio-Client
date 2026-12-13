import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Lightbulb,
  Database,
  Zap,
  Users,
  ClipboardCheck,
  Clock,
  Folder,
  UsersRound,
  BadgeCheck,
  Monitor,
  RefreshCw,
} from 'lucide-react';

export type Strength = { title: string; subtitle: string; icon: LucideIcon };

export const strengths: Strength[] = [
  { title: 'Full-Stack Development', subtitle: 'Frontend & Backend', icon: Code2 },
  { title: 'Problem Solving', subtitle: 'Find Smart Solutions', icon: Lightbulb },
  { title: 'Database & API Integration', subtitle: 'Build Scalable Solutions', icon: Database },
  { title: 'Continuous Learning', subtitle: 'Stay Ahead in Tech', icon: Zap },
  { title: 'Team Leadership', subtitle: 'Manage & Collaborate', icon: Users },
  { title: 'Project Management', subtitle: 'Deliver On Time', icon: ClipboardCheck },
];

export type Stat = { value: number; suffix: string; label: string; icon: LucideIcon };

export const stats: Stat[] = [
  { value: 4, suffix: '+', label: 'Years Experience', icon: Clock },
  { value: 99, suffix: '+', label: 'Projects Completed', icon: Folder },
  { value: 1, suffix: '+', label: 'Team Managed', icon: UsersRound },
  { value: 95, suffix: '%', label: 'Success Rate', icon: BadgeCheck },
];

export type Principle = { title: string; description: string };

export const principles: Principle[] = [
  { title: 'Clean & Scalable Code', description: 'Organized, maintainable solutions built to stay understandable as they grow.' },
  { title: 'Fast Delivery', description: 'Focused execution, clear priorities, and steady progress from start to finish.' },
  { title: 'Full Stack Versatility', description: 'One developer across web interfaces, backend services, databases, and desktop tools.' },
  { title: 'Clear Communication', description: 'Straightforward updates, shared expectations, and no surprises along the way.' },
  { title: 'Reliable & Accountable', description: 'Careful follow-through and ownership of the details that make software dependable.' },
  { title: 'Long-Term Partnership', description: 'A thoughtful collaborator for future improvements as your product evolves.' },
];

export type Service = { title: string; description: string; stack: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: 'Full Stack Web Applications',
    description: 'Responsive web products with cohesive frontend experiences and dependable backend integrations.',
    stack: 'Next.js · React · Node.js',
    icon: Code2,
  },
  {
    title: 'Desktop Software & GUI Tools',
    description: 'Purpose-built desktop applications and interfaces for everyday workflows.',
    stack: 'Python · Tkinter',
    icon: Monitor,
  },
  {
    title: 'Database & Backend Integration',
    description: 'Structured data models and connected application services that fit the product.',
    stack: 'MySQL · SQLite · Supabase · Firebase',
    icon: Database,
  },
  {
    title: 'Website Redesign & Optimization',
    description: 'A cleaner, more responsive user experience with a leaner frontend and polished details.',
    stack: 'React · Next.js · Tailwind CSS',
    icon: RefreshCw,
  },
];

export const footerCapabilities: { label: string; href: string }[] = [
  { label: 'Full-Stack Web Apps', href: '#services' },
  { label: 'Desktop Software & GUI', href: '#services' },
  { label: 'API & Database Design', href: '#services' },
  { label: 'UI/UX Modernization', href: '#services' },
  { label: 'Technical Project Management', href: '#process' },
];
