import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

/* 제목 — 한글 세리프. 카테고리 전체가 산세리프인 곳에서 유일한 명조 (DESIGN.md RISK 1) */
const maruburi = localFont({
  src: [
    { path: "./fonts/MaruBuri-Regular.woff2", weight: "400" },
    { path: "./fonts/MaruBuri-SemiBold.woff2", weight: "600" },
    { path: "./fonts/MaruBuri-Bold.woff2", weight: "700" },
  ],
  variable: "--font-maruburi",
  display: "swap",
});

/* 본문 — Pretendard(마이리얼트립)·SUIT(프립)를 피한 선택 */
const wantedSans = localFont({
  src: "./fonts/WantedSansVariable.woff2",
  variable: "--font-wanted",
  display: "swap",
});

/* 날짜·인원·가격 전용 */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "thetourshop — 모험을 여행처럼, 여행을 삶처럼",
  description:
    "여행 고수가 기획하고, 여행사가 책임지는 어드벤처 여행. 이 호스트라면 믿고 갑니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${maruburi.variable} ${wantedSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
