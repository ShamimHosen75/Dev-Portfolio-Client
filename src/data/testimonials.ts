import { site } from './site';

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  badge: string;
  initials: string;
};

const me = site.firstName;

export const testimonialSummary = '5.0 Average Rating · 100% On-Time Delivery';

export const testimonials: Testimonial[] = [
  {
    quote: `${me} delivered our full-stack hospitality dashboard ahead of schedule. His communication and ability to manage both backend architecture and UI polish made the whole launch effortless.`,
    name: 'Tariqul Islam',
    role: 'Founder, StayGrid Hospitality',
    badge: 'Full-Stack SaaS',
    initials: 'TI',
  },
  {
    quote: `We needed a reliable offline desktop billing and inventory tool for our retail branches. ${me} built a fast Python/Tkinter app that our staff learned in ten minutes.`,
    name: 'Nadia Rahman',
    role: 'Operations Director, CraftMart',
    badge: 'Desktop Automation',
    initials: 'NR',
  },
  {
    quote:
      'Rarely do you find a developer who thinks like a project manager. Every milestone was clear, every weekly demo worked cleanly, and the final Next.js site is blazing fast.',
    name: 'Daniel Vance',
    role: 'Product Lead, Northstar Labs',
    badge: 'UI Redesign',
    initials: 'DV',
  },
  {
    quote: `Our legacy MySQL database and API layer were slowing down growth. ${me} restructured the schema, integrated Supabase auth, and cut page load times by more than half.`,
    name: 'Mehedi Hasan',
    role: 'CTO, FinLedger BD',
    badge: 'Backend & DB',
    initials: 'MH',
  },
  {
    quote: `From initial wireframes to production deployment, ${me} owned every detail. He spotted edge cases we had missed and delivered a rock-solid client portal.`,
    name: 'Sarah Lindqvist',
    role: 'Co-Founder, Studio Kova',
    badge: 'Full-Stack Web',
    initials: 'SL',
  },
  {
    quote: `The automated backup and file management utility ${me} built saves our engineering team hours every week. Clean code, zero crashes, and great documentation.`,
    name: 'Rafiul Karim',
    role: 'IT Manager, Apex Logistics',
    badge: 'Desktop Tool',
    initials: 'RK',
  },
];
