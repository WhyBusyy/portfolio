import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cx, Paper } from "../site/Paper";
import styles from "../site/site.module.css";

/** 화면 이미지를 바꿀 때는 파일 이름도 바꿔야 이미지 캐시에 옛 화면이 남지 않는다 */
const SHOTS = [
  {
    title: "커플듀티",
    description: "교대근무 커플을 위한 공유 달력 앱",
    image: "/couple-duty-107.webp",
    href: "https://apps.apple.com/kr/app/id6831926286",
    link: "App Store",
  },
  {
    title: "개발자의 타자 연습",
    description: "알고리즘 코드와 개발 용어를 따라 치는 연습 사이트",
    image: "/type-code.webp",
    href: "https://type.whybusyy.com",
    link: "type.whybusyy.com",
  },
  {
    title: "픽셀 포트폴리오",
    description: "서울 골목을 걸으며 보는 게임형 포트폴리오",
    image: "/pixel-portfolio.webp",
    href: "https://pixel.whybusyy.com",
    link: "pixel.whybusyy.com",
  },
  {
    title: "http-journey",
    description: "HTTP 요청 하나가 거치는 9단계를 보여 주는 인터랙티브 페이지",
    image: "/http-journey.webp",
    href: "https://http-journey.whybusyy.com",
    link: "http-journey.whybusyy.com",
  },
];

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function SideProjects() {
  return (
    <section
      id="side-projects"
      className={cx(styles.section, styles.onDark)}
      aria-labelledby="side-title"
    >
      <div className={styles.split}>
        <Paper
          tone="yellow"
          edge="edgeB"
          className={styles.sideCard}
          shadowClassName={cx(styles.shadow, styles.sideShadow)}
        >
          <h2 id="side-title">
            퇴근했는데
            <br />또 일합니다
          </h2>
          <svg className={styles.moon} viewBox="0 0 240 240" role="img" aria-label="밤하늘의 초승달">
            <path
              d="M111.5 24A100 100 0 1 0 201.7 168.3A86 86 0 1 1 111.5 24Z"
              fill="#15120A"
            />
            <circle cx="196" cy="62" r="12" fill="#D42A12" />
          </svg>
          <strong>사이드 프로젝트</strong>
          <span className={cx(styles.sideKinds, styles.inked)}>앱, 웹, 오픈소스</span>
        </Paper>
        <div>
          <ul className={styles.shots}>
            {SHOTS.map((shot) => (
              <li key={shot.title}>
                <Image
                  src={shot.image}
                  alt={`${shot.title} 화면`}
                  width={960}
                  height={600}
                  sizes="(max-width: 760px) 100vw, 430px"
                />
                <h3>{shot.title}</h3>
                <p>{shot.description}</p>
                <Out href={shot.href}>{shot.link}</Out>
              </li>
            ))}
          </ul>
          <dl className={styles.facts}>
            <div>
              <dt>앱</dt>
              <dd>
                <Out href="https://apps.apple.com/kr/app/id6762101450">루틴 체크</Out>(습관 기록, App
                Store 출시), Re:Gym(중고 헬스 기구 거래, TestFlight 테스트 중)
              </dd>
            </div>
            <div>
              <dt>라이브러리·게임</dt>
              <dd>
                <Link href="/demo/tiptap-editor-kit?from=portfolio">tiptap-editor-kit</Link>(에디터 npm
                패키지), <Out href="https://github.com/WhyBusyy/tui-games">TUI Games</Out>(터미널 게임
                4종)
              </dd>
            </div>
            <div>
              <dt>오픈소스 기여</dt>
              <dd>
                <Out href="https://github.com/facebook/lexical/pull/8214">facebook/lexical #8214</Out>,{" "}
                <Out href="https://github.com/Tencent/BrowserSkill/pull/360">
                  Tencent/BrowserSkill #360
                </Out>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
