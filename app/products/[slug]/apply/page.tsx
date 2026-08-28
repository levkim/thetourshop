import { notFound } from "next/navigation";
import { getProduct, formatDateRange } from "@/lib/products";
import ApplyForm from "./ApplyForm";

/* T2: 실제 신청 폼 — 제출 시 Supabase bookings 에 REQUESTED 저장 (후결제, 무결제) */
export default async function ApplyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  // 지금은 회차 1개. 여러 회차가 되면 선택 UI로 확장.
  const departure = product.departures[0];

  return (
    <main className="flex-1 mx-auto max-w-[560px] px-6 py-20">
      <ApplyForm
        slug={product.slug}
        departureId={departure.id}
        productTitle={product.title}
        dateRange={formatDateRange(departure.startDate, departure.endDate)}
      />
    </main>
  );
}
