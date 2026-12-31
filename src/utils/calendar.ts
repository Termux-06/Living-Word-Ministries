import type { SanctuaryEvent, WeeklyService } from '../types/events';

const IST_OFFSET_MINUTES = 330; // UTC+5:30

export interface NextServiceCountdown {
  service: WeeklyService;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetDateISTLabel: string;
  isLiveNow: boolean;
}

function getCurrentISTParts(now: Date) {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const ist = new Date(utcMs + IST_OFFSET_MINUTES * 60_000);
  return {
    ist,
    year: ist.getFullYear(),
    month: ist.getMonth(),
    date: ist.getDate(),
    day: ist.getDay(),
    hours: ist.getHours(),
    minutes: ist.getMinutes(),
    seconds: ist.getSeconds(),
  };
}

export function computeNextServiceCountdown(
  services: WeeklyService[],
  now: Date = new Date()
): NextServiceCountdown {
  const { ist } = getCurrentISTParts(now);

  let bestService = services[0];
  let bestDiffMs = Number.POSITIVE_INFINITY;
  let bestTargetIST = new Date(ist);

  for (const service of services) {
    const daysAhead = (service.weekdayIndex - ist.getDay() + 7) % 7;
    const candidate = new Date(
      ist.getFullYear(),
      ist.getMonth(),
      ist.getDate() + daysAhead,
      service.hourIST,
      service.minuteIST,
      0,
      0
    );

    const diffMs = candidate.getTime() - ist.getTime();
    // If service started within the last 90 minutes, consider it live now
    if (diffMs <= 0 && diffMs >= -90 * 60_000) {
      return {
        service,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        targetDateISTLabel: candidate.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        }),
        isLiveNow: true,
      };
    }

    if (diffMs <= 0) {
      candidate.setDate(candidate.getDate() + 7);
    }

    const adjustedDiff = candidate.getTime() - ist.getTime();
    if (adjustedDiff < bestDiffMs) {
      bestDiffMs = adjustedDiff;
      bestService = service;
      bestTargetIST = candidate;
    }
  }

  const totalSeconds = Math.max(0, Math.floor(bestDiffMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    service: bestService,
    days,
    hours,
    minutes,
    seconds,
    targetDateISTLabel: bestTargetIST.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
    isLiveNow: false,
  };
}

function toICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadEventICS(event: SanctuaryEvent): void {
  const startDate = new Date(event.startISO);
  const safeStart = Number.isNaN(startDate.getTime()) ? new Date() : startDate;
  const endDate = new Date(safeStart.getTime() + event.durationMinutes * 60_000);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Living Word Ministries Madurai//Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@livingwordmadurai.org`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(safeStart)}`,
    `DTEND:${toICSDate(endDate)}`,
    `SUMMARY:${escapeICS(`${event.title.en} — Living Word Madurai`)}`,
    `DESCRIPTION:${escapeICS(
      `${event.summary.en}\n\nScripture: ${event.scriptureRef.en} — "${event.scriptureText.en}"\nSpeaker: ${event.speaker.en}`
    )}`,
    `LOCATION:${escapeICS(`${event.location.en}, Madakulam Road, Palanganatham, Madurai 625003`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `living-word-${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
