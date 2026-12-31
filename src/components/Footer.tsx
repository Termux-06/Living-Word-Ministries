import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CHURCH_INFO, GOOGLE_MAPS_URL, UI_COPY } from '../data/sanctuaryData';
import type { Language } from '../types/events';

interface FooterProps {
  language: Language;
  onOpenVisitModal: () => void;
  onOpenPrayerModal: () => void;
}

export function Footer({
  language,
  onOpenVisitModal,
  onOpenPrayerModal,
}: FooterProps) {
  return (
    <footer
      id="visit"
      className="relative overflow-hidden bg-[var(--surface)] border-t border-[var(--hairline)] transition-colors duration-300"
    >
      {/* Gentle breathing warm sanctuary glow behind footer */}
      <div
        aria-hidden="true"
        className="animate-halo-breath pointer-events-none absolute -top-28 left-1/4 w-[420px] h-[300px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(224,180,100,0.12) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Sanctuary identity */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            <a
              href="#top"
              className="font-serif text-[30px] font-semibold tracking-tight text-[var(--ink)]"
            >
              {CHURCH_INFO.brand[language]}
            </a>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--ink-muted)] max-w-sm">
              {CHURCH_INFO.fullName[language]}.{' '}
              {language === 'ta'
                ? '1994 முதல் மதுரையில் மாறாத தேவ வார்த்தையை அறிவிக்கும் சபை.'
                : 'A welcoming non-denominational sanctuary proclaiming the uncompromising Word of God since 1994.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenVisitModal}
                className="px-5 py-2.5 text-[13px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] hover:opacity-90 transition-opacity"
              >
                {UI_COPY.nav.planVisit[language]}
              </motion.button>
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenPrayerModal}
                className="px-5 py-2.5 text-[13px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {UI_COPY.hero.secondaryCta[language]}
              </motion.button>
            </div>
          </motion.div>

          {/* Visit & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4"
          >
            <h3 className="text-[12.5px] font-medium tracking-[0.12em] text-[var(--accent)]">
              {language === 'ta' ? 'ஆலய முகவரி' : 'Visit & Contact'}
            </h3>
            <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)]" />
                <span>{CHURCH_INFO.address[language]}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                <a
                  href={`tel:${CHURCH_INFO.landline.replace(/\s+/g, '')}`}
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  {CHURCH_INFO.landline}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${CHURCH_INFO.mobile.replace(/\s+/g, '')}`}
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  {CHURCH_INFO.mobile}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent)] hover:underline"
                >
                  <span>
                    {language === 'ta'
                      ? 'Google Maps-ல் வழி & படங்கள்'
                      : 'Directions & Photos on Google Maps'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3"
          >
            <h3 className="text-[12.5px] font-medium tracking-[0.12em] text-[var(--accent)]">
              {language === 'ta' ? 'இணைப்புகள்' : 'Quick Links'}
            </h3>
            <nav className="mt-4 flex flex-col gap-2.5 text-[14px] text-[var(--ink-muted)]">
              <a href="#events" className="hover:text-[var(--ink)] transition-colors w-fit">
                {UI_COPY.nav.events[language]}
              </a>
              <a href="#services" className="hover:text-[var(--ink)] transition-colors w-fit">
                {UI_COPY.nav.services[language]}
              </a>
              <a href="#gallery" className="hover:text-[var(--ink)] transition-colors w-fit">
                {language === 'ta' ? 'படங்கள்' : 'Gallery'}
              </a>
              <a href="#heritage" className="hover:text-[var(--ink)] transition-colors w-fit">
                {UI_COPY.nav.ministries[language]}
              </a>
              <a
                href="https://www.livingwordmadurai.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors w-fit"
              >
                livingwordmadurai.org
              </a>
            </nav>
          </motion.div>
        </div>

        {/* Bottom Copyright + Creator Attribution */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[var(--ink-subtle)]"
        >
          <span>
            © {new Date().getFullYear()} {CHURCH_INFO.fullName[language]}.
          </span>
          <span className="text-[var(--ink-muted)]">
            Made by{' '}
            <span className="font-semibold text-[var(--accent)]">#Creators</span>
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span className="font-medium text-[var(--ink)]">Rishi</span> — Web App Developer
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
