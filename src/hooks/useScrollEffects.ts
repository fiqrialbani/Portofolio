import { useEffect } from 'react';

const REVEAL_SELECTOR = '[data-reveal]';
const SECTION_SELECTOR = '[data-section]';
const PARALLAX_SELECTOR = '[data-parallax]';
const MOTION_READY_CLASS = 'motion-ready';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * One-time scroll reveal (fade + slight upward movement) and section seam sweep.
 * Add `data-reveal` to elements and optionally `data-reveal-delay` via revealStyle().
 * Add `data-section` to major sections for the subtle top seam transition.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};

    const setup = () => {
      cleanup();

      const revealElements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const sectionElements = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));

      // Reduced motion: never hide content or run animations.
      if (reducedMotionQuery.matches) {
        root.classList.remove(MOTION_READY_CLASS);
        revealElements.forEach((el) => el.classList.remove('is-revealed', 'is-settled'));
        sectionElements.forEach((el) => el.classList.remove('is-section-visible'));
        cleanup = () => {};
        return;
      }

      let revealObserver: IntersectionObserver | undefined;
      let sectionObserver: IntersectionObserver | undefined;

      if ('IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add('is-revealed');
              revealObserver?.unobserve(entry.target);
            }
          },
          // No negative bottom root margin: short elements at the very end of the
          // page (the footer) must still be able to intersect at max scroll.
          { rootMargin: '0px', threshold: 0.1 },
        );
        revealElements.forEach((el) => revealObserver?.observe(el));

        sectionObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add('is-section-visible');
              sectionObserver?.unobserve(entry.target);
            }
          },
          { rootMargin: '0px', threshold: 0 },
        );
        sectionElements.forEach((el) => sectionObserver?.observe(el));
      } else {
        revealElements.forEach((el) => el.classList.add('is-revealed'));
        sectionElements.forEach((el) => el.classList.add('is-section-visible'));
      }

      // Stop the CSS animation once it finishes so it never replays (e.g. carousel slides).
      const handleAnimationEnd = (event: AnimationEvent) => {
        const target = event.target;
        if (target instanceof HTMLElement && target.matches(`${REVEAL_SELECTOR}.is-revealed`)) {
          target.classList.add('is-settled');
        }
      };
      document.addEventListener('animationend', handleAnimationEnd);

      root.classList.add(MOTION_READY_CLASS);

      cleanup = () => {
        revealObserver?.disconnect();
        sectionObserver?.disconnect();
        document.removeEventListener('animationend', handleAnimationEnd);
        root.classList.remove(MOTION_READY_CLASS);
        revealElements.forEach((el) => el.classList.remove('is-revealed', 'is-settled'));
        sectionElements.forEach((el) => el.classList.remove('is-section-visible'));
      };
    };

    setup();
    reducedMotionQuery.addEventListener('change', setup);

    return () => {
      reducedMotionQuery.removeEventListener('change', setup);
      cleanup();
    };
  }, []);
}

/**
 * Subtle parallax for a few decorative elements only.
 * Desktop fine-pointer devices only; disabled for reduced-motion users.
 */
export function useParallax() {
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    let cleanup = () => {};

    const setup = () => {
      cleanup();

      const elements = Array.from(document.querySelectorAll<HTMLElement>(PARALLAX_SELECTOR));
      const reset = () => {
        elements.forEach((el) => el.style.removeProperty('--parallax-y'));
      };

      if (reducedMotionQuery.matches || !desktopQuery.matches || elements.length === 0) {
        reset();
        cleanup = () => {};
        return;
      }

      let frame = 0;

      const update = () => {
        frame = 0;
        const viewportHeight = window.innerHeight || 1;
        const updates: Array<[HTMLElement, string]> = [];

        for (const el of elements) {
          const scope = el.closest('section') ?? el.parentElement ?? el;
          const rect = scope.getBoundingClientRect();
          if (rect.bottom < -240 || rect.top > viewportHeight + 240) continue;

          const amplitude = Number.parseFloat(el.dataset.parallax ?? '0') || 0;
          const progress = clamp(
            (rect.top + rect.height / 2 - viewportHeight / 2) /
              (viewportHeight / 2 + rect.height / 2),
            -1,
            1,
          );
          updates.push([el, `${(-progress * amplitude).toFixed(2)}px`]);
        }

        for (const [el, value] of updates) {
          el.style.setProperty('--parallax-y', value);
        }
      };

      const requestUpdate = () => {
        if (frame) return;
        frame = requestAnimationFrame(update);
      };

      window.addEventListener('scroll', requestUpdate, { passive: true });
      window.addEventListener('resize', requestUpdate);
      requestUpdate();

      cleanup = () => {
        window.removeEventListener('scroll', requestUpdate);
        window.removeEventListener('resize', requestUpdate);
        if (frame) cancelAnimationFrame(frame);
        reset();
      };
    };

    setup();
    reducedMotionQuery.addEventListener('change', setup);
    desktopQuery.addEventListener('change', setup);

    return () => {
      reducedMotionQuery.removeEventListener('change', setup);
      desktopQuery.removeEventListener('change', setup);
      cleanup();
    };
  }, []);
}
