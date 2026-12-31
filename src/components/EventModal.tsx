import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  CalendarPlus,
  Check,
  Clock,
  MapPin,
  Share2,
  User,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { Language, SanctuaryEvent } from '../types/events';
import { downloadEventICS } from '../utils/calendar';
import { EventArtwork } from './EventArtwork';

interface EventModalProps {
  event: SanctuaryEvent | null;
  language: Language;
  isSaved: boolean;
  isAttending: boolean;
  onClose: () => void;
  onToggleSave: (eventId: string) => void;
  onToggleAttend: (eventId: string) => void;
  onNotify: (msg: string) => void;
}

export function EventModal({
  event,
  language,
  isSaved,
  isAttending,
  onClose,
  onToggleSave,
  onToggleAttend,
  onNotify,
}: EventModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [event, onClose]);

  const handleShare = async () => {
    if (!event) return;
    const shareText = `${event.title[language]} — ${event.scheduleLabel[language]} at ${event.location[language]}`;
    try {
      await navigator.clipboard.writeText(`${shareText} | Living Word Madurai`);
      onNotify(
        language === 'ta' ? 'நிகழ்வு தகவல் நகலெடுக்கப்பட்டது' : 'Event details copied to share'
      );
    } catch {
      onNotify(event.title[language]);
    }
  };

  const handleAddCalendar = () => {
    if (!event) return;
    downloadEventICS(event);
    onNotify(
      language === 'ta' ? 'நாள்காட்டி கோப்பு பதிவிறக்கப்பட்டது' : 'Calendar invite (.ics) downloaded'
    );
  };

  return (
    <AnimatePresence>
      {event && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070a10]/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto sanctuary-scroll bg-[var(--canvas)] text-[var(--ink)] rounded-sm border border-[var(--hairline)] shadow-2xl"
          >
            {/* Header artwork */}
            <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden">
              <EventArtwork
                imageUrl={event.imageUrl}
                variant={event.artworkVariant}
                alt={event.title.en}
                dayShort={event.dayShort}
                monthShort={event.monthShort}
                className="w-full h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/80 via-[#0b0f17]/25 to-transparent"
              />

              <button
                type="button"
                aria-label="Close event details"
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-sm bg-[#0c1018]/65 backdrop-blur-sm text-[#fcf9f3] hover:bg-[#0c1018]/90 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#deb366]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-[#fcf9f3]">
                <p className="text-[12px] tracking-[0.14em] text-[#ecd39f] font-medium">
                  {event.categoryLabel[language]}
                  {event.recurrenceNote ? ` · ${event.recurrenceNote[language]}` : ''}
                </p>
                <h2
                  id="event-modal-title"
                  className="mt-1.5 font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-[1.12]"
                >
                  {event.title[language]}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              {/* Key details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-6 border-b border-[var(--hairline)] text-[13.5px]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 text-[var(--accent)] shrink-0" />
                  <div>
                    <span className="block text-[11.5px] text-[var(--ink-subtle)]">
                      {language === 'ta' ? 'நேரம்' : 'Schedule'}
                    </span>
                    <span className="mt-0.5 block font-medium text-[var(--ink)] tabular-nums">
                      {event.scheduleLabel[language]}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 text-[var(--accent)] shrink-0" />
                  <div>
                    <span className="block text-[11.5px] text-[var(--ink-subtle)]">
                      {language === 'ta' ? 'இடம்' : 'Location'}
                    </span>
                    <span className="mt-0.5 block font-medium text-[var(--ink)]">
                      {event.location[language]}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 mt-0.5 text-[var(--accent)] shrink-0" />
                  <div>
                    <span className="block text-[11.5px] text-[var(--ink-subtle)]">
                      {language === 'ta' ? 'வழிநடத்துபவர்' : 'Led By'}
                    </span>
                    <span className="mt-0.5 block font-medium text-[var(--ink)]">
                      {event.speaker[language]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
                {event.description[language]}
              </p>

              {/* Scripture Anchor */}
              <div className="mt-7 py-5 px-5 bg-[var(--surface)] border border-[var(--hairline)] rounded-sm">
                <p className="font-serif italic text-[20px] leading-[1.45] text-[var(--ink)]">
                  “{event.scriptureText[language]}”
                </p>
                <p className="mt-2.5 text-[12px] tracking-[0.1em] text-[var(--accent)] font-medium">
                  {event.scriptureRef[language]}
                </p>
              </div>

              {/* What to Expect */}
              <div className="mt-7">
                <h3 className="text-[12.5px] font-medium tracking-[0.12em] text-[var(--ink-subtle)]">
                  {language === 'ta' ? 'சிறப்பம்சங்கள்' : 'What to Expect'}
                </h3>
                <ul className="mt-3 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                  {event.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-3 text-[14px] text-[var(--ink)] flex items-baseline gap-3"
                    >
                      <span className="font-serif text-[14px] text-[var(--accent)] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{item[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Bar */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleAttend(event.id)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-[13.5px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    isAttending
                      ? 'bg-[var(--accent)] text-[#fbf8f3] dark:text-[#0c1018]'
                      : 'bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0c1018] hover:opacity-90'
                  }`}
                >
                  {isAttending && <Check className="w-4 h-4" />}
                  <span>
                    {isAttending
                      ? language === 'ta'
                        ? 'நான் பங்கேற்கிறேன்'
                        : 'I’m Attending'
                      : language === 'ta'
                        ? 'பங்கேற்க பதிவு செய்'
                        : 'Count Me In'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleAddCalendar}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>{language === 'ta' ? 'நாள்காட்டியில் சேர்' : 'Add to Calendar'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(event.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={isSaved ? 'var(--accent)' : 'none'}
                    color={isSaved ? 'var(--accent)' : 'currentColor'}
                  />
                  <span>
                    {isSaved
                      ? language === 'ta'
                        ? 'சேமிக்கப்பட்டது'
                        : 'Saved'
                      : language === 'ta'
                        ? 'சேமி'
                        : 'Save'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy event details to share"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[var(--hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors ml-auto"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
