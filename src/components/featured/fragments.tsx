/**
 * 대표 작업 섹션의 "다시 그린 UI 조각".
 * 사내 화면을 실을 수 없어서, 구조를 설명하는 예시 UI를 더미 데이터로 직접 그린다.
 * 수치는 프로젝트 상세(projects.ts)에 공개된 값만 쓴다.
 */
import { Check, Bot, ShieldCheck } from "lucide-react";

/**
 * 조각 틀. 창 모양(점 + 제목 줄)과 큰 그림자는 쓰지 않는다 — 전형적인 AI 목업처럼 보인다.
 * 옅은 면 하나 위에 작은 캡션만 두고, 내용이 화면 역할을 하게 한다.
 */
function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="w-full">
      <figcaption className="mb-3 text-xs text-slate-600 dark:text-slate-400">{title}</figcaption>
      <div className="rounded-xl bg-slate-50 dark:bg-white/[0.035] p-5 sm:p-6">{children}</div>
    </figure>
  );
}

/** active 일 때만 순서대로 나타나는 줄 (동작 줄이기 설정이면 바로 보임) */
function Reveal({
  show,
  index,
  children,
}: {
  show: boolean;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="motion-safe:transition-all motion-safe:duration-500"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(6px)",
        transitionDelay: show ? `${index * 90}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}

function PassRow({ label, note }: { label: string; note?: string }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
        <Check className="h-4 w-4 text-slate-600 dark:text-slate-400" aria-hidden="true" />
        {label}
      </span>
      {note && <span className="text-xs text-slate-600 dark:text-slate-400">{note}</span>}
    </div>
  );
}

/* ─── 1. QA 봇: PR 코멘트 ─── */
export function QaFragment({ active }: { active: boolean }) {
  return (
    <Window title="Pull Request · QA Bot 코멘트">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 dark:bg-white">
          <Bot className="h-4 w-4 text-white dark:text-slate-900" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">QA Bot</p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">PR이 열릴 때마다 자동 실행</p>
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-600 dark:text-slate-400">
        고정 테스트 · PR Check에 반영
      </p>
      <div className="divide-y divide-slate-100 dark:divide-white/[0.06]">
        <Reveal show={active} index={0}><PassRow label="Smoke" /></Reveal>
        <Reveal show={active} index={1}><PassRow label="Unit" /></Reveal>
        <Reveal show={active} index={2}><PassRow label="E2E" /></Reveal>
      </div>

      <Reveal show={active} index={3}>
        <div className="mt-4 border-l-2 border-slate-900 dark:border-white pl-4 py-1">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-900 dark:text-white">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            AI 생성 스펙 · 참고용 (PR Check 미반영)
          </p>
          <div className="mt-1">
            <PassRow label="Syntax Check" note="실패 시 1회 재시도" />
            <PassRow label="Read-only로 실행" note="데이터 변조 불가" />
          </div>
        </div>
      </Reveal>
    </Window>
  );
}

/* ─── 3. 에디터: 의존성 크기 ─── */
function Bar({
  label,
  value,
  percent,
  accent = false,
  show,
  index,
}: {
  label: string;
  value: string;
  percent: number;
  accent?: boolean;
  show: boolean;
  index: number;
}) {
  return (
    <div className="py-2">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-slate-600 dark:text-slate-300">{label}</span>
        <span
          className={`font-semibold tabular-nums ${
            accent ? "text-blue-700 dark:text-blue-300" : "text-slate-900 dark:text-white"
          }`}
        >
          {value}
        </span>
      </div>
      {/* 배경 트랙 없이 막대만: 길이 차이 자체가 정보다 */}
      <div className="mt-1.5 h-2">
        <div
          className={`h-full rounded-sm origin-left motion-safe:transition-transform motion-safe:duration-700 ${
            accent ? "bg-blue-600 dark:bg-blue-400" : "bg-slate-300 dark:bg-white/20"
          }`}
          style={{
            width: `${Math.max(percent, 0.8)}%`,
            transform: show ? "scaleX(1)" : "scaleX(0)",
            transitionDelay: show ? `${index * 150}ms` : "0ms",
          }}
        />
      </div>
    </div>
  );
}

export function EditorFragment({ active }: { active: boolean }) {
  return (
    <Window title="에디터 의존성 · 배포 시간">
      <p className="text-xs text-slate-600 dark:text-slate-400">
        에디터 패키지 (node_modules 기준)
      </p>
      <Bar label="CKEditor" value="2.5GB" percent={100} show={active} index={0} />
      <Bar label="Tiptap + Custom Toolbar" value="3MB" percent={0.12} accent show={active} index={1} />

      <p className="mt-5 text-xs text-slate-600 dark:text-slate-400">
        운영 배포 시간
      </p>
      <Bar label="교체 전" value="12분" percent={100} show={active} index={2} />
      <Bar label="교체 후" value="6분" percent={50} accent show={active} index={3} />
    </Window>
  );
}

/* ─── 4. CMS: 운영팀 편집 화면 ─── */
export function CmsFragment({ active }: { active: boolean }) {
  const menus = ["메인 배너", "공지", "이벤트", "안내 문구"];
  return (
    <Window title="자체 CMS · 운영팀 편집 화면">
      <div className="grid grid-cols-[96px_1fr] gap-4">
        <ul className="space-y-1 text-[13px]">
          {menus.map((m, i) => (
            <li
              key={m}
              className={`rounded-md px-2.5 py-1.5 ${
                i === 0
                  ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {m}
            </li>
          ))}
        </ul>
        <div className="space-y-3">
          <Reveal show={active} index={0}>
            <div className="h-8 rounded-md border border-slate-200 dark:border-white/[0.08] px-2.5 text-[13px] leading-8 text-slate-700 dark:text-slate-200">
              시즌 프로모션 안내
            </div>
          </Reveal>
          <Reveal show={active} index={1}>
            <div className="space-y-1.5 rounded-md border border-slate-200 dark:border-white/[0.08] p-2.5">
              <div className="h-2 w-11/12 rounded bg-slate-200 dark:bg-white/[0.1]" />
              <div className="h-2 w-9/12 rounded bg-slate-200 dark:bg-white/[0.1]" />
              <div className="h-2 w-10/12 rounded bg-slate-200 dark:bg-white/[0.1]" />
            </div>
          </Reveal>
          <Reveal show={active} index={2}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-600 dark:text-slate-400">개발자 배포 없이 반영</span>
              <span className="rounded-md bg-blue-600 px-3 py-1 text-[12px] font-semibold text-white">게시</span>
            </div>
          </Reveal>
        </div>
      </div>
      <Reveal show={active} index={3}>
        <div className="mt-5 flex items-baseline justify-between border-t border-slate-100 dark:border-white/[0.06] pt-4">
          <span className="text-sm text-slate-600 dark:text-slate-300">콘텐츠 관련 개발 요청</span>
          <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
            3일 1회 <span className="text-slate-400">→</span>{" "}
            <span className="text-blue-700 dark:text-blue-300">2주 1회</span>
          </span>
        </div>
      </Reveal>
    </Window>
  );
}

