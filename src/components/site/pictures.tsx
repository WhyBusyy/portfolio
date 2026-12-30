/** 대표 작업 카드의 그림. 설명 글 없이도 문제나 결과가 보이도록 숫자를 모양으로 옮겼다 */
const INK = "#15120A";
const RED = "#D42A12";
const YELLOW = "#FFC81E";
const WHITE = "#FFFFFF";

export function NinetyPercent() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="원의 90%가 채워진 그림">
      <circle cx="150" cy="150" r="138" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M150 150V12A138 138 0 1 1 68.9 38.4Z" fill={INK} />
    </svg>
  );
}

/** 2주 달력. 요청이 있던 날만 칠한다 */
function TwoWeeks({ y, days, fill }: { y: number; days: number[]; fill: string }) {
  return Array.from({ length: 14 }, (_, day) => (
    <rect
      key={day}
      x={6 + (day % 7) * 42}
      y={y + Math.floor(day / 7) * 42}
      width="34"
      height="34"
      fill={days.includes(day) ? fill : WHITE}
    />
  ));
}

export function FewerRequests() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="2주 중 요청이 5일 있던 달력과 하루만 있는 달력">
      <g fontSize="17" fontWeight="700" fill={INK}>
        <text x="6" y="40">
          전
        </text>
        <text x="6" y="180">
          후
        </text>
      </g>
      <TwoWeeks y={52} days={[0, 3, 6, 9, 12]} fill={INK} />
      <TwoWeeks y={192} days={[0]} fill={RED} />
    </svg>
  );
}

export function FiveMinutes() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="60분 시계에서 5분만큼 칠한 그림">
      <circle cx="150" cy="150" r="138" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M150 150V12A138 138 0 0 1 219 30.5Z" fill={INK} />
    </svg>
  );
}

export function TestLayers() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Smoke, Unit, E2E 세 겹으로 겹친 원">
      <circle cx="150" cy="150" r="138" fill={YELLOW} />
      <circle cx="150" cy="150" r="92" fill={WHITE} />
      <circle cx="150" cy="150" r="46" fill={RED} />
      <g fontSize="16" fontWeight="700" textAnchor="middle">
        <text x="150" y="42" fill={INK}>
          E2E
        </text>
        <text x="150" y="89" fill={INK}>
          Unit
        </text>
        <text x="150" y="156" fill={WHITE} fontSize="14">
          Smoke
        </text>
      </g>
    </svg>
  );
}

export function SameTriangles() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="같은 모양 삼각형 아홉 개">
      <g fill={INK}>
        {Array.from({ length: 9 }, (_, i) => {
          const x = 12 + (i % 3) * 98;
          const y = 92 + Math.floor(i / 3) * 98;
          return <path key={i} d={`M${x} ${y}l40 -76l40 76Z`} />;
        })}
      </g>
    </svg>
  );
}

export function EditorSize() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="실제 용량 비율로 그린 큰 네모와 작은 점">
      <rect x="0" y="10" width="280" height="280" fill={WHITE} />
      <rect x="288" y="280" width="9.7" height="9.7" fill={RED} />
    </svg>
  );
}

/** 1초를 한 바퀴로 본 원에서 0.6초만큼 */
export function PartOfSecond() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="1초를 한 바퀴로 그린 원에서 0.6초만큼 칠한 그림">
      <circle cx="150" cy="150" r="138" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M150 150V12A138 138 0 1 1 68.9 261.6Z" fill={INK} />
    </svg>
  );
}

/** 층마다 흩어져 있던 조각을 기능별 세로 묶음으로 */
export function VerticalSlices() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="세로로 색을 맞춰 묶은 네모 아홉 개">
      {[YELLOW, WHITE, RED].map((fill, column) =>
        [0, 1, 2].map((row) => (
          <rect key={`${column}${row}`} x={8 + column * 102} y={14 + row * 84} width="80" height="80" fill={fill} />
        )),
      )}
    </svg>
  );
}

export function PlayButton() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="재생 버튼과 방송 중을 뜻하는 빨간 점">
      <rect x="6" y="46" width="288" height="196" fill={WHITE} />
      <path d="M118 92L200 144L118 196Z" fill={INK} />
      <circle cx="266" cy="74" r="13" fill={RED} />
    </svg>
  );
}

export function MeetingReminder() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="회의가 있는 날에 빨간 알림이 붙은 달력">
      <rect x="10" y="40" width="280" height="234" fill="none" stroke={INK} strokeWidth="6" />
      <path d="M10 40H290V92H10Z" fill={INK} />
      <g fill={INK}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={36 + (i % 4) * 62} y={114 + Math.floor(i / 4) * 52} width="40" height="34" opacity={i === 6 ? 1 : 0.16} />
        ))}
      </g>
      <circle cx="202" cy="164" r="17" fill={RED} />
    </svg>
  );
}

/** 커밋 줄들을 티켓 세 묶음으로 */
export function GroupedCommits() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="커밋 줄을 티켓 세 개로 묶은 그림">
      {[YELLOW, WHITE, RED].map((fill, group) => (
        <g key={fill} fill={fill}>
          <rect x="6" y={14 + group * 96} width="18" height="78" />
          <rect x="42" y={14 + group * 96} width="250" height="20" />
          <rect x="42" y={43 + group * 96} width="190" height="20" />
          <rect x="42" y={72 + group * 96} width="222" height="20" />
        </g>
      ))}
    </svg>
  );
}
