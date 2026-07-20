import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  AGENCY,
  PRODUCTS,
  formatDateRange,
  formatKrw,
  getProduct,
} from "@/lib/products";

/*
 * 상품 상세 — 승인된 골격 (design variant C + A의 하단 고정 신청 바):
 *  헤더 → 히어로 2컬럼(제목 | 호스트 카드) → 여정 소개+스펙 →
 *  일정표 → 참가 조건·포함·준비 → 여행사 신뢰 푸터 → 하단 고정 신청 바
 * 색은 행동(오렌지)에만. 제목은 세리프(MaruBuri). 숫자는 mono(tnum).
 */

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.title.replace("\n", " ")} — thetourshop`,
    description: product.summary.replace("\n", " "),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const departure = product.departures[0];

  return (
    <div className="flex-1 pb-28">
      {/* 헤더 */}
      <header className="border-b border-line bg-paper/90 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-baseline gap-4">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            thetourshop
          </Link>
          <span className="text-faint text-sm hidden sm:inline">
            모험을 여행처럼, 여행을 삶처럼
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6">
        {/* 히어로 — 좌: 세리프 제목 / 우: 호스트 카드 (호스트 퍼스트) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="text-muted text-sm mb-4">
              {product.region} · {product.destination} ·{" "}
              <span className="tnum">{product.durationDays}일</span>
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold leading-[1.25] whitespace-pre-line">
              {product.title}
            </h1>
            <p className="mt-6 text-muted leading-relaxed whitespace-pre-line">
              {product.summary}
            </p>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-surface border border-line rounded-lg p-6">
              <p className="text-action text-xs font-semibold tracking-widest mb-3">
                호스트
              </p>
              <div className="flex items-center gap-4">
                {/* 사진 자산 확보 전 이니셜 플레이스홀더 */}
                <div
                  aria-hidden
                  className="w-16 h-16 rounded-full bg-line flex items-center justify-center font-display text-2xl text-muted"
                >
                  {product.host.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold">
                    {product.host.name}
                  </p>
                  <p className="text-muted text-sm">{product.host.title}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
                {product.host.credentials.map((c) => (
                  <li key={c} className="text-sm text-muted flex gap-2">
                    <span className="text-faint" aria-hidden>
                      ·
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <blockquote className="mt-4 text-sm leading-relaxed border-l-2 border-ink pl-3 font-display">
                “{product.host.quote}”
              </blockquote>
            </div>
          </aside>
        </section>

        {/* 여정 소개 + 스펙 */}
        <section className="border-t border-line py-12">
          <h2 className="font-display text-2xl font-semibold mb-4">여정 소개</h2>
          <p className="max-w-[70ch] leading-relaxed text-ink/90">{product.intro}</p>
          <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-md overflow-hidden">
            {product.specs.map((s) => (
              <div key={s.label} className="bg-surface p-4">
                <dt className="text-xs text-faint mb-1">{s.label}</dt>
                <dd className="text-sm font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 일정표 */}
        <section className="border-t border-line py-12">
          <h2 className="font-display text-2xl font-semibold mb-6">일정표</h2>
          <ol className="space-y-0">
            {product.itinerary.map((d) => (
              <li
                key={d.day}
                className="grid grid-cols-[72px_1fr] lg:grid-cols-[88px_240px_1fr] gap-x-4 py-3.5 border-b border-line last:border-b-0"
              >
                <span className="tnum text-sm text-action">
                  DAY {d.day}
                </span>
                <span className="font-medium text-sm">{d.title}</span>
                <span className="text-muted text-sm col-span-2 lg:col-span-1 mt-1 lg:mt-0">
                  {d.detail}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* 참가 조건 · 포함 · 준비 */}
        <section className="border-t border-line py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">참가 조건</h3>
            <div className="flex flex-wrap gap-2">
              <span className="border border-line bg-surface rounded-full px-3 py-1 text-sm">
                {product.conditions.age}
              </span>
              <span className="border border-line bg-surface rounded-full px-3 py-1 text-sm">
                {product.conditions.gender}
              </span>
            </div>
            <p className="mt-4 text-xs text-faint leading-relaxed">
              여행사가 전 참가자 신원을 확인합니다.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">포함 사항</h3>
            <ul className="space-y-1.5">
              {product.includes.map((i) => (
                <li key={i} className="text-sm text-muted flex gap-2">
                  <span className="text-success" aria-hidden>
                    ✓
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">준비 사항</h3>
            <ul className="space-y-1.5">
              {product.prepare.map((i) => (
                <li key={i} className="text-sm text-muted flex gap-2">
                  <span className="text-faint" aria-hidden>
                    ·
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 취소·환불 — 상품별 규정 (전역 규정 없음) */}
        <section className="border-t border-line py-8">
          <h3 className="font-display text-lg font-semibold mb-2">취소·환불 규정</h3>
          <p className="text-sm text-muted max-w-[70ch] leading-relaxed">
            {product.refundPolicy}
          </p>
        </section>

        {/* 여행사 신뢰 푸터 */}
        <footer className="border border-line bg-surface rounded-lg p-6 my-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
          <div>
            <p className="font-display font-semibold">
              {AGENCY.name}은 여행자의 안전과 경험을 최우선으로 합니다.
            </p>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              본 여행은 등록 여행사가 판매·예약·보험·환불을 책임지고, 호스트는
              기획과 인솔을 맡습니다.
            </p>
          </div>
          <dl className="text-xs text-faint space-y-1 lg:text-right">
            <div>{AGENCY.registration}</div>
            <div>{AGENCY.insurance}</div>
            <div>
              고객센터 <span className="tnum">{AGENCY.phone}</span> ({AGENCY.hours})
            </div>
          </dl>
        </footer>
      </main>

      {/* 하단 고정 신청 바 (variant A) — 화면에서 유일하게 큰 오렌지 */}
      <div className="fixed bottom-0 inset-x-0 z-20 bg-action text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-center gap-6">
          <div className="hidden sm:flex items-baseline gap-6 text-sm">
            <span>
              모집 인원{" "}
              <span className="tnum font-semibold">
                {String(departure.applied).padStart(2, "0")} / {departure.capacity}명
              </span>
            </span>
            <span className="tnum">{formatDateRange(departure.startDate, departure.endDate)}</span>
            <span className="tnum font-semibold">{formatKrw(departure.priceKrw)}</span>
          </div>
          <Link
            href={`/products/${product.slug}/apply`}
            className="ml-auto bg-white text-action font-semibold rounded-md px-8 py-3 hover:bg-paper transition-colors duration-150"
          >
            참가 신청하기 →
          </Link>
        </div>
      </div>
    </div>
  );
}
