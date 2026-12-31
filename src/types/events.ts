export type Language = 'en' | 'ta';

export type EventCategory =
  | 'all'
  | 'weekly'
  | 'crusades'
  | 'youth-family'
  | 'prayer'
  | 'seasons';

export type ArtworkVariant =
  | 'photo'
  | 'arch-dawn'
  | 'olive-crown'
  | 'star-vigil'
  | 'living-waters';

export interface BilingualText {
  en: string;
  ta: string;
}

export interface SanctuaryEvent {
  id: string;
  title: BilingualText;
  category: Exclude<EventCategory, 'all'>;
  categoryLabel: BilingualText;
  scheduleLabel: BilingualText;
  dayShort: string;
  monthShort: string;
  year: string;
  timeIST: string;
  durationMinutes: number;
  startISO: string;
  recurrenceNote?: BilingualText;
  location: BilingualText;
  speaker: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  scriptureRef: BilingualText;
  scriptureText: BilingualText;
  imageUrl?: string;
  artworkVariant: ArtworkVariant;
  featured?: boolean;
  liveStreamAvailable?: boolean;
  highlights: BilingualText[];
}

export interface WeeklyService {
  id: string;
  order: string;
  day: BilingualText;
  title: BilingualText;
  timeIST: string;
  duration: BilingualText;
  venue: BilingualText;
  note: BilingualText;
  weekdayIndex: number; // 0 = Sun, 2 = Tue, 6 = Sat
  hourIST: number;
  minuteIST: number;
  eventId: string;
}

export interface ScriptureReflection {
  id: string;
  reference: BilingualText;
  verse: BilingualText;
  theme: BilingualText;
}

export interface PrayerEntry {
  id: string;
  name: string;
  topic: string;
  request: string;
  createdAt: string;
  answered: boolean;
}

export interface VisitPlanEntry {
  id: string;
  name: string;
  phone: string;
  serviceId: string;
  guests: number;
  note: string;
  createdAt: string;
}
