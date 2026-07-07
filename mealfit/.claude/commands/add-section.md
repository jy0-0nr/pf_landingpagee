# 새 섹션 추가

랜딩페이지에 새로운 섹션을 추가합니다.

## 절차

1. `src/components/organisms/` 에 `{SectionName}.tsx` 생성
2. `src/app/page.tsx` 에 import 후 원하는 위치에 추가
3. 헤더 네비게이션에 앵커 링크 추가 (필요 시)

## 컴포넌트 템플릿

```tsx
export default function NewSection() {
  return (
    <section id="section-id" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold text-sm uppercase tracking-wide mb-3">섹션 태그</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            섹션 제목
          </h2>
        </div>
        {/* 컨텐츠 */}
      </div>
    </section>
  );
}
```
