import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import {
  CATEGORY_FILTERS,
  SANCTUARY_EVENTS,
  UI_COPY,
} from '../data/sanctuaryData';
import type { EventCategory, Language, SanctuaryEvent } from '../types/events';
import { EventArtwork } from './EventArtwork';

interface EventsExplorerProps {
  language: Language;
  savedIds: string[];
  rsvpIds: string[];
  onToggleSave: (eventId: string) => void;
  onSelectEvent: (event: SanctuaryEvent) => void;
}

function TiltFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function EventsExplorer({
  language,
  savedIds,
  rsvpIds,
  onToggleSave,
  onSelectEvent,
}: EventsExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SANCTUARY_EVENTS.filter((event) => {
      if (showSavedOnly && !savedIds.includes(event.id)) {
        return false;
      }
      if (activeCategory !== 'all' && event.category !== activeCategory) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        event.title.en,
        event.title.ta,
        event.summary.en,
        event.summary.ta,
        event.speaker.en,
        event.speaker.ta,
        event.scriptureRef.en,
        event.scriptureRef.ta,
        event.location.en,
        event.categoryLabel.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery, showSavedOnly, savedIds]);

  const showLeadSpread =
    viewMode === 'grid' &&
    activeCategory === 'all' &&
    !showSavedOnly &&
    !searchQuery.trim() &&
    filteredEvents.length > 0;

  const leadEvent = showLeadSpread ? filteredEvents[0] : null;
  const gridEvents = showLeadSpread ? filteredEvents.slice(1) : filteredEvents;

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setShowSavedOnly(false);
  };

  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 bg-[var(--canvas)] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Asymmetric Heading Row with Ink Mask Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12.5px] font-medium tracking-[0.14em] text-[var(--accent)]"
            >
              {UI_COPY.events.sectionKicker[language]}
            </motion.p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[var(--ink)] overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                {UI_COPY.events.sectionTitle[language]}
              </motion.span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-[15px] leading-[1.7] text-[var(--ink-muted)]"
          >
            {UI_COPY.events.sectionDesc[language]}
          </motion.p>
        </div>

        {/* Filter & Controls Toolbar */}
        <div className="mt-12 border-b border-[var(--hairline)] pb-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div
            role="tablist"
            aria-label="Filter gatherings by category"
            className="flex items-center gap-5 sm:gap-7 overflow-x-auto sanctuary-scroll pb-1 -mb-1"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id && !showSavedOnly;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setShowSavedOnly(false);
                    setActiveCategory(cat.id);
                  }}
                  className={`relative pb-3 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat.label[language]}
                  {isActive && (
                    <motion.span
                      layoutId="activeEventCategoryUnderline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div className="relative flex-1 sm:w-56">
              <Search
                className="w-4 h-4 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={UI_COPY.events.searchPlaceholder[language]}
                aria-label={UI_COPY.events.searchPlaceholder[language]}
                className="w-full h-9 pl-9 pr-8 text-[13px] bg-[var(--surface)] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] border border-[var(--hairline)] rounded-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              aria-pressed={showSavedOnly}
              className={`inline-flex items-center gap-1.5 h-9 px-3.5 text-[13px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                showSavedOnly
                  ? 'bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] border-transparent'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{UI_COPY.events.savedOnly[language]}</span>
              {savedIds.length > 0 && (
                <span className="tabular-nums opacity-80">({savedIds.length})</span>
              )}
            </button>

            <div className="inline-flex items-center p-0.5 h-9 bg-[var(--surface)] border border-[var(--hairline)] rounded-sm shrink-0">
              <button
                type="button"
                aria-label={UI_COPY.events.gridLabel[language]}
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center justify-center w-8 h-full rounded-sm transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--surface-elevated)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={UI_COPY.events.timelineLabel[language]}
                aria-pressed={viewMode === 'timeline'}
                onClick={() => setViewMode('timeline')}
                className={`inline-flex items-center justify-center w-8 h-full rounded-sm transition-colors ${
                  viewMode === 'timeline'
                    ? 'bg-[var(--surface-elevated)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Result Count Line */}
        <div className="mt-5 flex items-center justify-between text-[12.5px] text-[var(--ink-subtle)]">
          <span className="tabular-nums">
            {filteredEvents.length}{' '}
            {language === 'ta'
              ? 'நிகழ்வுகள்'
              : filteredEvents.length === 1
                ? 'gathering'
                : 'gatherings'}
          </span>
          {(showSavedOnly || searchQuery || activeCategory !== 'all') && (
            <button
              type="button"
              onClick={handleReset}
              className="text-[var(--accent)] hover:underline font-medium"
            >
              {UI_COPY.events.clearFilters[language]}
            </button>
          )}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {filteredEvents.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="py-24 text-center border-b border-[var(--hairline)]"
            >
              <Calendar
                className="w-8 h-8 mx-auto text-[var(--accent)] opacity-60"
                strokeWidth={1.3}
              />
              <h3 className="mt-4 font-serif text-[26px] text-[var(--ink)]">
                {UI_COPY.events.emptyTitle[language]}
              </h3>
              <p className="mt-2 text-[14.5px] text-[var(--ink-muted)] max-w-md mx-auto">
                {UI_COPY.events.emptyDesc[language]}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 px-6 py-2.5 text-[13.5px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118]"
              >
                {UI_COPY.events.clearFilters[language]}
              </button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {/* Featured Lead Editorial Spread — breaks the uniform card grid */}
              {leadEvent && (
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="group mb-14 pb-12 border-b border-[var(--hairline)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-7">
                    <TiltFrame>
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelectEvent(leadEvent)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectEvent(leadEvent);
                          }
                        }}
                        className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] cursor-pointer shadow-lg bg-[var(--surface-elevated)] p-2 border border-[var(--hairline)]"
                      >
                        <EventArtwork
                          imageUrl={leadEvent.imageUrl}
                          variant={leadEvent.artworkVariant}
                          alt={leadEvent.title.en}
                          dayShort={leadEvent.dayShort}
                          monthShort={leadEvent.monthShort}
                          className="w-full h-full"
                        />
                      </div>
                    </TiltFrame>
                  </div>

                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-[var(--ink-subtle)]">
                      <span className="text-[var(--accent)] font-medium">
                        {language === 'ta' ? 'இந்த வாரம்' : 'Featured This Week'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadEvent.scheduleLabel[language]}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectEvent(leadEvent)}
                        className="text-left focus-visible:outline-none focus-visible:underline"
                      >
                        {leadEvent.title[language]}
                      </button>
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.75] text-[var(--ink-muted)]">
                      {leadEvent.summary[language]}
                    </p>

                    <p className="mt-5 font-serif italic text-[19px] leading-[1.45] text-[var(--ink)]">
                      “{leadEvent.scriptureText[language]}”
                      <span className="mt-1.5 block not-italic font-sans text-[12px] text-[var(--accent)]">
                        {leadEvent.scriptureRef[language]}
                      </span>
                    </p>

                    <div className="mt-7 flex items-center gap-3">
                      <motion.button
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => onSelectEvent(leadEvent)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium rounded-sm bg-[var(--sanctuary-navy)] text-[#fbf8f3] dark:text-[#0e1118] hover:opacity-92 transition-opacity"
                      >
                        <span>{UI_COPY.events.viewDetails[language]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.button>
                      <button
                        type="button"
                        aria-label={
                          savedIds.includes(leadEvent.id) ? 'Remove from saved events' : 'Save event'
                        }
                        onClick={() => onToggleSave(leadEvent.id)}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[var(--hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={savedIds.includes(leadEvent.id) ? 'var(--accent)' : 'none'}
                          color={savedIds.includes(leadEvent.id) ? 'var(--accent)' : 'currentColor'}
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              )}

              {/* Staggered Editorial Grid with 3D Spring Tilt */}
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
              >
                <AnimatePresence mode="popLayout">
                  {gridEvents.map((event, index) => {
                    const isSaved = savedIds.includes(event.id);
                    const isGoing = rsvpIds.includes(event.id);

                    return (
                      <motion.article
                        key={event.id}
                        layout
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          duration: 0.55,
                          delay: (index % 3) * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex flex-col h-full"
                      >
                        <TiltFrame>
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => onSelectEvent(event)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onSelectEvent(event);
                              }
                            }}
                            className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] shadow-sm group-hover:shadow-xl transition-shadow duration-300"
                          >
                            <EventArtwork
                              imageUrl={event.imageUrl}
                              variant={event.artworkVariant}
                              alt={event.title.en}
                              dayShort={event.dayShort}
                              monthShort={event.monthShort}
                              className="w-full h-full"
                            />

                            {event.artworkVariant === 'photo' && (
                              <>
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-0 bg-gradient-to-t from-[#0c1018]/65 via-transparent to-transparent"
                                />
                                <div className="absolute left-4 bottom-3.5 text-[#fcf9f3] flex items-baseline gap-2">
                                  <span className="font-serif text-[30px] leading-none font-medium tabular-nums">
                                    {event.dayShort}
                                  </span>
                                  <span className="text-[11.5px] tracking-[0.14em] text-[#ecd7ae]">
                                    {event.monthShort} {event.year}
                                  </span>
                                </div>
                              </>
                            )}

                            <button
                              type="button"
                              aria-label={isSaved ? 'Remove from saved events' : 'Save event'}
                              aria-pressed={isSaved}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleSave(event.id);
                              }}
                              className="absolute right-3 top-3 w-9 h-9 rounded-sm bg-[#0c1018]/55 backdrop-blur-sm text-[#fcf9f3] hover:bg-[#0c1018]/85 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#deb366]"
                            >
                              <Bookmark
                                className="w-4 h-4"
                                fill={isSaved ? '#deb366' : 'none'}
                                color={isSaved ? '#deb366' : 'currentColor'}
                              />
                            </button>
                          </div>
                        </TiltFrame>

                        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--ink-subtle)]">
                          <span className="text-[var(--accent)] font-medium">
                            {event.categoryLabel[language]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{event.timeIST}</span>
                          {event.liveStreamAvailable && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{language === 'ta' ? 'நேரலை' : 'Live'}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-serif text-[25px] leading-[1.2] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                          <button
                            type="button"
                            onClick={() => onSelectEvent(event)}
                            className="text-left focus-visible:outline-none focus-visible:underline"
                          >
                            {event.title[language]}
                          </button>
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.65] text-[var(--ink-muted)] line-clamp-2">
                          {event.summary[language]}
                        </p>

                        <div className="mt-auto pt-4 flex items-center justify-between border-b border-[var(--hairline)] pb-4 text-[13px]">
                          <span className="text-[var(--ink-subtle)] truncate max-w-[68%]">
                            {isGoing
                              ? language === 'ta'
                                ? 'பதிவு செய்யப்பட்டது'
                                : 'Attending'
                              : event.scriptureRef[language]}
                          </span>

                          <button
                            type="button"
                            onClick={() => onSelectEvent(event)}
                            className="inline-flex items-center gap-1 font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>{UI_COPY.events.viewDetails[language]}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]"
            >
              {filteredEvents.map((event, index) => {
                const isSaved = savedIds.includes(event.id);
                const isGoing = rsvpIds.includes(event.id);

                return (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.05, 0.3),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group py-7 flex flex-col md:flex-row md:items-center gap-6 md:gap-8"
                  >
                    <div className="md:w-28 shrink-0 flex md:flex-col items-baseline gap-2 md:gap-0">
                      <span className="font-serif text-[36px] leading-none text-[var(--ink)] tabular-nums">
                        {event.dayShort}
                      </span>
                      <span className="text-[12px] tracking-[0.14em] text-[var(--accent)] font-medium mt-1">
                        {event.monthShort} {event.year}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectEvent(event)}
                      className="md:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <EventArtwork
                        imageUrl={event.imageUrl}
                        variant={event.artworkVariant}
                        alt={event.title.en}
                        dayShort={event.dayShort}
                        monthShort={event.monthShort}
                        className="w-full h-full"
                      />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--ink-subtle)]">
                        <span className="text-[var(--accent)] font-medium">
                          {event.categoryLabel[language]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{event.scheduleLabel[language]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{event.speaker[language]}</span>
                      </div>

                      <h3 className="mt-1.5 font-serif text-[25px] leading-snug text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        <button
                          type="button"
                          onClick={() => onSelectEvent(event)}
                          className="text-left focus-visible:outline-none focus-visible:underline"
                        >
                          {event.title[language]}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--ink-muted)] max-w-2xl">
                        {event.summary[language]}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        aria-label={isSaved ? 'Remove from saved events' : 'Save event'}
                        onClick={() => onToggleSave(event.id)}
                        className="w-10 h-10 rounded-sm border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'var(--accent)' : 'none'}
                          color={isSaved ? 'var(--accent)' : 'currentColor'}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectEvent(event)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium rounded-sm border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>
                          {isGoing
                            ? language === 'ta'
                              ? 'பதிவு செய்யப்பட்டது'
                              : 'Attending'
                            : UI_COPY.events.viewDetails[language]}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
