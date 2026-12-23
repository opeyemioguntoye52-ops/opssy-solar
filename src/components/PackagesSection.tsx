import { ArrowRight } from 'lucide-react';
import { COMPARISON_ROWS, PropertyType, SOLAR_PACKAGES } from '../data/siteData';

interface PackagesSectionProps {
  onSelectPackage: (propertyType: PropertyType, packageTitle: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section id="systems" className="bg-[#f4f7fb] py-20 text-[#072463] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Heading */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#d8e2f0] pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0e43a6]">
              Solar Systems &amp; Services
            </p>
            <h2 className="mt-2.5 max-w-[680px] text-balance font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#041a4b]">
              Practical solar packages sized for Lagos power demands
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[460px] text-[15px] leading-[1.65] text-[#344767] lg:ml-auto">
              Every setup is built around your actual appliances, roof space, and overnight backup hours—using lithium storage and clean cabling rather than undersized quick fixes.
            </p>
          </div>
        </div>

        {/* Asymmetric 2x2 Editorial Grid (No nested cards, no icon-in-circle clutter) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
          {SOLAR_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-[20px] p-7 sm:p-8 ${
                pkg.featured
                  ? 'border border-[#072463] bg-[#041a4b] text-white'
                  : 'border border-[#d8e2f0] bg-white text-[#072463]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span
                    className={`font-display text-[14px] font-semibold tabular-nums ${
                      pkg.featured ? 'text-[#9dc0fb]' : 'text-[#0e43a6]'
                    }`}
                  >
                    {pkg.index}.
                  </span>
                  <span
                    className={`text-[13px] font-medium tabular-nums ${
                      pkg.featured ? 'text-[#dce9ff]' : 'text-[#5c6f8e]'
                    }`}
                  >
                    {pkg.capacityRange} · {pkg.batterySpec}
                  </span>
                </div>

                <h3
                  className={`mt-4 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] sm:text-[26px] ${
                    pkg.featured ? 'text-white' : 'text-[#041a4b]'
                  }`}
                >
                  {pkg.title}
                </h3>

                <p
                  className={`mt-1.5 text-[14px] font-medium ${
                    pkg.featured ? 'text-[#b9d3ff]' : 'text-[#0e43a6]'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <p
                  className={`mt-4 text-[15px] leading-[1.6] ${
                    pkg.featured ? 'text-white/85' : 'text-[#344767]'
                  }`}
                >
                  {pkg.runsSummary}
                </p>

                <ul
                  className={`mt-6 divide-y border-t text-[14px] leading-[1.5] ${
                    pkg.featured
                      ? 'divide-white/15 border-white/15 text-[#e3edff]'
                      : 'divide-[#e6ecf5] border-[#e6ecf5] text-[#344767]'
                  }`}
                >
                  {pkg.highlights.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.propertyType, pkg.title)}
                  className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    pkg.featured
                      ? 'bg-white text-[#041a4b] hover:bg-[#dce9ff] focus-visible:outline-[#b9d3ff]'
                      : 'bg-[#041a4b] text-white hover:bg-[#0e43a6] focus-visible:outline-[#0e43a6]'
                  }`}
                >
                  <span>Request sizing quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Straightforward Practical Comparison: Generator vs Solar + Lithium */}
        <div className="mt-16 overflow-hidden rounded-[20px] border border-[#d8e2f0] bg-white lg:mt-20">
          <div className="grid grid-cols-1 border-b border-[#d8e2f0] px-7 py-6 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#041a4b]">
                Generator vs. Solar &amp; Lithium
              </h3>
            </div>
            <p className="mt-1 text-[14px] text-[#5c6f8e] lg:col-span-7 lg:mt-0 lg:text-right">
              Why Lagos homeowners and business owners are replacing daily generator runs
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#e6ecf5] bg-[#f4f7fb] text-[12px] font-semibold text-[#5c6f8e]">
                  <th scope="col" className="w-[22%] px-7 py-3.5 sm:px-8">
                    Factor
                  </th>
                  <th scope="col" className="w-[39%] px-5 py-3.5">
                    Petrol / Diesel Generator
                  </th>
                  <th scope="col" className="w-[39%] px-7 py-3.5 text-[#041a4b] sm:px-8">
                    Opssy Solar + Lithium System
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6ecf5]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor}>
                    <th scope="row" className="px-7 py-4 font-semibold text-[#041a4b] sm:px-8">
                      {row.factor}
                    </th>
                    <td className="px-5 py-4 leading-[1.55] text-[#5c6f8e]">{row.generator}</td>
                    <td className="px-7 py-4 font-medium leading-[1.55] text-[#072463] sm:px-8">
                      {row.opssySolar}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
