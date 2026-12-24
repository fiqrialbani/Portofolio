import cssLogo from "../assets/tech/css3.svg";
import drizzleLogo from "../assets/tech/drizzle.svg";
import fastifyLogo from "../assets/tech/fastify.svg";
import figmaLogo from "../assets/tech/figma.svg";
import gitLogo from "../assets/tech/git.svg";
import githubLogo from "../assets/tech/github.svg";
import htmlLogo from "../assets/tech/html5.svg";
import javascriptLogo from "../assets/tech/javascript.svg";
import mysqlLogo from "../assets/tech/mysql.svg";
import nodeLogo from "../assets/tech/nodejs.svg";
import postgresLogo from "../assets/tech/postgresql.svg";
import pythonLogo from "../assets/tech/python.svg";
import reactLogo from "../assets/tech/react.svg";
import tailwindLogo from "../assets/tech/tailwindcss.svg";
import typescriptLogo from "../assets/tech/typescript.svg";
import vscodeLogo from "../assets/tech/vscode.svg";
import type { Translate } from "../i18n";
import { revealStyle } from "../lib/motion";

interface SkillsProps {
  t: Translate;
}

interface SkillItem {
  name: string;
  logo: string;
}

const SKILLS: ReadonlyArray<SkillItem> = [
  { name: "HTML", logo: htmlLogo },
  { name: "CSS", logo: cssLogo },
  { name: "Tailwind CSS", logo: tailwindLogo },
  { name: "JavaScript", logo: javascriptLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "React", logo: reactLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "Fastify", logo: fastifyLogo },
  { name: "Drizzle ORM", logo: drizzleLogo },
  { name: "PostgreSQL", logo: postgresLogo },
  { name: "MySQL", logo: mysqlLogo },
  { name: "Python", logo: pythonLogo },
  { name: "Figma", logo: figmaLogo },
  { name: "Git", logo: gitLogo },
  { name: "GitHub", logo: githubLogo },
  { name: "VS Code", logo: vscodeLogo },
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
        className="lg:col-span-2 bg-purple text-on-purple p-gutter-lg flex items-center justify-between lg:flex-col lg:items-start lg:justify-center lg:gap-gutter-sm border-b-2 lg:border-b-0 lg:border-r-2 border-ink"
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

      {/* Tech Stack */}
      <div className="lg:col-span-10 bg-white p-gutter-lg sm:p-gutter-xl">
        <ul className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-lg sm:grid-cols-4 xl:grid-cols-8">
          {SKILLS.map((item, index) => (
            <li
              key={item.name}
              data-reveal="badge"
              style={revealStyle(80 + index * 35)}
              className="skill-item flex flex-col items-center gap-gutter-sm text-center"
            >
              <img
                src={item.logo}
                alt=""
                aria-hidden="true"
                width={36}
                height={36}
                decoding="async"
                draggable={false}
                className="skill-logo w-9 h-9 object-contain select-none"
              />
              <span className="font-label text-label-sm text-ink whitespace-nowrap">
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
