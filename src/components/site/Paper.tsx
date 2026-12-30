import type { CSSProperties, ReactNode } from "react";
import styles from "./site.module.css";
import edges from "./paperEdges.module.css";

export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

export type Tone = "white" | "yellow" | "black";
export type Edge = keyof typeof edges;

/** 찢긴 외곽선과 종이·잉크 질감을 가진 카드. 구멍 위치는 className 쪽 --hole-y, --hole-r 로 정한다 */
export function Paper({
  tone,
  edge,
  className,
  shadowClassName = styles.shadow,
  rotate,
  children,
}: {
  tone: Tone;
  edge: Edge;
  className: string;
  shadowClassName?: string;
  rotate?: number;
  children: ReactNode;
}) {
  const style: CSSProperties | undefined = rotate ? { transform: `rotate(${rotate}deg)` } : undefined;
  return (
    <div className={shadowClassName}>
      <div className={cx(styles.paper, styles[tone], edges[edge], className)} style={style}>
        {children}
      </div>
    </div>
  );
}
