import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { navItems, site, whatsappHref } from '../../data/site';
import { footerCapabilities } from '../../data/content';
import { useToast } from '../../context/ToastContext';
import { useDownloadCv } from '../../hooks/useDownloadCv';
import { copyToClipboard } from '../../lib/clipboard';
import { scrollToTop } from '../../lib/scroll';
import { Monogram } from '../ui/Monogram';
import { PulseDot } from '../ui/PulseDot';
import { SocialIcon, WhatsAppIcon } from '../ui/BrandIcons';

const isExternal = (href: string) => href.startsWith('http');

const CopyEmailButton = () => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(site.email);
    if (ok) {
      setCopied(true);
      showToast('Email Copied', `${site.email} copied to clipboard.`, 'success');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('Email', site.email);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${site.email}`}
      className="w-full glass-card glass-card-hover rounded-xl px-4 py-3 flex items-center justify-between gap-2 text-left"
    >
      <span className="font-mono text-xs text-primary truncate">{site.email}</span>
      <span className="font-mono text-[10px] px-2 py-0.5 rounded-md pill-neutral text-accent shrink-0" aria-live="polite">
        {copied ? 'Copied!' : 'Copy'}
      </span>
    </button>
  );
};

export const Footer = () => {
  const downloadCv = useDownloadCv();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-subtle mt-8">
      <div className="site-container">
        {/* Pre-footer CTA */}
        <div className="py-12 border-b border-subtle">
          <div className="glass-card rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs text-secondary">
                <PulseDot />
                <span>Available for Full Stack &amp; Desktop Projects</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Ready to turn your idea into reliable software?</h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold btn-accent shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4-column executive grid */}
        <div className="py-14 grid sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-subtle">
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="text-2xl inline-block" aria-label="Back to top">
              <Monogram />
            </a>
            <p className="text-sm text-secondary leading-relaxed max-w-sm">{site.footerBlurb}</p>
            <p className="text-xs font-mono text-muted">
              {site.location} · {site.availability}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {site.socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(isExternal(s.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="w-9 h-9 rounded-full btn-outline flex items-center justify-center text-secondary hover:text-accent"
                >
                  <SocialIcon name={s.key} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary font-semibold">Explore</p>
            <ul className="space-y-2.5 text-sm text-secondary">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-accent transition">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary font-semibold">Capabilities</p>
            <ul className="space-y-2.5 text-sm text-secondary">
              {footerCapabilities.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="hover:text-accent transition">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary font-semibold">Direct Connect</p>
            <CopyEmailButton />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp at ${site.whatsappDisplay}`}
              className="w-full glass-card glass-card-hover rounded-xl px-4 py-3 flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-mono text-xs text-primary truncate">{site.whatsappDisplay}</span>
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-md pill-neutral text-accent shrink-0">Chat</span>
            </a>
            <div className="flex items-center gap-2 text-xs text-secondary">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                Avg. Response: {site.responseTime} · {site.timezone}
              </span>
            </div>
            <div className="pt-1 flex flex-col items-start space-y-2 text-sm">
              <a href="#contact" className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={downloadCv}
                className="inline-flex items-center gap-1.5 font-medium text-secondary hover:text-primary transition text-left"
              >
                <span>Download Resume</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom utility bar */}
        <div className="pt-6 pb-24 sm:pb-6 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-neutral text-[11px] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            <span>Built with precision</span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 hover:text-accent transition font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
