import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gamematchImg from '../assets/projects/gamematch.webp';
import kkgamesImg from '../assets/projects/kkgames.webp';
import kopiruangImg from '../assets/projects/kopiruang.webp';
import ruangkuImg from '../assets/projects/ruangku.webp';
import taskhubImg from '../assets/projects/taskhub.webp';
import type { Translate, TranslationKey } from '../i18n';
import { revealStyle } from '../lib/motion';

interface ProjectsProps {
  t: Translate;
}

interface Project {
  title: string;
  image: string;
  imageAlt: string;
  imageBgClass: string;
  typeKey: TranslationKey;
  categoryKey: TranslationKey;
  descriptionKey: TranslationKey;
  tags: string[];
  url: string;
}

const PROJECTS: ReadonlyArray<Project> = [
  {
    title: 'KOPI RUANG',
    image: kopiruangImg,
    imageAlt: 'Kopi Ruang cafe and patisserie landing page preview',
    imageBgClass: 'bg-pink',
    typeKey: 'proj_type_5',
    categoryKey: 'proj_cat_5',
    descriptionKey: 'proj_desc_5',
    tags: ['REACT', 'TYPESCRIPT', 'TAILWIND CSS', 'FRAMER MOTION', 'VITE'],
    url: 'https://kopi-ruang-pi.vercel.app/',
  },
  {
    title: 'GAMEMATCH',
    image: gamematchImg,
    imageAlt: 'GameMatch game discovery platform preview',
    imageBgClass: 'bg-lime',
    typeKey: 'proj_type_4',
    categoryKey: 'proj_cat_4',
    descriptionKey: 'proj_desc_4',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'TAILWIND CSS', 'RAWG API'],
    url: 'https://game-match-seven.vercel.app/',
  },
  {
    title: 'TASKHUB',
    image: taskhubImg,
    imageAlt: 'Taskhub project preview',
    imageBgClass: 'bg-pink',
    typeKey: 'proj_type_1',
    categoryKey: 'proj_cat_1',
    descriptionKey: 'proj_desc_1',
    tags: ['HTML', 'TAILWIND CSS', 'JAVASCRIPT'],
    url: 'https://task-hub-ruby-pi.vercel.app/',
  },
  {
    title: 'KK-GAMES TOP UP',
    image: kkgamesImg,
    imageAlt: 'KK-Games Top Up project preview',
    imageBgClass: 'bg-purple',
    typeKey: 'proj_type_2',
    categoryKey: 'proj_cat_2',
    descriptionKey: 'proj_desc_2',
    tags: ['REACT', 'JAVASCRIPT', 'TAILWIND CSS', 'FRAMER MOTION', 'VITE', 'REACT ROUTER', 'ZOD', 'REACT HOOK FORM', 'LUCIDE', 'OXLINT'],
    url: 'https://kk-games-top-up.vercel.app/',
  },
  {
    title: 'RUANGKU',
    image: ruangkuImg,
    imageAlt: 'Ruangku project preview',
    imageBgClass: 'bg-lime',
    typeKey: 'proj_type_3',
    categoryKey: 'proj_cat_3',
    descriptionKey: 'proj_desc_3',
    tags: ['TYPESCRIPT', 'FASTIFY', 'DRIZZLE ORM', 'POSTGRESQL', 'ZOD', 'VITEST'],
    url: 'https://www.ruangkuapps.my.id/',
  },
];

const TOTAL_SLIDES = PROJECTS.length;
const SLIDE_DURATION_MS = 220;
const SLIDE_OFFSET_PX = 16;
const EXIT_DURATION_MS = 150;
const EXIT_OFFSET_PX = 12;

