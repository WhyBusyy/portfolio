import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/site/Header";
import { cx } from "@/components/site/Paper";
import site from "@/components/site/site.module.css";
import styles from "@/components/site/sub.module.css";
import TiptapEditorDemo from "./TiptapEditorDemo";

export const metadata: Metadata = {
  title: "tiptap-editor-kit Demo",
  description:
    "Ready-to-use Tiptap WYSIWYG editor with full toolbar, image upload, and table support.",
  alternates: { canonical: "/demo/tiptap-editor-kit" },
};

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <div className={site.page}>
      <Header />
      <div className={styles.demoHero}>
        {from === "portfolio" && (
          <Link href="/#side-projects" className={styles.back}>
            사이드 프로젝트
          </Link>
        )}
        <h1>tiptap-editor-kit</h1>
        <p className={styles.lead}>React와 Vanilla JS에서 쓰는 WYSIWYG 에디터 npm 패키지입니다.</p>
        <div className={styles.links}>
          <a
            className={site.button}
            href="https://www.npmjs.com/package/tiptap-editor-kit"
            target="_blank"
            rel="noopener noreferrer"
          >
            npm
          </a>
          <a
            className={cx(site.button, site.outline)}
            href="https://github.com/WhyBusyy/tiptap-editor-kit"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <main>
        <TiptapEditorDemo />
      </main>
    </div>
  );
}
