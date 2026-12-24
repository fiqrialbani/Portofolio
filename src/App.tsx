import { useEffect, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';
import { useParallax, useScrollReveal } from './hooks/useScrollEffects';
import { translations } from './i18n';
import type { Lang, Translate } from './i18n';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');

  useScrollReveal();
  useParallax();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t: Translate = (key) => translations[lang][key];

  return (
    <>
      <ScrollProgress />
      <div className="max-w-7xl mx-auto p-gutter-md lg:p-gutter-lg">
      <div className="border-2 border-ink bg-paper shadow-brutal">
        {/* 4.1 HEADER / NAVIGATION */}
        <Header lang={lang} onLanguageChange={setLang} t={t} />

        <main id="top">
          {/* 4.2 HERO (2 Columns) */}
          <Hero t={t} />

          {/* 4.3 SKILLS / TECH STACK (Structured Categories, No Skill Bars) */}
          <Skills t={t} />

          {/* ABOUT ME SECTION */}
          <About t={t} />

          {/* 4.4 FEATURED PROJECTS (2/3) + CERTIFICATIONS (1/3) */}
          <section
            data-section
            className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-ink"
          >
            <Projects t={t} />
            <Certifications t={t} />
          </section>

          {/* 4.5 CONTACT CTA (Full-Width Purple Grid Panel) */}
          <Contact t={t} />
        </main>

        {/* 4.6 FOOTER */}
        <Footer t={t} />
        </div>
      </div>
      <BackToTop t={t} />
    </>
  );
}
