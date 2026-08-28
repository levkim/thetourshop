"use client";

import { useActionState } from "react";
import Link from "next/link";
import { submitHostApplication, type HostApplyState } from "./actions";

const initial: HostApplyState = { idle: true };

export default function HostApplyForm() {
  const [state, formAction, pending] = useActionState(
    submitHostApplication,
    initial
  );

  if ("ok" in state && state.ok) {
    const duplicate = "duplicate" in state && state.duplicate;
    return (
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold">
          {duplicate ? "이미 지원해 주셨어요" : "지원이 접수됐어요"}
        </h1>
        <p className="mt-4 text-muted leading-relaxed">
          {duplicate ? (
            <>
              {state.name} 님, 이 번호로 이미 지원 내역이 있어요. 검토 중이니 곧
              연락드릴게요.
              <br />
              추가로 기획하고 싶은 여행이 있으면 연락 주시면 함께 도와드립니다.
            </>
          ) : (
            <>
              {state.name} 님, 지원 감사합니다. 여행사가 기획을 검토한 뒤
              연락드립니다.
              <br />
              함께 상품을 다듬어 호스트로 데뷔하실 수 있게 도와드릴게요.
            </>
          )}
        </p>
        <Link
          href="/"
          className="inline-block mt-8 text-sm border-b border-ink pb-0.5"
        >
          ← 홈으로
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-display text-3xl font-semibold leading-snug">
        당신의 여행을,
        <br />
        상품으로 만들어 드립니다
      </h1>
      <p className="mt-4 text-muted leading-relaxed">
        이미 사람들을 이끌고 떠나본 적 있나요? 그 기획을 여행사가 상품으로
        만들고, 예약·보험·정산을 책임집니다. 당신은 기획과 인솔에만 집중하세요.
      </p>

      <form action={formAction} className="mt-8 space-y-5 text-left">
        <Field label="이름" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="ts-input"
            placeholder="홍길동"
          />
        </Field>

        <Field label="연락처" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="numeric"
            className="ts-input"
            placeholder="010-1234-5678"
          />
        </Field>

        <Field label="이끌어본 여행 경험" htmlFor="experience">
          <textarea
            id="experience"
            name="experience"
            rows={3}
            required
            className="ts-input resize-none"
            placeholder="예) 트립소다에서 몽골 동행을 3회 모아 인솔했습니다. 히말라야 5회…"
          />
        </Field>

        <Field label="기획하고 싶은 여행" htmlFor="idea">
          <textarea
            id="idea"
            name="idea"
            rows={3}
            required
            className="ts-input resize-none"
            placeholder="예) 고비 사막 7일 트레킹. 낙타로 이동하며 유목 문화를 경험하는…"
          />
        </Field>

        <Field label="참고 링크 (선택)" htmlFor="reference">
          <input
            id="reference"
            name="reference"
            type="text"
            className="ts-input"
            placeholder="트립소다 · 블로그 · 인스타 등 활동을 볼 수 있는 링크"
          />
        </Field>

        {"ok" in state && state.ok === false && (
          <p className="text-sm text-error" role="alert">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full bg-action text-white font-medium py-4 rounded-md disabled:opacity-60"
        >
          {pending ? "접수 중…" : "호스트 지원하기 →"}
        </button>
      </form>

      <Link
        href="/"
        className="inline-block mt-6 text-sm text-muted border-b border-transparent hover:border-muted pb-0.5"
      >
        ← 홈으로
      </Link>
    </>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="block text-sm text-muted mb-1.5">{label}</span>
      {children}
    </label>
  );
}
