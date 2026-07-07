---
name: nutriai-architecture
description: NutriAI 랜딩페이지 전체 아키텍처. 컴포넌트 구조, 데이터 흐름, 스타일 시스템 작업 시 참조.
---

# NutriAI 아키텍처

## 기술 스택
- **Framework**: Next.js 15.5 (App Router, Turbopack)
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss"`)
- **Package Manager**: pnpm 10.x
- **Font**: Geist Sans (next/font/google)

## 컴포넌트 구조

```
src/
├── app/
│   ├── layout.tsx          # 메타데이터, 폰트, body 래퍼
│   ├── page.tsx            # 섹션 조립 (오케스트레이터)
│   └── globals.css         # CSS 변수, 기본 스타일
└── components/
    └── organisms/          # 랜딩페이지 섹션 (독립적)
        ├── Header.tsx      # sticky 네비게이션 ("use client")
        ├── Hero.tsx        # 히어로 섹션
        ├── Stats.tsx       # 지표 바
        ├── HowItWorks.tsx  # 3단계 프로세스
        ├── Features.tsx    # 기능 그리드
        ├── Pricing.tsx     # 요금제 카드
        ├── Testimonials.tsx # 후기
        ├── CtaSection.tsx  # 이메일 CTA ("use client")
        └── Footer.tsx      # 푸터
```

## 디자인 토큰 (globals.css CSS 변수)
| 변수 | 값 | 용도 |
|------|-----|------|
| `--primary` | #16a34a | 그린 포인트 |
| `--primary-dark` | #15803d | hover 상태 |
| `--accent` | #ea580c | 오렌지 강조 |
| `--background` | #ffffff | 배경 |
| `--foreground` | #111827 | 텍스트 |

## Server vs Client Components
- **Server (기본)**: Hero, Stats, HowItWorks, Features, Pricing, Testimonials, Footer
- **Client**: Header (모바일 메뉴 토글), CtaSection (이메일 폼 상태)

## 섹션 id 앵커
- `#how-it-works` — HowItWorks 섹션
- `#features` — Features 섹션
- `#pricing` — Pricing 섹션
- `#testimonials` — Testimonials 섹션
