import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onRequestQuote: () => void;
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    if (drawerOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleDrawerLink = () => {
    setDrawerOpen(false);
  };

  const handleQuoteClick = () => {
    setDrawerOpen(false);
    onRequestQuote();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-white/15 bg-[#041a4b]/95'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand mark and wordmark */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9d3ff]"
          >
            <BrandMark className="h-[19px] w-[30px] text-white" />
            <span className="font-display text-[15px] font-semibold tracking-[0.06em] sm:text-[16px]">
              {COMPANY.shortName}
            </span>
          </a>

          {/* Zone 2: Clean centered single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-[14px] font-medium text-white/85 underline-offset-8 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9d3ff]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: White rounded action pill + circular menu button */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="hidden cursor-pointer whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#041a4b] transition-colors duration-150 hover:bg-[#dce9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff] sm:inline-flex"
            >
              Get a Quote
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu and contact details"
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff]"
            >
              <span className="flex flex-col items-center justify-center gap-[5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over navigation and quick-contact drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Menu and direct contact">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 cursor-pointer bg-[#020e29]/75"
          />

          <aside className="relative flex h-full w-full max-w-[380px] flex-col justify-between border-l border-white/15 bg-[#041a4b] px-7 py-6 text-white">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-[18px] w-[28px] text-white" />
                  <span className="font-display text-[15px] font-semibold tracking-[0.06em]">
                    {COMPANY.shortName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#b9d3ff]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Drawer navigation" className="mt-8 flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleDrawerLink}
                    className="flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-tight text-white/90 transition-colors hover:text-[#b9d3ff]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-white/50" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="flex w-full cursor-pointer items-center justify-center rounded-full bg-white px-6 py-3.5 text-[14px] font-semibold text-[#041a4b] transition-colors hover:bg-[#dce9ff]"
                >
                  Get a Free Quote
                </button>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="border-t border-white/15 pt-5 text-[14px] text-[#dce9ff]">
              <div className="space-y-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
                <p className="flex items-center gap-3 text-white/75">
                  <MapPin className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span>{COMPANY.location}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
