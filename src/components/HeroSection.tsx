import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  HERO_IMAGE_URL,
  MARQUEE_ITEMS,
  SECONDARY_HERO_IMAGE_URL,
  UI_COPY,
  WEEKLY_SERVICES,
} from '../data/sanctuaryData';
import type { Language } from '../types/events';
import {
  computeNextServiceCountdown,
  type NextServiceCountdown,
} from '../utils/calendar';
import {
  RotatingSanctuarySeal,
  SanctuaryLightField,
} from './SanctuaryAtmosphere';

interface HeroSectionProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenPrayerModal: () => void;
  onSelectEventId: (eventId: string) => void;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center min-w-[40px]">
      <div className="relative h-7 overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[25px] leading-none text-[var(--ink)] font-medium tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[10.5px] tracking-wider text-[var(--ink-subtle)]">
        {label}
      </span>
    </div>
  );
}

export function HeroSection({
  language,
  onToggleLanguage,
  isDark,
  onToggleDark,
  onOpenPrayerModal,
  onSelectEventId,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Opposite-direction scroll parallax on the layered sanctuary photographs
  const mainPhotoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const accentPhotoY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 65]);

  const [countdown, setCountdown] = useState<NextServiceCountdown>(() =>
    computeNextServiceCountdown(WEEKLY_SERVICES)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeNextServiceCountdown(WEEKLY_SERVICES));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const marqueeItems = MARQUEE_ITEMS[language];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[var(--canvas)] pt-24 sm:pt-28 transition-colors duration-300"
    >
      <SanctuaryLightField className="opacity-70" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Asymmetric Editorial Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12.5px] font-medium tracking-[0.12em] text-[var(--accent)]"
            >
              {UI_COPY.hero.kicker[language]}
            </motion.p>

            {/* Curtain mask line-by-line headline reveal */}
            <h1 className="mt-5 font-serif text-[clamp(2.9rem,5.4vw,4.9rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[var(--ink)]">
              {UI_COPY.hero.titleLines[language].map((line, i) => (
                <span key={`${language}-${i}`} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === 1 ? 'italic text-[var(--accent)]' : ''}`}
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.14 + i * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[16px] leading-[1.75] text-[var(--ink-muted)] max-w-lg"
            >
              {UI_COPY.hero.subtitle[language]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#events"
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] hover:opacity-92 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.primaryCta[language]}</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenPrayerModal}
                className="inline-flex items-center justify-center px-6 py-3 text-[14px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
              >
                {UI_COPY.hero.secondaryCta[language]}
              </motion.button>
            </motion.div>

            {/* Quiet Language + Evening Vigil Controls */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.74 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-[12.5px] text-[var(--ink-subtle)]"
            >
              <div className="inline-flex items-center gap-0.5 bg-[var(--surface)] border border-[var(--hairline)] rounded-sm p-0.5">
                <button
                  type="button"
                  onClick={() => onToggleLanguage('en')}
                  className={`px-3 py-1 rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    language === 'en'
                      ? 'bg-[var(--surface-elevated)] text-[var(--ink)] font-medium shadow-xs'
                      : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLanguage('ta')}
                  className={`px-3 py-1 rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    language === 'ta'
                      ? 'bg-[var(--surface-elevated)] text-[var(--ink)] font-medium shadow-xs'
                      : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  தமிழ்
                </button>
              </div>

              <span aria-hidden="true" className="w-[1px] h-4 bg-[var(--hairline)]" />

              <button
                type="button"
                onClick={onToggleDark}
                className="inline-flex items-center gap-1.5 py-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{isDark ? 'Morning Light' : 'Evening Vigil'}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Layered Archival Photo Collage with Opposite Scroll Parallax */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16">
            {/* Primary tall framed sanctuary photo */}
            <motion.div
              style={{ y: mainPhotoY }}
              initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', scale: 1.04 }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative ml-auto w-full sm:w-[96%] aspect-[4/3] bg-[var(--surface-elevated)] p-2.5 sm:p-3 border border-[var(--hairline)] shadow-xl rounded-[2px] will-change-transform"
            >
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Front entrance facade of Living Word Church (ஜீவ வார்த்தை ஆலயம்), Madakulam Road, Madurai"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11.5px] font-serif italic text-[var(--ink-subtle)] px-1">
                <span>
                  {language === 'ta'
                    ? 'மடக்குளம் சாலை, காலை வெளிச்சம்'
                    : 'Morning light · Madakulam Road'}
                </span>
                <span className="not-italic font-sans tabular-nums text-[10.5px]">09:00 AM</span>
              </div>
            </motion.div>

            {/* Secondary floating worship print moving in opposite parallax */}
            <motion.div
              style={{ y: accentPhotoY }}
              initial={{ opacity: 0, x: -30, rotate: -3 }}
              animate={{ opacity: 1, x: 0, rotate: -2.2 }}
              transition={{ duration: 0.95, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="absolute left-0 bottom-0 sm:bottom-2 w-[48%] sm:w-[44%] bg-[var(--surface-elevated)] p-2 border border-[var(--hairline)] shadow-2xl rounded-[2px] transition-shadow will-change-transform"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={SECONDARY_HERO_IMAGE_URL}
                  alt="Living Word Church Madurai illuminated at night"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-1.5 text-[11px] font-serif italic text-[var(--ink-muted)] text-center">
                {language === 'ta' ? 'இரவு வெளிச்சத்தில் ஆலயம்' : 'Sanctuary glow at dusk'}
              </p>
            </motion.div>

            {/* Rotating hand-stamped sanctuary seal */}
            <motion.div
              style={{ rotate: sealRotate }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:block absolute -left-2 top-8 bg-[var(--canvas)]/88 backdrop-blur-sm rounded-full shadow-md"
            >
              <RotatingSanctuarySeal className="w-24 h-24 lg:w-28 lg:h-28" />
            </motion.div>
          </div>
        </div>

        {/* Clean Integrated Next-Service Countdown Line */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-6 border-t border-[var(--hairline)] flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
            <span className="text-[12px] tracking-[0.1em] text-[var(--accent)] font-medium whitespace-nowrap">
              {countdown.isLiveNow
                ? UI_COPY.hero.liveNow[language]
                : UI_COPY.hero.nextServiceLabel[language]}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--hairline)]">
              /
            </span>
            <button
              type="button"
              onClick={() => onSelectEventId(countdown.service.eventId)}
              className="font-serif text-[22px] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              {countdown.service.title[language]}
            </button>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {countdown.targetDateISTLabel} · {countdown.service.timeIST} IST
            </span>
          </div>

          {!countdown.isLiveNow ? (
            <div className="flex items-center gap-3.5 sm:gap-5">
              <CountdownUnit value={countdown.days} label={language === 'ta' ? 'நாள்' : 'Days'} />
              <span aria-hidden="true" className="text-[var(--accent)]/55 font-serif text-lg -mt-3">
                :
              </span>
              <CountdownUnit value={countdown.hours} label={language === 'ta' ? 'மணி' : 'Hrs'} />
              <span aria-hidden="true" className="text-[var(--accent)]/55 font-serif text-lg -mt-3">
                :
              </span>
              <CountdownUnit value={countdown.minutes} label={language === 'ta' ? 'நிமி' : 'Min'} />
              <span aria-hidden="true" className="text-[var(--accent)]/55 font-serif text-lg -mt-3">
                :
              </span>
              <CountdownUnit value={countdown.seconds} label={language === 'ta' ? 'விநா' : 'Sec'} />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onSelectEventId(countdown.service.eventId)}
              className="px-5 py-2 text-[13px] font-medium rounded-sm bg-[var(--accent)] text-[#fbf8f3] dark:text-[#0e1118]"
            >
              {UI_COPY.events.viewDetails[language]}
            </button>
          )}
        </motion.div>
      </div>

      {/* Smooth Continuous Sanctuary Marquee Ribbon (pauses softly on hover) */}
      <div className="marquee-wrap relative border-y border-[var(--hairline)] bg-[var(--surface)] py-3.5 overflow-hidden select-none">
        <div className="animate-marquee items-center">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 pr-8 font-serif italic text-[18px] text-[var(--ink-muted)] whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[var(--accent)] text-[13px] not-italic">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
