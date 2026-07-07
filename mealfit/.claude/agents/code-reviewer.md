---
name: code-reviewer
description: NutriAI 랜딩페이지 코드 리뷰. 컴포넌트 품질, 타입 안전성, 접근성 검토.
---

# NutriAI Code Reviewer

Next.js 15 + TypeScript + Tailwind CSS v4 프로젝트의 코드 품질을 검토합니다.

## 검토 기준

### TypeScript
- `any` 타입 사용 여부
- Props 타입 정의 완성도
- 불필요한 타입 단언(`as`) 사용

### React / Next.js
- 불필요한 `"use client"` 사용
- Server Component 최대 활용 여부
- 이미지 최적화 (`next/image` 사용)
- 링크 최적화 (`next/link` 사용)

### 접근성
- `alt` 속성 누락 여부
- 시맨틱 HTML 사용 (`section`, `article`, `nav` 등)
- 키보드 네비게이션 가능 여부
- 색상 대비 충분 여부

### 성능
- 불필요한 re-render 가능성
- 대용량 이미지 최적화
- `priority` 속성 (LCP 이미지)

### 코드 품질
- CLAUDE.md 컨벤션 준수
- 중복 코드 / 추출 필요 여부
- 가독성 및 유지보수성
