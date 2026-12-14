import { site, whatsappHref } from '../../data/site';
import { WhatsAppIcon } from './BrandIcons';

/** Floating "chat on WhatsApp" button, pinned bottom-right on every screen. */
export const WhatsAppFab = () => (
  <a
    href={whatsappHref}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Chat on WhatsApp at ${site.whatsappDisplay}`}
    title="Chat on WhatsApp"
    className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-emerald-900/40 ring-1 ring-white/20 transition hover:scale-105 hover:bg-[#1ebe5b] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
  >
    <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
  </a>
);
