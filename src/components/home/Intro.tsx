import Image from "next/image";
import { cx, Paper } from "../site/Paper";
import styles from "../site/site.module.css";

/** 첫 화면: 질문을 던지고, 문고리에 건 팻말로 누구인지 알린다 */
export function Hero() {
  return (
    <section className={styles.hero} aria-label="첫 화면">
      <h1 className={styles.title} aria-label="Why so busyy?">
        <span>
          Why <span className={styles.so}>so</span>
        </span>
        <span>Busyy?</span>
      </h1>
      <Paper tone="white" edge="edgeC" className={styles.tag} shadowClassName={styles.tagWrap}>
        <p className={cx(styles.tagTitle, styles.inked)}>일 벌이는 중</p>
        <Image
          className={styles.photo}
          src="/home/profile-photo.webp"
          alt="휴대폰을 들고 화면을 보는 유병규"
          width={960}
          height={1020}
          sizes="(max-width: 760px) 50vw, 320px"
          preload
        />
        <p className={cx(styles.tagName, styles.inked)}>유병규</p>
        <p className={cx(styles.tagRole, styles.inked)}>프로덕트 엔지니어(프론트엔드)</p>
      </Paper>
      <div className={styles.heroFoot}>
        <p className={styles.lead}>바쁜 데는 이유가 있습니다</p>
        <a className={styles.button} href="#answer">
          이유 보기
        </a>
      </div>
    </section>
  );
}

/** 질문의 답. 아래 대표 작업 세 섹션이 한 줄씩 근거를 댄다 */
export function Answer() {
  return (
    <section className={styles.answer} id="answer" aria-labelledby="answer-title">
      <Paper
        tone="white"
        edge="edgeWide"
        className={styles.answerCard}
        shadowClassName={styles.answerShadow}
      >
        <h2 id="answer-title">
          <i className={styles.aside}>시킨 일도 아닌데</i>
          문제를 먼저 찾고,
          <i className={styles.aside}>손으로 해도 되는데</i>
          기어이 자동화하고,
          <i className={styles.aside}>이 정도면 충분한데</i>
          끝까지 고치느라 <em>바쁩니다.</em>
        </h2>
      </Paper>
    </section>
  );
}
