import type { Metadata } from "next";
import HostApplyForm from "./HostApplyForm";

export const metadata: Metadata = {
  title: "호스트 지원 — thetourshop",
  description:
    "당신이 이끌어본 여행을 상품으로 만들어 드립니다. 예약·보험·정산은 여행사가 책임집니다.",
};

/* T3: 호스트 지원 폼 — 제출 시 host_applications 에 SUBMITTED 저장 */
export default function HostApplyPage() {
  return (
    <main className="flex-1 mx-auto max-w-[560px] px-6 py-20">
      <HostApplyForm />
    </main>
  );
}
