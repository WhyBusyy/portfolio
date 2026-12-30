import type { ReactNode } from "react";
import Link from "next/link";
import { cx } from "../site/Paper";
import styles from "../site/site.module.css";

interface Project {
  title: string;
  description: ReactNode;
  period: string;
  /** 상세 페이지가 있는 작업만 */
  slug?: string;
}

const arrow = (
  <svg viewBox="0 0 34 40" role="img" aria-label="에서">
    <path d="M2 20H28M17 7L30 20L17 33" fill="none" stroke="currentColor" strokeWidth="9" />
  </svg>
);

/** 채용 공고에서 많이 보는 순서로 둔다 */
const COLUMNS: { title: string; figure: ReactNode; label: string; projects: Project[] }[] = [
  {
    title: "프론트엔드 성능·아키텍처",
    figure: "0.6초",
    label: "초기 렌더",
    projects: [
      {
        title: "프론트엔드 성능 최적화",
        description: (
          <>
            코드 스플리팅·이미지·렌더링 최적화를 단독으로 수행
            <br />
            데스크톱 실측 초기 렌더 0.6초, 메인스레드 블로킹 10ms 수준
          </>
        ),
        period: "2025 상반기, 2026.10",
        slug: "performance-optimization",
      },
      {
        title: "디자인 시스템 구현 및 전면 적용",
        description: (
          <>
            제각각이던 스타일을 토큰 체계로 통일
            <br />
            전체 페이지에 적용하고 유지보수 규칙을 문서화
          </>
        ),
        period: "2026.03, 2026.10",
        slug: "design-system",
      },
      {
        title: "프론트엔드 아키텍처 마이그레이션",
        description: (
          <>
            수백 개 파일 규모의 구조를 재설계
            <br />
            후보 4안을 비교해 하이브리드 구조를 택하고, 규칙 검증 CLI를 모든 PR에서 실행
          </>
        ),
        period: "2026.04",
        slug: "vsa-migration",
      },
    ],
  },
  {
    title: "제품 개발",
    figure: <>0{arrow}1</>,
    label: "구축부터 운영까지",
    projects: [
      {
        title: "B2B 직거래 플랫폼",
        description:
          "초기 구축 단계부터 참여해 벤더사마다 다른 요구사항을 수용하는 프론트엔드 구조와 공통 컴포넌트 구성",
        period: "2024 하반기 - 현재",
      },
      {
        title: "제휴 카드결제 서비스 연동 화면",
        description: (
          <>
            약국이 월세를 카드로 결제하는 서비스의 신청·결제 화면
            <br />
            결제 대기·실패·팝업 차단 예외 처리
          </>
        ),
        period: "2026.10",
      },
      {
        title: "웨비나 라이브 스트리밍 페이지",
        description: "라이브 시청 페이지와 사전예약, 실시간 참여 현황 구현",
        period: "2026.02",
        slug: "webinar-live",
      },
      {
        title: "대형 제약사 신규 서비스 제안 페이지",
        description: (
          <>
            계약 해지를 앞둔 고객사에 제안할 신규 서비스 시연 페이지를 구현해 <b>계약 유지</b>로 연결
          </>
        ),
        period: "2026.01",
      },
    ],
  },
  {
    title: "자동화",
    figure: "88%",
    label: "자동 처리",
    projects: [
      {
        title: "B2B 상품 분류 자동화",
        description: "반복되던 분류 작업을 자동화해 신규 상품의 88%를 자동으로 처리",
        period: "2026.08 - 2026.10",
      },
      {
        title: "사내 회의 알림 봇",
        description: (
          <>
            회의 일정을 참여자에게 자동으로 알리고,
            <br />
            Slack에서 등록·수정·삭제까지 지원
          </>
        ),
        period: "2026.05, 2026.10",
        slug: "meeting-notifier-bot",
      },
      {
        title: "브랜치 동기화 자동화 CI",
        description: (
          <>
            브랜치 동기화와 충돌 해소를 돕는 CI 3종 구축,
            <br />
            잘못된 베이스의 머지는 required check로 차단
          </>
        ),
        period: "2026.06",
      },
      {
        title: "배포 알림·기록 자동화",
        description: (
          <>
            배포된 커밋을 티켓별로 정리해 Slack에 알리고,
            <br />
            Notion에 기록
          </>
        ),
        period: "2026.05",
        slug: "dx-automation",
      },
    ],
  },
];

const ONGOING = [
  { title: "프론트엔드 운영 이슈 대응, 안정성 및 유지보수성 개선", period: "2024 하반기 - 현재" },
  { title: "백엔드 API 개발 및 수정 병행", period: "2025 상반기 - 현재" },
  { title: "QA 인프라 유지보수 및 AI QA 봇 고도화", period: "2026 상반기 - 현재" },
];

/** id 는 상세 페이지의 "목록으로" 링크(/#work)가 쓴다 */
export default function Projects() {
  return (
    <section id="work" className={cx(styles.section, styles.onWhite)} aria-labelledby="work-title">
      <h2 id="work-title">실무 프로젝트</h2>
      <div className={styles.columns}>
        {COLUMNS.map((column) => (
          <div key={column.title} className={styles.column}>
            <h3>{column.title}</h3>
            <p className={styles.figure}>
              {column.figure}
              <small>{column.label}</small>
            </p>
            <ol className={styles.projects}>
              {column.projects.map((project) => (
                <li key={project.title}>
                  <h4>
                    {project.slug ? (
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    ) : (
                      project.title
                    )}
                  </h4>
                  <p>{project.description}</p>
                  <span className={styles.period}>{project.period}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <div className={styles.ongoing}>
        <h3>상시 업무</h3>
        <ul>
          {ONGOING.map((item) => (
            <li key={item.title}>
              <b>{item.title}</b>
              <span className={styles.period}>{item.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
