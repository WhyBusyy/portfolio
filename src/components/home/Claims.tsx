import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { cx, Paper, type Edge, type Tone } from "../site/Paper";
import {
  EditorSize,
  FewerRequests,
  FiveMinutes,
  NinetyPercent,
  SameTriangles,
  TestLayers,
} from "../site/pictures";
import styles from "../site/site.module.css";

interface Case {
  slug: string;
  problem: ReactNode;
  Picture: ComponentType;
  result: string;
  caption: string;
  tone: Tone;
  edge: Edge;
  rotate: number;
}

interface Claim {
  id: string;
  background?: string;
  aside: string;
  title: ReactNode;
  text: ReactNode;
  cases: Case[];
}

const CLAIMS: Claim[] = [
  {
    id: "find",
    background: styles.onDark,
    aside: "시킨 일도 아닌데",
    title: (
      <>
        문제를 <br />
        먼저 찾고
      </>
    ),
    text: "반복되는 불편을 찾아, 직접 기획하고 구현했습니다.",
    cases: [
      {
        slug: "vendor-matching",
        problem: "담당자 배정이 늦어 신규\u00a0계약이 지연됐습니다",
        Picture: NinetyPercent,
        result: "90% 이상 자동 배정",
        caption: "영업 담당자 자동매칭",
        tone: "white",
        edge: "edgeA",
        rotate: -2,
      },
      {
        slug: "cms-development",
        problem: "콘텐츠를 수정할 때마다 개발 요청이 들어왔습니다",
        Picture: FewerRequests,
        result: "3일 1회 → 2주 1회",
        caption: "자체 CMS 구축, 1개월 단독 개발",
        tone: "yellow",
        edge: "edgeB",
        rotate: 1.5,
      },
    ],
  },
  {
    id: "automate",
    background: styles.onWhite,
    aside: "손으로 해도 되는데",
    title: (
      <>
        기어이 <br />
        자동화하고
      </>
    ),
    text: (
      <>
        반복되던 QA와 테스트 환경 준비를 자동화했습니다. 테스트 데이터 준비 시간은{" "}
        <b>약 63% 단축</b>했고, 환경 비용은 <b>약 3분의 1</b>로 줄였습니다.
      </>
    ),
    cases: [
      {
        slug: "test-environment",
        problem: "한 테스트 환경에 여러 작업이 섞여 있었습니다",
        Picture: FiveMinutes,
        result: "약 5분 만에 생성",
        caption: "버튼 하나로 만드는 티켓별 테스트 환경",
        tone: "yellow",
        edge: "edgeC",
        rotate: 1.5,
      },
      {
        slug: "qa-automation-bot",
        problem: "릴리스마다 사람이 직접 클릭해 확인했습니다",
        Picture: TestLayers,
        result: "PR마다 자동 실행",
        caption: "QA 자동화 봇",
        tone: "black",
        edge: "edgeB",
        rotate: -1.5,
      },
    ],
  },
  {
    id: "refine",
    aside: "이 정도면 충분한데",
    title: (
      <>
        끝까지 <br />
        고칩니다
      </>
    ),
    text: (
      <>
        중복된 컴포넌트는 공용 패키지로 분리했습니다.
        <br />
        무거운 에디터는 교체해 운영 배포 시간을 <b>약 50% 단축</b>했습니다.
      </>
    ),
    cases: [
      {
        slug: "design-system",
        problem: (
          <>
            앱마다, 화면마다
            <br />
            같은 컴포넌트가 따로{"\u00a0"}있었습니다
          </>
        ),
        Picture: SameTriangles,
        result: "패키지 하나로 통합",
        caption: "공용 컴포넌트 패키지, 여러 앱에 적용",
        tone: "white",
        edge: "edgeA",
        rotate: -1.5,
      },
      {
        slug: "editor-migration",
        problem: "에디터 패키지만 2.5GB였습니다",
        Picture: EditorSize,
        result: "2.5GB → 3MB",
        caption: "WYSIWYG 에디터 마이그레이션",
        tone: "black",
        edge: "edgeB",
        rotate: 2,
      },
    ],
  },
];

/** 답 카드의 세 문장을 한 섹션씩 받아, 문제 → 결과 카드로 근거를 보여 준다 */
export default function Claims() {
  return CLAIMS.map((claim) => (
    <section
      key={claim.id}
      id={claim.id}
      className={cx(styles.claim, claim.background)}
      aria-labelledby={`${claim.id}-title`}
    >
      <div>
        <h2 id={`${claim.id}-title`}>
          <i className={styles.aside}>{claim.aside}</i>
          {claim.title}
        </h2>
        <p className={styles.claimText}>{claim.text}</p>
      </div>
      <ol className={styles.rail}>
        {claim.cases.map(({ slug, problem, Picture, result, caption, tone, edge, rotate }) => (
          <li key={slug} className={styles.item}>
            <Paper tone={tone} edge={edge} rotate={rotate} className={styles.card}>
              <h3 className={styles.inked}>{problem}</h3>
              <Picture />
              <p className={styles.result}>{result}</p>
              <p className={styles.caption}>
                <Link href={`/projects/${slug}`}>
                  <span className={styles.inked}>{caption}</span>
                </Link>
              </p>
            </Paper>
            <span className={styles.rodFront} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  ));
}
