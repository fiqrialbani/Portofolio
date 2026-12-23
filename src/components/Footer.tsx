import type { Translate } from '../i18n';
import { revealStyle } from '../lib/motion';

interface FooterProps {
  t: Translate;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer
      data-section
      data-reveal
      style={revealStyle(0)}
      className="bg-white border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md"
    >
      <a
        href="#top"
        className="bg-lime text-on-lime border-r-2 border-ink px-gutter-lg py-gutter-md flex items-center gap-gutter-sm"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          code
        </span>
        <span data-design-text-token="label-lg" className="font-label text-label-lg uppercase">
          FIQRI ALBANI
        </span>
      </a>

      <p
        data-design-text-token="body-sm"
        data-i18n="footer_copy"
        className="font-body text-body-sm text-ink px-gutter-md"
      >
        {t('footer_copy')}
      </p>

      <div className="flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm">
        <a
          href="https://github.com/fiqrialbani"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="brutal-btn inline-flex items-center justify-center w-10 h-10 bg-white text-ink border-2 border-ink shadow-brutal-sm"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            code
          </span>
        </a>
        <a
          href="mailto:fiqrialbani9@gmail.com"
          aria-label="Email"
          className="brutal-btn inline-flex items-center justify-center w-10 h-10 bg-white text-ink border-2 border-ink shadow-brutal-sm"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            mail
          </span>
        </a>
      </div>
    </footer>
  );
}
