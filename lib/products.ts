/*
 * 목데이터 — Supabase 연결 전 T1 렌더링용.
 * 구조는 설계 문서의 데이터 모델을 따른다:
 * Product(상품) 1:N Departure(출발 회차) — 정원·최소인원·마감·가격은 회차 속성.
 */

export type Host = {
  name: string;
  title: string;
  photo: string; // public/ 경로
  quote: string;
  credentials: string[]; // 외부 커뮤니티 활동 이력의 평판 이전
};

export type ItineraryDay = {
  day: number;
  title: string;
  detail: string;
};

export type Departure = {
  id: string;
  startDate: string; // ISO
  endDate: string;
  capacity: number;
  minToDepart: number;
  applied: number;
  priceKrw: number;
};

export type Product = {
  id: string;
  slug: string;
  title: string; // 세리프 헤드라인
  summary: string;
  destination: string;
  region: string; // 위치 계층
  durationDays: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  heroPhoto: string;
  host: Host;
  intro: string;
  specs: { label: string; value: string }[];
  itinerary: ItineraryDay[];
  conditions: { age: string; gender: string };
  includes: string[];
  prepare: string[];
  refundPolicy: string; // 상품별 규정 — 전역 규정 없음 (설계 문서 Q9)
  departures: Departure[];
};

export const AGENCY = {
  name: "(주)더투어샵",
  registration: "여행업 등록 제2026-000000호", // TODO: 실제 등록번호로 교체
  insurance: "기획여행 보증보험 가입",
  phone: "02-0000-0000",
  hours: "평일 10:00–18:00",
};

export const PRODUCTS: Product[] = [
  {
    id: "gobi-7d",
    slug: "gobi-7d",
    title: "몽골 고비,\n바람이 만든 길을 걷다",
    summary:
      "끝없는 고원과 침묵의 사막, 그리고 별이 쏟아지는 밤.\n고비의 시간 속으로 천천히 걸어 들어갑니다.",
    destination: "몽골 고비 사막 일대",
    region: "동아시아 · 몽골",
    durationDays: 7,
    difficulty: 3,
    heroPhoto: "/photos/gobi-hero.jpg",
    host: {
      name: "김지훈",
      title: "탐험가 · 사진가",
      photo: "/photos/host-kim.jpg",
      quote: "여행은 풍경을 보는 것이 아니라, 그 땅의 시간을 함께 걷는 일입니다.",
      credentials: [
        "중앙아시아 루트 10년 이상 운영",
        "몽골 30회 이상 탐사 및 트레킹",
        "『바람의 땅, 몽골』 사진집 출간",
        "여행 커뮤니티 무료 투어 3회 인솔",
      ],
    },
    intro:
      "몽골 남부 고비 사막의 오지, 바얀작부터 욜링암, 차강소브라가까지. 낙타와 함께 이동하며 천천히 걷는 7일간의 트레킹 여정입니다. 자연, 유목 문화, 그리고 스스로와 마주하는 시간을 경험하세요.",
    specs: [
      { label: "트레킹", value: "일 평균 15–18km" },
      { label: "이동 수단", value: "4WD + 낙타" },
      { label: "숙박", value: "게르(유르트) 캠프" },
      { label: "최소 출발 인원", value: "6명" },
    ],
    itinerary: [
      { day: 1, title: "울란바토르 도착", detail: "가이드 미팅 및 장비 점검, 게르 캠프 숙박" },
      { day: 2, title: "바얀작", detail: "공룡알 계곡 탐사 및 트레킹" },
      { day: 3, title: "홍고린 엘스", detail: "모래언덕 사막 트레킹 및 낙타 체험" },
      { day: 4, title: "욜링암", detail: "협곡 트레킹 및 독수리 계곡 탐방" },
      { day: 5, title: "차강소브라가", detail: "하얀 석회 절벽과 사막 지형 탐사" },
      { day: 6, title: "테를지 이동", detail: "이동 및 현지 마을 교류" },
      { day: 7, title: "울란바토르 복귀 · 해산", detail: "기념품 쇼핑 및 공항 이동" },
    ],
    conditions: { age: "만 18세 이상", gender: "성별 무관" },
    includes: [
      "현지 이동(4WD), 숙박(게르), 전 일정 식사",
      "가이드 및 낙타 체험, 입장료",
      "여행자 보험",
    ],
    prepare: [
      "등산화, 방풍 자켓, 모자, 선크림",
      "개인 상비약 (상세 내용은 출발 전 안내드립니다)",
    ],
    refundPolicy:
      "출발 30일 전까지 전액 환불, 이후 구간별 위약금이 적용됩니다. 최소 출발 인원 미달 시 전액 환불됩니다. 확정 안내 시 본 상품의 상세 규정을 함께 드립니다.",
    departures: [
      {
        id: "gobi-7d-2608",
        startDate: "2026-08-24",
        endDate: "2026-08-30",
        capacity: 10,
        minToDepart: 6,
        applied: 4,
        priceKrw: 1790000,
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatDateRange(start: string, end: string): string {
  const s = new Date(start + "T00:00:00");
  const e = new Date(end + "T00:00:00");
  const day = ["일", "월", "화", "수", "목", "금", "토"];
  const f = (d: Date) =>
    `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  return `${f(s)} (${day[s.getDay()]}) – ${f(e)} (${day[e.getDay()]})`;
}

export function formatKrw(n: number): string {
  return n.toLocaleString("ko-KR") + "원";
}
