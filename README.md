# WhyBusyy Portfolio

Next.js, TypeScript, React 기반의 프로덕트 엔지니어(프론트엔드) 포트폴리오 웹사이트입니다.
단순한 이력 나열이 아닌, 프로젝트 케이스 스터디와 스토리텔링 중심의 포트폴리오를 지향합니다.

🌐 https://portfolio.whybusyy.com

## 기술 스택

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: CSS Modules, Tailwind CSS 3(다이어그램)
- **Icons**: Lucide React
- **Font**: Anton · Playball · Black Han Sans · East Sea Dokdo · IBM Plex Sans KR (Google Fonts)
- **Deployment**: Vercel

## 주요 기능

- **질문 → 답 → 근거로 이어지는 메인 페이지**: "Why so busyy?"로 묻고, 답 카드의 세 문장을 아래 섹션이 하나씩 받아 문제와 결과로 보여 줌
- **문고리 팻말 카드**: 불규칙하게 찢긴 외곽선과 구멍(clip-path), 종이 질감, 글씨 위 잉크 질감을 겹친 카드. 봉이 구멍을 지나 카드 앞뒤로 엇갈림
- **스크롤 연출**: 답 카드가 스크롤에 맞춰 뒤집히며 나타남 (CSS `animation-timeline`, 동작 줄이기 설정이면 멈춘 화면)
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- **프로젝트 케이스 스터디**: `/projects/[slug]` 동적 라우트를 통한 프로젝트 상세 페이지 (도전과제, 해결방안, 성과 지표 포함)
- **구조 다이어그램**: 프로젝트별 구조·흐름을 인라인 SVG 로 직접 작성 (외부 의존성 없음). 일부는 노드에 마우스를 올리거나 누르면 설명이 바뀌는 인터랙티브 방식이며, 좁은 화면에서는 세로 배치로 바뀌어 가로 스크롤이 생기지 않음
- **의사결정 기록**: 후보를 비교해 방향을 정한 프로젝트에 채택·기각 사유와 판단 기준을 함께 표기
- **스킬 숙련도 시각화**: 분야별로 나눈 주력 / 능숙 / 사용 경험 3단계 태그
- **접근성**: skip navigation, 섹션별 aria-labelledby, `prefers-reduced-motion` 대응, 그림마다 대체 텍스트
- **성능**: 조작이 필요한 곳만 클라이언트 컴포넌트, 폰트 동적 서브셋으로 전송량 감축, 이미지 `next/image` 최적화
- **SEO**: Open Graph, Twitter Card, JSON-LD, sitemap/robots, 정적 생성(SSG)

## 섹션 구성

```
Header ─────── 로고, 섹션 바로가기 (1023px 이하에서는 로고만)
Hero ───────── "Why so busyy?"와 사진 팻말
Answer ─────── 답 카드: 문제를 먼저 찾고 / 기어이 자동화하고 / 끝까지 고치느라 바쁩니다
Claims ─────── 답의 세 문장마다 대표 작업 2개 (문제 → 결과 카드, 상세 페이지 연결)
Projects ───── 실무 프로젝트: 프론트엔드 / 제품 개발 / 자동화, 상시 업무
SideProjects ─ 앱, 웹, 오픈소스
Skills ─────── 기술 (분야별, 숙련도 3단계)
About ──────── 경력, 개발 외 경험, 학력·자격증
Contact ────── 메일, GitHub
```

프로젝트 상세 페이지는 `첫 화면(메인의 카드) → 개요 → 선택 기준 → 구조(다이어그램) → 문제와 해결 → 결과` 순으로 구성됩니다.
`선택 기준` 은 후보 비교 기록이 남아 있는 프로젝트에만 렌더링됩니다 (`projects.ts` 의 `decisions` 필드).

