import Link from "next/link";
import styles from "./site.module.css";

const NAV = [
  { label: "일하는 방식", href: "/#answer" },
  { label: "대표 작업", href: "/#find" },
  { label: "실무 프로젝트", href: "/#work" },
  { label: "사이드 프로젝트", href: "/#side-projects" },
  { label: "기술", href: "/#skills" },
  { label: "소개", href: "/#about" },
  { label: "연락", href: "/#contact" },
];

/** 모든 페이지의 상단 메뉴. 하위 페이지에서도 메인의 섹션으로 간다 */
export default function Header() {
  return (
    <header className={styles.bar}>
      <Link className={styles.logo} href="/#top">
        WhyBusyy
      </Link>
      <nav className={styles.nav} aria-label="섹션">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
