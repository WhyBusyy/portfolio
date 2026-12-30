import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/site/Header";
import { cx, Paper } from "@/components/site/Paper";
import site from "@/components/site/site.module.css";
import styles from "@/components/site/sub.module.css";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다" };

export default function NotFound() {
  return (
    <div className={site.page}>
      <Header />
      <main className={cx(styles.hero, styles.missing)}>
        <div>
          <h1>404</h1>
          <p className={styles.lead}>주소가 바뀌었거나 없는 페이지입니다.</p>
          <div className={styles.links}>
            <Link className={site.button} href="/">
              메인으로 가기
            </Link>
          </div>
        </div>
        <Paper
          tone="white"
          edge="edgeC"
          className={cx(styles.heroCard, styles.missingCard)}
          shadowClassName={cx(site.shadow, styles.heroShadow)}
        >
          <p>자리 비움</p>
        </Paper>
      </main>
    </div>
  );
}
