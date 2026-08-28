"use server";

import { getServerSupabase } from "@/lib/supabase/server";

export type HostApplyState =
  | { ok: true; name: string }
  | { ok: true; name: string; duplicate: true } // 이미 지원한 번호
  | { ok: false; error: string }
  | { idle: true };

/*
 * 호스트 지원 저장 — 폼 제출 → host_applications 에 SUBMITTED 로 insert.
 * bookings(T2)와 같은 얇은 패턴. 중복(23505)은 성공 처리.
 */
export async function submitHostApplication(
  _prev: HostApplyState,
  formData: FormData
): Promise<HostApplyState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim().replace(/[^0-9]/g, "");
  const experience = String(formData.get("experience") ?? "").trim();
  const idea = String(formData.get("idea") ?? "").trim();
  const reference = String(formData.get("reference") ?? "").trim();

  if (name.length < 2) {
    return { ok: false, error: "이름을 2자 이상 입력해 주세요." };
  }
  if (phone.length < 10 || phone.length > 11) {
    return { ok: false, error: "연락처를 정확히 입력해 주세요. (숫자 10~11자리)" };
  }
  if (experience.length < 10) {
    return { ok: false, error: "이끌어본 여행 경험을 조금 더 자세히 적어주세요." };
  }
  if (idea.length < 10) {
    return { ok: false, error: "어떤 여행을 기획하고 싶은지 조금 더 적어주세요." };
  }

  let supabase;
  try {
    supabase = getServerSupabase();
  } catch {
    return {
      ok: false,
      error: "지원 접수가 아직 준비 중입니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  const { error } = await supabase.from("host_applications").insert({
    name,
    phone,
    experience,
    idea,
    reference: reference || null,
    status: "SUBMITTED",
  });

  if (error) {
    if (error.code === "23505") {
      // 같은 번호로 이미 지원함 — 조용히 성공인 척하지 않고 정직하게 안내.
      return { ok: true, name, duplicate: true };
    }
    return {
      ok: false,
      error: "지원 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  return { ok: true, name };
}
