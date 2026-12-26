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
  color: string;
}

const SKILLS: ReadonlyArray<SkillItem> = [
  { name: "HTML", logo: htmlLogo, color: "#E34F26" },
  { name: "CSS", logo: cssLogo, color: "#1572B6" },
  { name: "Tailwind CSS", logo: tailwindLogo, color: "#06B6D4" },
  { name: "JavaScript", logo: javascriptLogo, color: "#F7DF1E" },
  { name: "TypeScript", logo: typescriptLogo, color: "#3178C6" },
  { name: "React", logo: reactLogo, color: "#61DAFB" },
  { name: "Node.js", logo: nodeLogo, color: "#5FA04E" },
  { name: "Fastify", logo: fastifyLogo, color: "#000000" },
  { name: "Drizzle ORM", logo: drizzleLogo, color: "#C5F74F" },
  { name: "PostgreSQL", logo: postgresLogo, color: "#4169E1" },
  { name: "MySQL", logo: mysqlLogo, color: "#4479A1" },
  { name: "Python", logo: pythonLogo, color: "#3776AB" },
  { name: "Figma", logo: figmaLogo, color: "#F24E1E" },
  { name: "Git", logo: gitLogo, color: "#F05032" },
  { name: "GitHub", logo: githubLogo, color: "#181717" },
  { name: "VS Code", logo: vscodeLogo, color: "#007ACC" },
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
              style={revealStyle(60 + index * 24)}
              className="skill-item flex flex-col items-center gap-gutter-sm text-center"
            >
              <span
                aria-hidden="true"
                style={{
                  color: item.color,
                  maskImage: `url("${item.logo}")`,
                  WebkitMaskImage: `url("${item.logo}")`,
                }}
                className="skill-logo w-9 h-9 select-none"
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
