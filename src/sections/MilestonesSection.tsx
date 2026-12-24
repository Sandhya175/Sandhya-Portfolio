import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, BookOpen, ChevronDown } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  RESEARCH_PUBLICATION,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOBILE_INITIAL_CERTS = 6;

export function MilestonesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllCertsMobile, setShowAllCertsMobile] = useState(false);

  const initialMobileCerts = CERTIFICATIONS.slice(0, MOBILE_INITIAL_CERTS);
  const remainingMobileCerts = CERTIFICATIONS.slice(MOBILE_INITIAL_CERTS);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rows = gsap.utils.toArray<HTMLElement>('[data-milestone-row]');
        gsap.fromTo(
          rows,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-achievements-list]',
              start: 'top 80%',
              once: true,
            },
          }
        );
      });

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const certRows = gsap.utils.toArray<HTMLElement>('[data-cert-item]');
        gsap.fromTo(
          certRows,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.02,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-certs-grid]',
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
      id="recognition"
      ref={sectionRef}
      aria-labelledby="milestones-heading"
      className="relative border-t border-[#E9E5F5]/10 bg-[#050816] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">06 / RECOGNITION</span>
            </div>
            <h2
              id="milestones-heading"
              className="font-display text-[clamp(2.2rem,5vw,4.35rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#E9E5F5]"
            >
              MILESTONES &{' '}
              <span className="font-serif-accent font-normal italic text-[#A39BB9]">
                Recognition
              </span>
            </h2>
          </div>
          <p className="font-body text-sm leading-relaxed text-[#A39BB9] lg:col-span-4 lg:text-right">
            Research publications, honours, competitions, leadership, and verified certifications.
          </p>
        </div>

        {/* Featured Research Publication */}
        <article className="mb-16 border-y border-[#E9E5F5]/14 bg-[#0F172A]/45 px-6 py-9 sm:px-10 sm:py-11">
          <div className="flex flex-wrap items-center gap-3">
            <BookOpen className="h-4 w-4 text-[#8B5CF6]" />
            <span className="eyebrow-label text-[#8B5CF6]">
              RESEARCH PUBLICATION · {RESEARCH_PUBLICATION.year}
            </span>
          </div>
          <h3 className="mt-4 max-w-4xl font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[#E9E5F5]">
            {RESEARCH_PUBLICATION.title}
          </h3>
          <p className="mt-2 font-serif-accent text-xl italic text-[#C8C1DC]">
            {RESEARCH_PUBLICATION.journal}, {RESEARCH_PUBLICATION.year}
          </p>
          <a
            href={RESEARCH_PUBLICATION.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link mt-5 break-all font-display text-[11px] tracking-[0.16em] text-[#E9E5F5]"
          >
            {RESEARCH_PUBLICATION.doiLabel}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
          </a>
        </article>

        {/* Achievements List (NO CGPI here) */}
        <div className="mb-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#6366F1]" />
            <span className="eyebrow-label text-[#A39BB9]">ACHIEVEMENTS & ACTIVITIES</span>
          </div>

          <div data-achievements-list className="border-t border-[#E9E5F5]/12">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.index}
                data-milestone-row
                className="flex flex-col justify-between gap-2 border-b border-[#E9E5F5]/10 py-5 transition-colors duration-300 hover:bg-[#E9E5F5]/[0.015] sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-serif-accent text-lg italic text-[#8B5CF6]">
                    {item.index}
                  </span>
                  <p className="font-body text-[15px] leading-relaxed text-[#E9E5F5]">
                    {item.title}
                  </p>
                </div>
                {item.category && (
                  <span className="shrink-0 pl-9 font-display text-[10px] tracking-[0.22em] text-[#6E6884] sm:pl-0">
                    {item.category}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Subsection — Clean Editorial Text-Only Archive */}
        <div>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">CERTIFICATIONS</span>
            </div>
            <span className="font-display text-[10.5px] tracking-[0.2em] text-[#6E6884]">
              {CERTIFICATIONS.length} RECORDED CREDENTIALS
            </span>
          </div>

          {/* Mobile: Show first 6 initially + smooth expandable control */}
          <div className="border-t border-[#E9E5F5]/12 md:hidden">
            {initialMobileCerts.map((cert, idx) => (
              <div
                key={`m-${cert.title}`}
                className="flex items-baseline gap-3.5 border-b border-[#E9E5F5]/8 py-4"
              >
                <span className="w-6 shrink-0 font-serif-accent text-sm italic text-[#6366F1]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <p className="font-body text-[13.5px] leading-[1.5] text-[#C8C1DC]">
                    {cert.title}
                  </p>
                  {cert.documentImage && (
                    <img
                      src={cert.documentImage}
                      alt={cert.title}
                      loading="lazy"
                      className="mt-2 h-16 w-28 border border-[#E9E5F5]/12 object-cover"
                    />
                  )}
                </div>
              </div>
            ))}

            {remainingMobileCerts.length > 0 && (
              <>
                <div
                  id="mobile-more-certs"
                  data-open={showAllCertsMobile ? 'true' : 'false'}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    {remainingMobileCerts.map((cert, idx) => (
                      <div
                        key={`m-extra-${cert.title}`}
                        className="flex items-baseline gap-3.5 border-b border-[#E9E5F5]/8 py-4"
                      >
                        <span className="w-6 shrink-0 font-serif-accent text-sm italic text-[#6366F1]">
                          {String(MOBILE_INITIAL_CERTS + idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex-1">
                          <p className="font-body text-[13.5px] leading-[1.5] text-[#C8C1DC]">
                            {cert.title}
                          </p>
                          {cert.documentImage && (
                            <img
                              src={cert.documentImage}
                              alt={cert.title}
                              loading="lazy"
                              className="mt-2 h-16 w-28 border border-[#E9E5F5]/12 object-cover"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    aria-expanded={showAllCertsMobile}
                    aria-controls="mobile-more-certs"
                    onClick={() => {
                      setShowAllCertsMobile((prev) => !prev);
                      window.setTimeout(() => ScrollTrigger.refresh(), 440);
                    }}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-5 py-3 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5] transition-colors duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6]"
                  >
                    {showAllCertsMobile
                      ? 'Show Less'
                      : `View All ${CERTIFICATIONS.length} Credentials`}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#8B5CF6] transition-transform duration-300 ${
                        showAllCertsMobile ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Tablet & Desktop: Full grid unchanged */}
          <div
            data-certs-grid
            className="hidden grid-cols-1 gap-x-10 border-t border-[#E9E5F5]/12 md:grid md:grid-cols-2 lg:grid-cols-3"
          >
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                data-cert-item
                className="flex items-baseline gap-3.5 border-b border-[#E9E5F5]/8 py-4"
              >
                <span className="w-6 shrink-0 font-serif-accent text-sm italic text-[#6366F1]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <p className="font-body text-[13.5px] leading-[1.5] text-[#C8C1DC]">
                    {cert.title}
                  </p>
                  {cert.documentImage && (
                    <img
                      src={cert.documentImage}
                      alt={cert.title}
                      loading="lazy"
                      className="mt-2 h-16 w-28 border border-[#E9E5F5]/12 object-cover"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
