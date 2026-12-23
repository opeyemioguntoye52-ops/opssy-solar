import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

interface ProcessSectionProps {
  onRequestQuote: () => void;
}

export function ProcessSection({ onRequestQuote }: ProcessSectionProps) {
  return (
    <section id="how-it-works" className="bg-[#041a4b] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/20 pb-10 lg:flex-row lg:items-end lg:pb-12">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#9dc0fb]">
              How It Works
            </p>
            <h2 className="mt-2.5 max-w-[600px] text-balance font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
              From site audit to steady power in four clear steps
            </h2>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#041a4b] transition-colors duration-150 hover:bg-[#dce9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9d3ff]"
          >
            <span>Book a Site Audit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col border-t border-white/25 pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[42px] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#b9d3ff]">
                  {step.number}
                </span>
                <span className="text-[13px] font-medium text-white/70">
                  {step.timeframe}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-white">
                {step.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-white/80">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
