export type ProjectCategory = 'web' | 'desktop';
export type ProjectFilter = 'all' | ProjectCategory;

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  /** Tailwind gradient stops shown behind the preview image. */
  accent: string;
  /**
   * Preview image shown at the top of the card (16:10 works best, e.g. 1280×800).
   * Drop a real screenshot into public/projects/ and point this at it.
   */
  image: string;
  /** Optional link — when omitted, the button shows an "available on request" toast. */
  liveUrl?: string;
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  web: 'Full Stack Web',
  desktop: 'Desktop Software',
};

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Full Stack Web' },
  { id: 'desktop', label: 'Desktop Software' },
];

export const projects: Project[] = [
  {
    title: 'Hotel PMS & POS Suite',
    category: 'web',
    description:
      'End-to-end property management and point-of-sale platform with room availability, guest billing, and staff role controls.',
    stack: ['Next.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    accent: 'from-sky-500/20 to-blue-600/10',
    image: '/projects/hotel-pms-pos.svg',
  },
  {
    title: 'SaaS Analytics Dashboard',
    category: 'web',
    description:
      'Real-time revenue, retention, and cohort tracking dashboard built with responsive charts and Supabase authentication.',
    stack: ['React', 'Next.js', 'Supabase', 'TypeScript'],
    accent: 'from-blue-500/20 to-indigo-600/10',
    image: '/projects/saas-analytics.svg',
  },
  {
    title: 'E-Commerce Operations Portal',
    category: 'web',
    description:
      'Multi-warehouse order fulfillment and vendor management web app with automated invoice generation and stock alerts.',
    stack: ['Next.js', 'Node.js', 'MySQL'],
    accent: 'from-cyan-500/20 to-sky-600/10',
    image: '/projects/ecommerce-ops.svg',
  },
  {
    title: 'Inventory & Billing Desktop App',
    category: 'desktop',
    description:
      'Fast offline-first retail inventory and POS billing desktop utility with barcode lookup and printable PDF receipts.',
    stack: ['Python', 'Tkinter', 'SQLite'],
    accent: 'from-sky-400/20 to-blue-500/10',
    image: '/projects/inventory-billing.svg',
  },
  {
    title: 'Automated Backup & File Manager GUI',
    category: 'desktop',
    description:
      'Scheduled local & cloud archive utility with incremental diffing, integrity checks, and clean desktop status notifications.',
    stack: ['Python', 'Tkinter', 'SQLite'],
    accent: 'from-indigo-500/20 to-sky-500/10',
    image: '/projects/backup-manager.svg',
  },
  {
    title: 'Client Project Tracker Web App',
    category: 'web',
    description:
      'Lightweight client portal for tracking sprint milestones, deliverable approvals, and transparent weekly progress logs.',
    stack: ['React', 'Tailwind CSS', 'Supabase'],
    accent: 'from-blue-400/20 to-cyan-500/10',
    image: '/projects/project-tracker.svg',
  },
];
