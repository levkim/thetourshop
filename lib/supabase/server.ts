import { createClient } from "@supabase/supabase-js";

/*
 * 서버 전용 Supabase 클라이언트 (Server Action / Route Handler 에서만 사용).
 * anon 키를 쓰되 RLS의 insert 정책으로만 쓰기가 허용된다.
 * 참가자 연락처 조회는 RLS로 막혀 있어 여행사 콘솔(service_role)에서만 가능.
 */
export function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error(
      "Supabase 환경변수가 없습니다. .env.local 에 NEXT_PUBLIC_SUPABASE_URL 과 NEXT_PUBLIC_SUPABASE_ANON_KEY 를 넣으세요 (.env.example 참고)."
    );
  }
  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
