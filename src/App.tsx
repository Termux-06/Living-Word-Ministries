/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { CampusGallerySection } from './components/CampusGallerySection';
import { EventModal } from './components/EventModal';
import { EventsExplorer } from './components/EventsExplorer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PrayerVisitModal } from './components/PrayerVisitModal';
import {
  FloatingScrollRing,
  GoldenScrollThread,
  SacredDivider,
  SanctuaryEntrance,
} from './components/SanctuaryAtmosphere';
import { ScriptureReflectionSection } from './components/ScriptureReflectionSection';
import { WeeklyServicesSection } from './components/WeeklyServicesSection';
import { SANCTUARY_EVENTS } from './data/sanctuaryData';
import type {
  Language,
  PrayerEntry,
  SanctuaryEvent,
  VisitPlanEntry,
} from './types/events';

const STORAGE_KEYS = {
  lang: 'lwm_lang',
  theme: 'lwm_theme',
  saved: 'lwm_saved_events',
  rsvp: 'lwm_rsvp_events',
  prayers: 'lwm_prayer_journal',
  visits: 'lwm_visit_plans',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [isDark, setIsDark] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.theme, false)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.saved, [])
  );
  const [rsvpIds, setRsvpIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.rsvp, [])
  );
  const [prayers, setPrayers] = useState<PrayerEntry[]>(() =>
    readStorage<PrayerEntry[]>(STORAGE_KEYS.prayers, [])
  );
  const [, setVisits] = useState<VisitPlanEntry[]>(() =>
    readStorage<VisitPlanEntry[]>(STORAGE_KEYS.visits, [])
  );

  const [selectedEvent, setSelectedEvent] = useState<SanctuaryEvent | null>(null);
  const [modalState, setModalState] = useState<{
    open: boolean;
    tab: 'visit' | 'prayer';
  }>({ open: false, tab: 'visit' });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(isDark));
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.rsvp, JSON.stringify(rsvpIds));
  }, [rsvpIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.prayers, JSON.stringify(prayers));
  }, [prayers]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleToggleSave = (eventId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(eventId);
      const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      showToast(
        exists
          ? language === 'ta'
            ? 'சேமிப்பிலிருந்து நீக்கப்பட்டது'
            : 'Removed from saved gatherings'
          : language === 'ta'
            ? 'நிகழ்வு சேமிக்கப்பட்டது'
            : 'Gathering saved'
      );
      return next;
    });
  };

  const handleToggleAttend = (eventId: string) => {
    setRsvpIds((prev) => {
      const exists = prev.includes(eventId);
      const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      showToast(
        exists
          ? language === 'ta'
            ? 'பங்கேற்பு ரத்து செய்யப்பட்டது'
            : 'Attendance note cleared'
          : language === 'ta'
            ? 'உங்களை வரவேற்க ஆவலாய் உள்ளோம்'
            : 'Marked as attending — we look forward to seeing you'
      );
      return next;
    });
  };

  const handleSelectEventId = (eventId: string) => {
    const found = SANCTUARY_EVENTS.find((item) => item.id === eventId);
    if (found) {
      setSelectedEvent(found);
    }
  };

  const handleAddPrayer = (
    entry: Omit<PrayerEntry, 'id' | 'createdAt' | 'answered'>
  ) => {
    const next: PrayerEntry = {
      ...entry,
      id: `prayer-${Date.now()}`,
      createdAt: new Date().toISOString(),
      answered: false,
    };
    setPrayers((prev) => [next, ...prev]);
    showToast(
      language === 'ta'
        ? 'ஜெபக் குறிப்பு சேர்க்கப்பட்டது'
        : 'Prayer added to your journal'
    );
  };

  const handleTogglePrayerAnswered = (id: string) => {
    setPrayers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, answered: !item.answered } : item
      )
    );
  };

  const handleDeletePrayer = (id: string) => {
    setPrayers((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddVisit = (entry: Omit<VisitPlanEntry, 'id' | 'createdAt'>) => {
    setVisits((prev) => {
      const next: VisitPlanEntry[] = [
        {
          ...entry,
          id: `visit-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
      window.localStorage.setItem(STORAGE_KEYS.visits, JSON.stringify(next));
      return next;
    });
    showToast(
      language === 'ta' ? 'வருகை திட்டம் சேமிக்கப்பட்டது' : 'Visit note saved'
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
        <SanctuaryEntrance language={language} />
        <GoldenScrollThread />
        <FloatingScrollRing />

        <Header
          language={language}
          onOpenVisitModal={() => setModalState({ open: true, tab: 'visit' })}
        />

        <main>
          <HeroSection
            language={language}
            onToggleLanguage={setLanguage}
            isDark={isDark}
            onToggleDark={() => setIsDark((prev) => !prev)}
            onOpenPrayerModal={() => setModalState({ open: true, tab: 'prayer' })}
            onSelectEventId={handleSelectEventId}
          />

          <SacredDivider />

          <EventsExplorer
            language={language}
            savedIds={savedIds}
            rsvpIds={rsvpIds}
            onToggleSave={handleToggleSave}
            onSelectEvent={setSelectedEvent}
          />

          <SacredDivider />

          <WeeklyServicesSection
            language={language}
            onSelectEventId={handleSelectEventId}
            onOpenVisitModal={() => setModalState({ open: true, tab: 'visit' })}
          />

          <CampusGallerySection language={language} />

          <SacredDivider />

          <ScriptureReflectionSection
            language={language}
            onNotify={showToast}
          />
        </main>

        <Footer
          language={language}
          onOpenVisitModal={() => setModalState({ open: true, tab: 'visit' })}
          onOpenPrayerModal={() => setModalState({ open: true, tab: 'prayer' })}
        />

        <EventModal
          event={selectedEvent}
          language={language}
          isSaved={selectedEvent ? savedIds.includes(selectedEvent.id) : false}
          isAttending={selectedEvent ? rsvpIds.includes(selectedEvent.id) : false}
          onClose={() => setSelectedEvent(null)}
          onToggleSave={handleToggleSave}
          onToggleAttend={handleToggleAttend}
          onNotify={showToast}
        />

        <PrayerVisitModal
          isOpen={modalState.open}
          initialTab={modalState.tab}
          language={language}
          prayers={prayers}
          onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
          onAddPrayer={handleAddPrayer}
          onTogglePrayerAnswered={handleTogglePrayerAnswered}
          onDeletePrayer={handleDeletePrayer}
          onAddVisit={handleAddVisit}
        />

        {/* Quiet Toast Feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-sm bg-[#111724] text-[#fcf9f3] border border-[#deb366]/35 text-[13px] shadow-xl whitespace-nowrap max-w-[92vw] truncate"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
