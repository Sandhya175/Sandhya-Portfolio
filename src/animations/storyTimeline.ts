import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface StoryRefs {
  container: HTMLElement;
  stage: HTMLElement;
  portrait: HTMLElement;
  aura: HTMLElement;
  bgWash: HTMLElement;
  ghostText: HTMLElement;
  sceneIndicator: HTMLElement;
  heroGroup: HTMLElement;
  scrollCue: HTMLElement;
  aboutGroup: HTMLElement;
  skillsGroup: HTMLElement;
  skillsLeft: HTMLElement;
  skillsRight: HTMLElement;
  skillsHeader: HTMLElement;
  skillsRules: NodeListOf<Element> | Element[];
  experienceGroup: HTMLElement;
  timelineLine: HTMLElement;
  expItems: NodeListOf<Element> | Element[];
  exitVeil: HTMLElement;
}

/**
 * Exact normalized scroll progress stops for desktop navbar links.
 * Clicking ABOUT / SKILLS / EXPERIENCE smoothly lands at the settled composition.
 */
export const STORY_STOPS = {
  hero: 0,
  about: 0.31,
  skills: 0.59,
  experience: 0.87,
} as const;

export function buildPortraitStoryTimeline(refs: StoryRefs): {
  timeline: gsap.core.Timeline;
  trigger: ScrollTrigger;
} {
  const {
    container,
    portrait,
    aura,
    bgWash,
    ghostText,
    heroGroup,
    scrollCue,
    aboutGroup,
    skillsGroup,
    skillsLeft,
    skillsRight,
    skillsHeader,
    skillsRules,
    experienceGroup,
    timelineLine,
    expItems,
    exitVeil,
  } = refs;

  // Initial settled state for Scene 01
  gsap.set(portrait, { xPercent: -50, x: '0vw', y: '0vh', scale: 1, opacity: 1 });
  gsap.set(aura, { xPercent: -50, x: '0vw', y: '0vh', scale: 1, opacity: 0.85 });
  gsap.set(bgWash, { opacity: 0 });
  gsap.set(aboutGroup, { autoAlpha: 0, y: 36 });
  gsap.set(skillsGroup, { autoAlpha: 0 });
  gsap.set(skillsLeft, { x: -48, opacity: 0 });
  gsap.set(skillsRight, { x: 48, opacity: 0 });
  gsap.set(skillsHeader, { y: -18, opacity: 0 });
  gsap.set(skillsRules, { scaleX: 0 });
  gsap.set(experienceGroup, { autoAlpha: 0 });
  gsap.set(timelineLine, { scaleY: 0 });
  gsap.set(expItems, { y: 26, opacity: 0 });
  gsap.set(exitVeil, { autoAlpha: 0, y: 40 });

  const aboutChildren = aboutGroup.querySelectorAll('[data-about-reveal]');

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
  });

  /* ----------------------------------------------------------------
   * 0.00 -> 0.14 | HOLD HERO & GENTLE PARALLAX DEPARTURE
   * ---------------------------------------------------------------- */
  tl.to(scrollCue, { autoAlpha: 0, y: 18, duration: 0.05 }, 0.02)
    .to(ghostText, { x: '-6vw', opacity: 0.015, duration: 0.14 }, 0.02)
    .to(
      heroGroup,
      { autoAlpha: 0, y: -32, duration: 0.1, ease: 'power2.in' },
      0.06
    );

  /* ----------------------------------------------------------------
   * 0.12 -> 0.28 | TRANSITION: PORTRAIT CENTER -> LEFT (ABOUT ME)
   * ---------------------------------------------------------------- */
  tl.to(
    portrait,
    { x: '-25.5vw', y: '1vh', scale: 0.94, duration: 0.16, ease: 'power2.inOut' },
    0.12
  )
    .to(
      aura,
      { x: '-25.5vw', scale: 1.08, opacity: 0.92, duration: 0.16, ease: 'power2.inOut' },
      0.12
    )
    .to(bgWash, { opacity: 0.72, duration: 0.16, ease: 'power2.inOut' }, 0.12)
    .to(aboutGroup, { autoAlpha: 1, y: 0, duration: 0.09, ease: 'power2.out' }, 0.2)
    .fromTo(
      aboutChildren,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.07, stagger: 0.016, ease: 'power2.out' },
      0.21
    );

  /* Hold Scene 02 cleanly for comfortable reading (0.28 -> 0.39) */
  tl.to({}, { duration: 0.11 }, 0.28);

  /* ----------------------------------------------------------------
   * 0.39 -> 0.56 | TRANSITION: PORTRAIT LEFT -> CENTER (SKILLS)
   * ---------------------------------------------------------------- */
  tl.to(
    aboutGroup,
    { autoAlpha: 0, y: -26, duration: 0.075, ease: 'power2.in' },
    0.39
  )
    .to(
      portrait,
      { x: '0vw', y: '2vh', scale: 0.83, duration: 0.15, ease: 'power2.inOut' },
      0.41
    )
    .to(
      aura,
      { x: '0vw', scale: 1.24, opacity: 0.95, duration: 0.15, ease: 'power2.inOut' },
      0.41
    )
    .to(bgWash, { opacity: 0.38, duration: 0.15, ease: 'power2.inOut' }, 0.41)
    .to(skillsGroup, { autoAlpha: 1, duration: 0.03 }, 0.48)
    .to(
      skillsHeader,
      { y: 0, opacity: 1, duration: 0.07, ease: 'power2.out' },
      0.48
    )
    .to(
      skillsLeft,
      { x: 0, opacity: 1, duration: 0.09, ease: 'power3.out' },
      0.49
    )
    .to(
      skillsRight,
      { x: 0, opacity: 1, duration: 0.09, ease: 'power3.out' },
      0.49
    )
    .to(
      skillsRules,
      { scaleX: 1, duration: 0.08, stagger: 0.015, ease: 'power2.out' },
      0.51
    );

  /* Hold Scene 03 cleanly (0.58 -> 0.67) */
  tl.to({}, { duration: 0.09 }, 0.58);

  /* ----------------------------------------------------------------
   * 0.67 -> 0.85 | TRANSITION: PORTRAIT CENTER -> RIGHT (EXPERIENCE)
   * ---------------------------------------------------------------- */
  tl.to(skillsLeft, { x: -40, opacity: 0, duration: 0.07, ease: 'power2.in' }, 0.67)
    .to(skillsRight, { x: 40, opacity: 0, duration: 0.07, ease: 'power2.in' }, 0.67)
    .to(skillsHeader, { y: -16, opacity: 0, duration: 0.06, ease: 'power2.in' }, 0.67)
    .to(skillsGroup, { autoAlpha: 0, duration: 0.02 }, 0.74)
    .to(
      portrait,
      { x: '25vw', y: '1vh', scale: 0.94, duration: 0.15, ease: 'power2.inOut' },
      0.69
    )
    .to(
      aura,
      { x: '25vw', scale: 1.06, opacity: 0.9, duration: 0.15, ease: 'power2.inOut' },
      0.69
    )
    .to(bgWash, { opacity: 0.75, duration: 0.15, ease: 'power2.inOut' }, 0.69)
    .to(experienceGroup, { autoAlpha: 1, duration: 0.03 }, 0.76)
    .to(
      timelineLine,
      { scaleY: 1, duration: 0.14, ease: 'power1.inOut' },
      0.77
    )
    .to(
      expItems,
      { y: 0, opacity: 1, duration: 0.055, stagger: 0.018, ease: 'power2.out' },
      0.77
    );

  /* Hold Scene 04 cleanly (0.88 -> 0.93) */
  tl.to({}, { duration: 0.05 }, 0.88);

  /* ----------------------------------------------------------------
   * 0.93 -> 1.04 | SEAMLESS EXIT INTO SELECTED WORK
   * ---------------------------------------------------------------- */
  tl.to(
    experienceGroup,
    { autoAlpha: 0, y: -24, duration: 0.06, ease: 'power2.in' },
    0.93
  )
    .to(
      portrait,
      {
        x: '27vw',
        y: '5vh',
        scale: 0.84,
        opacity: 0,
        duration: 0.08,
        ease: 'power2.in',
      },
      0.93
    )
    .to(aura, { opacity: 0, scale: 0.8, duration: 0.08, ease: 'power2.in' }, 0.93)
    .to(bgWash, { opacity: 0, duration: 0.08 }, 0.93)
    .to(exitVeil, { autoAlpha: 1, y: 0, duration: 0.07, ease: 'power2.out' }, 0.96);

  const trigger = ScrollTrigger.create({
    id: 'portrait-story-master',
    trigger: container,
    start: 'top top',
    end: '+=430%',
    pin: true,
    scrub: 0.95,
    anticipatePin: 1,
    animation: tl,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const p = self.progress;
      let label = '00 / INTRO';
      if (p >= 0.72) label = '03 / EXPERIENCE';
      else if (p >= 0.44) label = '02 / SKILLS';
      else if (p >= 0.16) label = '01 / ABOUT ME';
      if (refs.sceneIndicator.textContent !== label) {
        refs.sceneIndicator.textContent = label;
      }
    },
  });

  return { timeline: tl, trigger };
}
