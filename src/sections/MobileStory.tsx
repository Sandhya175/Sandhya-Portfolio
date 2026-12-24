import { useState } from 'react';
import { ArrowDownRight, ChevronDown, Download } from 'lucide-react';
import {
  ABOUT,
  EXPERIENCES,
  PORTFOLIO,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface MobileStoryProps {
  forceVisible?: boolean;
  onExploreWork: () => void;
}

export function MobileStory({
  forceVisible = false,
  onExploreWork,
}: MobileStoryProps) {
  const [expandedExps, setExpandedExps] = useState<Record<string, boolean>>({});

  const toggleExperience = (index: string) => {
    setExpandedExps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className={forceVisible ? 'block' : 'lg:hidden'}>
      {/* MOBILE / TABLET HERO */}
      <section
        id="hero-mobile"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050816] px-5 pt-24 pb-10 sm:px-8"
      >
        <div
          aria-hidden="true"
          className="portrait-aura pointer-events-none absolute bottom-16 left-1/2 h-[62vh] w-[92vw] -translate-x-1/2 opacity-80"
        />

        <div className="relative z-10 text-center">
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" />
            <span className="eyebrow-label text-[#E9E5F5]/80">{PORTFOLIO.heroEyebrow}</span>
            <span className="h-[1px] w-6 bg-[#8B5CF6]" />
          </div>
          <h1 className="font-display text-[clamp(2.6rem,11vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[#E9E5F5]">
            SANDHYA{' '}
            <span className="font-serif-accent font-normal italic">Tiwari</span>
          </h1>
          <p className="mt-3 font-display text-[11px] tracking-[0.26em] text-[#8B5CF6]">
            FRONTEND DEVELOPER
          </p>
        </div>

        {/* Prominent Portrait — transparent, uncropped, natural aspect ratio */}
        <div
          className="portrait-bottom-feather relative z-10 mx-auto my-2 w-full max-w-[340px] sm:max-w-[400px]"
          style={{ aspectRatio: '1727 / 3072', maxHeight: '56svh' }}
        >
          <img
            src={PORTFOLIO.portraitSrc}
            alt={PORTFOLIO.portraitAlt}
            width={1727}
            height={3072}
            className="h-full w-full object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-md text-center">
          <p className="font-display text-lg font-medium leading-snug tracking-[-0.02em] text-[#E9E5F5] sm:text-xl">
            {PORTFOLIO.headlineLine1} {PORTFOLIO.headlineLine2}
          </p>
          <p className="mt-3 font-body text-sm leading-relaxed text-[#A39BB9]">
            {PORTFOLIO.intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#8B5CF6]/70 bg-[#8B5CF6]/15 px-5 py-3 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5]"
            >
              EXPLORE MY WORK
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={PORTFOLIO.resumePdfPath}
              download={PORTFOLIO.resumeDownloadName}
              className="editorial-link font-display text-[11px] tracking-[0.2em] text-[#E9E5F5]"
            >
              <Download className="h-3.5 w-3.5 text-[#8B5CF6]" />
              RESUME
            </a>
          </div>
        </div>
      </section>

      {/* MOBILE / TABLET ABOUT */}
      <section
        id="about"
        className="border-t border-[#E9E5F5]/10 bg-[#0F172A]/40 px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            <span className="eyebrow-label text-[#8B5CF6]">{ABOUT.index}</span>
          </div>
          <h2 className="font-serif-accent text-4xl italic leading-[1.05] text-[#E9E5F5] sm:text-5xl">
            “{ABOUT.heading}”
          </h2>
          <div className="mt-6 space-y-4 font-body text-[15px] leading-[1.75] text-[#B8B1CC]">
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#E9E5F5]/12 pt-6 sm:grid-cols-3">
            {ABOUT.metadata.map((m) => (
              <div key={m.label}>
                <span className="block font-display text-[10px] tracking-[0.24em] text-[#6E6884]">
                  {m.label}
                </span>
                <span className="mt-1 block font-display text-sm text-[#E9E5F5]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE / TABLET SKILLS (6 exact categories) */}
      <section id="skills" className="border-t border-[#E9E5F5]/10 bg-[#050816] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            <span className="eyebrow-label text-[#8B5CF6]">02 / TECHNICAL SKILLS</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#E9E5F5] sm:text-4xl">
            Technical{' '}
            <span className="font-serif-accent font-normal italic text-[#A39BB9]">
              Capabilities
            </span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-9 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.index}>
                <span className="font-display text-[11px] tracking-[0.2em] text-[#E9E5F5]">
                  <span className="mr-2 text-[#8B5CF6]">{group.index} —</span>
                  {group.title}
                </span>
                <div className="my-3 h-[1px] w-full bg-[#E9E5F5]/12" />
                <p className="font-display text-[14.5px] leading-[1.8] text-[#C8C1DC]">
                  {group.items.join('  ·  ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE / TABLET EXPERIENCE (5 exact roles, NO Education inside) */}
      <section
        id="experience"
        className="border-t border-[#E9E5F5]/10 bg-[#0F172A]/35 px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            <span className="eyebrow-label text-[#8B5CF6]">03 / EXPERIENCE</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#E9E5F5] sm:text-4xl">
            EXPERIENCE{' '}
            <span className="font-serif-accent font-normal italic text-[#A39BB9]">
              Timeline
            </span>
          </h2>
          <p className="mb-8 mt-2 font-serif-accent text-lg italic text-[#A39BB9]">
            Building experience. Creating impact.
          </p>

          <div className="relative space-y-8 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[5px] w-[1px] bg-gradient-to-b from-[#8B5CF6] via-[#6366F1] to-[#E9E5F5]/20"
            />
            {EXPERIENCES.map((exp) => {
              const isOpen = Boolean(expandedExps[exp.index]);
              const hasResponsibilities = Boolean(exp.responsibilities?.length);
              const panelId = `mobile-exp-resp-${exp.index}`;

              return (
                <article key={exp.index} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-[7px] -left-[27px] h-[9px] w-[9px] rounded-full border border-[#8B5CF6] bg-[#050816]"
                  />
                  <span className="block font-display text-[10.5px] tracking-[0.2em] text-[#A39BB9]">
                    {exp.period}
                  </span>
                  <h3 className="mt-1 font-display text-base font-medium tracking-[0.04em] text-[#E9E5F5]">
                    <span className="mr-2 text-[#8B5CF6]">{exp.index} —</span>
                    {exp.organization}
                  </h3>
                  <p className="mt-0.5 font-serif-accent text-lg italic text-[#C8C1DC]">
                    {exp.role}
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#A39BB9]">
                    {exp.description}
                  </p>

                  {hasResponsibilities && (
                    <div className="mt-3">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleExperience(exp.index)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-[#E9E5F5]/14 bg-[#050816]/45 px-3.5 py-2 font-display text-[10.5px] tracking-[0.18em] text-[#E9E5F5] transition-colors duration-300 hover:border-[#8B5CF6]/60 hover:text-[#8B5CF6] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6]"
                      >
                        {isOpen ? 'HIDE RESPONSIBILITIES' : 'VIEW RESPONSIBILITIES'}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <div
                        id={panelId}
                        data-open={isOpen ? 'true' : 'false'}
                        className="accordion-panel"
                      >
                        <div className="accordion-inner">
                          <ul className="mt-3 space-y-2 border-t border-[#E9E5F5]/10 pt-3">
                            {exp.responsibilities!.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 font-body text-[13px] leading-snug text-[#C8C1DC]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-[1px] w-2.5 shrink-0 bg-[#8B5CF6]"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
