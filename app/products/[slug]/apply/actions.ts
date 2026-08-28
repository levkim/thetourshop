"use server";

import { getProduct } from "@/lib/products";
import { getServerSupabase } from "@/lib/supabase/server";

export type ApplyState =
  | { ok: true; name: string }
  | { ok: false; error: string }
  | { idle: true };

/*
 * 신청 저장 — 폼 제출 → bookings 에 REQUESTED 로 insert.
 * 후결제 모델: 결제 없음. 정원 초과 접수 무해(대기자).
 * 중복 제출: (departure_id, phone) 유니크 제약으로 막고, 재제출은 성공처럼 취급(무해).
 */
export async function submitApplication(
  _prev: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  const slug = String(formData.get("slug") ?? "");
  const departureId = String(formData.get("departureId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const phoneRaw = String(formData.get("phone") ?? "").trim();
  const phone = phoneRaw.replace(/[^0-9]/g, "");
  const partySize = Number(formData.get("partySize") ?? 1);
  const message = String(formData.get("message") ?? "").trim();

  // 검증 — 조용한 실패 금지, 명확한 메시지.
  const product = getProduct(slug);
  const departure = product?.departures.find((d) => d.id === departureId);
  if (!product || !departure) {
    return { ok: false, error: "상품 정보를 찾을 수 없습니다. 다시 시도해 주세요." };
  }
  if (name.length < 2) {
    return { ok: false, error: "이름을 2자 이상 입력해 주세요." };
  }
  if (phone.length < 10 || phone.length > 11) {
    return { ok: false, error: "연락처를 정확히 입력해 주세요. (숫자 10~11자리)" };
  }
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 20) {
    return { ok: false, error: "인원은 1~20명 사이로 입력해 주세요." };
  }

  let supabase;
  try {
    supabase = getServerSupabase();
  } catch {
    return {
      ok: false,
      error: "신청 접수가 아직 준비 중입니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  const { error } = await supabase.from("bookings").insert({
    product_slug: slug,
    departure_id: departureId,
    name,
    phone,
    party_size: partySize,
    message: message || null,
    status: "REQUESTED",
  });

  if (error) {
    // 중복 제출(유니크 위반, code 23505)은 무해 — 이미 접수된 것으로 안내.
    if (error.code === "23505") {
      return { ok: true, name };
    }
    return {
      ok: false,
      error: "신청 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  return { ok: true, name };
}
