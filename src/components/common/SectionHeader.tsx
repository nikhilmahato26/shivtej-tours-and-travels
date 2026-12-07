import React from 'react';
import { RevealBlock } from './MotionPrimitives';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  headingId?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  headingId,
}) => {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <RevealBlock
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-[0.14em] uppercase ${
          isDark
            ? 'border-gold/30 bg-white/5 text-gold-light'
            : 'border-gold/35 bg-white text-saffron shadow-xs'
        }`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-saffron"
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={headingId}
        className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] ${
          isDark ? 'text-ivory' : 'text-navy'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-ivory/80' : 'text-slate-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </RevealBlock>
  );
};
