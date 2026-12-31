import { AnimatePresence, motion } from 'framer-motion';
import { Check, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHURCH_INFO, WEEKLY_SERVICES } from '../data/sanctuaryData';
import type { Language, PrayerEntry, VisitPlanEntry } from '../types/events';

interface PrayerVisitModalProps {
  isOpen: boolean;
  initialTab: 'visit' | 'prayer';
  language: Language;
  prayers: PrayerEntry[];
  onClose: () => void;
  onAddPrayer: (entry: Omit<PrayerEntry, 'id' | 'createdAt' | 'answered'>) => void;
  onTogglePrayerAnswered: (id: string) => void;
  onDeletePrayer: (id: string) => void;
  onAddVisit: (entry: Omit<VisitPlanEntry, 'id' | 'createdAt'>) => void;
}

export function PrayerVisitModal({
  isOpen,
  initialTab,
  language,
  prayers,
  onClose,
  onAddPrayer,
  onTogglePrayerAnswered,
  onDeletePrayer,
  onAddVisit,
}: PrayerVisitModalProps) {
  const [tab, setTab] = useState<'visit' | 'prayer'>(initialTab);

  // Visit form state
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitServiceId, setVisitServiceId] = useState(WEEKLY_SERVICES[0].id);
  const [visitGuests, setVisitGuests] = useState(1);
  const [visitNote, setVisitNote] = useState('');
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  // Prayer form state
  const [prayerName, setPrayerName] = useState('');
  const [prayerTopic, setPrayerTopic] = useState('Family & Peace');
  const [prayerRequest, setPrayerRequest] = useState('');
  const [prayerSubmitted, setPrayerSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setTab(initialTab);
    setFormError('');
    setVisitSubmitted(false);
    setPrayerSubmitted(false);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const handleSubmitVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitName.trim()) {
      setFormError(language === 'ta' ? 'உங்கள் பெயரை உள்ளிடவும்.' : 'Please enter your name.');
      return;
    }
    setFormError('');
    onAddVisit({
      name: visitName.trim(),
      phone: visitPhone.trim(),
      serviceId: visitServiceId,
      guests: visitGuests,
      note: visitNote.trim(),
    });
    setVisitName('');
    setVisitPhone('');
    setVisitGuests(1);
    setVisitNote('');
    setVisitSubmitted(true);
  };

  const handleSubmitPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerRequest.trim()) {
      setFormError(
        language === 'ta'
          ? 'உங்கள் ஜெப விண்ணப்பத்தை உள்ளிடவும்.'
          : 'Please write your prayer request.'
      );
      return;
    }
    setFormError('');
    onAddPrayer({
      name: prayerName.trim() || (language === 'ta' ? 'அன்பர்' : 'Anonymous'),
      topic: prayerTopic,
      request: prayerRequest.trim(),
    });
    setPrayerName('');
    setPrayerRequest('');
    setPrayerSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sanctuary-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070a10]/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto sanctuary-scroll bg-[var(--canvas)] text-[var(--ink)] rounded-sm border border-[var(--hairline)] shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium tracking-[0.12em] text-[var(--accent)]">
                  {CHURCH_INFO.brand[language]}
                </p>
                <h2
                  id="sanctuary-modal-title"
                  className="mt-1 font-serif text-[30px] leading-tight text-[var(--ink)]"
                >
                  {tab === 'visit'
                    ? language === 'ta'
                      ? 'உங்கள் வருகையைத் திட்டமிடுங்கள்'
                      : 'Plan Your Visit'
                    : language === 'ta'
                      ? 'ஜெப விண்ணப்பம்'
                      : 'Prayer Requests'}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="w-9 h-9 rounded-sm border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Two-tab switcher */}
            <div className="mt-6 flex items-center gap-6 border-b border-[var(--hairline)]">
              <button
                type="button"
                onClick={() => {
                  setTab('visit');
                  setFormError('');
                }}
                className={`relative pb-3 text-[13.5px] font-medium transition-colors ${
                  tab === 'visit' ? 'text-[var(--ink)]' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {language === 'ta' ? 'ஆலய வருகை' : 'Plan a Visit'}
                {tab === 'visit' && (
                  <motion.span
                    layoutId="modalTabUnderline"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--accent)]"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTab('prayer');
                  setFormError('');
                }}
                className={`relative pb-3 text-[13.5px] font-medium transition-colors ${
                  tab === 'prayer' ? 'text-[var(--ink)]' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {language === 'ta' ? 'ஜெப விண்ணப்பம்' : 'Prayer Request'}
                {prayers.length > 0 && (
                  <span className="ml-1.5 text-[12px] text-[var(--accent)] tabular-nums">
                    ({prayers.length})
                  </span>
                )}
                {tab === 'prayer' && (
                  <motion.span
                    layoutId="modalTabUnderline"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--accent)]"
                  />
                )}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {tab === 'visit' ? (
                <motion.div
                  key="visit"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6"
                >
                  {visitSubmitted ? (
                    <div className="py-10 text-center">
                      <div className="w-11 h-11 mx-auto rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                        <Check className="w-5 h-5" />
                      </div>
                      <h3 className="mt-4 font-serif text-[26px] text-[var(--ink)]">
                        {language === 'ta' ? 'உங்களை அன்புடன் வரவேற்கிறோம்' : 'We look forward to welcoming you'}
                      </h3>
                      <p className="mt-2 text-[14px] text-[var(--ink-muted)] max-w-sm mx-auto">
                        {CHURCH_INFO.address[language]}
                      </p>
                      <button
                        type="button"
                        onClick={() => setVisitSubmitted(false)}
                        className="mt-6 px-5 py-2.5 text-[13px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)]"
                      >
                        {language === 'ta' ? 'மற்றொரு வருகையைப் பதிவு செய்' : 'Save Another Visit Note'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitVisit} className="space-y-4">
                      <div>
                        <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                          {language === 'ta' ? 'உங்கள் பெயர்' : 'Full Name'}
                        </label>
                        <input
                          type="text"
                          value={visitName}
                          onChange={(e) => setVisitName(e.target.value)}
                          placeholder={language === 'ta' ? 'உதாரணம்: அருண் குமார்' : 'e.g., Arun Kumar'}
                          className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                            {language === 'ta' ? 'தொலைபேசி (விருப்பம்)' : 'Phone (optional)'}
                          </label>
                          <input
                            type="tel"
                            value={visitPhone}
                            onChange={(e) => setVisitPhone(e.target.value)}
                            placeholder="+91 98..."
                            className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                            {language === 'ta' ? 'பங்கேற்போர் எண்ணிக்கை' : 'Guests'}
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={20}
                            value={visitGuests}
                            onChange={(e) => setVisitGuests(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] tabular-nums focus:outline-none focus:border-[var(--accent)]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                          {language === 'ta' ? 'விரும்பும் ஆராதனை' : 'Service to Attend'}
                        </label>
                        <select
                          value={visitServiceId}
                          onChange={(e) => setVisitServiceId(e.target.value)}
                          className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                        >
                          {WEEKLY_SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.id}>
                              {svc.day[language]} — {svc.title[language]} ({svc.timeIST})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                          {language === 'ta' ? 'குறிப்பு (விருப்பம்)' : 'Note for the Ushers (optional)'}
                        </label>
                        <textarea
                          rows={2}
                          value={visitNote}
                          onChange={(e) => setVisitNote(e.target.value)}
                          placeholder={
                            language === 'ta'
                              ? 'முதல் முறை வருகை, ஜெப உதவி போன்றவை...'
                              : 'First time visiting, prayer request, accessibility needs...'
                          }
                          className="w-full p-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] resize-none"
                        />
                      </div>

                      {formError && (
                        <p className="text-[13px] text-[#b42318] dark:text-[#f97066]">{formError}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-3 px-5 text-[14px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0c1018] hover:opacity-90 transition-opacity"
                      >
                        {language === 'ta' ? 'வருகையைப் பதிவு செய்' : 'Save Visit Plan'}
                      </button>
                      <p className="text-[12px] text-[var(--ink-subtle)] text-center">
                        {language === 'ta'
                          ? 'இந்த விவரம் உங்கள் சாதனத்தில் மட்டுமே சேமிக்கப்படும். நேரடி உதவிக்கு '
                          : 'Saved privately on this device. For assistance call '}
                        <span className="tabular-nums">{CHURCH_INFO.landline}</span>.
                      </p>
                    </form>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="prayer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6"
                >
                  <form onSubmit={handleSubmitPrayer} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                          {language === 'ta' ? 'பெயர் (விருப்பம்)' : 'Name (optional)'}
                        </label>
                        <input
                          type="text"
                          value={prayerName}
                          onChange={(e) => setPrayerName(e.target.value)}
                          placeholder={language === 'ta' ? 'ரகசியமாக வைக்கலாம்' : 'Leave blank to keep private'}
                          className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                          {language === 'ta' ? 'பிரிவு' : 'Prayer Focus'}
                        </label>
                        <select
                          value={prayerTopic}
                          onChange={(e) => setPrayerTopic(e.target.value)}
                          className="w-full h-10 px-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                        >
                          <option value="Family & Peace">Family & Peace</option>
                          <option value="Healing & Strength">Healing & Strength</option>
                          <option value="Guidance & Calling">Guidance & Calling</option>
                          <option value="Thanksgiving">Thanksgiving</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-medium text-[var(--ink-muted)] mb-1.5">
                        {language === 'ta' ? 'ஜெப விண்ணப்பம்' : 'Your Prayer Request'}
                      </label>
                      <textarea
                        rows={3}
                        value={prayerRequest}
                        onChange={(e) => setPrayerRequest(e.target.value)}
                        placeholder={
                          language === 'ta'
                            ? 'உங்கள் ஜெப குறிப்பை இங்கே எழுதுங்கள்...'
                            : 'Write your prayer burden or thanksgiving note...'
                        }
                        className="w-full p-3.5 text-[14px] bg-[var(--surface)] border border-[var(--hairline)] rounded-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-[13px] text-[#b42318] dark:text-[#f97066]">{formError}</p>
                    )}

                    {prayerSubmitted && (
                      <p className="text-[13px] text-[var(--accent)] font-medium">
                        {language === 'ta'
                          ? 'உங்கள் ஜெப விண்ணப்பம் உங்கள் தனிப்பட்ட ஜெபப் பட்டியலில் சேர்க்கப்பட்டது.'
                          : 'Added to your personal prayer journal on this device.'}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-[14px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0c1018] hover:opacity-90 transition-opacity"
                    >
                      {language === 'ta' ? 'ஜெபக் குறிப்பைச் சேமி' : 'Add to Prayer Journal'}
                    </button>
                  </form>

                  {/* Personal Prayer Journal */}
                  {prayers.length > 0 && (
                    <div className="mt-7 pt-6 border-t border-[var(--hairline)]">
                      <h3 className="text-[12px] font-medium tracking-[0.12em] text-[var(--ink-subtle)] mb-3">
                        {language === 'ta' ? 'என் ஜெபக் குறிப்புகள்' : 'Saved Prayer Notes'}
                      </h3>
                      <div className="divide-y divide-[var(--hairline)]">
                        {prayers.map((item) => (
                          <div key={item.id} className="py-3.5 flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p
                                className={`text-[14px] leading-relaxed ${
                                  item.answered
                                    ? 'line-through text-[var(--ink-subtle)]'
                                    : 'text-[var(--ink)]'
                                }`}
                              >
                                {item.request}
                              </p>
                              <p className="mt-1 text-[12px] text-[var(--ink-subtle)]">
                                {item.name} · {item.topic}
                                {item.answered
                                  ? ` · ${language === 'ta' ? 'பதில் கிடைத்தது' : 'Answered'}`
                                  : ''}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                aria-label={item.answered ? 'Mark as still praying' : 'Mark as answered'}
                                onClick={() => onTogglePrayerAnswered(item.id)}
                                className={`w-8 h-8 rounded-sm border flex items-center justify-center transition-colors ${
                                  item.answered
                                    ? 'border-[var(--accent)] text-[var(--accent)]'
                                    : 'border-[var(--hairline)] text-[var(--ink-subtle)] hover:text-[var(--accent)]'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label="Remove prayer note"
                                onClick={() => onDeletePrayer(item.id)}
                                className="w-8 h-8 rounded-sm border border-[var(--hairline)] text-[var(--ink-subtle)] hover:text-[#b42318] flex items-center justify-center transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
