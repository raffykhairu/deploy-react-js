import React from "react";
import { Plane } from "lucide-react";

export default function Promo({ onExplorePromo }) {
  return (
    <section id="promo" className="py-8 pb-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#FB923C] p-8 sm:p-12 text-white shadow-lg shadow-orange-500/15">
          <div className="pointer-events-none absolute -right-12 -top-16 w-72 h-72 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute right-10 -bottom-24 w-64 h-64 rounded-full bg-amber-300/20" />
          <Plane className="pointer-events-none absolute right-8 sm:right-14 bottom-7 sm:bottom-10 w-12 h-12 sm:w-16 sm:h-16 text-white/30 rotate-12" />

          <div className="relative z-10 max-w-lg">
            <p className="text-[11px] font-bold uppercase tracking-widest text-orange-100 mb-2">
              PENAWARAN TERBATAS
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight mb-3">
              Liburan lebih hemat,
              <br />
              cerita lebih banyak.
            </h2>
            <p className="text-xs sm:text-sm text-orange-50/95 leading-relaxed mb-6 max-w-md">
              Nikmati promo pilihan untuk hotel favorit. Rencanakan perjalanan
              Anda mulai hari ini.
            </p>
            <button
              type="button"
              onClick={onExplorePromo}
              className="bg-white text-[#EA580C] hover:bg-orange-50 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-sm transition cursor-pointer"
            >
              Jelajahi promo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
