import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  CHURCH_INFO,
  HERITAGE_IMAGE_ACCENT,
  HERITAGE_IMAGE_MAIN,
  UI_COPY,
  WEEKLY_SERVICES,
} from '../data/sanctuaryData';
import type { Language } from '../types/events';
import churchImg2 from '../assets/images/edited_church_2.jpg';
import churchImg6 from '../assets/images/edited_church_6.jpg';
import churchImg8 from '../assets/images/edited_church_8.jpg';

interface WeeklyServicesSectionProps {
  language: Language;
  onSelectEventId: (eventId: string) => void;
  onOpenVisitModal: () => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  'sunday-service': churchImg6,
  'tuesday-bible-study': churchImg2,
  'saturday-fasting-prayer': churchImg8,
};

function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function WeeklyServicesSection({
  language,
  onSelectEventId,
  onOpenVisitModal,
}: WeeklyServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState(WEEKLY_SERVICES[0].id);
  const heritageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heritageRef,
    offset: ['start end', 'end start'],
  });
  const photoTopY = useTransform(scrollYProgress, [0, 1], [24, -28]);
  const photoBottomY = useTransform(scrollYProgress, [0, 1], [-16, 26]);

  return (
    <>
      {/* Interactive Oversized Weekly Schedule Rows */}
      <section
        id="services"
        className="py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--hairline)] transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12"
          >
            <div className="max-w-xl">
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[var(--accent)]">
                {UI_COPY.services.kicker[language]}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[var(--ink)]">
                {UI_COPY.services.title[language]}
              </h2>
            </div>
            <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)] max-w-md">
              {UI_COPY.services.subtitle[language]}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Accordion Rows */}
            <div className="lg:col-span-7 border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
              {WEEKLY_SERVICES.map((service) => {
                const isOpen = activeServiceId === service.id;
                return (
                  <div key={service.id} className="py-6 sm:py-7">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setActiveServiceId(service.id)}
                      className="w-full text-left flex items-start sm:items-center justify-between gap-4 group focus-visible:outline-none"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                        <span className="font-serif text-[16px] text-[var(--accent)] tabular-nums">
                          {service.order}.
                        </span>
                        <div>
                          <span className="block font-serif text-[27px] sm:text-[32px] leading-[1.12] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {service.title[language]}
                          </span>
                          <span className="mt-1 block text-[13px] text-[var(--ink-subtle)]">
                            {service.day[language]} · {service.timeIST} IST
                          </span>
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-2 sm:mt-0 w-9 h-9 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5 sm:pl-9 max-w-xl">
                            <p className="text-[15px] leading-[1.75] text-[var(--ink-muted)]">
                              {service.note[language]}
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px]">
                              <span className="text-[var(--ink-subtle)]">
                                {service.duration[language]} · {service.venue[language]}
                              </span>
                              <button
                                type="button"
                                onClick={() => onSelectEventId(service.eventId)}
                                className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                              >
                                <span>{UI_COPY.events.viewDetails[language]}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Live Cross-Fading Sanctuary Preview Print */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative bg-[var(--surface-elevated)] p-2.5 border border-[var(--hairline)] shadow-lg rounded-[2px]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#161b25]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeServiceId}
                      src={SERVICE_IMAGES[activeServiceId]}
                      alt="Inside Living Word Ministries service"
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <p className="mt-2.5 px-1 flex items-center justify-between text-[12px] font-serif italic text-[var(--ink-muted)]">
                  <span>
                    {WEEKLY_SERVICES.find((s) => s.id === activeServiceId)?.title[language]}
                  </span>
                  <span className="not-italic font-sans text-[11px] tabular-nums text-[var(--ink-subtle)]">
                    {WEEKLY_SERVICES.find((s) => s.id === activeServiceId)?.timeIST} IST
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story — Asymmetric Photo Collage + Animated Counting Numbers */}
      <section
        id="heritage"
        ref={heritageRef}
        className="py-20 sm:py-32 bg-[var(--canvas)] overflow-hidden transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Left Parallax Archival Photo Pair */}
            <div className="lg:col-span-5 relative pb-12">
              <motion.div
                style={{ y: photoTopY }}
                className="relative w-[94%] bg-[var(--surface-elevated)] p-2.5 border border-[var(--hairline)] shadow-lg rounded-[2px] will-change-transform"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={HERITAGE_IMAGE_MAIN}
                    alt="ஜீவ வார்த்தை ஆலயம் stone entrance sign at Living Word Church Madurai"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                style={{ y: photoBottomY }}
                className="absolute right-0 bottom-0 w-[56%] bg-[var(--surface-elevated)] p-2 border border-[var(--hairline)] shadow-xl rounded-[2px] rotate-[2deg] will-change-transform"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={HERITAGE_IMAGE_ACCENT}
                    alt="Evening outdoor gospel gathering in South India"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Story Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-[12.5px] font-medium tracking-[0.14em] text-[var(--accent)]">
                {UI_COPY.heritage.kicker[language]}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-[var(--ink)]">
                {UI_COPY.heritage.title[language]}
              </h2>
              <p className="mt-6 text-[16px] leading-[1.8] text-[var(--ink-muted)] max-w-2xl">
                {UI_COPY.heritage.body[language]}
              </p>

              {/* Count-up Stats Row */}
              <div className="mt-10 py-7 border-y border-[var(--hairline)] grid grid-cols-3 gap-6">
                {UI_COPY.heritage.stats.map((stat) => (
                  <div key={stat.label.en}>
                    <span className="block font-serif text-[clamp(2.2rem,3.6vw,3rem)] leading-none font-medium text-[var(--accent)]">
                      <AnimatedCounter value={stat.count} suffix={stat.suffix} />
                    </span>
                    <span className="mt-2 block text-[13px] text-[var(--ink-muted)]">
                      {stat.label[language]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Candid Pastoral Welcome Note */}
              <p className="mt-8 font-serif italic text-[22px] leading-[1.5] text-[var(--ink)] max-w-xl">
                {UI_COPY.heritage.pastorNote[language]}
              </p>
              <p className="mt-3 text-[13px] text-[var(--ink-subtle)]">
                — {CHURCH_INFO.seniorPastor[language]} · {CHURCH_INFO.assistantPastor[language]}
              </p>

              <div className="mt-8">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onOpenVisitModal}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] hover:opacity-92 transition-opacity"
                >
                  <span>{UI_COPY.nav.planVisit[language]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
