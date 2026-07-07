const features = [
  {
    icon: "🧬",
    title: "AI 영양사 정밀 분석",
    description:
      "유전자 데이터와 생활 패턴을 학습한 AI 영양사가 당신만을 위한 영양 프로파일을 생성합니다. 일반적인 식단이 아닌, 당신의 몸에 최적화된 단 하나의 식단.",
  },
  {
    icon: "🥗",
    title: "매주 바뀌는 맞춤형 레시피",
    description:
      "지루할 틈 없이 매주 새롭게 업데이트되는 맞춤 레시피. 1,200개 이상의 검증된 레시피 중 당신의 취향과 건강 목표에 맞는 메뉴를 AI가 자동으로 선별합니다.",
  },
  {
    icon: "🌙",
    title: "새벽 배송 시스템",
    description:
      "매일 아침 문을 열면 바로 있는 신선한 식재료. 산지 직송 재료가 정확한 분량으로 포장되어 새벽 7시 이전에 도착합니다. 낭비 없이, 언제나 신선하게.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold text-sm uppercase tracking-wide mb-3">특장점</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            밀핏만의 3가지 차별점
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            단순한 식단 앱이 아닙니다. 당신을 위해 설계된 AI 기반 건강 식단 플랫폼입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
