import { useEffect, useState } from 'react';
import type { Translate } from '../i18n';

interface BackToTopProps {
  t: Translate;
}

const SHOW_AFTER_PX = 500;

/** Floating neo-brutalist button that fades in after scrolling past the hero. */
export function BackToTop({ t }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t('back_to_top')}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-component-id="button-icon"
      data-component-type="button"
      data-component-variant="icon"
      className={`back-to-top brutal-btn inline-flex items-center justify-center w-12 h-12 bg-lime text-on-lime border-2 border-ink rounded-none shadow-brutal-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        visible ? 'is-visible' : ''
      }`}
    >
      <span
        className="material-symbols-outlined btn-icon text-title-lg"
        data-nudge="up"
        aria-hidden="true"
      >
        arrow_upward
      </span>
    </button>
  );
}
