import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function GoldenScrollThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left pointer-events-none"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, rgba(140,90,27,0.35) 0%, #c89444 55%, #f2d59a 100%)',
      }}
    />
  );
}

export function FloatingScrollRing() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[var(--canvas)]/92 backdrop-blur-md text-[var(--ink)] border border-[var(--hairline)] shadow-lg flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="var(--hairline)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp className="w-4 h-4 text-[var(--accent)]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

interface RotatingSanctuarySealProps {
  className?: string;
}

export function RotatingSanctuarySeal({
  className = 'w-28 h-28',
}: RotatingSanctuarySealProps) {
  return (
    <div
      className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-slow-spin text-[var(--accent)]"
      >
        <defs>
          <path
            id="sanctuarySealPath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="53"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
        <text
          fill="currentColor"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-sans"
        >
          <textPath href="#sanctuarySealPath" startOffset="0%">
            LIVING WORD · MADURAI · EST 1994 ·
          </textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 absolute text-[var(--accent)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M12 3v18M6.5 9h11" />
      </svg>
    </div>
  );
}

const LIGHT_MOTES = [
  { left: '8%', bottom: '18%', size: 4, duration: '13s', delay: '0s' },
  { left: '19%', bottom: '38%', size: 3, duration: '17s', delay: '2s' },
  { left: '32%', bottom: '14%', size: 4.5, duration: '15s', delay: '4.5s' },
  { left: '48%', bottom: '32%', size: 3.5, duration: '18s', delay: '1.2s' },
  { left: '61%', bottom: '20%', size: 4, duration: '14s', delay: '3.6s' },
  { left: '74%', bottom: '42%', size: 3, duration: '19s', delay: '6s' },
  { left: '84%', bottom: '16%', size: 4, duration: '16s', delay: '2.5s' },
  { left: '91%', bottom: '34%', size: 3, duration: '15s', delay: '5s' },
];

export function SanctuaryLightField({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
    >
      <div
        className="animate-ray-drift absolute -top-24 left-[5%] w-[32vw] h-[140%] opacity-28"
        style={{
          background:
            'linear-gradient(180deg, rgba(224, 180, 100, 0.24) 0%, rgba(140, 90, 27, 0.06) 55%, transparent 100%)',
          filter: 'blur(34px)',
          transformOrigin: 'top center',
        }}
      />
      {LIGHT_MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="animate-float-mote absolute rounded-full"
          style={
            {
              left: mote.left,
              bottom: mote.bottom,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: 'rgba(206, 154, 68, 0.55)',
              boxShadow: '0 0 12px rgba(206, 154, 68, 0.45)',
              '--mote-duration': mote.duration,
              '--mote-delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function SanctuaryEntrance({ language }: { language: 'en' | 'ta' }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0f1420] text-[#f5efe4] pointer-events-none"
        >
          <motion.svg
            viewBox="0 0 48 48"
            fill="none"
            className="w-12 h-12 text-[#e0b464]"
          >
            <motion.circle
              cx="24"
              cy="20"
              r="13"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M24 5V43"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M12 18H36"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.svg>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif italic text-[22px] sm:text-[25px] text-[#f7ebd1] tracking-wide"
          >
            {language === 'ta' ? 'உங்களுக்குச் சமாதானம்' : 'Peace be with you'}
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-1.5 text-[11.5px] tracking-[0.18em] text-[#e0b464]"
          >
            LIVING WORD · MADURAI
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SacredDivider() {
  return (
    <div
      aria-hidden="true"
      className="py-2 bg-[var(--canvas)] flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl w-full px-6 flex items-center gap-5">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1px] flex-1 bg-[var(--accent-line)] origin-right"
        />
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 text-[var(--accent)] shrink-0"
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <path
            d="M12 3V21M6.5 9.5H17.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.svg>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1px] flex-1 bg-[var(--accent-line)] origin-left"
        />
      </div>
    </div>
  );
}
