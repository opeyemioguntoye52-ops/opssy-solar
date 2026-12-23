import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#041a4b] text-white">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="h-[20px] w-[32px] text-white" />
              <span className="font-display text-[17px] font-semibold tracking-[0.06em]">
                {COMPANY.shortName}
              </span>
            </a>

            <p className="mt-4 max-w-[360px] text-[15px] leading-[1.6] text-white/75">
              Solar panels, hybrid inverters, and lithium battery installations engineered for dependable daily power across Lagos.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#041a4b] transition-colors hover:bg-[#dce9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/35 px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#9dc0fb]">Navigation</h3>
            <ul className="mt-4 space-y-3 text-[15px] text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                >
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-[13px] font-semibold text-[#9dc0fb]">Contact Details</h3>
            <ul className="mt-4 space-y-3.5 text-[15px] text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                <span>{COMPANY.location}</span>
              </li>
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span>WhatsApp: {COMPANY.phoneRaw}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9dc0fb]" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[13px] text-white/60 sm:flex-row sm:items-center">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <p>Oshodi, Lagos · Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
