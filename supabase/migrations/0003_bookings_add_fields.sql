-- T2 확장: 참가 신청에 생년월일·성별·이메일 추가.
-- 기존 행(테스트)이 있으므로 nullable 로 추가하고 필수 검증은 앱(actions.ts)에서 강제.
-- 개인정보라 RLS로 이미 익명 조회 차단됨 — 여행사(service_role)만 열람.

alter table bookings
  add column if not exists birthdate date,
  add column if not exists gender text check (gender in ('남', '여')),
  add column if not exists email text;
