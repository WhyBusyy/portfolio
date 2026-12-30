import { cx, Paper } from "../site/Paper";
import styles from "../site/site.module.css";

const EMAIL = "ybg6152@naver.com";
const GITHUB = "https://github.com/WhyBusyy";

export function About() {
  return (
    <section
      id="about"
      className={cx(styles.section, styles.onWhite, styles.split)}
      aria-labelledby="about-title"
    >
      <h2 id="about-title">소개</h2>
      <dl className={styles.facts}>
        <div>
          <dt>경력</dt>
          <dd>
            <b>주식회사 루멘테라</b> 2024.05 - 현재
            <br />
            약국과 제약사의 B2B 직거래 플랫폼 &apos;플랫팜&apos; 프론트엔드 개발 및 운영
          </dd>
        </div>
        <div>
          <dt>개발 외 경험</dt>
          <dd>
            개인 쇼핑몰 운영(월매출 1,000만원 이상), SNS 계정 운영(팔로워 10,000명 이상), 제약·금융
            회사 근무
          </dd>
        </div>
        <div>
          <dt>학력·자격증</dt>
          <dd>한국해양대학교 동아시아학, 정보처리기사, SQLD</dd>
        </div>
      </dl>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className={cx(styles.section, styles.contact)}
      aria-labelledby="contact-title"
    >
      <div className={styles.contactText}>
        <h2 id="contact-title" className={styles.closing}>
          <i className={styles.aside}>사실</i>
          시킨 건 더 잘합니다.
        </h2>
        <p className={styles.closingSub}>함께 풀 문제가 있다면 편하게 연락 주세요.</p>
        <div className={styles.actions}>
          <a className={styles.button} href={`mailto:${EMAIL}`}>
            메일 보내기
          </a>
          <a
            className={cx(styles.button, styles.outline)}
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <Paper
        tone="white"
        edge="edgeC"
        className={styles.contactCard}
        shadowClassName={cx(styles.shadow, styles.contactShadow)}
      >
        <p className={styles.contactName}>유병규</p>
        <p className={cx(styles.contactRole, styles.inked)}>
          프로덕트 엔지니어
          <br />
          (프론트엔드)
        </p>
        <dl>
          {[
            ["메일", EMAIL],
            ["GitHub", "github.com/WhyBusyy"],
            ["위치", "대한민국 서울"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className={styles.inked}>{label}</dt>
              <dd className={styles.inked}>{value}</dd>
            </div>
          ))}
        </dl>
      </Paper>
    </section>
  );
}
