import type { Translate, TranslationKey } from '../i18n';
import { revealStyle } from '../lib/motion';

interface CertificationsProps {
  t: Translate;
}

interface Certification {
  href: string;
  title: string;
  issuer: string;
  actionKey?: TranslationKey;
}

const CERTIFICATIONS: ReadonlyArray<Certification> = [
  {
    href: 'https://www.freecodecamp.org/certification/fiqrialbani/responsive-web-design-v9',
    title: 'RESPONSIVE WEB DESIGN (V9)',
    issuer: 'freeCodeCamp',
  },
  {
    href: 'https://www.freecodecamp.org/certification/fiqrialbani/javascript-v9',
    title: 'JAVASCRIPT (V9)',
    issuer: 'freeCodeCamp',
  },
  {
    href: 'https://www.freecodecamp.org/certification/fiqrialbani/responsive-web-design',
    title: 'RESPONSIVE WEB DESIGN',
    issuer: 'freeCodeCamp',
  },
  {
    href: './certificates/ccna-introduction-to-networks.pdf',
    title: 'CCNA: INTRODUCTION TO NETWORKS',
    issuer: 'Cisco Networking Academy',
    actionKey: 'view_certificate_pdf',
  },
];

export function Certifications({ t }: CertificationsProps) {
  return (
    <div
      id="certifications"
      className="lg:col-span-4 bg-lime text-on-lime p-gutter-xl flex flex-col justify-between gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-md"
          data-i18n="certs_title"
          data-reveal
          style={revealStyle(60)}
          className="font-headline text-headline-md uppercase text-ink"
        >
          {t('certs_title')}
        </h2>

        <div className="flex flex-col gap-gutter-md">
          {CERTIFICATIONS.map((certification, index) => (
            <a
              key={certification.href}
              href={certification.href}
              target="_blank"
              rel="noopener noreferrer"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              data-reveal
              style={revealStyle(140 + index * 90)}
              className="cert-card bg-white border-2 border-ink rounded-none shadow-brutal p-gutter-md flex flex-col items-center text-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">
                verified
              </span>
              <h3 data-design-text-token="title-lg" className="font-title text-title-lg uppercase text-ink">
                {certification.title}
              </h3>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-ink">
                {certification.issuer}
              </p>
              <span
                data-design-text-token="label-sm"
                data-i18n={certification.actionKey ?? 'verify_link'}
                className="font-label text-label-sm uppercase underline text-ink"
              >
                {t(certification.actionKey ?? 'verify_link')}
              </span>
            </a>
          ))}
        </div>
      </div>

      <a
        href="#certifications"
        data-reveal
        style={revealStyle(140 + CERTIFICATIONS.length * 90)}
        className="brutal-btn inline-flex items-center justify-center gap-gutter-sm bg-white text-ink border-2 border-ink px-gutter-md py-gutter-md font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change"
      >
        <span data-design-text-token="label-lg" data-i18n="view_all_certs">
          {t('view_all_certs')}
        </span>
        <span className="material-symbols-outlined btn-icon text-body-md" aria-hidden="true">
          arrow_forward
        </span>
      </a>
    </div>
  );
}
