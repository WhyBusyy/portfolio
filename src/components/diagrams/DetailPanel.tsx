"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export interface DetailItem {
  label: string;
  detail: string;
  /** 제목 옆 작은 배지 (예: 검증 게이트) */
  badge?: string;
}

/**
 * 인터랙티브 다이어그램 아래에 붙는 설명 칸.
 * 모든 설명을 같은 격자 칸에 겹쳐 두고 현재 것만 보이게 해서, 항목을 바꿔도 높이가 변하지 않는다.
 */
export default function DetailPanel({
  items,
  active,
  onChange,
  hint,
  countLabel,
}: {
  items: DetailItem[];
  active: number | null;
  onChange: (i: number | null) => void;
  /** 아무것도 고르지 않았을 때 안내 문구 */
  hint: string;
  /** 고르기 전 오른쪽에 보이는 개수 표기 (예: "8단계") */
  countLabel: string;
}) {
  const last = items.length - 1;
  const current = active === null ? null : items[active];
  const navBtn =
    "grid h-11 w-11 place-items-center rounded bg-[#15120a] text-white disabled:opacity-30";

  return (
    <div className="mt-6 border-t-2 border-[#15120a] pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, (active ?? 0) - 1))}
          disabled={active === null || active === 0}
          aria-label="이전 항목"
          className={navBtn}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onChange(active === null ? 0 : Math.min(last, active + 1))}
          disabled={active === last}
          aria-label="다음 항목"
          className={navBtn}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {active !== null && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="min-h-11 px-2 text-[15px] font-bold underline underline-offset-4"
          >
            전체 보기
          </button>
        )}
        <span className="ml-auto text-[15px] tabular-nums text-[#5d5642]">
          {active === null ? countLabel : `${active + 1} / ${items.length}`}
        </span>
      </div>

      <div aria-hidden="true" className="mt-3 grid text-[17px] leading-relaxed">
        <p className={`[grid-area:1/1] ${active === null ? "" : "invisible"}`}>{hint}</p>
        {items.map((it, i) => (
          <p key={it.label} className={`[grid-area:1/1] ${active === i ? "" : "invisible"}`}>
            <span className="font-bold">{it.label}</span>
            {it.badge && (
              <span className="ml-2 rounded bg-[#ffc81e] px-2 py-0.5 text-[13px] font-bold">
                {it.badge}
              </span>
            )}
            <span className="mt-1 block">{it.detail}</span>
          </p>
        ))}
      </div>
      {/* 화면 낭독기에는 현재 항목만 알린다 */}
      <p aria-live="polite" className="sr-only">
        {current ? `${current.label}. ${current.detail}` : ""}
      </p>
    </div>
  );
}
