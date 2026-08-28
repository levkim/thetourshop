"use client";

import { useActionState } from "react";
import Link from "next/link";
import { submitApplication, type ApplyState } from "./actions";

type Props = {
  slug: string;
  departureId: string;
  productTitle: string;
  dateRange: string;
};

const initial: ApplyState = { idle: true };

export default function ApplyForm({
  slug,
  departureId,
  productTitle,
  dateRange,
}: Props) {
  const [state, formAction, pending] = useActionState(
    submitApplication,
    initial
  );

  // 성공 화면 — 결제 없음을 명확히.
  if ("ok" in state && state.ok) {
    return (
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold">
          신청이 접수됐어요
        </h1>
        <p className="mt-4 text-muted leading-relaxed">
          {state.name} 님, 신청 감사합니다. 여행사가 확인 후 연락드립니다.
          <br />
          <span className="text-ink">결제는 지금 하지 않습니다</span> — 참가가
          확정되면 안내와 함께 요청드려요.
        </p>
        <Link
          href={`/products/${slug}`}
          className="inline-block mt-8 text-sm border-b border-ink pb-0.5"
        >
          ← 상품으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-display text-3xl font-semibold">참가 신청</h1>
      <p className="mt-2 text-muted">
        {productTitle.replace("\n", " ")}
        <br />
        <span className="font-mono text-sm">{dateRange}</span>
      </p>
      <p className="mt-4 text-sm text-muted">
        신청은 무료입니다. 결제는 여행사 확정 후에 따로 안내드립니다.
      </p>

      <form action={formAction} className="mt-8 space-y-5 text-left">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="departureId" value={departureId} />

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

        <Field label="생년월일" htmlFor="birthdate">
          <input
            id="birthdate"
            name="birthdate"
            type="date"
            required
            max={new Date().toISOString().slice(0, 10)}
            className="ts-input font-mono"
          />
        </Field>

        <fieldset>
          <legend className="block text-sm text-muted mb-1.5">성별</legend>
          <div className="flex gap-3">
            {(["남", "여"] as const).map((g) => (
              <label
                key={g}
                className="flex-1 flex items-center justify-center gap-2 border border-line rounded-md py-3 cursor-pointer has-[:checked]:border-ink has-[:checked]:text-ink text-muted"
              >
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  required
                  className="accent-action"
                />
                {g}
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="이메일" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className="ts-input"
            placeholder="you@example.com"
          />
        </Field>

        <Field label="인원" htmlFor="partySize">
          <input
            id="partySize"
            name="partySize"
            type="number"
            min={1}
            max={20}
            defaultValue={1}
            required
            className="ts-input font-mono"
          />
        </Field>

        <Field label="남기실 말 (선택)" htmlFor="message">
          <textarea
            id="message"
            name="message"
            rows={3}
            className="ts-input resize-none"
            placeholder="궁금한 점이나 요청 사항이 있으면 적어주세요."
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
          {pending ? "접수 중…" : "신청 접수하기 →"}
        </button>
      </form>

      <Link
        href={`/products/${slug}`}
        className="inline-block mt-6 text-sm text-muted border-b border-transparent hover:border-muted pb-0.5"
      >
        ← 상품으로 돌아가기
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
