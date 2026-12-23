import type { Translate } from '../i18n';
import { revealStyle } from '../lib/motion';

interface ContactProps {
  t: Translate;
}

export function Contact({ t }: ContactProps) {
  return (
    <section
      id="contact"
      data-section
      className="bg-grid-purple text-on-purple p-gutter-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg relative overflow-hidden"
    >
      <div className="flex flex-col gap-gutter-md max-w-2xl">
        <h2
          data-design-text-token="headline-lg"
          data-i18n="contact_headline"
          data-reveal
          style={revealStyle(40)}
          className="font-headline text-headline-lg uppercase text-white text-balance"
        >
          {t('contact_headline')}
        </h2>
        <div
          data-reveal
          style={revealStyle(100)}
          className="flex flex-wrap items-center gap-gutter-md"
        >
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-white">
            fiqrialbani9@gmail.com
          </span>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-white">
            github.com/fiqrialbani
          </span>
        </div>
      </div>

      <div
        data-reveal
        style={revealStyle(180)}
        className="flex items-center gap-gutter-md shrink-0"
      >
        <a
          href="mailto:fiqrialbani9@gmail.com"
          className="brutal-btn inline-flex items-center gap-gutter-sm bg-white text-ink border-2 border-ink px-gutter-lg py-gutter-md font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <span data-design-text-token="label-lg" data-i18n="get_in_touch">
            {t('get_in_touch')}
          </span>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            mail
          </span>
        </a>
        <div
          data-parallax="10"
          className="w-10 h-10 bg-lime border-2 border-ink shrink-0"
          aria-hidden="true"
        ></div>
      </div>
    </section>
  );
}
