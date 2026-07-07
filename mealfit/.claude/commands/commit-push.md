# 커밋 & 푸시

변경사항을 커밋하고 푸시합니다.

## 절차

```bash
# 1. 상태 확인
git status

# 2. 타입체크 (커밋 전 필수)
pnpm tsc --noEmit

# 3. 린트
pnpm lint

# 4. 변경 파일 스테이징
git add <파일>

# 5. 커밋 (컨벤셔널 커밋)
git commit -m "feat: 기능 설명"

# 6. 푸시
git push
```

## 커밋 메시지 컨벤션
- `feat:` 새 기능
- `fix:` 버그 수정
- `style:` UI/스타일 변경
- `refactor:` 리팩토링
- `docs:` 문서 수정
