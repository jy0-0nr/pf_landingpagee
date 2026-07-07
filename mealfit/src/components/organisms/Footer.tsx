export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🥗</span>
              <span className="text-xl font-bold text-white">밀핏</span>
              <span className="text-xs text-gray-500">MealFit</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              AI 영양사가 당신의 DNA에 맞춘 단 하나의 식단을 제공합니다.
            </p>
          </div>

          <div className="text-sm space-y-1.5">
            <p className="text-white font-semibold mb-3">회사 정보</p>
            <p>상호명: 주식회사 밀핏</p>
            <p>주소: 서울특별시 강남구 테헤란로 123, 5층</p>
            <p>
              연락처:{" "}
              <a href="mailto:hello@mealfit.kr" className="hover:text-white transition-colors">
                hello@mealfit.kr
              </a>
            </p>
            <p>대표자: 홍길동</p>
            <p>사업자등록번호: 123-45-67890</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2026 MealFit Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
