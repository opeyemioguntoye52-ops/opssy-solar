import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem, PropertyType } from '../data/siteData';
import { SafeImage } from './SafeImage';

type FilterCategory = 'All' | ProjectItem['category'];

const FILTERS: { label: string; value: FilterCategory }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Residential', value: 'Residential' },
  { label: 'Commercial', value: 'Commercial' },
  { label: 'Inverter Rooms', value: 'Inverter Rooms' },
];

interface ProjectsSectionProps {
  onQuoteSimilar: (propertyType: PropertyType, projectTitle: string) => void;
}

export function ProjectsSection({ onQuoteSimilar }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-white py-20 text-[#072463] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading + Functional Segmented Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#d8e2f0] pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0e43a6]">
              Recent Installations
            </p>
            <h2 className="mt-2.5 max-w-[600px] text-balance font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#041a4b]">
              Completed solar &amp; inverter work across Lagos
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by installation type"
            className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#f4f7fb] p-1"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0e43a6] ${
                    isActive
                      ? 'bg-[#041a4b] text-white'
                      : 'text-[#344767] hover:text-[#041a4b]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-column gallery showcase with unboxed metadata */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12">
          {visibleProjects.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[20px] border border-[#d8e2f0] bg-[#f4f7fb] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e43a6]"
                aria-label={`View specifications for ${project.title}`}
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-[13px] text-[#5c6f8e]">
                  <span>{project.location}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="tabular-nums font-medium text-[#0e43a6]">{project.systemSize}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{project.category}</span>
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d8e2f0] text-[#041a4b] transition-colors duration-150 hover:border-[#041a4b] hover:bg-[#041a4b] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0e43a6]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h3 className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.015em] text-[#041a4b]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer text-left transition-colors hover:text-[#0e43a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e43a6]"
                >
                  {project.title}
                </button>
              </h3>

              <p className="mt-1.5 max-w-[540px] text-[15px] leading-[1.55] text-[#344767]">
                {project.outcome}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Project Specification Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            type="button"
            aria-label="Close project details"
            onClick={() => setSelectedProject(null)}
            className="absolute inset-0 cursor-pointer bg-[#020e29]/80"
          />

          <div className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-[24px] border border-[#d8e2f0] bg-white text-[#072463]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#041a4b]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.alt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#041a4b]/85 text-white transition-colors hover:bg-[#041a4b] focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[13px] text-[#5c6f8e]">
                <span>{selectedProject.location}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="font-medium tabular-nums text-[#0e43a6]">{selectedProject.systemSize}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{selectedProject.category}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#041a4b]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 text-[15px] leading-[1.6] text-[#344767]">
                {selectedProject.outcome}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#e6ecf5] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] font-semibold text-[#5c6f8e]">Inverter</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#041a4b]">
                    {selectedProject.specs.inverter}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#5c6f8e]">Battery Storage</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#041a4b]">
                    {selectedProject.specs.battery}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#5c6f8e]">Solar Panels</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#041a4b]">
                    {selectedProject.specs.panels}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#5c6f8e]">Loads Covered</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#041a4b]">
                    {selectedProject.specs.loadsCovered}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e6ecf5] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const project = selectedProject;
                    setSelectedProject(null);
                    onQuoteSimilar(project.propertyType, `${project.systemSize} setup like ${project.title}`);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#041a4b] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#0e43a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e43a6]"
                >
                  <span>Quote a similar setup</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer whitespace-nowrap rounded-full border border-[#d8e2f0] px-5 py-3 text-[13px] font-medium text-[#344767] transition-colors hover:border-[#041a4b] hover:text-[#041a4b]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