## 프로젝트 구조

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css                # 전역 스타일 · 디자인 토큰
│   │   ├── layout.tsx                 # 루트 레이아웃 (폰트)
│   │   ├── not-found.tsx              # 없는 주소
│   │   ├── page.tsx                   # 메인 페이지 (JSON-LD 포함)
│   │   ├── sitemap.ts                 # 사이트맵 생성
│   │   ├── robots.ts                  # robots.txt 생성
│   │   ├── demo/
│   │   │   └── tiptap-editor-kit/     # npm 패키지 데모 페이지
│   │   └── projects/
│   │       └── [slug]/
│   │           └── page.tsx           # 프로젝트 상세 (SSG)
│   ├── components/
│   │   ├── site/                      # 모든 페이지 공용
│   │   │   ├── site.module.css        # 공통 · 메인 페이지 스타일
│   │   │   ├── sub.module.css         # 상세 · 데모 · 404 스타일
│   │   │   ├── paperEdges.module.css  # 찢긴 외곽선 (스크립트가 생성)
│   │   │   ├── Paper.tsx              # 팻말 카드
│   │   │   ├── pictures.tsx           # 카드 그림
│   │   │   └── Header.tsx             # 상단 메뉴
│   │   ├── home/                      # 메인 페이지 섹션
│   │   │   ├── Intro.tsx              # 첫 화면, 답 카드
│   │   │   ├── Claims.tsx             # 대표 작업 세 섹션
│   │   │   ├── Projects.tsx           # 실무 프로젝트
│   │   │   ├── SideProjects.tsx       # 사이드 프로젝트
│   │   │   ├── Skills.tsx             # 기술
│   │   │   └── Outro.tsx              # 소개, 연락
│   │   ├── project/
│   │   │   ├── ProjectDetail.tsx      # 프로젝트 상세
│   │   │   └── heroCards.tsx          # 상세 첫 화면 카드 (slug 별)
│   │   └── diagrams/
│   │       ├── primitives.tsx         # 다이어그램 공용 시각 언어
│   │       ├── DetailPanel.tsx        # 인터랙티브 다이어그램 설명 칸
│   │       ├── index.tsx              # slug → 다이어그램 매핑
│   │       └── *.tsx                  # 프로젝트별 다이어그램
│   ├── constants/
│   │   └── site.ts                    # SITE_URL (메타데이터 기준)
│   ├── data/
│   │   └── projects.ts                # 프로젝트 데이터 (케이스 스터디)
│   └── types/
│       └── project.ts                 # 프로젝트 타입 정의
├── public/                            # 이미지 · 로고 · OG 이미지
│   └── home/                          # 종이·잉크·봉 질감, 프로필 사진
├── scripts/paper-edges.mjs            # 찢긴 외곽선 생성
├── .agents/product-marketing.md       # 마케팅 스킬이 참고하는 포지셔닝 기준 문서
├── tailwind.config.ts
└── package.json
```

## 시작하기

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 프로덕션 빌드

```bash
npm run build
npm start
```

## 커스터마이징

### 데이터 수정

- **src/data/projects.ts**: 프로젝트 데이터 (개요, 도전과제, 성과 지표, 기술 스택)
- **src/constants/site.ts**: 배포 URL (OG 이미지 · JSON-LD · sitemap · robots 에 전파)
- **home/Intro.tsx**: 첫 화면 문구와 답 카드
- **home/Claims.tsx**: 대표 작업 6개 (문제, 그림, 결과, 상세 페이지)
- **home/Projects.tsx**: 실무 프로젝트 목록과 상세 페이지 연결
- **home/SideProjects.tsx**: 사이드 프로젝트. 화면 이미지를 바꿀 때는 파일 이름도 바꿔야 이미지 캐시에 옛 화면이 남지 않음
- **home/Skills.tsx**: 기술 분야와 숙련도 (core/proficient/familiar)
- **home/Outro.tsx**: 경력, 개발 외 경험, 학력·자격증, 연락처
- **scripts/paper-edges.mjs**: 찢긴 외곽선의 굴곡을 바꾼 뒤 `node scripts/paper-edges.mjs`

### 디자인 토큰

- **색**: 노랑 `#FFC81E`, 먹색 `#15120A`, 어두운 배경 `#1D1910`, 빨강 `#D42A12`(글씨에만) — `site.module.css` 의 `.page` 변수
- **섹션 구분**: 경계선 대신 배경색(노랑·흰색·어두운색)을 번갈아 사용

### 프로젝트 상세 페이지 추가

`src/data/projects.ts`에 새 프로젝트 데이터를 추가하고 `slug` 값을 지정하면 `/projects/[slug]` 경로로 자동 생성됩니다.
첫 화면에 걸리는 카드는 `src/components/project/heroCards.tsx` 에 같은 `slug` 로 추가합니다.

### 다이어그램 추가

`src/components/diagrams/` 에 컴포넌트를 만들고 `primitives.tsx` 의 `Figure`/`Node`/`Arrow` 로 구성한 뒤,
`diagrams/index.tsx` 의 매핑에 slug 를 등록하면 해당 상세 페이지의 `Structure` 섹션에 렌더링됩니다.

## 배포

### Vercel

1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 연결
3. 자동 배포 완료

배포 주소를 바꾸면 `src/constants/site.ts` 의 `SITE_URL` 도 함께 수정해야 합니다.
OG 이미지·JSON-LD·sitemap·robots 가 모두 이 값을 기준으로 생성됩니다.

## 디자인 특징

- **전체 페이지**: 큰 글자와 노랑·먹색·흰색 면으로 구성하고, 종이 질감은 팻말 카드와 기술 태그에만 사용
- **메인에서 상세로**: 메인에서 누른 카드의 그림과 결과가 상세 페이지 첫 화면에 그대로 걸려 있음
- **케이스 스터디**: Before/After 비교 카드, 성과 지표 그리드, 구조 다이어그램
- **반응형 레이아웃**: 모바일 우선 설계, 좁은 화면에서는 다이어그램을 세로 배치로 전환

## 라이선스

이 프로젝트는 개인 포트폴리오 용도로 제작되었습니다.

## 연락처

- **이메일**: ybg6152@naver.com
- **GitHub**: [github.com/WhyBusyy](https://github.com/WhyBusyy)
- **위치**: 대한민국 서울

---

Copyright. WhyBusyy all rights reserved.
