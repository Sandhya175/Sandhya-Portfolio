import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ChevronDown, Download } from 'lucide-react';
import {
  ABOUT,
  EXPERIENCES,
  PORTFOLIO,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { buildPortraitStoryTimeline } from '../animations/storyTimeline';
import { ScrollCue } from '../components/ScrollCue';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PortraitStoryProps {
  ready: boolean;
  onExploreWork: () => void;
}

export function PortraitStory({ ready, onExploreWork }: PortraitStoryProps) {
  const [expandedExps, setExpandedExps] = useState<Record<string, boolean>>({});

  const toggleExperience = (index: string) => {
    setExpandedExps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const bgWashRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLDivElement>(null);
  const sceneIndicatorRef = useRef<HTMLSpanElement>(null);
  const heroGroupRef = useRef<HTMLDivElement>(null);
  const heroTextRefs = useRef<HTMLDivElement[]>([]);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const aboutGroupRef = useRef<HTMLDivElement>(null);
  const skillsGroupRef = useRef<HTMLDivElement>(null);
  const skillsLeftRef = useRef<HTMLDivElement>(null);
  const skillsRightRef = useRef<HTMLDivElement>(null);
  const skillsHeaderRef = useRef<HTMLDivElement>(null);
  const experienceGroupRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const exitVeilRef = useRef<HTMLDivElement>(null);

  const leftSkills = SKILL_GROUPS.filter((g) => g.side === 'left');
  const rightSkills = SKILL_GROUPS.filter((g) => g.side === 'right');

  // Master ScrollTrigger timeline (desktop only via matchMedia)
  useGSAP(
    () => {
      if (!containerRef.current || !portraitRef.current) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const skillsRules =
          skillsGroupRef.current?.querySelectorAll('[data-skill-rule]') ?? [];
        const expItems =
          experienceGroupRef.current?.querySelectorAll('[data-exp-item]') ?? [];

        const { timeline, trigger } = buildPortraitStoryTimeline({
          container: containerRef.current!,
          stage: stageRef.current!,
          portrait: portraitRef.current!,
          aura: auraRef.current!,
          bgWash: bgWashRef.current!,
          ghostText: ghostTextRef.current!,
          sceneIndicator: sceneIndicatorRef.current!,
          heroGroup: heroGroupRef.current!,
          scrollCue: scrollCueRef.current!,
          aboutGroup: aboutGroupRef.current!,
          skillsGroup: skillsGroupRef.current!,
          skillsLeft: skillsLeftRef.current!,
          skillsRight: skillsRightRef.current!,
          skillsHeader: skillsHeaderRef.current!,
          skillsRules,
          experienceGroup: experienceGroupRef.current!,
          timelineLine: timelineLineRef.current!,
          expItems,
          exitVeil: exitVeilRef.current!,
        });

        return () => {
          trigger.kill();
          timeline.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Opening entrance choreography after preloader completes
  useGSAP(
    () => {
      if (!ready) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        portraitImgRef.current,
        { opacity: 0, scale: 0.96, y: 22 },
        { opacity: 1, scale: 1, y: 0, duration: 1.05, ease: 'power3.out' }
      )
        .fromTo(
          heroTextRefs.current.filter(Boolean),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.78, stagger: 0.08 },
          '-=0.72'
        )
        .fromTo(
          auraRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 1.1 },
          '-=0.95'
        );
    },
    { dependencies: [ready], scope: containerRef }
  );

  const setHeroTextRef = (el: HTMLDivElement | null, idx: number) => {
    if (el) heroTextRefs.current[idx] = el;
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Introduction, About, Skills, and Experience"
      className="relative hidden h-screen w-full overflow-hidden bg-[#050816] lg:block"
    >
      <div ref={stageRef} className="relative h-full w-full">
        {/* Subtle secondary navy tonal wash modulated across scenes */}
        <div
          ref={bgWashRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 48%, rgba(15, 23, 42, 0.92) 0%, rgba(5, 8, 22, 0.25) 62%)',
            opacity: 0,
          }}
        />

        {/* Ultra-subtle oversized editorial ghost word in background */}
        <div
          ref={ghostTextRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[24%] flex select-none justify-center overflow-hidden"
        >
          <span className="font-display text-[17vw] font-bold leading-none tracking-[-0.04em] text-[#E9E5F5]/[0.032]">
            SANDY
          </span>
        </div>

        {/* Fine architectural frame guide lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-[88px] h-[1px] bg-[#E9E5F5]/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-12 right-12 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#6E6884]"
        >
          <span ref={sceneIndicatorRef} className="font-display">
            00 / INTRO
          </span>
          <span className="font-display">{PORTFOLIO.location.toUpperCase()}</span>
        </div>

        {/* Atmospheric violet/indigo light bloom behind the single portrait */}
        <div
          ref={auraRef}
          aria-hidden="true"
          className="portrait-aura pointer-events-none absolute bottom-0 left-1/2 z-[4] h-[90vh] w-[54vw] max-w-[780px] will-change-transform"
        />

        {/* =================================================================
            SINGLE PERSISTENT PORTRAIT IMAGE ELEMENT (SCENES 01 -> 04)
            Never duplicated. Moves smoothly: CENTER -> LEFT -> CENTER -> RIGHT
           ================================================================= */}
        <div
          ref={portraitRef}
          className="portrait-bottom-feather pointer-events-none absolute bottom-0 left-1/2 z-10 h-[104vh] max-h-[1040px] w-auto origin-bottom will-change-transform"
          style={{ aspectRatio: '1727 / 3072' }}
        >
          <img
            ref={portraitImgRef}
            src={PORTFOLIO.portraitSrc}
            alt={PORTFOLIO.portraitAlt}
            width={1727}
            height={3072}
            decoding="async"
            loading="eager"
            className="h-full w-full select-none object-contain object-bottom drop-shadow-[0_24px_60px_rgba(5,8,22,0.55)]"
            draggable={false}
          />
        </div>

        {/* =================================================================
            SCENE 01 — CENTERED HERO
           ================================================================= */}
        <div
          ref={heroGroupRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex h-full max-w-[1600px] items-center justify-between px-10 pb-14 pt-20 xl:px-14"
        >
          {/* Left editorial identity */}
          <div className="pointer-events-auto max-w-[300px] xl:max-w-[360px]">
            <div ref={(el) => setHeroTextRef(el, 0)} className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#E9E5F5]/80">{PORTFOLIO.heroEyebrow}</span>
            </div>
            <h1
              ref={(el) => setHeroTextRef(el, 1)}
              className="font-display text-[clamp(2.9rem,4.6vw,5rem)] font-medium leading-[0.92] tracking-[-0.035em] text-[#E9E5F5]"
            >
              SANDHYA
              <br />
              <span className="font-serif-accent font-normal italic tracking-[-0.01em] text-[#E9E5F5]">
                Tiwari
              </span>
            </h1>
            <div ref={(el) => setHeroTextRef(el, 2)} className="mt-6 max-w-[320px]">
              <p className="font-body text-[13.5px] leading-[1.7] text-[#A39BB9] xl:text-[14px]">
                {PORTFOLIO.intro}
              </p>
            </div>
          </div>

          {/* Right editorial statement & CTAs */}
          <div className="pointer-events-auto flex max-w-[305px] flex-col items-end text-right xl:max-w-[360px]">
            <div ref={(el) => setHeroTextRef(el, 3)} className="mb-3">
              <span className="eyebrow-label text-[#8B5CF6]">FRONTEND DEVELOPER</span>
            </div>
            <p
              ref={(el) => setHeroTextRef(el, 4)}
              className="font-display text-[clamp(1.2rem,1.75vw,1.8rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#E9E5F5]"
            >
              {PORTFOLIO.headlineLine1}
              <br />
              {PORTFOLIO.headlineLine2}
            </p>
            <p
              ref={(el) => setHeroTextRef(el, 5)}
              className="mt-4 font-display text-[11px] tracking-[0.26em] text-[#A39BB9]"
            >
              {PORTFOLIO.heroMotto}
            </p>

            <div
              ref={(el) => setHeroTextRef(el, 6)}
              className="mt-7 flex flex-col items-end gap-4"
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex cursor-pointer items-center gap-2.5 border border-[#8B5CF6]/70 bg-[#8B5CF6]/15 px-5 py-3 font-display text-[11px] font-medium tracking-[0.2em] text-[#E9E5F5] transition-all duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-[#050816]"
              >
                EXPLORE MY WORK
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={PORTFOLIO.resumePdfPath}
                download={PORTFOLIO.resumeDownloadName}
                className="editorial-link font-display text-[11px] tracking-[0.2em] text-[#E9E5F5]"
              >
                <Download className="h-3.5 w-3.5 text-[#8B5CF6]" />
                DOWNLOAD RESUME
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
        >
          <ScrollCue />
        </div>

        {/* =================================================================
            SCENE 02 — ABOUT ME (Portrait LEFT, Text RIGHT)
           ================================================================= */}
        <div
          ref={aboutGroupRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1600px] items-center px-12"
        >
          <div className="ml-[48%] w-[49%] max-w-[640px] pr-2">
            <div data-about-reveal className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">{ABOUT.index}</span>
            </div>

            <h2
              data-about-reveal
              className="font-serif-accent text-[clamp(2.8rem,4.6vw,4.5rem)] font-normal italic leading-[1.02] tracking-[-0.01em] text-[#E9E5F5]"
            >
              “{ABOUT.heading}”
            </h2>

            <div className="mt-7 space-y-5 font-body text-[15.5px] leading-[1.78] text-[#B8B1CC]">
              {ABOUT.paragraphs.map((paragraph, i) => (
                <p key={i} data-about-reveal>
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              data-about-reveal
              className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E9E5F5]/12 pt-6"
            >
              {ABOUT.metadata.map((meta) => (
                <div key={meta.label}>
                  <span className="block font-display text-[10px] tracking-[0.24em] text-[#6E6884]">
                    {meta.label}
                  </span>
                  <span className="mt-1.5 block font-display text-[13px] font-medium text-[#E9E5F5]">
                    {meta.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            SCENE 03 — TECHNICAL SKILLS (Portrait CENTER, 3 LEFT + 3 RIGHT)
           ================================================================= */}
        <div
          ref={skillsGroupRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1600px] flex-col justify-center px-10 pt-14 xl:px-14"
        >
          {/* Subtle top header */}
          <div
            ref={skillsHeaderRef}
            className="absolute top-[104px] left-10 right-10 flex items-center justify-between xl:left-14 xl:right-14"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">02 / TECHNICAL SKILLS</span>
            </div>
            <span className="font-serif-accent text-lg italic text-[#A39BB9]">
              Frontend-first craft & tooling
            </span>
          </div>

          <div className="grid w-full grid-cols-12 items-center gap-4 xl:gap-6">
            {/* LEFT SKILL GROUPS (01–03) */}
            <div ref={skillsLeftRef} className="col-span-4 space-y-6 pr-4 xl:space-y-8 xl:pr-8">
              {leftSkills.map((group) => (
                <div key={group.index}>
                  <span className="font-display text-[10.5px] tracking-[0.22em] text-[#E9E5F5] xl:text-[11px]">
                    <span className="mr-2 text-[#8B5CF6]">{group.index} —</span>
                    {group.title}
                  </span>
                  <div
                    data-skill-rule
                    className="my-2.5 h-[1px] w-full origin-right bg-gradient-to-l from-[#8B5CF6]/65 via-[#E9E5F5]/18 to-transparent"
                  />
                  <p className="font-display text-[13.5px] font-normal leading-[1.7] text-[#C8C1DC] xl:text-[15px]">
                    {group.items.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>

            {/* CENTER OPEN ZONE FOR PORTRAIT */}
            <div className="col-span-4" aria-hidden="true" />

            {/* RIGHT SKILL GROUPS (04–06) */}
            <div
              ref={skillsRightRef}
              className="col-span-4 space-y-6 pl-4 text-right xl:space-y-8 xl:pl-8"
            >
              {rightSkills.map((group) => (
                <div key={group.index}>
                  <span className="font-display text-[10.5px] tracking-[0.22em] text-[#E9E5F5] xl:text-[11px]">
                    <span className="mr-2 text-[#6366F1]">{group.index} —</span>
                    {group.title}
                  </span>
                  <div
                    data-skill-rule
                    className="my-2.5 h-[1px] w-full origin-left bg-gradient-to-r from-[#6366F1]/65 via-[#E9E5F5]/18 to-transparent"
                  />
                  <p className="font-display text-[13.5px] font-normal leading-[1.7] text-[#C8C1DC] xl:text-[15px]">
                    {group.items.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            SCENE 04 — EXPERIENCE (Text LEFT, Portrait RIGHT — 5 entries)
           ================================================================= */}
        <div
          ref={experienceGroupRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1600px] items-center px-10 xl:px-14"
        >
          <div className="pointer-events-auto w-[54%] max-w-[720px] pt-10">
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#8B5CF6]" />
              <span className="eyebrow-label text-[#8B5CF6]">03 / EXPERIENCE</span>
            </div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium tracking-[-0.03em] text-[#E9E5F5]">
              EXPERIENCE{' '}
              <span className="font-serif-accent font-normal italic text-[#A39BB9]">
                Timeline
              </span>
            </h2>
            <p className="mb-5 mt-1 font-serif-accent text-[16px] italic text-[#A39BB9] xl:text-[17px]">
              Building experience. Creating impact.
            </p>

            {/* Progressive timeline */}
            <div className="relative pl-7">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[5px] w-[1px] bg-[#E9E5F5]/10"
              />
              <div
                ref={timelineLineRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[5px] w-[1px] origin-top bg-gradient-to-b from-[#8B5CF6] via-[#6366F1] to-[#E9E5F5]/50"
              />

              <div className="space-y-3.5 xl:space-y-4">
                {EXPERIENCES.map((exp) => {
                  const isOpen = Boolean(expandedExps[exp.index]);
                  const hasResp = Boolean(exp.responsibilities?.length);
                  const panelId = `desktop-exp-resp-${exp.index}`;

                  return (
                    <article key={exp.index} data-exp-item className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-[6px] -left-[27px] h-[9px] w-[9px] rounded-full border border-[#8B5CF6] bg-[#050816]"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-[13.5px] font-medium tracking-[0.04em] text-[#E9E5F5] xl:text-[14.5px]">
                          <span className="mr-2 text-[#8B5CF6]">{exp.index} —</span>
                          {exp.organization}
                        </h3>
                        <span className="font-display text-[10px] tracking-[0.16em] text-[#A39BB9]">
                          {exp.period}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-3">
                        <p className="font-serif-accent text-[16px] italic text-[#C8C1DC] xl:text-[17px]">
                          {exp.role}
                        </p>
                        {hasResp && (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleExperience(exp.index)}
                            className="inline-flex cursor-pointer items-center gap-1 font-display text-[9.5px] tracking-[0.18em] text-[#8B5CF6] transition-colors hover:text-[#E9E5F5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8B5CF6]"
                          >
                            {isOpen ? 'Hide Responsibilities' : 'View Responsibilities'}
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-3 w-3 transition-transform duration-300 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>
                      <p className="mt-0.5 font-body text-[12px] leading-[1.52] text-[#A39BB9] xl:text-[12.5px]">
                        {exp.description}
                      </p>

                      {hasResp && (
                        <div
                          id={panelId}
                          data-open={isOpen ? 'true' : 'false'}
                          className="accordion-panel"
                        >
                          <div className="accordion-inner">
                            <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 border-t border-[#E9E5F5]/10 pt-2 sm:grid-cols-2">
                              {exp.responsibilities!.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 font-body text-[11.5px] leading-snug text-[#C8C1DC]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-[1px] w-2 shrink-0 bg-[#8B5CF6]"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Seamless Exit Bridge into Selected Work */}
        <div
          ref={exitVeilRef}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050816] px-12 text-center"
        >
          <span className="eyebrow-label text-[#8B5CF6]">04 / SELECTED WORK</span>
          <p className="mt-4 font-display text-[clamp(3rem,7vw,6.2rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[#E9E5F5]">
            FROM CONCEPT
            <br />
            <span className="font-serif-accent font-normal italic text-[#A39BB9]">
              to living interfaces.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