export function Projects({ t }: ProjectsProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [exitingSlide, setExitingSlide] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const slideFromRef = useRef(0);
  const directionRef = useRef(1);
  const slideAnimationRef = useRef<Animation | null>(null);
  const exitAnimationRef = useRef<Animation | null>(null);
  const mountedRef = useRef(false);

  const goProject = (idx: number, direction?: number) => {
    const next = (idx + TOTAL_SLIDES) % TOTAL_SLIDES;
    if (next === currentSlide) return;
    directionRef.current = direction ?? (idx > currentSlide ? 1 : -1);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setExitingSlide(reduced ? null : currentSlide);
    setCurrentSlide(next);
  };

  const nextProject = () => goProject(currentSlide + 1, 1);
  const prevProject = () => goProject(currentSlide - 1, -1);

  // Crossfade slides in the navigation direction. The outgoing card is kept as an
  // absolute overlay until it fades, while the incoming card sizes the layout.
  // Both cards and children are forced revealed in the same layout pass: without
  // it, a quick click could show a card still waiting on the slower scroll-reveal
  // and skip the transition.
  useLayoutEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    const previousSlide = slideFromRef.current;
    slideFromRef.current = currentSlide;

    // Drop the finished exit animation once its card is hidden, or its
    // fill:forwards styles would stick to the card on later visits.
    if (exitingSlide === null) {
      exitAnimationRef.current?.cancel();
      exitAnimationRef.current = null;
    }

    if (previousSlide === currentSlide) return;

    slideAnimationRef.current?.cancel();
    slideAnimationRef.current = null;
    exitAnimationRef.current?.cancel();
    exitAnimationRef.current = null;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const carousel = carouselRef.current;
    if (!carousel) return;
    const direction = directionRef.current || 1;
    const slide = carousel.querySelector<HTMLElement>(
      `[data-project-slide="${currentSlide}"]`,
    );
    const exitingIndex = exitingSlide;
    const exiting =
      exitingIndex === null
        ? null
        : carousel.querySelector<HTMLElement>(`[data-project-slide="${exitingIndex}"]`);

    if (slide) {
      slide.classList.add('is-revealed', 'is-settled');
      slide.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.classList.add('is-revealed', 'is-settled');
      });

      if (typeof slide.animate === 'function') {
        const animation = slide.animate(
          [
            { opacity: 0, transform: `translateX(${direction * SLIDE_OFFSET_PX}px)` },
            { opacity: 1, transform: 'translateX(0)' },
          ],
          {
            duration: SLIDE_DURATION_MS,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          },
        );
        slideAnimationRef.current = animation;
        animation.addEventListener('finish', () => {
          if (slideAnimationRef.current === animation) slideAnimationRef.current = null;
        });
      }
    }

    if (exiting && typeof exiting.animate === 'function') {
      exiting.classList.add('is-revealed', 'is-settled');
      const animation = exiting.animate(
        [
          { opacity: 1, transform: 'translateX(0)' },
          { opacity: 0, transform: `translateX(${-direction * EXIT_OFFSET_PX}px)` },
        ],
        {
          duration: EXIT_DURATION_MS,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      );
      exitAnimationRef.current = animation;
      animation.addEventListener('finish', () => {
        if (exitAnimationRef.current === animation) {
          setExitingSlide((value) => (value === exitingIndex ? null : value));
        }
      });
    }
  }, [currentSlide, exitingSlide]);

  useEffect(
    () => () => {
      slideAnimationRef.current?.cancel();
      slideAnimationRef.current = null;
      exitAnimationRef.current?.cancel();
      exitAnimationRef.current = null;
    },
    [],
  );

  return (
    <div
      id="projects"
      className="lg:col-span-8 bg-paper p-gutter-xl flex flex-col gap-gutter-lg border-b-2 lg:border-b-0 lg:border-r-2 border-ink"
    >
      <div
        data-reveal
        style={revealStyle(0)}
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <h2
          data-design-text-token="headline-md"
          data-i18n="projects_title"
          className="font-headline text-headline-md uppercase text-ink"
        >
          {t('projects_title')}
        </h2>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="https://github.com/fiqrialbani"
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn inline-flex items-center gap-gutter-xs bg-white text-ink border-2 border-ink px-gutter-md py-gutter-xs font-label text-label-sm uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-sm" data-i18n="view_all_projects">
              {t('view_all_projects')}
            </span>
          </a>

          <button
            type="button"
            onClick={prevProject}
            aria-label="Previous project"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            className="brutal-btn inline-flex items-center justify-center w-11 h-11 bg-pink text-on-pink border-2 border-ink rounded-none shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <span className="material-symbols-outlined btn-icon text-title-lg" data-nudge="left" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={nextProject}
            aria-label="Next project"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            className="brutal-btn inline-flex items-center justify-center w-11 h-11 bg-pink text-on-pink border-2 border-ink rounded-none shadow-brutal-sm transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <span className="material-symbols-outlined btn-icon text-title-lg" data-nudge="right" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      {/* Project Card Carousel Container */}
      <div id="project-carousel" ref={carouselRef} className="flex flex-col gap-gutter-md">
        <div className="relative">
        {PROJECTS.map((project, index) => {
          const isActive = index === currentSlide;
          const isExiting = index === exitingSlide;
          return (
          <article
            key={project.title}
            data-project-slide={index}
            data-project-exiting={isExiting || undefined}
            hidden={!isActive && !isExiting}
            aria-hidden={isExiting || undefined}
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            data-reveal
            style={revealStyle(60)}
            className={`project-card bg-white border-2 border-ink rounded-none shadow-brutal flex flex-col justify-between ${
              isExiting
                ? 'pointer-events-none absolute inset-x-0 top-0 z-0'
                : 'relative z-10'
            }`}
          >
            <div className={`border-b-2 border-ink ${project.imageBgClass} aspect-video overflow-hidden`}>
              <img src={project.image} alt={project.imageAlt} className="project-image w-full h-full object-cover" />
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <header className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                <h3 data-design-text-token="title-lg" className="font-title text-title-lg uppercase text-ink">
                  {project.title}
                </h3>
                <span
                  data-design-text-token="label-sm"
                  data-i18n={project.typeKey}
                  className="font-label text-label-sm uppercase bg-muted text-on-muted border-2 border-ink px-gutter-sm py-gutter-xs"
                >
                  {t(project.typeKey)}
                </span>
              </header>
              <span data-design-text-token="label-sm" data-i18n={project.categoryKey} className="font-label text-label-sm uppercase text-ink">
                {t(project.categoryKey)}
              </span>
              <p data-design-text-token="body-md" data-i18n={project.descriptionKey} className="font-body text-body-md text-ink">
                {t(project.descriptionKey)}
              </p>
              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tag}
                    data-design-text-token="label-sm"
                    data-reveal="badge"
                    style={revealStyle(140 + tagIndex * 32)}
                    className="bg-paper border-2 border-ink px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <footer className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn inline-flex items-center gap-gutter-sm bg-lime text-on-lime border-2 border-ink px-gutter-md py-gutter-sm font-label text-label-lg uppercase shadow-brutal-sm transition-transform duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg" data-i18n="view_details">
                  {t('view_details')}
                </span>
                <span className="material-symbols-outlined btn-icon text-body-md" data-nudge="up-right" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </footer>
          </article>
          );
        })}
        </div>

        {/* Slide Indicators */}
        <div
          data-reveal
          style={revealStyle(160)}
          className="relative z-10 flex items-center justify-center gap-gutter-sm pt-gutter-xs"
          role="tablist"
          aria-label="Project slides"
        >
          {PROJECTS.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => goProject(index)}
              data-dot={index}
              aria-label={`Slide ${index + 1}`}
              className={`w-4 h-4 border-2 border-ink ${index === currentSlide ? 'bg-ink' : 'bg-white'}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
