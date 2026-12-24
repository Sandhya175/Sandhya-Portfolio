import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION_RECORDS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cols = gsap.utils.toArray<HTMLElement>('[data-education-col]');
        gsap.fromTo(
          cols,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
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
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="relative border-t border-[#E9E5F5]/10 bg-[#0F172A]/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-16 border-b border-[#E9E5F5]/12 pb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#8B5CF6]" />
            <span className="eyebrow-label text-[#8B5CF6]">05 / ACADEMIC FOUNDATION</span>
          </div>
          <h2
            id="education-heading"
            className="font-display text-[clamp(2.3rem,5.2vw,4.6rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[#E9E5F5]"
          >
            EDUCATION
          </h2>
        </div>

        {/* EXACTLY THREE COLUMNS ON DESKTOP, STACKED ON MOBILE */}
        <div className="grid grid-cols-1 divide-y divide-[#E9E5F5]/12 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {EDUCATION_RECORDS.map((edu, idx) => (
            <article
              key={edu.index}
              data-education-col
              className={`flex flex-col justify-between py-10 lg:py-2 ${
                idx === 0
                  ? 'lg:pr-10'
                  : idx === 1
                    ? 'lg:px-10'
                    : 'lg:pl-10'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif-accent text-2xl italic text-[#8B5CF6]">
                    {edu.index}
                  </span>
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#A39BB9]">
                    {edu.period}
                  </span>
                </div>

                <p className="mt-5 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium tracking-[-0.025em] text-[#E9E5F5]">
                  {edu.level}
                </p>

                <div className="my-5 h-[1px] w-12 bg-[#8B5CF6]/70" />

                <h3 className="font-body text-[15.5px] font-medium leading-[1.6] text-[#E9E5F5]">
                  {edu.institution}
                </h3>

                <p className="mt-2 font-serif-accent text-xl italic text-[#C8C1DC]">
                  {edu.qualification}
                </p>
              </div>

              <div className="mt-10 border-t border-[#E9E5F5]/10 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[10px] tracking-[0.24em] text-[#6E6884]">
                    {edu.scoreLabel}
                  </span>
                  <span
                    className={`font-display tracking-[-0.02em] ${
                      edu.highlightScore
                        ? 'text-3xl font-semibold text-[#8B5CF6] sm:text-4xl'
                        : 'text-2xl font-medium text-[#E9E5F5]'
                    }`}
                  >
                    {edu.scoreValue}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="block font-display text-[10px] tracking-[0.24em] text-[#6E6884]">
                    {edu.metaLabel}
                  </span>
                  <span className="mt-1 block font-body text-[13px] leading-relaxed text-[#A39BB9]">
                    {edu.metaValue}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
