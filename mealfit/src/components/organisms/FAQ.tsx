"use client";
import { useState } from "react";

const faqs = [
  {
    question: "밀핏은 어떤 서비스인가요?",
    answer:
      "밀핏(MealFit)은 AI 영양사가 고객의 DNA 및 생활 패턴을 분석하여 개인 맞춤형 건강 식단과 신선한 식재료를 새벽 배송해드리는 서비스입니다. 매주 새로운 레시피와 함께 건강한 식습관을 유지할 수 있도록 도와드립니다.",
  },
  {
    question: "사전 예약을 하면 어떤 혜택이 있나요?",
    answer:
      "사전 예약 고객에게는 출시 당일 가장 먼저 알림 문자를 발송해드립니다. 또한 얼리버드 할인 혜택 및 첫 달 무료 체험 기회가 제공될 예정입니다. 예약은 무료이며 언제든지 취소 가능합니다.",
  },
  {
    question: "식단 목적은 출시 후에도 변경할 수 있나요?",
    answer:
      "네, 가능합니다. 사전 예약 시 선택한 식단 목적(다이어트/벌크업/건강 유지)은 서비스 출시 후 마이페이지에서 언제든지 변경하실 수 있습니다. AI가 변경된 목적에 맞게 식단을 재설계해드립니다.",
  },
  {
    question: "배송 지역과 시간은 어떻게 되나요?",
    answer:
      "현재 수도권(서울, 경기, 인천) 지역을 우선 서비스할 예정이며, 순차적으로 전국으로 확대할 계획입니다. 배송은 매일 새벽 7시 이전에 완료됩니다. 정확한 배송 일정은 출시 시 확정하여 안내드릴 예정입니다.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold text-sm uppercase tracking-wide mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            자주 묻는 질문
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <span className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-green-600 transition-transform ${openIndex === i ? "rotate-45" : ""}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-gray-500 leading-relaxed text-sm">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
