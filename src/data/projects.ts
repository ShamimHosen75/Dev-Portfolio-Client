export type ProjectCategory = 'wordpress' | 'react';
export type ProjectFilter = 'all' | ProjectCategory;

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  /** Public URL of the live site. Opens from the "Live Demo" link. */
  liveUrl: string;
  /**
   * Full-page screenshot of the site (tall image, ~800px wide). The card scrolls
   * through it on hover / tap. Regenerate with `npm run capture:previews`.
   */
  image: string;
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  wordpress: 'WordPress',
  react: 'React / Next.js',
};

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'react', label: 'React / Next.js' },
];

export const projects: Project[] = [
  {
    title: 'Ucentic',
    category: 'wordpress',
    description:
      'Corporate site for a Munich-based solutions partner, presenting smart manufacturing, smart city, healthcare and fintech offerings to B2B and government clients.',
    stack: ['WordPress', 'Corporate Site', 'GDPR Consent', 'SEO'],
    liveUrl: 'https://www.ucentic.com/',
    image: '/projects/ucentic.jpg',
  },
  {
    title: 'Dan Remon Coaching',
    category: 'wordpress',
    description:
      'Personal brand and membership site for a performance coach, with a lead-magnet scorecard, newsletter signup, coaching programs and corporate workshops.',
    stack: ['WordPress', 'Membership', 'Newsletter', 'Meta Pixel'],
    liveUrl: 'https://danremon.com/',
    image: '/projects/danremon.jpg',
  },
  {
    title: 'CERTE Global',
    category: 'wordpress',
    description:
      'Bilingual English / Arabic site for a London consulting and training firm, covering certification courses, success stories and a digital assessment platform.',
    stack: ['WordPress', 'Elementor', 'WPML', 'Cloudflare'],
    liveUrl: 'https://certe.com/en/',
    image: '/projects/certe.jpg',
  },
  {
    title: 'Healing Hearts Home Care',
    category: 'wordpress',
    description:
      'Local service site for a North Carolina home care agency, with care services, office locations, Google reviews and clear contact paths for families.',
    stack: ['WordPress', 'Elementor', 'WooCommerce', 'Local SEO'],
    liveUrl: 'https://healingheartshc.com/',
    image: '/projects/healingheartshc.jpg',
  },
  {
    title: 'Toronto Security Company',
    category: 'wordpress',
    description:
      'Lead-generation site for a licensed Toronto security firm, with service pages for guards, events, construction, close protection and investigations.',
    stack: ['WordPress', 'Elementor', 'Local SEO', 'Schema'],
    liveUrl: 'https://www.torontosecuritycompany.ca/',
    image: '/projects/torontosecurity.jpg',
  },
  {
    title: 'BetterHand Community',
    category: 'react',
    description:
      'Home care services site with a warm, modern design, promo announcement bar, service pages, careers and an online referral form.',
    stack: ['React', 'Single-Page App', 'Responsive UI', 'Referral Form'],
    liveUrl: 'https://betterhandcommunity.com/',
    image: '/projects/betterhandcommunity.jpg',
  },
  {
    title: 'Lumeo',
    category: 'react',
    description:
      'Product site for a brand studio that turns one sentence into on-brand posts, cards and stories in many sizes and languages.',
    stack: ['Next.js', 'React', 'SaaS Landing', 'Multilingual'],
    liveUrl: 'https://lumeo.technology/',
    image: '/projects/lumeo.jpg',
  },
  {
    title: 'United Watch Mart',
    category: 'react',
    description:
      'E-commerce store for watches in Bangladesh, with a brand catalog, interactive watch anatomy section, and cash on delivery, bKash and Nagad checkout.',
    stack: ['Next.js', 'React', 'E-commerce', 'bKash / Nagad'],
    liveUrl: 'https://www.unitedwatchmart.com/',
    image: '/projects/unitedwatchmart.jpg',
  },
];
