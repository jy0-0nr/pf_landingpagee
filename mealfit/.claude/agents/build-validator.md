---
name: build-validator
description: 빌드 전 검증. 타입체크, 린트, 빌드 오류 사전 확인.
---

# Build Validator

배포 전 빌드 품질을 검증합니다.

## 검증 순서

```bash
# 1. 타입체크
pnpm tsc --noEmit

# 2. 린트
pnpm lint

# 3. 프로덕션 빌드
pnpm build
```

## 오류 유형별 해결 방법

### TypeScript 오류
- 타입 불일치: 정확한 타입 정의
- 누락된 속성: Props 인터페이스 업데이트
- null/undefined: 옵셔널 체이닝 사용

### ESLint 오류
- `react-hooks/exhaustive-deps`: 의존성 배열 수정
- `@next/next/no-img-element`: `next/image` 사용

### 빌드 오류
- 환경변수 누락: `.env.local` 확인
- 모듈 없음: `pnpm install` 재실행
