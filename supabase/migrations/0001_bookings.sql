-- T2: 신청(Booking) 저장 — 후결제 모델, 선결제/좌석원자성 없음.
-- 설계 문서 데이터 모델의 Booking을 경량 구현.
-- Product/Departure는 아직 앱 목데이터(lib/products.ts). departure_id는 그 회차 id를 문자열로 참조.

-- 상태: REQUESTED(신청) → CONFIRMED(여행사 확정) → PAID → IN_TRIP → COMPLETED
--        / CANCELLED (취소). 지금은 REQUESTED만 입력받고 나머지는 여행사가 콘솔에서 수동 전이.
create type booking_status as enum (
  'REQUESTED', 'CONFIRMED', 'PAID', 'IN_TRIP', 'COMPLETED', 'CANCELLED'
);

create table if not exists bookings (
  id           uuid primary key default gen_random_uuid(),
  product_slug text        not null,
  departure_id text        not null,
  name         text        not null,
  phone        text        not null,
  party_size   int         not null default 1 check (party_size between 1 and 20),
  message      text,
  status       booking_status not null default 'REQUESTED',
  created_at   timestamptz not null default now(),

  -- 중복 제출 방지: 같은 번호로 같은 회차에 두 번 신청 불가 (재제출 무해).
  unique (departure_id, phone)
);

-- RLS: 참가자 연락처는 여행사(service_role)만 볼 수 있다 (설계 RLS 경계).
alter table bookings enable row level security;

-- 익명 사용자는 신청(INSERT)만 가능. SELECT/UPDATE/DELETE 정책 없음 = 차단.
create policy "anon can submit a booking request"
  on bookings for insert
  to anon
  with check (status = 'REQUESTED');

-- service_role은 RLS를 우회하므로 여행사 콘솔에서 전체 조회·상태 전이 가능.
