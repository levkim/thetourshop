import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";

/* T2에서 실제 신청 폼으로 교체 — 지금은 죽은 링크 방지용 안내 */
export default async function ApplyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="flex-1 mx-auto max-w-[640px] px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">신청 폼 준비 중입니다</h1>
      <p className="mt-4 text-muted leading-relaxed">
        곧 이 자리에서 신청을 받을 수 있어요. 신청은 무료이며, 결제는 여행사
        확정 후에 따로 안내드립니다.
      </p>
      <Link
        href={`/products/${product.slug}`}
        className="inline-block mt-8 text-sm border-b border-ink pb-0.5"
      >
        ← 상품으로 돌아가기
      </Link>
    </main>
  );
}
