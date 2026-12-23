import type { Translate } from "../i18n";
import { revealStyle } from "../lib/motion";

interface SkillsProps {
  t: Translate;
}

interface SkillCategory {
  icon: string;
  title: string;
  items: string[];
  className: string;
}

const SKILL_CATEGORIES: ReadonlyArray<SkillCategory> = [
  {
    icon: "web",
    title: "FRONTEND",
    items: ["HTML", "CSS", "TAILWIND CSS", "JAVASCRIPT", "TYPESCRIPT", "REACT"],
    className:
      "p-gutter-lg border-b-2 sm:border-r-2 border-ink flex flex-col gap-gutter-sm",
  },
  {
    icon: "dns",
    title: "BACKEND",
    items: ["NODE.JS", "FASTIFY", "DRIZZLE ORM"],
    className:
      "p-gutter-lg border-b-2 lg:border-r-2 border-ink flex flex-col gap-gutter-sm",
  },
  {
    icon: "storage",
    title: "DATABASE",
    items: ["POSTGRESQL", "MYSQL"],
    className:
      "p-gutter-lg border-b-2 sm:border-r-2 lg:border-r-0 border-ink flex flex-col gap-gutter-sm",
  },
  {
    icon: "terminal",
    title: "PROGRAMMING LANGUAGES",
    items: ["PYTHON"],
    className:
      "p-gutter-lg border-b-2 lg:border-b-0 lg:border-r-2 border-ink flex flex-col gap-gutter-sm",
  },
  {
    icon: "design_services",
    title: "DESIGN",
    items: ["FIGMA"],
    className:
      "p-gutter-lg border-b-2 sm:border-b-0 sm:border-r-2 border-ink flex flex-col gap-gutter-sm",
  },
  {
    icon: "build",
    title: "TOOLS",
    items: ["GIT", "GITHUB", "VS CODE"],
    className: "p-gutter-lg flex flex-col gap-gutter-sm",
  },
];

export function Skills({ t }: SkillsProps) {
  return (
    <section
      id="skills"
      data-section
      className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-ink"
    >
      {/* Left Purple Label Panel */}
      <div
        data-reveal="section"
        style={revealStyle(0)}
        className="lg:col-span-2 bg-purple text-on-purple p-gutter-lg flex items-center lg:items-start justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-ink"
      >
        <h2
          data-design-text-token="headline-md"
          data-i18n="skills_title"
          className="font-headline text-headline-md uppercase"
        >
          {t("skills_title")}
        </h2>
        <span
          className="material-symbols-outlined text-headline-md"
          aria-hidden="true"
        >
          arrow_forward
        </span>
      </div>

      {/* Right Structured 6-Category Tech Stack Grid */}
      <div className="lg:col-span-10 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, categoryIndex) => (
          <div key={category.title} className={category.className}>
            <div
              data-reveal
              style={revealStyle(60 + categoryIndex * 45)}
              className="flex items-center gap-gutter-xs"
            >
              <span
                className="material-symbols-outlined text-title-lg text-ink"
                aria-hidden="true"
              >
                {category.icon}
              </span>
              <h3
                data-design-text-token="label-lg"
                className="font-label text-label-lg uppercase text-ink"
              >
                {category.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-gutter-xs">
              {category.items.map((item, itemIndex) => (
                <span
                  key={item}
                  data-design-text-token="label-sm"
                  data-reveal="badge"
                  style={revealStyle(120 + categoryIndex * 40 + itemIndex * 45)}
                  className="bg-paper border-2 border-ink px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
