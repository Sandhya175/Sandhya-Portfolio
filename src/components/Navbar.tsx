import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (selector: string) => void;
}

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'WORK', href: '#work' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(scrollTop > 40);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#050816]/82 backdrop-blur-md border-b border-[#E9E5F5]/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="font-display text-[11px] font-medium tracking-[0.26em] text-[#E9E5F5] transition-opacity hover:opacity-80 sm:text-xs"
          >
            {PORTFOLIO.studioLabel}
          </a>

          <div className="hidden items-center gap-8 md:flex lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="font-display text-[11px] tracking-[0.22em] text-[#A39BB9] transition-colors duration-300 hover:text-[#E9E5F5]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center text-[#E9E5F5] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Subtle scroll progress bar */}
        <div className="h-[1px] w-full bg-transparent">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#E9E5F5]/80"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* Mobile Menu Sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050816]/98 px-8 pt-28 pb-12 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-6">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="flex items-baseline gap-4 border-b border-[#E9E5F5]/10 pb-4 font-display text-3xl tracking-tight text-[#E9E5F5]"
              >
                <span className="font-serif-accent text-base italic text-[#8B5CF6]">
                  0{idx + 1}
                </span>
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-xs text-[#A39BB9]">
            <span className="eyebrow-label">{PORTFOLIO.location}</span>
            <a href={`mailto:${PORTFOLIO.email}`} className="text-[#E9E5F5]">
              {PORTFOLIO.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
