import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { drawerNavItems, site, whatsappHref } from '../../data/site';
import { Monogram } from '../ui/Monogram';

type NavDrawerProps = {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
};

export const NavDrawer = ({ open, onClose, activeId }: NavDrawerProps) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Escape to close + body scroll lock while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm ${open ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="nav-drawer"
        className={`nav-drawer fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] p-6 flex flex-col justify-between overflow-y-auto ${
          open ? 'open' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-subtle">
            <Monogram className="text-xl" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-8 h-8 rounded-full btn-outline flex items-center justify-center text-secondary hover:text-primary"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="mt-5 flex flex-col space-y-1">
            {drawerNavItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onClose}
                  aria-current={isActive ? 'true' : undefined}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition hover:text-primary hover:bg-blue-500/10 ${
                    isActive ? 'text-accent bg-blue-500/10' : 'text-secondary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 mt-5 border-t border-subtle space-y-3">
          <div className="text-xs text-muted space-y-1">
            <p className="font-mono text-[11px] text-accent">DIRECT CONTACT</p>
            <a href={`mailto:${site.email}`} className="block text-secondary hover:text-accent transition">
              {site.email}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-secondary hover:text-accent transition"
            >
              WhatsApp: {site.whatsappDisplay}
            </a>
            <p>{site.location} · Remote Worldwide</p>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold btn-accent"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </aside>
    </>
  );
};
