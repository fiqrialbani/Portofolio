import type { Lang, Translate, TranslationKey } from '../i18n';

interface HeaderProps {
  lang: Lang;
  onLanguageChange: (lang: Lang) => void;
  t: Translate;
}

const NAV_ITEMS: ReadonlyArray<{ href: string; labelKey: TranslationKey }> = [
  { href: '#skills', labelKey: 'nav_skills' },
  { href: '#about', labelKey: 'nav_about' },
  { href: '#projects', labelKey: 'nav_projects' },
  { href: '#certifications', labelKey: 'nav_certifications' },
  { href: '#contact', labelKey: 'nav_blog' },
];

export function Header({ lang, onLanguageChange, t }: HeaderProps) {
  const langButtonBase = 'px-gutter-sm py-gutter-xs font-label text-label-sm uppercase';
  const langButtonFocus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink';
  const langEnClass = `${langButtonBase} ${
    lang === 'en' ? 'bg-ink text-white' : 'bg-white text-ink'
  } border-r-2 border-ink ${langButtonFocus}`;
  const langIdClass = `${langButtonBase} ${
    lang === 'id' ? 'bg-ink text-white' : 'bg-white text-ink'
  } ${langButtonFocus}`;

  return (
    <header className="bg-white border-b-2 border-ink flex flex-wrap items-center justify-between">
      {/* Left: Brand Block (Lime) */}
      <a
        href="#top"
        className="bg-lime text-on-lime border-r-2 border-ink px-gutter-lg py-gutter-md flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          code
        </span>
        <span data-design-text-token="label-lg" className="font-label text-label-lg uppercase">
          FIQRI ALBANI
        </span>
      </a>

      {/* Center: Primary Navigation */}
      <nav aria-label="Main navigation" className="hidden md:flex items-center px-gutter-md">
        <ul
          data-component-id="list-interactive"
          data-component-type="list"
          data-component-variant="interactive"
          className="flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-label text-label-lg uppercase text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              >
                <span data-design-text-token="label-lg" data-i18n={item.labelKey}>
                  {t(item.labelKey)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Right: Language Switcher (ID/EN) + Contact Me */}
      <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm">
        {/* Language Switcher */}
        <div role="group" aria-label="Language switcher" className="inline-flex border-2 border-ink bg-white">
          <button
            id="lang-en"
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={lang === 'en'}
            className={langEnClass}
          >
            <span data-design-text-token="label-sm">EN</span>
          </button>
          <button
            id="lang-id"
            type="button"
            onClick={() => onLanguageChange('id')}
            aria-pressed={lang === 'id'}
            className={langIdClass}
          >
            <span data-design-text-token="label-sm">ID</span>
          </button>
        </div>

        {/* Contact Me Button */}
        <a
          href="#contact"
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          className="brutal-btn inline-flex items-center justify-center gap-gutter-sm bg-purple text-on-purple border-2 border-ink rounded-none px-gutter-md py-gutter-sm font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span data-design-text-token="label-lg" data-i18n="nav_contact">
            {t('nav_contact')}
          </span>
          <span className="material-symbols-outlined btn-icon text-body-md" aria-hidden="true">
            arrow_forward
          </span>
        </a>
      </div>
    </header>
  );
}
