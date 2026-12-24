import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete,
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: 'power2.inOut' },
          '-=0.15'
        )
        .to(
          labelRef.current,
          { opacity: 0, y: -8, duration: 0.28, ease: 'power2.in' },
          '+=0.08'
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
    >
      <div ref={labelRef} className="flex flex-col items-center gap-5 px-6 text-center">
        <span className="eyebrow-label text-[#A39BB9]">PORTFOLIO EDITION · 2026</span>
        <p className="font-display text-2xl tracking-[0.26em] text-[#E9E5F5] sm:text-3xl">
          {PORTFOLIO.name.toUpperCase()}
        </p>
        <div className="mt-1 h-[1px] w-44 overflow-hidden bg-[#E9E5F5]/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#8B5CF6]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
