import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, BookOpen, ChevronDown } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  RESEARCH_PUBLICATION,
  type CertificateRecord,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INITIAL_ACHIEVEMENTS = 5;
const INITIAL_CERTS_DESKTOP = 12;
const INITIAL_CERTS_MOBILE = 9;

function CertRow({ cert, displayIndex }: { cert: CertificateRecord; displayIndex: number }) {
  return (
    <div className="flex items-baseline gap-3.5 border-b border-[#E9E5F5]/8 py-4">
      <span className="w-6 shrink-0 font-serif-accent text-sm italic text-[#6366F1]">
        {String(displayIndex).padStart(2, '0')}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words font-body text-[13.5px] leading-[1.5] text-[#C8C1DC]">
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
  );
}

export function MilestonesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllAchievements, setShowAllAchievements] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const initialAchievements = ACHIEVEMENTS.slice(0, INITIAL_ACHIEVEMENTS);
  const remainingAchievements = ACHIEVEMENTS.slice(INITIAL_ACHIEVEMENTS);

  const initialCertCount = isDesktop ? INITIAL_CERTS_DESKTOP : INITIAL_CERTS_MOBILE;
  const initialCerts = CERTIFICATIONS.slice(0, initialCertCount);
  const remainingCerts = CERTIFICATIONS.slice(initialCertCount);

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
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const toggleAchievements = () => {
    setShowAllAchievements((prev) => !prev);
    window.setTimeout(() => ScrollTrigger.refresh(), 440);
  };

  const toggleCerts = () => {
    setShowAllCerts((prev) => !prev);
    window.setTimeout(() => ScrollTrigger.refresh(), 440);
  };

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

        {/* Achievements List — 5 initially on BOTH desktop and mobile */}
        <div className="mb-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#6366F1]" />
            <span className="eyebrow-label text-[#A39BB9]">ACHIEVEMENTS & ACTIVITIES</span>
          </div>

          <div data-achievements-list className="border-t border-[#E9E5F5]/12">
            {initialAchievements.map((item) => (
              <div
                key={item.index}
                data-milestone-row
                className="flex flex-col justify-between gap-2 border-b border-[#E9E5F5]/10 py-5 transition-colors duration-300 hover:bg-[#E9E5F5]/[0.015] sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="flex min-w-0 items-baseline gap-5">
                  <span className="shrink-0 font-serif-accent text-lg italic text-[#8B5CF6]">
                    {item.index}
                  </span>
                  <p className="break-words font-body text-[15px] leading-relaxed text-[#E9E5F5]">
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

          {remainingAchievements.length > 0 && (
            <>
              <div
                id="more-achievements-panel"
                data-open={showAllAchievements ? 'true' : 'false'}
                className="accordion-panel"
              >
                <div className="accordion-inner">
                  {remainingAchievements.map((item) => (
                    <div
                      key={item.index}
                      className="flex flex-col justify-between gap-2 border-b border-[#E9E5F5]/10 py-5 transition-colors duration-300 hover:bg-[#E9E5F5]/[0.015] sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <div className="flex min-w-0 items-baseline gap-5">
                        <span className="shrink-0 font-serif-accent text-lg italic text-[#8B5CF6]">
                          {item.index}
                        </span>
                        <p className="break-words font-body text-[15px] leading-relaxed text-[#E9E5F5]">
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

              <div className="mt-7 flex justify-start">
                <button
                  type="button"
                  aria-expanded={showAllAchievements}
                  aria-controls="more-achievements-panel"
                  onClick={toggleAchievements}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-5 py-2.5 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5] transition-colors duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6] sm:w-auto"
                >
                  {showAllAchievements ? 'Show Less' : 'View More Achievements'}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#8B5CF6] transition-transform duration-300 ${
                      showAllAchievements ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Certifications Subsection — 12 Desktop / 9 Mobile initially */}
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

          <div className="grid grid-cols-1 gap-x-10 border-t border-[#E9E5F5]/12 md:grid-cols-2 lg:grid-cols-3">
            {initialCerts.map((cert, idx) => (
              <CertRow key={cert.title} cert={cert} displayIndex={idx + 1} />
            ))}
          </div>

          {remainingCerts.length > 0 && (
            <>
              <div
                id="more-certifications-panel"
                data-open={showAllCerts ? 'true' : 'false'}
                className="accordion-panel"
              >
                <div className="accordion-inner">
                  <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
                    {remainingCerts.map((cert, idx) => (
                      <CertRow
                        key={cert.title}
                        cert={cert}
                        displayIndex={initialCertCount + idx + 1}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex justify-start">
                <button
                  type="button"
                  aria-expanded={showAllCerts}
                  aria-controls="more-certifications-panel"
                  onClick={toggleCerts}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-6 py-3 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5] transition-colors duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6] sm:w-auto"
                >
                  {showAllCerts ? 'Show Less' : 'View All Certifications'}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#8B5CF6] transition-transform duration-300 ${
                      showAllCerts ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
