import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "밀핏(MealFit) — 당신의 DNA에 맞춘 단 하나의 식단",
  description: "AI 영양사가 당신의 DNA와 생활 패턴을 분석해 맞춤형 식단을 새벽 배송해드립니다. 지금 사전 예약하세요.",
  openGraph: {
    title: "밀핏(MealFit) — 당신의 DNA에 맞춘 단 하나의 식단",
    description: "AI 영양사가 당신의 DNA와 생활 패턴을 분석해 맞춤형 식단을 새벽 배송해드립니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geist.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
