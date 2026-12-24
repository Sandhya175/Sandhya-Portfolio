import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenisScroll } from './hooks/useLenisScroll';
import { STORY_STOPS } from './animations/storyTimeline';
import { GrainOverlay } from './components/GrainOverlay';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { PortraitStory } from './sections/PortraitStory';
import { MobileStory } from './sections/MobileStory';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { MilestonesSection } from './sections/MilestonesSection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { scrollTo } = useLenisScroll(!reducedMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleNavigate = useCallback(
    (selector: string) => {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const storyTrigger = ScrollTrigger.getById('portrait-story-master');

      if (!reducedMotion && isDesktop && storyTrigger) {
        const stopMap: Record<string, number> = {
          '#hero': STORY_STOPS.hero,
          '#about': STORY_STOPS.about,
          '#skills': STORY_STOPS.skills,
          '#experience': STORY_STOPS.experience,
        };
        if (selector in stopMap) {
          const targetY =
            storyTrigger.start +
            (storyTrigger.end - storyTrigger.start) * stopMap[selector];
          scrollTo(targetY);
          return;
        }
      }

      if (selector === '#hero') {
        scrollTo(0);
        return;
      }

      scrollTo(selector, -12);
    },
    [scrollTo, reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#050816] text-[#E9E5F5]">
      <GrainOverlay />

      {!preloaderDone && !reducedMotion && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <Navbar onNavigate={handleNavigate} />

      <main>
        {/* Desktop continuous pinned storytelling sequence (ONE persistent portrait) */}
        {!reducedMotion && (
          <PortraitStory
            ready={preloaderDone}
            onExploreWork={() => handleNavigate('#work')}
          />
        )}

        {/* Tablet, Mobile & Reduced-Motion naturally stacked editorial sections */}
        <MobileStory
          forceVisible={reducedMotion}
          onExploreWork={() => handleNavigate('#work')}
        />

        {/* Minimal Editorial Projects Index (no images, no descriptions) */}
        <ProjectsSection />

        {/* Dedicated Three-Column Education Section */}
        <EducationSection />

        {/* Milestones, Research Publication & Verified Certifications Archive */}
        <MilestonesSection />
      </main>

      {/* Contact (EmailJS Form + Direct Email & Links) */}
      <ContactSection />
    </div>
  );
}

export default App;
