import type { CSSProperties } from 'react';

/** Inline custom property consumed by the scroll-reveal CSS to stagger elements. */
export function revealStyle(delayMs: number): CSSProperties {
  return { '--reveal-delay': `${delayMs}ms` } as CSSProperties;
}
