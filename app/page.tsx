import Link from "next/link";
import { PRODUCTS, formatDateRange, formatKrw } from "@/lib/products";

/*
 * 임시 랜딩 — 소프트런치는 큐레이션 상품 3개 이하.
 * 본 메인 디자인은 상품이 쌓인 뒤 별도 작업 (B의 대형 세리프 후보).
 */
export default function Home() {
  return (
    <div className="flex-1">
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-baseline gap-4">
          <span className="font-display text-xl font-bold tracking-tight">
            thetourshop
          </span>
          <span className="text-faint text-sm">모험을 여행처럼, 여행을 삶처럼</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-16">
        <h1 className="font-display text-3xl lg:text-4xl font-semibold leading-snug">
          여행 고수가 기획하고,
          <br />
          여행사가 책임집니다.
        </h1>
        <p className="mt-4 text-muted max-w-[60ch] leading-relaxed">
          커뮤니티에서 무료로 투어를 이끌던 사람들의 진짜 기획. 예약·보험·환불은
          등록 여행사가 맡습니다.
        </p>

        <ul className="mt-12 space-y-4">
          {PRODUCTS.map((p) => {
            const d = p.departures[0];
            return (
              <li key={p.id}>
                <Link
                  href={`/products/${p.slug}`}
                  className="block bg-surface border border-line rounded-lg p-6 hover:border-ink transition-colors duration-150"
                >
                  <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                    <h2 className="font-display text-2xl font-semibold">
                      {p.title.replace("\n", " ")}
                    </h2>
                    <span className="text-muted text-sm">
                      호스트 {p.host.name} · {p.host.title}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                    <span>{p.destination}</span>
                    <span className="tnum">
                      {formatDateRange(d.startDate, d.endDate)} ({p.durationDays}일)
                    </span>
                    <span className="tnum">{formatKrw(d.priceKrw)}</span>
                    <span className="tnum">
                      모집 {d.applied}/{d.capacity}명
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-muted">
            사람들을 이끌고 떠나본 적 있나요?{" "}
            <Link
              href="/host/apply"
              className="text-ink border-b border-ink pb-0.5"
            >
              내 여행을 상품으로 만들기 →
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
