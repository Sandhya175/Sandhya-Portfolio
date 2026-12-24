import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  SECONDARY_PROJECTS,
  type ProjectRecord,
} from '../data/projectsData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ProjectLinks({ project }: { project: ProjectRecord }) {
  if (!project.liveUrl && !project.githubUrl) {
    return null;
  }

  return (
    <div className="flex shrink-0 items-center gap-6">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link font-display text-[11px] tracking-[0.22em] text-[#E9E5F5] transition-colors hover:text-[#8B5CF6]"
        >
          LIVE
          <ArrowUpRight className="h-3.5 w-3.5 text-[#8B5CF6]" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link font-display text-[11px] tracking-[0.22em] text-[#A39BB9] transition-colors hover:text-[#E9E5F5]"
        >
          <Github className="h-3.5 w-3.5" />
          GITHUB
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const featuredRows = gsap.utils.toArray<HTMLElement>('[data-featured-project]');
        gsap.fromTo(
          featuredRows,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-featured-list]',
              start: 'top 80%',
              once: true,
            },
          }
        );
      });

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const secondaryRows = gsap.utils.toArray<HTMLElement>('[data-secondary-project]');
        gsap.fromTo(
          secondaryRows,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-secondary-list]',
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative bg-[#050816] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#E9E5F5]/12 pb-10 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">04 / SELECTED WORK</span>
            </div>
            <h2
              id="selected-work-heading"
              className="font-display text-[clamp(2.5rem,6vw,5.2rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#E9E5F5]"
            >
              SELECTED WORK
            </h2>
          </div>
          <p className="max-w-xs font-serif-accent text-2xl italic leading-snug text-[#A39BB9] lg:text-right">
            Selected projects.
          </p>
        </div>

        {/* Prioritized 5 Featured Projects — Editorial Typographic List */}
        <div data-featured-list className="border-t border-[#E9E5F5]/10">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              data-featured-project
              className="group flex flex-col justify-between gap-5 border-b border-[#E9E5F5]/12 py-9 transition-colors duration-300 hover:bg-[#E9E5F5]/[0.016] sm:py-11 md:flex-row md:items-center md:gap-8"
            >
              <div className="flex items-baseline gap-4 sm:gap-10">
                <span className="font-serif-accent text-2xl italic text-[#8B5CF6] transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">
                  {project.index}
                </span>
                <h3 className="break-words font-display text-[clamp(1.5rem,3.8vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#E9E5F5] transition-transform duration-500 group-hover:translate-x-2">
                  {project.name}
                </h3>
              </div>

              <div className="pl-10 sm:pl-12 md:pl-0">
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        {/* Secondary Archive — Always visible on md+, expandable on mobile */}
        <div className="mt-10 md:mt-20 lg:mt-24">
          {/* Mobile toggle button directly beneath the 5th project */}
          <div className="md:hidden">
            <button
              type="button"
              aria-expanded={showAllMobile}
              aria-controls="mobile-more-projects"
              onClick={() => {
                setShowAllMobile((prev) => !prev);
                window.setTimeout(() => ScrollTrigger.refresh(), 440);
              }}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-5 py-3 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5] transition-colors duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6]"
            >
              {showAllMobile ? 'Show Less' : 'Explore More Projects'}
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 text-[#8B5CF6] transition-transform duration-300 ${
                  showAllMobile ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              id="mobile-more-projects"
              data-open={showAllMobile ? 'true' : 'false'}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <div className="mt-8 mb-4 flex items-center gap-3">
                  <span className="h-[1px] w-6 bg-[#6366F1]" />
                  <span className="eyebrow-label text-[#A39BB9]">MORE PROJECTS</span>
                </div>
                <div className="border-t border-[#E9E5F5]/10">
                  {SECONDARY_PROJECTS.map((project) => (
                    <article
                      key={`mobile-${project.id}`}
                      className="flex flex-col justify-between gap-3 border-b border-[#E9E5F5]/10 py-5"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif-accent text-lg italic text-[#6366F1]">
                          {project.index}
                        </span>
                        <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#E9E5F5]">
                          {project.name}
                        </h3>
                      </div>

                      <div className="pl-9">
                        <ProjectLinks project={project} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop & Tablet Secondary List — unchanged */}
          <div className="hidden md:block">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#6366F1]" />
              <span className="eyebrow-label text-[#A39BB9]">MORE PROJECTS</span>
            </div>

            <div data-secondary-list className="border-t border-[#E9E5F5]/10">
              {SECONDARY_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  data-secondary-project
                  className="group flex flex-col justify-between gap-3 border-b border-[#E9E5F5]/10 py-5 transition-colors duration-300 hover:bg-[#E9E5F5]/[0.015] sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif-accent text-lg italic text-[#6366F1]">
                      {project.index}
                    </span>
                    <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#E9E5F5] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-xl">
                      {project.name}
                    </h3>
                  </div>

                  <div className="pl-10 sm:pl-0">
                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
