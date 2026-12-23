import type { Translate, TranslationKey } from '../i18n';
import { revealStyle } from '../lib/motion';

interface AboutProps {
  t: Translate;
}

const ABOUT_META: ReadonlyArray<{ labelKey: TranslationKey; valueKey: TranslationKey }> = [
  { labelKey: 'about_meta_bg_label', valueKey: 'about_meta_bg_val' },
  { labelKey: 'about_meta_focus_label', valueKey: 'about_meta_focus_val' },
  { labelKey: 'about_meta_interest_label', valueKey: 'about_meta_interest_val' },
];

const ABOUT_PILLARS: ReadonlyArray<{
  icon: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}> = [
  { icon: 'web', titleKey: 'about_pillar_1_title', descriptionKey: 'about_pillar_1_desc' },
  { icon: 'psychology', titleKey: 'about_pillar_2_title', descriptionKey: 'about_pillar_2_desc' },
  { icon: 'router', titleKey: 'about_pillar_3_title', descriptionKey: 'about_pillar_3_desc' },
];

export function About({ t }: AboutProps) {
  return (
    <section id="about" data-section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-ink">
      {/* Left Column: Section Label & Structured Focus Metadata */}
      <div className="lg:col-span-4 bg-muted text-on-muted p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b-2 lg:border-b-0 lg:border-r-2 border-ink">
        <div
          data-reveal="section"
          style={revealStyle(0)}
          className="flex items-center justify-between gap-gutter-sm"
        >
          <h2
            data-design-text-token="headline-md"
            data-i18n="about_title"
            className="font-headline text-headline-md uppercase text-ink"
          >
            {t('about_title')}
          </h2>
          <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">
            arrow_forward
          </span>
        </div>

        <dl className="flex flex-col gap-gutter-md border-t-2 border-ink pt-gutter-md">
          {ABOUT_META.map((item, index) => (
            <div
              key={item.labelKey}
              data-reveal
              style={revealStyle(80 + index * 55)}
              className="flex flex-col gap-gutter-xs"
            >
              <dt
                data-design-text-token="label-sm"
                data-i18n={item.labelKey}
                className="font-label text-label-sm uppercase text-ink"
              >
                {t(item.labelKey)}
              </dt>
              <dd
                data-design-text-token="body-sm"
                data-i18n={item.valueKey}
                className="font-body text-body-sm text-ink"
              >
                {t(item.valueKey)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Right Column: Readable Narrative & 3 Focus Pillars */}
      <div className="lg:col-span-8 bg-white p-gutter-xl flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-md max-w-prose">
          <p
            data-design-text-token="body-md"
            data-i18n="about_p1"
            data-reveal
            style={revealStyle(60)}
            className="font-body text-body-md text-ink text-pretty"
          >
            {t('about_p1')}
          </p>
          <p
            data-design-text-token="body-md"
            data-i18n="about_p2"
            data-reveal
            style={revealStyle(120)}
            className="font-body text-body-md text-ink text-pretty"
          >
            {t('about_p2')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {ABOUT_PILLARS.map((pillar, index) => (
            <div
              key={pillar.titleKey}
              data-reveal
              style={revealStyle(200 + index * 75)}
              className="bg-paper border-2 border-ink p-gutter-md shadow-brutal-sm flex flex-col gap-gutter-xs"
            >
              <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">
                {pillar.icon}
              </span>
              <h3
                data-design-text-token="label-lg"
                data-i18n={pillar.titleKey}
                className="font-label text-label-lg uppercase text-ink"
              >
                {t(pillar.titleKey)}
              </h3>
              <p
                data-design-text-token="body-sm"
                data-i18n={pillar.descriptionKey}
                className="font-body text-body-sm text-ink"
              >
                {t(pillar.descriptionKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
