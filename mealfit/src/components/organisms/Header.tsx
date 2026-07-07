"use client";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl">🥗</span>
            <span className="text-xl font-bold text-gray-900">밀핏</span>
            <span className="text-xs text-gray-400 font-normal">MealFit</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-green-600 transition-colors">
              특장점
            </a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-green-600 transition-colors">
              FAQ
            </a>
          </nav>

          <a
            href="#reservation"
            className="hidden md:block text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors px-5 py-2.5 rounded-full"
          >
            사전 예약하기
          </a>

          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴 열기"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <a href="#features" className="text-sm text-gray-600" onClick={() => setMenuOpen(false)}>특장점</a>
              <a href="#faq" className="text-sm text-gray-600" onClick={() => setMenuOpen(false)}>FAQ</a>
              <a
                href="#reservation"
                className="text-sm font-medium text-white bg-green-600 px-4 py-2.5 rounded-full text-center"
                onClick={() => setMenuOpen(false)}
              >
                사전 예약하기
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
