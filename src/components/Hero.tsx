import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY, HERO_MEDIA } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-cobalt-backdrop relative flex min-h-[700px] flex-col justify-between overflow-hidden pt-[84px] text-white sm:min-h-[760px] lg:h-[100svh] lg:max-h-[900px] lg:min-h-[720px]"
    >
      {/* Full-bleed architectural twilight Lagos solar house positioned like reference */}
      <div className="pointer-events-none absolute inset-0">
        <SafeImage
          src={HERO_MEDIA.house}
          alt={HERO_MEDIA.houseAlt}
          loading="eager"
          fallbackTitle="Opssy Solar — Lagos Rooftop Installation"
          className="h-full w-full object-cover object-[center_64%] lg:object-[center_62%]"
        />
        {/* Measured top, side, and lower-left navy scrims matching reference composition and WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,26,75,0.92)_0%,rgba(6,34,94,0.62)_24%,rgba(8,42,114,0.08)_48%,rgba(4,24,69,0.22)_74%,rgba(4,24,69,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,24,69,0.88)_0%,rgba(4,24,69,0.48)_34%,rgba(4,24,69,0.06)_60%,rgba(4,24,69,0.42)_100%)]"
        />
      </div>

      {/* Upper Monumental Display Wordmark + Flanking Reference Micro-Captions */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-4 sm:px-8 sm:pt-7 lg:px-12 lg:pt-8">
        <h1 className="hero-display-text select-none text-center font-display text-[clamp(3rem,10.6vw,9.1rem)] font-medium leading-[0.88] tracking-[-0.03em]">
          STEADY POWER
        </h1>

        {/* Flanking editorial callouts with thin horizontal hairlines */}
        <div className="mt-7 grid grid-cols-1 items-start gap-5 sm:mt-9 md:grid-cols-12">
          <div className="hidden items-center gap-4 md:col-span-5 md:flex">
            <div className="shrink-0 text-[11px] font-medium leading-[1.35] tracking-[0.06em] text-white/85">
              <p>24/7 BACKUP</p>
              <p className="text-white/70">FOR LAGOS HOMES</p>
            </div>
            <span aria-hidden="true" className="h-[1px] w-14 bg-white/45 lg:w-20" />
            <div className="shrink-0 text-white">
              <p className="text-[11px] font-medium tracking-[0.06em] text-white/80">CUT FUEL SPEND</p>
              <p className="font-display text-[26px] font-semibold leading-none tabular-nums text-white lg:text-[30px]">
                70%
              </p>
              <p className="mt-1 text-[11px] tracking-[0.05em] text-white/75">ON DIESEL &amp; PETROL</p>
            </div>
          </div>

          <div className="hidden md:col-span-4 md:block" />

          <div className="hidden items-center justify-end gap-4 md:col-span-3 md:flex">
            <span aria-hidden="true" className="h-[1px] w-12 bg-white/45 lg:w-16" />
            <div className="shrink-0 text-[11px] font-medium leading-[1.35] tracking-[0.06em] text-white/85">
              <p>QUIET LITHIUM</p>
              <p className="text-white/70">STORAGE</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Row: Lower-Left Copy & CTAs + Lower-Right Proof Card */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[1360px] flex-col justify-between gap-8 px-5 pb-9 pt-28 sm:px-8 sm:pb-12 sm:pt-36 lg:flex-row lg:items-end lg:px-12 lg:pb-11 lg:pt-12">
        <div className="max-w-[490px]">
          <p className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.015em] text-white">
            <span className="font-semibold">SOLAR BACKUP</span>
            <br />
            <span className="font-normal text-[#e3edff]">
              BUILT FOR RELIABLE
              <br />
              POWER IN LAGOS
            </span>
          </p>

          <p className="mt-3.5 max-w-[420px] text-[15px] leading-[1.55] text-white/80">
            Sized, wired, and supported by our Oshodi team so your home, office, or shop stays on when the grid goes out.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-[14px] font-semibold text-[#041a4b] transition-colors duration-150 hover:bg-[#dce9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff]"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 whitespace-nowrap text-[14px] font-medium text-white/90 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9d3ff]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/55 transition-colors hover:border-white hover:bg-white/10">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Reference-matched lower-right proof card with photo thumbnail */}
        <a
          href="#projects"
          className="group flex w-full max-w-[330px] shrink-0 items-center justify-between gap-4 rounded-[20px] border border-white/25 bg-[#082c78]/92 p-2.5 pl-5 transition-colors duration-150 hover:border-white/45 sm:max-w-[348px]"
        >
          <div className="min-w-0">
            <p className="font-display text-[36px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-white sm:text-[40px]">
              350+
            </p>
            <p className="mt-2 text-[12px] leading-[1.35] text-[#d8e7ff]">
              Homes &amp; Offices
              <br />
              Powered in Lagos
            </p>
          </div>

          <div className="h-[104px] w-[124px] shrink-0 overflow-hidden rounded-[14px] border border-white/15 bg-[#041a4b] sm:h-[112px] sm:w-[138px]">
            <SafeImage
              src={HERO_MEDIA.panelDetail}
              alt={HERO_MEDIA.panelDetailAlt}
              loading="eager"
              fallbackTitle="Solar Array"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
