import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SCRIPTURE_REFLECTIONS, UI_COPY } from '../data/sanctuaryData';
import type { Language } from '../types/events';

interface ScriptureReflectionSectionProps {
  language: Language;
  onNotify: (msg: string) => void;
}

export function ScriptureReflectionSection({
  language,
  onNotify,
}: ScriptureReflectionSectionProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  const current = SCRIPTURE_REFLECTIONS[index];
  const words = current.verse[language].split(' ');

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SCRIPTURE_REFLECTIONS.length);
    }, 8200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleCopy = async () => {
    const text = `"${current.verse[language]}" — ${current.reference[language]} (Living Word Madurai)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onNotify(language === 'ta' ? 'வசனம் நகலெடுக்கப்பட்டது' : 'Scripture verse copied');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify(current.reference[language]);
    }
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + SCRIPTURE_REFLECTIONS.length) % SCRIPTURE_REFLECTIONS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % SCRIPTURE_REFLECTIONS.length);
  };

  return (
    <section
      id="scripture"
      className="relative py-28 sm:py-36 overflow-hidden bg-[#121620] text-[#f5efe4]"
    >
      {/* Gentle expanding concentric breath rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px]"
      >
        <div className="animate-ring-ripple absolute inset-0 rounded-full border border-[#deb366]/20" />
        <div
          className="animate-ring-ripple absolute inset-0 rounded-full border border-[#deb366]/15"
          style={{ animationDelay: '3.5s' }}
        />
        <div
          className="animate-halo-breath absolute inset-8 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(224,180,100,0.18) 0%, rgba(224,180,100,0.04) 48%, transparent 74%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-[12.5px] font-medium tracking-[0.16em] text-[#e0b464]">
          {UI_COPY.scripture.kicker[language]}
        </p>

        {/* Word-by-word gentle reveal */}
        <div className="mt-10 min-h-[200px] sm:min-h-[220px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={`${current.id}-${language}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="block text-[12px] tracking-[0.14em] text-[#d9cebc]/70 mb-5"
              >
                {current.theme[language]}
              </motion.span>

              <p className="font-serif italic text-[clamp(1.7rem,3.6vw,2.75rem)] leading-[1.32] text-[#fcf9f3] max-w-3xl mx-auto flex flex-wrap justify-center gap-x-[0.28em]">
                {words.map((word, wIdx) => (
                  <motion.span
                    key={`${current.id}-${wIdx}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + wIdx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {wIdx === 0 ? `“${word}` : wIdx === words.length - 1 ? `${word}”` : word}
                  </motion.span>
                ))}
              </p>

              <motion.footer
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + words.length * 0.04 }}
                className="mt-8 text-[13.5px] tracking-[0.12em] text-[#e0b464] font-medium"
              >
                {current.reference[language]}
              </motion.footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Minimal Controls */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            aria-label="Previous scripture"
            onClick={handlePrev}
            className="w-10 h-10 rounded-sm border border-white/15 text-[#e8decb] hover:border-[#e0b464] hover:text-[#e0b464] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            aria-label={isPaused ? 'Resume meditation rotation' : 'Pause meditation rotation'}
            onClick={() => setIsPaused((prev) => !prev)}
            className="w-10 h-10 rounded-sm border border-white/15 text-[#e8decb] hover:border-[#e0b464] hover:text-[#e0b464] flex items-center justify-center transition-colors"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            aria-label="Next scripture"
            onClick={handleNext}
            className="w-10 h-10 rounded-sm border border-white/15 text-[#e8decb] hover:border-[#e0b464] hover:text-[#e0b464] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>

          <span aria-hidden="true" className="w-[1px] h-5 bg-white/15 mx-1" />

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 h-10 px-4 text-[13px] rounded-sm border border-white/15 text-[#e8decb] hover:border-[#e0b464] hover:text-[#e0b464] transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>
              {copied
                ? language === 'ta'
                  ? 'நகலெடுக்கப்பட்டது'
                  : 'Copied'
                : language === 'ta'
                  ? 'வசனம் நகலெடு'
                  : 'Copy Verse'}
            </span>
          </motion.button>
        </div>

        <p className="mt-6 text-[12px] text-[#d9cebc]/55 tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(SCRIPTURE_REFLECTIONS.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
}
