import type { ComponentType } from "react";
import type { Edge, Tone } from "../site/Paper";
import {
  EditorSize,
  FewerRequests,
  FiveMinutes,
  GroupedCommits,
  MeetingReminder,
  NinetyPercent,
  PartOfSecond,
  PlayButton,
  SameTriangles,
  TestLayers,
  VerticalSlices,
} from "../site/pictures";

interface HeroCard {
  Picture: ComponentType;
  result: string;
  note: string;
  tone: Tone;
  edge: Edge;
  /** 첫 화면을 어두운 배경으로 */
  dark?: boolean;
}

/** 상세 페이지 첫 화면에 거는 카드. 대표 작업은 메인 페이지의 카드와 같은 그림·결과를 쓴다 */
export const heroCards: Record<string, HeroCard> = {
  "vendor-matching": {
    Picture: NinetyPercent,
    result: "90% 이상 자동 배정",
    note: "영업 담당자 자동매칭",
    tone: "white",
    edge: "edgeA",
    dark: true,
  },
  "cms-development": {
    Picture: FewerRequests,
    result: "3일 1회 → 2주 1회",
    note: "콘텐츠 관련 개발 요청",
    tone: "yellow",
    edge: "edgeB",
    dark: true,
  },
  "test-environment": {
    Picture: FiveMinutes,
    result: "약 5분 만에 생성",
    note: "버튼 하나로 만드는 티켓별 테스트 환경",
    tone: "white",
    edge: "edgeC",
  },
  "qa-automation-bot": {
    Picture: TestLayers,
    result: "PR마다 자동 실행",
    note: "Smoke, Unit, E2E 테스트",
    tone: "black",
    edge: "edgeB",
  },
  "design-system": {
    Picture: SameTriangles,
    result: "패키지 하나로 통합",
    note: "공용 컴포넌트 패키지, 여러 앱에 적용",
    tone: "white",
    edge: "edgeA",
  },
  "editor-migration": {
    Picture: EditorSize,
    result: "2.5GB → 3MB",
    note: "에디터 관련 패키지 용량",
    tone: "black",
    edge: "edgeB",
  },
  "performance-optimization": {
    Picture: PartOfSecond,
    result: "초기 렌더 0.6초",
    note: "데스크톱 실측",
    tone: "white",
    edge: "edgeC",
  },
  "vsa-migration": {
    Picture: VerticalSlices,
    result: "기능별로 재구성",
    note: "수백 개 파일 규모의 프론트엔드 구조",
    tone: "black",
    edge: "edgeA",
  },
  "webinar-live": {
    Picture: PlayButton,
    result: "라이브 시청 화면",
    note: "사전예약, 실시간 참여 현황",
    tone: "yellow",
    edge: "edgeC",
    dark: true,
  },
  "meeting-notifier-bot": {
    Picture: MeetingReminder,
    result: "회의 자동 알림",
    note: "Slack에서 등록·수정·삭제까지",
    tone: "white",
    edge: "edgeB",
  },
  "dx-automation": {
    Picture: GroupedCommits,
    result: "티켓별 자동 정리",
    note: "배포할 때마다 Slack 알림, Notion 기록",
    tone: "black",
    edge: "edgeA",
  },
};
