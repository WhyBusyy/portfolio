import { cx } from "../site/Paper";
import styles from "../site/site.module.css";

type Level = "core" | "proficient" | "familiar";

const LEVELS: { level: Level; label: string }[] = [
  { level: "core", label: "주력" },
  { level: "proficient", label: "능숙" },
  { level: "familiar", label: "사용 경험" },
];

const SKILLS: { title: string; skills: Partial<Record<Level, string[]>> }[] = [
  {
    title: "프론트엔드",
    skills: {
      core: [
        "TypeScript",
        "Next.js / React",
        "SSR / RSC",
        "Zustand",
        "TanStack Query",
        "React Hook Form",
        "Tailwind CSS",
      ],
      proficient: ["Emotion", "MUI"],
      familiar: ["Vite", "Webpack", "Framer Motion", "Svelte", "Astro", "Phaser"],
    },
  },
  {
    title: "백엔드",
    skills: { proficient: ["Node.js", "NestJS", "Express", "SQL"], familiar: ["Firebase"] },
  },
  {
    title: "인프라·배포",
    skills: {
      core: ["GitHub Actions"],
      proficient: ["AWS", "Docker", "Vercel"],
      familiar: ["Cloudflare Workers"],
    },
  },
  {
    title: "테스트",
    skills: {
      core: ["Playwright"],
      proficient: ["Jest", "Testing Library"],
      familiar: ["Stagehand", "Vitest"],
    },
  },
  {
    title: "모바일",
    skills: { familiar: ["Flutter", "Dart", "React Native", "Expo", "Swift"] },
  },
  { title: "디자인·AI 도구", skills: { core: ["Figma", "Claude Code"] } },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className={styles.skillsHead}>
        <h2 id="skills-title">기술</h2>
        <ul className={cx(styles.tags, styles.legend)} aria-label="숙련도 표시">
          {LEVELS.map(({ level, label }) => (
            <li key={level} className={styles[level]}>
              {label}
            </li>
          ))}
        </ul>
      </div>
      {SKILLS.map((group) => (
        <div key={group.title} className={styles.skillRow}>
          <h3>{group.title}</h3>
          <ul className={styles.tags}>
            {LEVELS.flatMap(({ level, label }) =>
              (group.skills[level] ?? []).map((name) => (
                <li key={name} className={styles[level]}>
                  {name}
                  <span className="sr-only">, {label}</span>
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </section>
  );
}
