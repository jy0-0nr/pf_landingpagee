# NutriAI — Claude Code 가이드

AI 기반 건강 식단 구독 서비스 랜딩페이지. Next.js 15 App Router + TypeScript + Tailwind CSS v4.

## 개발 워크플로우

### 패키지 관리
- **항상 `pnpm` 사용** (npm, yarn 사용 금지)
- 의존성 추가: `pnpm add <package>`
- 개발 의존성: `pnpm add -D <package>`

### 개발 순서
1. 변경 사항 작성
2. 타입체크: `pnpm tsc --noEmit`
3. 린트: `pnpm lint`
4. 빌드 확인: `pnpm build`

### 개발 서버
```bash
pnpm dev   # http://localhost:3000 (Turbopack)
```

## 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # 루트 레이아웃 (메타데이터)
│   ├── page.tsx            # 랜딩페이지 메인
│   └── globals.css         # 전역 스타일 (Tailwind v4)
└── components/
    └── organisms/          # 섹션 단위 컴포넌트
        ├── Header.tsx
        ├── Hero.tsx
        ├── Stats.tsx
        ├── HowItWorks.tsx
        ├── Features.tsx
        ├── Pricing.tsx
        ├── Testimonials.tsx
        ├── CtaSection.tsx
        └── Footer.tsx
```

## 코딩 컨벤션

### TypeScript
- `type` 선호 (`interface` 자제)
- `any` 타입 사용 금지 → `unknown` 또는 구체적 타입 사용
- 컴포넌트 props는 `type Props = { ... }` 패턴

### 컴포넌트
- Server Component가 기본 (상태 필요 시만 `"use client"`)
- 파일명: PascalCase (예: `HeroSection.tsx`)
- 한 파일 한 컴포넌트 원칙

### 스타일링
- Tailwind CSS v4 유틸리티 클래스 사용
- 컬러: 그린(green-600) 포인트, 화이트 배경
- 반응형: mobile-first (`sm:`, `md:`, `lg:` 순서)

## 금지 사항
- ❌ `console.log` 사용 (디버깅 후 반드시 제거)
- ❌ `any` 타입
- ❌ `npm` 또는 `yarn` (pnpm 전용 프로젝트)
- ❌ 불필요한 `"use client"` 추가
- ❌ 인라인 스타일 (`style={{}}`) 대신 Tailwind 사용

## 디자인 시스템
- **주 색상**: green-600 (#16a34a)
- **강조 색상**: orange-600 (#ea580c)
- **배경**: white
- **텍스트**: gray-900 (제목), gray-500 (본문)
- **폰트**: Geist Sans (next/font/google)
