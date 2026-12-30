import { Metadata } from "next";
import { Answer, Hero } from "@/components/home/Intro";
import Claims from "@/components/home/Claims";
import Projects from "@/components/home/Projects";
import SideProjects from "@/components/home/SideProjects";
import Skills from "@/components/home/Skills";
import { About, Contact } from "@/components/home/Outro";
import Header from "@/components/site/Header";
import styles from "@/components/site/site.module.css";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "유병규 | 프로덕트 엔지니어(프론트엔드) 포트폴리오",
  description:
    "문제를 먼저 찾아 실제로 쓰이는 해결책을 만드는 프로덕트 엔지니어(프론트엔드)입니다. Next.js·TypeScript로 화면부터 서버, CI/CD까지 다룹니다.",
  keywords: [
    "프론트엔드",
    "개발자",
    "React",
    "Next.js",
    "TypeScript",
    "포트폴리오",
  ],
  authors: [{ name: "WhyBusyy" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "유병규 | 프로덕트 엔지니어(프론트엔드) 포트폴리오",
    description:
      "문제를 먼저 찾아 실제로 쓰이는 해결책을 만드는 프로덕트 엔지니어(프론트엔드)입니다. Next.js·TypeScript로 화면부터 서버, CI/CD까지 다룹니다.",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WhyBusyy 포트폴리오",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "유병규 | 프로덕트 엔지니어(프론트엔드) 포트폴리오",
    description:
      "문제를 먼저 찾아 실제로 쓰이는 해결책을 만드는 프로덕트 엔지니어(프론트엔드)입니다. Next.js·TypeScript로 화면부터 서버, CI/CD까지 다룹니다.",
    images: ["/og-image.png"],
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "유병규",
    alternateName: "WhyBusyy",
    jobTitle: "프로덕트 엔지니어 (프론트엔드)",
    description:
      "문제를 먼저 찾아 실제로 쓰이는 해결책을 만드는 프로덕트 엔지니어(프론트엔드). Next.js·TypeScript로 화면부터 서버, CI/CD까지 다룬다.",
    url: SITE_URL,
    email: "ybg6152@naver.com",
    sameAs: ["https://github.com/WhyBusyy"],
    worksFor: {
      "@type": "Organization",
      name: "주식회사 루멘테라",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "한국해양대학교",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "서울",
      addressCountry: "KR",
    },
    knowsAbout: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Node.js",
      "NestJS",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "Frontend Performance Optimization",
      "CI/CD",
      "GitHub Actions",
      "Playwright",
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <a href="#main-content" className="skip-link">
        본문으로 바로가기
      </a>
      <div id="top" className={styles.page}>
        <Header />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <Answer />
          <Claims />
          <Projects />
          <SideProjects />
          <Skills />
          <About />
          <Contact />
        </main>
      </div>
    </>
  );
}
