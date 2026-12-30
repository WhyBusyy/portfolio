import type { ReactNode } from "react";
import Link from "next/link";
import type { ProjectData } from "@/types/project";
import { getProjectDiagrams } from "@/components/diagrams";
import Header from "../site/Header";
import { cx, Paper, type Edge, type Tone } from "../site/Paper";
import site from "../site/site.module.css";
import { heroCards } from "./heroCards";
import styles from "../site/sub.module.css";

/** 결과 카드 세 장의 색과 기울기. 어두운 배경이라 검은 종이는 쓰지 않는다 */
const RESULT_CARDS: { tone: Tone; edge: Edge; rotate: number }[] = [
  { tone: "white", edge: "edgeA", rotate: -1.5 },
  { tone: "yellow", edge: "edgeC", rotate: 1.5 },
  { tone: "white", edge: "edgeB", rotate: -1 },
];

function Section({ title, white, children }: { title: string; white: boolean; children: ReactNode }) {
  return (
    <section className={cx(site.section, white && site.onWhite)}>
      <div className={styles.columns}>
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Lines({ value }: { value: string | string[] }) {
  if (!Array.isArray(value)) return <p>{value}</p>;
  return (
    <ul>
      {value.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: ProjectData;
  prev: ProjectData | null;
  next: ProjectData | null;
}) {
  const diagrams = getProjectDiagrams(project.slug);
  const card = heroCards[project.slug];
  const [, title, subtitle] = project.title.match(/^(.*?)(?: \((.*)\))?$/)!;

  const body: { title: string; content: ReactNode }[] = [];
  if (project.decisions?.length) {
    body.push({
      title: "선택 기준",
      content: project.decisions.map((decision) => (
        <article key={decision.question} className={styles.entry}>
          <h3>{decision.question}</h3>
          <p>{decision.basis}</p>
          <ul className={styles.options}>
            {decision.options.map((option) => (
              <li key={option.label}>
                <span className={cx(styles.mark, option.verdict === "채택" && styles.markOn)}>
                  {option.verdict}
                </span>
                <div>
                  <h4>{option.label}</h4>
                  <p>{option.reason}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.outcome}>{decision.outcome}</p>
        </article>
      )),
    });
  }
  if (diagrams.length) {
    body.push({
      title: "구조",
      content: diagrams.map((Diagram, index) => (
        <div key={index} className={styles.board}>
          <Diagram />
        </div>
      )),
    });
  }
  body.push({
    title: "문제와 해결",
    content: project.challenges.map((challenge) => (
      <article key={challenge.title} className={styles.entry}>
        <h3>{challenge.title}</h3>
        <div className={styles.beforeAfter}>
          <div>
            <span className={styles.mark}>문제</span>
            <Lines value={challenge.before} />
          </div>
          <div>
            <span className={cx(styles.mark, styles.markOn)}>해결</span>
            <Lines value={challenge.after} />
          </div>
        </div>
      </article>
    )),
  });

  return (
    <div className={site.page}>
      <div className={cx(styles.top, card.dark && cx(styles.topDark, site.onDark))}>
        <Header />
        <div className={styles.hero}>
          <div className={styles.intro}>
            <Link href="/#work" className={styles.back}>
              실무 프로젝트
            </Link>
            <h1>
              {title}
              {subtitle && <small>{subtitle}</small>}
            </h1>
            <p className={styles.lead}>{project.overview.lead}</p>
            <dl className={styles.meta}>
              {[
                ["기간", project.period],
                ["역할", project.role],
                ["회사", project.company],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Paper
            tone={card.tone}
            edge={card.edge}
            className={styles.heroCard}
            shadowClassName={cx(site.shadow, styles.heroShadow)}
          >
            <card.Picture />
            <p className={styles.heroResult}>{card.result}</p>
            <p className={cx(styles.heroNote, site.inked)}>{card.note}</p>
          </Paper>
        </div>
      </div>

      <main>
        <Section title="개요" white>
          <p className={styles.detail}>{project.overview.detail}</p>
          <ul className={cx(site.tags, styles.stack)} aria-label="사용 기술">
            {project.techStack.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Section>

        {body.map(({ title: heading, content }, index) => (
          <Section key={heading} title={heading} white={index % 2 === 1}>
            {content}
          </Section>
        ))}

        <section className={cx(site.section, site.onDark, styles.results)}>
          <h2>결과</h2>
          <ul className={cx(site.rail, styles.resultRail)}>
            {project.metrics.map((metric, index) => {
              const { tone, edge, rotate } = RESULT_CARDS[index % RESULT_CARDS.length];
              return (
                <li key={metric.label} className={site.item}>
                  <Paper tone={tone} edge={edge} rotate={rotate} className={cx(site.card, styles.resultCard)}>
                    <p className={styles.value}>{metric.value}</p>
                    <p className={cx(styles.label, site.inked)}>
                      {metric.label}
                      {metric.change && <span>{metric.change}</span>}
                    </p>
                  </Paper>
                  <span className={site.rodFront} aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <nav className={styles.pager} aria-label="다른 프로젝트">
        {prev && (
          <Link href={`/projects/${prev.slug}`}>
            <span>이전 프로젝트</span>
            <b>{prev.title}</b>
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}`}>
            <span>다음 프로젝트</span>
            <b>{next.title}</b>
          </Link>
        )}
        <Link href="/#work" className={site.button}>
          모든 프로젝트 보기
        </Link>
      </nav>
    </div>
  );
}
