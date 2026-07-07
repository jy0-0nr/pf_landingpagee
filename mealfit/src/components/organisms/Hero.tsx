export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-24">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            AI 기반 맞춤 식단 서비스 — 사전 예약 진행 중
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            당신의 DNA에 맞춘
            <br />
            <span className="text-green-600">단 하나의 식단, 밀핏</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mb-10 leading-relaxed">
            AI 영양사가 당신의 유전자와 생활 패턴을 분석해<br className="hidden sm:block" />
            세상에 하나뿐인 맞춤 식단을 새벽 배송해드립니다.
          </p>

          <a
            href="#reservation"
            className="px-10 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-all shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 hover:-translate-y-0.5 text-lg"
          >
            사전 예약하기 →
          </a>

          <p className="mt-4 text-sm text-gray-400">무료 · 출시 당일 알림 문자 발송</p>
        </div>
      </div>
    </section>
  );
}
