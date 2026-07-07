"use client";
import { useState } from "react";

type FormData = {
  name: string;
  phone: string;
  goal: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function ReservationForm() {
  const [form, setForm] = useState<FormData>({ name: "", phone: "", goal: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showModal, setShowModal] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "이름을 입력해주세요.";
    if (!form.phone.trim()) {
      newErrors.phone = "휴대폰 번호를 입력해주세요.";
    } else if (!/^[0-9]{10,11}$/.test(form.phone.replace(/-/g, ""))) {
      newErrors.phone = "올바른 휴대폰 번호를 입력해주세요. (숫자만)";
    }
    if (!form.goal) newErrors.goal = "식단 목적을 선택해주세요.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setForm((prev) => ({ ...prev, phone: value }));
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setShowModal(true);
  };

  const goals = [
    { value: "diet", label: "다이어트" },
    { value: "bulk", label: "벌크업" },
    { value: "health", label: "건강 유지" },
  ];

  return (
    <section id="reservation" className="py-24 bg-green-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-700 to-green-500 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-500 rounded-full opacity-30 blur-3xl" />

      <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            지금 사전 예약하세요
          </h2>
          <p className="text-green-100">
            무료 · 출시 당일 알림 문자 발송 · 언제든 취소 가능
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col gap-5" noValidate>
          {/* 이름 */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              이름 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="홍길동"
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                errors.name ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-green-500"
              }`}
            />
            {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* 휴대폰 번호 */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              휴대폰 번호 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="01012345678 (숫자만)"
              value={form.phone}
              onChange={handlePhoneChange}
              maxLength={11}
              className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                errors.phone ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-green-500"
              }`}
            />
            {errors.phone && <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
          </div>

          {/* 식단 목적 */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              식단 목적 <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-3">
              {goals.map((g) => (
                <label
                  key={g.value}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer text-sm font-medium transition-all ${
                    form.goal === g.value
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="goal"
                    value={g.value}
                    checked={form.goal === g.value}
                    onChange={() => {
                      setForm((prev) => ({ ...prev, goal: g.value }));
                      if (errors.goal) setErrors((prev) => ({ ...prev, goal: undefined }));
                    }}
                    className="sr-only"
                  />
                  {g.label}
                </label>
              ))}
            </div>
            {errors.goal && <p className="mt-1.5 text-xs text-red-500">{errors.goal}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-200 mt-2"
          >
            신청하기
          </button>

          <p className="text-center text-xs text-gray-400">
            개인정보는 서비스 출시 알림 발송 목적으로만 사용됩니다.
          </p>
        </form>
      </div>

      {/* 완료 모달 */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">사전 예약이 완료되었습니다!</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              출시 당일 알림 문자를 보내드립니다.<br />
              밀핏과 함께 건강한 식습관을 시작하세요.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
