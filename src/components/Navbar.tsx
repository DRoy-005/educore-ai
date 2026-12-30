'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ModuleId } from '@/data/landingData';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenErp: (moduleId?: ModuleId) => void;
  onScrollToRegister: () => void;
}

type NavKey = 'sandbox' | 'modules' | 'pricing' | 'how-it-works' | 'faq';

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: 'sandbox', label: 'Live Sandbox', href: '#top' },
  { key: 'modules', label: 'Modules', href: '#modules' },
  { key: 'pricing', label: 'Pricing', href: '#pricing' },
  { key: 'how-it-works', label: 'How it works', href: '#how-it-works' },
  { key: 'faq', label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  onOpenErp,
  onScrollToRegister,
}) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<NavKey>('sandbox');
  const [hoveredNav, setHoveredNav] = useState<NavKey | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const faqEl = document.getElementById('faq');
      const howEl = document.getElementById('how-it-works');
      const priceEl = document.getElementById('pricing');
      const modEl = document.getElementById('modules');
      const offset = y + 180;

      if (faqEl && offset >= faqEl.offsetTop) {
        setActiveNav('faq');
      } else if (howEl && offset >= howEl.offsetTop) {
        setActiveNav('how-it-works');
      } else if (priceEl && offset >= priceEl.offsetTop) {
        setActiveNav('pricing');
      } else if (modEl && offset >= modEl.offsetTop) {
        setActiveNav('modules');
      } else {
        setActiveNav('sandbox');
      }
    };

    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const highlightedNav = hoveredNav ?? activeNav;

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    setActiveNav(item.key);
    if (item.key === 'sandbox') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(item.href);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF8F5]/90 dark:bg-[#141016]/90 backdrop-blur-xl shadow-[0_1px_0_rgba(28,23,32,0.08)] dark:shadow-[0_1px_0_rgba(216,188,122,0.12)]'
            : 'bg-[#FAF8F5]/95 dark:bg-[#141016]/95 backdrop-blur-md'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] rounded-md"
          >
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-md bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5] flex items-center justify-center font-serif font-semibold text-base tracking-tight border border-[#967632]/30"
            >
              E
            </span>
            <span className="text-[16px] font-bold tracking-tight text-[#1C1720] dark:text-[#F5F0E8]">
              EduCore AI
            </span>
          </a>

          {/* Zone 2: Clean typographic navigation links */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isSelected = highlightedNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setHoveredNav(item.key)}
                  onFocus={() => setHoveredNav(item.key)}
                  onClick={() => handleNavClick(item)}
                  className={`relative px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] rounded-md ${
                    isSelected
                      ? 'text-[#5B2A55] dark:text-[#E2B4DC]'
                      : 'text-[#504656] dark:text-[#AC9FB0] hover:text-[#1C1720] dark:hover:text-[#F5F0E8]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 38,
                      }}
                      className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#5B2A55] dark:bg-[#D8BC7A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + Sign in + theme toggle */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-md flex items-center justify-center text-[#504656] dark:text-[#AC9FB0] hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] hover:bg-[#F3EBF2] dark:hover:bg-[#2E2231] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A]"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenErp('role-portals')}
              className="px-2.5 py-2 text-[13.5px] font-medium text-[#504656] dark:text-[#D4C9D6] hover:text-[#5B2A55] dark:hover:text-[#E2B4DC] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] rounded-md"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={onScrollToRegister}
              className="px-4 py-2 rounded-md bg-[#5B2A55] hover:bg-[#461E41] dark:bg-[#7A3B71] dark:hover:bg-[#642E5D] text-[#FAF8F5] text-[13px] font-semibold shadow-xs hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(91,42,85,0.45)] active:translate-y-0 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] focus-visible:ring-offset-2"
            >
              Request a Walkthrough
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-md flex items-center justify-center text-[#504656] dark:text-[#D4C9D6] cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-10 h-10 rounded-md flex items-center justify-center text-[#1C1720] dark:text-[#F5F0E8] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Smooth increasing/decreasing scroll progress bar */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden pointer-events-none transition-opacity duration-150 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <motion.div
            className="h-full w-full origin-left bg-[#5B2A55] dark:bg-[#D8BC7A]"
            style={{ scaleX: smoothProgress }}
          />
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden border-t border-[#E4DDD2] dark:border-[#2F2635] bg-[#FAF8F5] dark:bg-[#1C1720]"
            >
              <div className="px-4 py-4 space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      activeNav === item.key
                        ? 'bg-[#F3EBF2] dark:bg-[#2E2231] text-[#5B2A55] dark:text-[#E2B4DC]'
                        : 'text-[#504656] dark:text-[#AC9FB0] hover:bg-[#F2ECE3] dark:hover:bg-[#261F2A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3 mt-2 border-t border-[#E4DDD2] dark:border-[#2F2635] flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenErp('role-portals');
                    }}
                    className="flex-1 py-2.5 px-3 rounded-md border border-[#D6CEC2] dark:border-[#4A3E50] text-sm font-medium text-[#1C1720] dark:text-[#F5F0E8] cursor-pointer"
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onScrollToRegister();
                    }}
                    className="flex-1 py-2.5 px-3 rounded-md bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5] text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    Request a Walkthrough
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
  );
};
