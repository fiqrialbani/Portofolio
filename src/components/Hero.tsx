import portraitSrc from '../assets/profile.webp';
import type { Translate } from '../i18n';
import { revealStyle } from '../lib/motion';

interface HeroProps {
  t: Translate;
}

const PROFILE_SNIPPET = `const focus = [
  "Web Development",
  "Machine Learning",
  "Networking"
];`;

export function Hero({ t }: HeroProps) {
  return (
    <section data-section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-ink">
      {/* Left Column: Introduction */}
      <div className="lg:col-span-6 bg-grid-paper p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b-2 lg:border-b-0 lg:border-r-2 border-ink">
        <div className="flex flex-col items-start gap-gutter-md">
          <span
            data-component-id="typography-label"
            data-component-type="typography"
            data-component-variant="label"
            data-design-text-token="label-lg"
            data-i18n="hero_eyebrow"
            data-reveal
            style={revealStyle(0)}
            className="inline-block bg-purple text-on-purple border-2 border-ink px-gutter-sm py-gutter-xs font-label text-label-lg uppercase shadow-brutal-sm"
          >
            {t('hero_eyebrow')}
          </span>

          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg"
            data-i18n="hero_title"
            data-reveal
            style={revealStyle(60)}
            className="font-display text-display-lg-mobile md:text-display-lg uppercase text-ink text-balance"
          >
            {t('hero_title')}
          </h1>

          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            data-design-text-token="body-md"
            data-i18n="hero_desc"
            data-reveal
            style={revealStyle(120)}
            className="font-body text-body-md text-ink max-w-prose text-pretty"
          >
            {t('hero_desc')}
          </p>

          {/* Two CTAs Side by Side */}
          <div
            data-reveal
            style={revealStyle(180)}
            className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs"
          >
            <a
              href="#projects"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="brutal-btn inline-flex items-center justify-center gap-gutter-sm bg-lime text-on-lime border-2 border-ink rounded-none px-gutter-lg py-gutter-md font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span data-design-text-token="label-lg" data-i18n="cta_work">
                {t('cta_work')}
              </span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#experience"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="brutal-btn inline-flex items-center justify-center gap-gutter-sm bg-white text-ink border-2 border-ink rounded-none px-gutter-lg py-gutter-md font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span data-design-text-token="label-lg" data-i18n="cta_resume">
                {t('cta_resume')}
              </span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                description
              </span>
            </a>
          </div>
        </div>

        {/* Connect With Me + Social Icon Buttons */}
        <div
          data-reveal
          style={revealStyle(240)}
          className="flex flex-col gap-gutter-sm pt-gutter-md border-t-2 border-ink"
        >
          <span data-design-text-token="label-sm" data-i18n="hero_connect" className="font-label text-label-sm uppercase text-ink">
            {t('hero_connect')}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <a
              href="https://github.com/fiqrialbani"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-component-id="button-icon-social"
              data-component-type="button"
              data-component-variant="icon"
              className="brutal-btn inline-flex items-center justify-center w-11 h-11 bg-white text-ink border-2 border-ink rounded-none shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                code
              </span>
            </a>
            <a
              href="mailto:fiqrialbani9@gmail.com"
              aria-label="Email"
              data-component-id="button-icon-social"
              data-component-type="button"
              data-component-variant="icon"
              className="brutal-btn inline-flex items-center justify-center w-11 h-11 bg-white text-ink border-2 border-ink rounded-none shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                mail
              </span>
            </a>
            <a
              href="#contact"
              aria-label="LinkedIn placeholder"
              data-component-id="button-icon-social"
              data-component-type="button"
              data-component-variant="icon"
              className="brutal-btn inline-flex items-center justify-center w-11 h-11 bg-white text-ink border-2 border-ink rounded-none shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Personal Visual */}
      <div className="lg:col-span-6 bg-pink p-gutter-xl flex items-center justify-center relative overflow-hidden">
        <div
          data-reveal
          style={revealStyle(140)}
          className="relative w-full max-w-sm"
        >
          {/* Lime Decorative Offset Layer */}
          <div
            data-parallax="14"
            className="bg-lime border-2 border-ink w-full h-full absolute top-3 left-3"
            aria-hidden="true"
          ></div>
          {/* Portrait Frame */}
          <div className="relative bg-white border-2 border-ink overflow-hidden aspect-[3/4]">
            <img
              src={portraitSrc}
              alt="Portrait of Fiqri Albani, Informatics Engineering student and web developer"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Overlapping Purple Code Card (bottom-right) */}
          <div className="relative lg:absolute lg:-bottom-4 lg:-right-6 mt-gutter-md lg:mt-0 bg-purple text-on-purple border-2 border-ink shadow-brutal p-gutter-md max-w-xs">
            <div className="flex items-center justify-between border-b border-white pb-gutter-xs mb-gutter-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase">
                profile.ts
              </span>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                terminal
              </span>
            </div>
            <pre data-design-text-token="body-sm" className="font-body text-body-sm leading-snug">
              {PROFILE_SNIPPET}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
