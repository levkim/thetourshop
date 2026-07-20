# thetourshop

여행사 기반 호스트 커머스 플랫폼 (어드벤처 버티컬).
커뮤니티의 아마추어 여행 고수를 유료 호스트로 전환시키고, 여행사가 법적 판매 주체(예약·보험·정산)가 된다.

**amhere 프로젝트와 완전히 별도다** — 다른 사업, 다른 리포, 다른 스택. 코드·설정·문서를 섞지 않는다.

## 설계 문서 (구현의 원천)

[docs/2026-07-12-design-thetourshop.md](docs/2026-07-12-design-thetourshop.md) — 승인된 기획서 + eng review 결과.
구현 전 반드시 읽을 것. 특히:
- 결제 모델 (선결제 없음 — 신청 → 확정 → 결제 요청 → 수동 입금 확인)
- 핵심 데이터 모델 (Product / Departure 분리, RLS 경계)
- Implementation Tasks T1~T5

## 확정된 제약

- **'C2C' 표기 금지** — 법적으로 여행사가 판매 주체인 B2C(공급만 개인 호스트). 법무 자문에 불리한 self-labeling.
- **선결제 없음** — 신청은 무결제, 초과 접수 무해(대기자). 좌석 원자성·웹훅 멱등성·자동 환불은 PG 정식 연동 시점까지 만들지 않는다.
- **환불 규정은 상품별** — 전역 규정 페이지를 만들지 않는다. 결제 요청 시점에 해당 상품 규정을 고지.
- **정책 값 하드코딩 금지** — 수수료율(7% 이하), 최소인원, 환불 규정은 DB/설정으로.
- 커뮤니티 피드·라이브 카운터는 B-2 (첫 거래 검증 후). MVP에 넣지 않는다.
- 어드민 화면 없음 — 검수·정산·환불은 Supabase 콘솔 + 스프레드시트 수동 (월 거래 10건 초과 시 재검토).

## 프로세스 선호 (사용자 지시)

초기 단계에 무거운 규정·게이트를 만들지 않는다. 설계 문서의 상태 흐름과 테스트 목록은 **의무가 아니라 참고 지도/메뉴**다. 되돌리기 비싼 것만 지키고, 나머지는 만들면서 배운다.

## Design System

Always read [DESIGN.md](DESIGN.md) before making any visual or UI decisions.
All font choices, colors, spacing, and aesthetic direction are defined there.
Do not deviate without explicit user approval.
In QA mode, flag any code that doesn't match DESIGN.md.

승인된 상세 페이지 목업: `~/.gstack/projects/thetourshop/designs/design-system-20260720/variant-C.png` (+ 하단바는 variant-A.png)

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
