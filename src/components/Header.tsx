import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHURCH_INFO, UI_COPY } from '../data/sanctuaryData';
import type { Language } from '../types/events';

interface HeaderProps {
  language: Language;
  onOpenVisitModal: () => void;
}

export function Header({ language, onOpenVisitModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#events', label: UI_COPY.nav.events[language] },
    { href: '#services', label: UI_COPY.nav.services[language] },
    { href: '#gallery', label: language === 'ta' ? 'படங்கள்' : 'Gallery' },
    { href: '#heritage', label: UI_COPY.nav.ministries[language] },
    { href: '#visit', label: UI_COPY.nav.visit[language] },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--canvas)]/92 backdrop-blur-md border-b border-[var(--hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[24px] sm:text-[27px] font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
        >
          {CHURCH_INFO.brand[language]}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[13.5px] font-medium"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[var(--ink-muted)] hover:text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenVisitModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            {UI_COPY.nav.planVisit[language]}
          </motion.button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-[var(--ink)] hover:bg-[var(--surface)] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[var(--canvas)] border-b border-[var(--hairline)] px-6 py-5 shadow-lg"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-[15px] font-medium text-[var(--ink)] border-b border-[var(--hairline)] last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVisitModal();
              }}
              className="mt-5 w-full py-3 px-5 text-[14px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118]"
            >
              {UI_COPY.nav.planVisit[language]}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
