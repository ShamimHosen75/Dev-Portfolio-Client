/**
 * ============================================================================
 *  CENTRAL BRAND CONFIG — edit this one file to rebrand the whole portfolio.
 * ============================================================================
 *  Everything client-specific (name, monogram, contact details, socials, CV
 *  path, SEO copy) lives here. index.html meta tags are injected from this
 *  file at build time (see vite.config.ts).
 *
 *  Also update the recipient address in public/contact.php ($TO_EMAIL).
 */

export type SocialKey = 'github' | 'linkedin' | 'x' | 'whatsapp' | 'email';

export type SocialLink = {
  key: SocialKey;
  label: string;
  href: string;
};

export type SiteConfig = {
  fullName: string;
  firstName: string;
  monogram: string;
  role: string;
  roleShort: string;
  tagline: string;
  headline: { firstLine: string; secondLine: string; highlight: string };
  bio: string;
  footerBlurb: string;
  url: string;
  email: string;
  /** WhatsApp number in international format, digits only (e.g. 8801XXXXXXXXX). */
  whatsappNumber: string;
  /** Human-readable WhatsApp number shown on the site. */
  whatsappDisplay: string;
  phonePlaceholder: string;
  location: string;
  availability: string;
  timezone: string;
  responseTime: string;
  /** Path under public/ — drop the PDF at public/cv/<file>.pdf */
  cvPath: string;
  cvFileName: string;
  coreStack: string[];
  socials: SocialLink[];
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
};

const fullName = 'Ashikur';
const email = 'mashikurr11@gmail.com';
const whatsappNumber = '8801912921352';
const whatsappDisplay = '+880 1912-921352';

export const site: SiteConfig = {
  fullName,
  firstName: 'Ashikur',
  monogram: 'AK',
  role: 'Full-Stack Developer',
  roleShort: 'Full-Stack Developer',
  tagline: 'I build fast web apps and practical desktop software to solve real-world problems.',
  headline: { firstLine: 'Building Software That', secondLine: 'Moves', highlight: 'Ideas Forward.' },
  bio: "I'm a passionate Full-Stack Web Developer with experience in building modern, scalable, and user-friendly web applications. I love turning ideas into real-world digital solutions and always strive for excellence in every project I take on.",
  footerBlurb:
    'Full-Stack Developer engineering fast web applications, dependable desktop software, and scalable backend systems.',
  url: 'https://ashikur.info',
  email,
  whatsappNumber,
  whatsappDisplay,
  phonePlaceholder: '+880 1XXX-XXXXXX',
  location: 'Khulna, Bangladesh',
  availability: 'Available Worldwide',
  timezone: 'GMT+6',
  responseTime: '< 12 Hours',
  cvPath: '/cv/Ashikur_CV.pdf',
  cvFileName: 'Ashikur_CV.pdf',
  coreStack: ['Next.js', 'React', 'Node.js', 'Python', 'MySQL', 'Supabase'],
  socials: [
    { key: 'github', label: 'GitHub', href: 'https://github.com/' },
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { key: 'x', label: 'X', href: 'https://x.com/' },
    { key: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}` },
    { key: 'email', label: 'Email', href: `mailto:${email}` },
  ],
  seo: {
    title: `${fullName} | Full-Stack Developer`,
    description: `${fullName} — Full-Stack Developer building fast web applications, dependable desktop software, and scalable backend systems. Based in Khulna, Bangladesh, available worldwide.`,
    ogTitle: `${fullName} | Full-Stack Developer`,
    ogDescription:
      'Fast web apps and practical desktop software that move ideas forward. React, Next.js, Node.js, Python, MySQL & Supabase.',
  },
};

export const whatsappHref = `https://wa.me/${site.whatsappNumber}`;
export const mailtoHref = `mailto:${site.email}`;

export type NavItem = { id: string; label: string };

/** Primary navigation (header + footer "Explore"). */
export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

/** Drawer navigation also exposes the Principles section. */
export const drawerNavItems: NavItem[] = [
  navItems[0],
  { id: 'principles', label: 'Principles' },
  ...navItems.slice(1),
];