/* ─── 5. 영업 담당자 자동매칭: 거래 신청이 들어오면 담당자가 바로 배정된다 ─── */
export function MatchingFragment({ active }: { active: boolean }) {
  const rows = [
    { name: "약국 A", region: "서울 마포구", owner: "담당자 배정 완료", auto: true },
    { name: "약국 B", region: "경기 성남시", owner: "담당자 배정 완료", auto: true },
    { name: "약국 C", region: "부산 해운대구", owner: "담당자 배정 완료", auto: true },
    { name: "약국 D", region: "주소 확인 필요", owner: "수동 확인", auto: false },
  ];
  return (
    <Window title="거래 신청 · 영업 담당자 배정">
      <ul className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
        {rows.map((r, i) => (
          <Reveal key={r.name} show={active} index={i}>
            <li className="flex items-center justify-between py-2.5 text-sm">
              <span className="text-slate-700 dark:text-slate-200">
                {r.name}
                <span className="ml-2 text-xs text-slate-600 dark:text-slate-400">{r.region}</span>
              </span>
              <span
                className={`text-xs font-semibold ${
                  r.auto ? "text-blue-700 dark:text-blue-300" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {r.owner}
              </span>
            </li>
          </Reveal>
        ))}
      </ul>
      <Reveal show={active} index={4}>
        <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-4 dark:border-white/[0.06]">
          <span className="text-sm text-slate-600 dark:text-slate-300">주소로 자동 배정되는 비율</span>
          <span className="text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-300">90% 이상</span>
        </div>
      </Reveal>
    </Window>
  );
}

/* ─── 6. 테스트 환경: 티켓마다 전용 환경이 따로 뜬다 ─── */
export function TestEnvFragment({ active }: { active: boolean }) {
  const rows = [
    { ticket: "티켓 A", work: "검색 필터 추가", state: "테스트 가능", on: true },
    { ticket: "티켓 B", work: "알림 화면 개선", state: "테스트 가능", on: true },
    { ticket: "티켓 C", work: "목록 정렬 변경", state: "생성 중", on: true },
    { ticket: "티켓 D", work: "문구 수정", state: "종료됨", on: false },
  ];
  return (
    <Window title="티켓별 테스트 환경">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-600 dark:text-slate-400">버튼 하나로 약 5분 만에 생성</span>
        <span className="rounded-md bg-blue-600 px-3 py-1 text-[12px] font-semibold text-white">환경 생성</span>
      </div>
      <ul className="mt-3 divide-y divide-slate-200/80 dark:divide-white/[0.06]">
        {rows.map((r, i) => (
          <Reveal key={r.ticket} show={active} index={i}>
            <li className="flex items-center justify-between py-2.5 text-sm">
              <span className="text-slate-700 dark:text-slate-200">
                {r.ticket}
                <span className="ml-2 text-xs text-slate-600 dark:text-slate-400">{r.work}</span>
              </span>
              <span
                className={`text-xs font-semibold ${
                  r.on ? "text-blue-700 dark:text-blue-300" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {r.state}
              </span>
            </li>
          </Reveal>
        ))}
      </ul>
      <Reveal show={active} index={4}>
        <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-4 dark:border-white/[0.06]">
          <span className="text-sm text-slate-600 dark:text-slate-300">테스트 환경 비용</span>
          <span className="text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-300">기존의 약 3분의 1</span>
        </div>
      </Reveal>
    </Window>
  );
}

/* ─── 7. 디자인 시스템: 토큰이 공용 컴포넌트로 이어진다 ─── */
export function DesignSystemFragment({ active }: { active: boolean }) {
  const tokens = [
    { name: "primary", color: "bg-blue-600" },
    { name: "surface", color: "bg-blue-100 dark:bg-blue-300/30" },
    { name: "text", color: "bg-slate-900 dark:bg-white" },
    { name: "border", color: "bg-slate-300 dark:bg-white/30" },
  ];
  return (
    <Window title="디자인 토큰 · 공용 컴포넌트">
      <p className="text-xs text-slate-600 dark:text-slate-400">역할별 Semantic Token</p>
      <Reveal show={active} index={0}>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {tokens.map((t) => (
            <div key={t.name}>
              <div className={`h-9 rounded-md ${t.color}`} />
              <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">{t.name}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <p className="mt-5 text-xs text-slate-600 dark:text-slate-400">같은 토큰을 쓰는 공용 컴포넌트</p>
      <Reveal show={active} index={1}>
        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-[12px] font-semibold">
          <span className="rounded-md bg-blue-600 px-3 py-1.5 text-white">버튼</span>
          <span className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 dark:border-white/20 dark:text-slate-200">
            버튼
          </span>
          <span className="rounded-full bg-blue-100 px-2.5 py-1 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
            뱃지
          </span>
          <span className="flex items-center gap-1.5 font-normal text-slate-700 dark:text-slate-200">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-blue-600">
              <Check className="h-3 w-3 text-white" aria-hidden="true" />
            </span>
            체크박스
          </span>
          <span className="border-b-2 border-blue-600 px-1 py-1 text-blue-700 dark:text-blue-300">탭</span>
        </div>
      </Reveal>
      <Reveal show={active} index={2}>
        <div className="mt-5 flex items-baseline justify-between border-t border-slate-100 pt-4 dark:border-white/[0.06]">
          <span className="text-sm text-slate-600 dark:text-slate-300">적용 범위</span>
          <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">전체 페이지</span>
        </div>
      </Reveal>
    </Window>
  );
}
