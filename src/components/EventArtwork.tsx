import { useState } from 'react';
import type { ArtworkVariant } from '../types/events';

interface EventArtworkProps {
  imageUrl?: string;
  variant: ArtworkVariant;
  alt: string;
  dayShort?: string;
  monthShort?: string;
  posterLabel?: string;
  className?: string;
}

const POSTER_THEMES: Record<
  Exclude<ArtworkVariant, 'photo'>,
  { bg: string; ink: string; accent: string; line: string; word: string; verse: string }
> = {
  'arch-dawn': {
    bg: 'bg-[#e7ded0] dark:bg-[#1e2430]',
    ink: 'text-[#231f19] dark:text-[#f3ece0]',
    accent: 'text-[#7e5118] dark:text-[#e0b464]',
    line: 'border-[#231f19]/18 dark:border-[#f3ece0]/18',
    word: 'Youth',
    verse: '1 Timothy 4:12',
  },
  'olive-crown': {
    bg: 'bg-[#e2e5da] dark:bg-[#1d2520]',
    ink: 'text-[#21251d] dark:text-[#edf0e8]',
    accent: 'text-[#4e5f3d] dark:text-[#b4caa0]',
    line: 'border-[#21251d]/18 dark:border-[#edf0e8]/18',
    word: 'Home',
    verse: 'Proverbs 24:3',
  },
  'star-vigil': {
    bg: 'bg-[#e9ddd0] dark:bg-[#2a201b]',
    ink: 'text-[#2a1d15] dark:text-[#f6ece2]',
    accent: 'text-[#8a4d22] dark:text-[#e3a877]',
    line: 'border-[#2a1d15]/18 dark:border-[#f6ece2]/18',
    word: 'Risen',
    verse: 'John 11:25',
  },
  'living-waters': {
    bg: 'bg-[#dde3e8] dark:bg-[#18212c]',
    ink: 'text-[#1b2430] dark:text-[#e8eef5]',
    accent: 'text-[#314e70] dark:text-[#9cbbe0]',
    line: 'border-[#1b2430]/18 dark:border-[#e8eef5]/18',
    word: 'Watch',
    verse: 'Psalm 63:6',
  },
};

function LetterpressBulletinPlate({
  variant,
  dayShort,
  monthShort,
  posterLabel,
}: {
  variant: Exclude<ArtworkVariant, 'photo'>;
  dayShort?: string;
  monthShort?: string;
  posterLabel?: string;
}) {
  const theme = POSTER_THEMES[variant];

  return (
    <div
      className={`relative w-full h-full p-4 flex flex-col justify-between overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03] ${theme.bg} ${theme.ink}`}
    >
      {/* Subtle diagonal warm light wash on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
      />

      {/* Double letterpress hairline frame */}
      <div
        className={`relative w-full h-full border ${theme.line} p-4 flex flex-col justify-between`}
      >
        <div className="flex items-start justify-between gap-2 text-[11px] tracking-[0.14em] uppercase opacity-75">
          <span>Living Word</span>
          <span className="tabular-nums">
            {dayShort} {monthShort}
          </span>
        </div>

        <div className="my-auto text-center">
          <span
            className={`block font-serif italic text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-medium tracking-[-0.02em] ${theme.accent}`}
          >
            {posterLabel || theme.word}
          </span>
          <span className="mt-2 block text-[11.5px] tracking-[0.1em] opacity-70">
            Madakulam Road · Madurai
          </span>
        </div>

        <div
          className={`pt-2.5 border-t ${theme.line} flex items-center justify-between text-[11.5px] opacity-80`}
        >
          <span className="font-serif italic text-[13px]">{theme.verse}</span>
          <span>Invitation</span>
        </div>
      </div>
    </div>
  );
}

export function EventArtwork({
  imageUrl,
  variant,
  alt,
  dayShort,
  monthShort,
  posterLabel,
  className = '',
}: EventArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant !== 'photo' || !imageUrl || imgFailed) {
    const safeVariant = variant === 'photo' ? 'arch-dawn' : variant;
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <LetterpressBulletinPlate
          variant={safeVariant}
          dayShort={dayShort}
          monthShort={monthShort}
          posterLabel={posterLabel}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1a1f29] ${className}`}>
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      {/* Diagonal warm sunlight sweep across photograph on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-[#fce6b8]/22 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
      />
    </div>
  );
}
