import React from "react";

export default function Header({ onResetFilter }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (onResetFilter) onResetFilter();
          }}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white font-extrabold text-base flex items-center justify-center shadow-sm">
            J
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            jelajah<span className="text-[#F97316]">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="#hotel" className="text-[#1D4ED8] font-semibold">
            Hotel
          </a>
          <a
            href="#destinasi"
            className="hover:text-slate-900 transition-colors"
          >
            Destinasi
          </a>
          <a href="#promo" className="hover:text-slate-900 transition-colors">
            Promo
          </a>
          <a href="#bantuan" className="hover:text-slate-900 transition-colors">
            Pusat Bantuan
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="hidden sm:inline-flex text-xs font-medium text-slate-500 hover:text-slate-800 px-2.5 py-2 transition-colors"
          >
            Daftarkan properti
          </button>
          <button
            type="button"
            className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg px-3.5 py-2 transition-colors"
          >
            Masuk
          </button>
          <button
            type="button"
            className="text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-blue-800 rounded-lg px-4 py-2 shadow-sm transition-colors"
          >
            Buat akun
          </button>
        </div>
      </div>
    </header>
  );
}
