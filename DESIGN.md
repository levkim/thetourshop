# Design System — thetourshop

## Product Context
- **What this is:** 여행 고수(아마추어 호스트)가 기획한 어드벤처 여행을, 여행사가 법적 판매 주체로서 책임지고 파는 커머스 사이트.
- **Who it's for:** ① 낯선 사람들과 몽골·히말라야 같은 곳을 가려는 2040 참가자 ② 자기 기획을 상품화하려는 여행 고수 호스트.
- **Space/industry:** 국내 여행/액티비티 커머스. 경쟁: 프립, 마이리얼트립, 클룩. 인접: 트립소다(무료 동행 커뮤니티).
- **Project type:** 커머스 웹앱 (상품 상세 중심, 읽는 페이지)
- **기억되어야 할 한 가지:** **"이 호스트라면 믿고 간다."** 모든 디자인 결정은 이 문장에 복무한다.

## Aesthetic Direction
- **Direction:** Documentary Editorial (다큐멘터리 에디토리얼)
- **Decoration level:** intentional — 장식 없음. 사진과 타이포가 전부. 종이 질감 정도만 허용.
- **Mood:** 여행 브로슈어가 아니라 한 사람의 기록처럼. 조용하고 문학적이며, 광고처럼 보이지 않는다.
- **Reference (반면교사):** 프립(보라 + 쿠폰 배너 + 아이콘 그리드), 마이리얼트립(광고 모달 + 할인율 빨강), 클룩. 셋 다 사람이 안 보이고 서로 구분이 안 된다. 우리는 반대로 간다.

## Typography
- **Display/Hero:** **MaruBuri (마루 부리)** — 한글 세리프. 여행 카테고리 전체가 산세리프 볼드인 곳에서 유일하게 명조를 써서 "기록"의 톤을 만든다. 라틴 병기는 Instrument Serif.
- **Body:** **Wanted Sans** — 원티드랩 오픈소스. Pretendard(마이리얼트립)·SUIT(프립)를 의도적으로 피한 선택. 가독성은 동급이면서 경쟁사와 겹치지 않는다.
- **UI/Labels:** Wanted Sans (본문과 동일)
- **Data/Tables:** **Geist Mono** — 날짜·인원·기간·가격에 사용. `font-variant-numeric: tabular-nums` 필수(숫자 자릿수 흔들림 방지).
- **Code:** Geist Mono
- **Loading:** MaruBuri·Wanted Sans는 self-host(`public/fonts/`, `next/font/local`), Geist Mono는 `next/font/google`. 외부 CDN 의존 금지.
- **Scale:** hero 48/56 · h1 36/44 · h2 24/32 · h3 20/28 · body 16/26 · small 14/22 · caption 13/20 (px/line-height)

## Color
- **Approach:** restrained — 무채색이 지배하고, 색은 오직 '행동'에만 등장한다.
- **Primary (accent):** `#D9531E` 구조 오렌지 — 신청·확인 등 **행동에만** 사용. 등산 장비와 구조 신호의 색이라 어드벤처 문맥에 자연스럽고, 프립 보라·마리트 빨강·트립소다 초록과 전부 겹치지 않는다. 장식으로 쓰지 말 것.
- **Background:** `#FAF8F5` 오프화이트(종이) / surface `#FFFFFF` / 구분선 `#E8E4DD`
- **Text:** 잉크 `#1A1A18` / 뮤트 `#6B6862` / 연한 `#9C9890`
- **Semantic:** success `#2F6B4F` · warning `#B87A2B` · error `#B3392B` · info `#3A5F7D` — 전부 톤 다운. 오렌지보다 눈에 띄면 안 된다.
- **Dark mode:** MVP 범위 밖. 종이 질감이 핵심이라 다크는 별도 설계가 필요하다.

## Spacing
- **Base unit:** 8px
- **Density:** spacious — 읽는 페이지다. 정보를 욱여넣지 않는다.
- **Scale:** 2xs(4) xs(8) sm(12) md(16) lg(24) xl(32) 2xl(48) 3xl(64) 4xl(96)

## Layout
- **Approach:** hybrid — 상세는 에디토리얼(2컬럼: 본문 | 호스트 사이드바), 목록은 그리드.
- **Grid:** 데스크톱 12컬럼 / 태블릿 8 / 모바일 4. 상세 본문 8컬럼 + 사이드바 4컬럼.
- **Max content width:** 1200px
- **Border radius:** sm 4px · md 8px · lg 12px · full 9999px(배지·칩만). 모든 요소에 같은 라운드를 주지 않는다.
- **승인된 상세 페이지 골격 (variant C + A 하단바):**
  1. 헤더 (로고 + 태그라인)
  2. 히어로 2컬럼 — 좌: 세리프 제목 + 요약 + 목적지 / 우: 호스트 카드(사진·이름·이력 4줄·인용구)
  3. 여정 소개 — 사진 + 설명 + 스펙 4개(트레킹 거리·이동수단·숙박·최소출발인원)
  4. 일정표 (DAY 1~N 타임라인)
  5. 참가 조건 박스 (연령·성별 칩) + 포함/준비 사항
  6. 여행사 신뢰 푸터 — 여행업 등록번호, 보증보험 가입, 고객센터
  7. **하단 고정 신청 바 (A안)** — 좌: 인원·출발일 / 우: 오렌지 "신청하기" 버튼

## Motion
- **Approach:** minimal-functional — 읽는 페이지에 애니메이션은 방해다.
- **Easing:** enter(ease-out) exit(ease-in) move(ease-in-out)
- **Duration:** micro 80ms · short 180ms · medium 300ms. 이보다 길면 쓰지 않는다.
- 스크롤 연동 애니메이션, 패럴랙스, 요소 등장 스태거 금지.

## 금지 목록 (이 카테고리에서 특히)
- 할인율 빨강 배지, 쿠폰 배너, 팝업 광고 — 우리는 할인을 팔지 않는다
- 보라 그라데이션, 그라데이션 CTA 버튼
- 3열 아이콘 그리드(원형 배경 아이콘), 카드 그리드 클러터
- 전체 중앙정렬, 모든 요소 동일 라운드
- Inter / Pretendard / SUIT / system-ui를 본문·제목에
- 목적지 사진만 큰 히어로 (호스트가 먼저다)

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-07-20 | 디자인 시스템 최초 수립 | /design-consultation. 경쟁사 3곳 시각 조사 + AI 목업 3안 비교 후 variant C 채택 |
| 2026-07-20 | 상세 골격 = variant C + variant A 하단 고정 바 | C의 신뢰 정보량(등록번호·보험·조건) + A의 커머스 관례(하단 CTA) 결합 |
| 2026-07-20 | 한글 세리프 제목(MaruBuri) | RISK 1 — 카테고리 전체가 산세리프 볼드. 3초 안에 구분되는 신호 |
| 2026-07-20 | 호스트 퍼스트 히어로 | RISK 2 — "이 호스트라면 믿고 간다"는 기억점과 직결 |
| 2026-07-20 | 단일 accent(구조 오렌지), 색 절제 | RISK 3 — 광고처럼 안 보이는 것이 신뢰. 경쟁 3사 색과 전부 비겹침 |
