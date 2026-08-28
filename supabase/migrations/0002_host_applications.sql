-- T3: 호스트 지원(Host Application) 저장 — 차별화 자산(전환 파이프라인)의 입구.
-- 아마추어 여행 고수가 "내 기획을 상품으로 만들어 주세요"를 신청 → 여행사가 콘솔에서 검수.
-- T2 bookings 와 같은 얇은 패턴: 테이블 하나 + status + RLS insert-only.

-- 검수 상태: SUBMITTED(접수) → REVIEWING(검토) → ACCEPTED(채택) → REJECTED(반려)
create type host_application_status as enum (
  'SUBMITTED', 'REVIEWING', 'ACCEPTED', 'REJECTED'
);

create table if not exists host_applications (
  id           uuid primary key default gen_random_uuid(),
  name         text        not null,
  phone        text        not null,
  experience   text        not null,  -- 이끌어본 여행/이력 (평판 이전 근거)
  idea         text        not null,  -- 기획하고 싶은 여행 (목적지·구상)
  reference    text,                  -- 선택: 트립소다/블로그/인스타 등 링크
  status       host_application_status not null default 'SUBMITTED',
  created_at   timestamptz not null default now(),

  -- 중복 제출 방지: 같은 번호로 두 번 지원 불가 (재제출 무해).
  unique (phone)
);

-- RLS: 지원자 연락처는 여행사(service_role)만. 익명은 지원(INSERT)만 가능.
alter table host_applications enable row level security;

create policy "anon can submit a host application"
  on host_applications for insert
  to anon
  with check (status = 'SUBMITTED');
