import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CAMPUS_GALLERY,
  GOOGLE_MAPS_URL,
  VISITOR_HIGHLIGHTS,
  type GalleryFrame,
} from '../data/sanctuaryData';
import type { Language } from '../types/events';

interface CampusGallerySectionProps {
  language: Language;
}

export function CampusGallerySection({ language }: CampusGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeFrame: GalleryFrame | null =
    activeIndex !== null ? CAMPUS_GALLERY[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % CAMPUS_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--hairline)] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading + Google Maps CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12.5px] font-medium tracking-[0.14em] text-[var(--accent)]"
            >
              {language === 'ta' ? 'ஆலயக் காட்சிகள்' : 'Inside Our Campus'}
            </motion.p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.08] text-[var(--ink)]">
              {language === 'ta'
                ? 'மடக்குளம் சாலை ஆலயத்தின் தருணங்கள்'
                : 'Spaces Built for Worship & Warmth'}
            </h2>
          </div>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium rounded-sm border border-[var(--hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <MapPin className="w-4 h-4 text-[var(--accent)]" />
            <span>
              {language === 'ta'
                ? 'Google Maps படங்கள் & வழி'
                : 'View Photos on Google Maps'}
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>

        {/* Verified Visitor & Campus Facts Strip */}
        <div className="mt-10 py-6 border-y border-[var(--hairline)] grid grid-cols-1 sm:grid-cols-3 gap-6">
          {VISITOR_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-[32px] leading-none font-medium text-[var(--ink)] tabular-nums">
                  {item.value}
                </span>
                {item.suffix && (
                  <span className="text-[14px] text-[var(--accent)] font-medium">
                    {item.suffix}
                  </span>
                )}
                {idx === 0 && (
                  <Star
                    className="w-4 h-4 text-[var(--accent)] ml-1 mb-0.5 self-center"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="mt-1.5 text-[13.5px] text-[var(--ink-muted)]">
                {item.label[language]}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Editorial Asymmetric Photo Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7">
          {CAMPUS_GALLERY.map((frame, index) => (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)', y: 20 }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.85,
                delay: (index % 2) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${frame.spanClass} group flex flex-col`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative w-full text-left bg-[var(--surface-elevated)] p-2 border border-[var(--hairline)] rounded-[2px] shadow-sm hover:shadow-xl transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className={`relative w-full overflow-hidden ${frame.aspectClass} bg-[#181c26]`}>
                  <img
                    src={frame.src}
                    alt={frame.caption.en}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  {/* Diagonal sunlit sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-[#fce6b8]/22 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </button>

              <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
                <span className="font-serif italic text-[17px] leading-snug text-[var(--ink)]">
                  {frame.caption[language]}
                </span>
                <span className="text-[11.5px] tracking-[0.08em] text-[var(--accent)] whitespace-nowrap shrink-0">
                  {frame.location[language]}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Quiet note for Google Maps real review photos */}
        <p className="mt-10 text-center text-[13px] text-[var(--ink-subtle)]">
          {language === 'ta' ? (
            <>
              ஆலயத்தின் உண்மையான வருகையாளர் புகைப்படங்களையும் வழித்தடத்தையும்{' '}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
              >
                Google Maps-ல் காண்க
              </a>
              .
            </>
          ) : (
            <>
              Browse live visitor-submitted review photos and directions directly on{' '}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
              >
                Living Word Madurai’s Google Maps page
              </a>
              .
            </>
          )}
        </p>
      </div>

      {/* Animated Lightbox Viewer */}
      <AnimatePresence>
        {activeFrame && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.caption.en}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
              className="absolute inset-0 bg-[#080b12]/88 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl"
            >
              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={() => setActiveIndex(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full border border-white/25 text-white hover:border-[#e0b464] hover:text-[#e0b464] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative overflow-hidden rounded-[2px] border border-white/15 bg-[#0e121b] shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeFrame.id}
                    src={activeFrame.src}
                    alt={activeFrame.caption.en}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-h-[72vh] object-contain bg-[#0b0e16]"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + CAMPUS_GALLERY.length) %
                        CAMPUS_GALLERY.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0b0f17]/70 text-white hover:bg-[#e0b464] hover:text-[#111520] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % CAMPUS_GALLERY.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0b0f17]/70 text-white hover:bg-[#e0b464] hover:text-[#111520] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#f3ece0]">
                <p className="font-serif italic text-[20px]">
                  {activeFrame.caption[language]}
                </p>
                <span className="text-[12.5px] text-[#e0b464] tabular-nums whitespace-nowrap">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(CAMPUS_GALLERY.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
