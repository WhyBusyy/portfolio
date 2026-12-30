import type { Metadata } from "next";
import { SITE_URL } from "@/constants/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "유병규 | 프로덕트 엔지니어(프론트엔드)",
    template: "%s | WhyBusyy",
  },
  description:
    "문제를 먼저 찾아 실제로 쓰이는 해결책을 만드는 프로덕트 엔지니어(프론트엔드)입니다. Next.js·TypeScript로 화면부터 서버, CI/CD까지 다룹니다.",
};

const FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=Black+Han+Sans&family=East+Sea+Dokdo&family=IBM+Plex+Sans+KR:wght@400;500;700&family=Playball&display=swap";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body className="antialiased">
        {children}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={'{"token": "7989cec9e3d740119cb82e427ded813a"}'}
        />
      </body>
    </html>
  );
}
