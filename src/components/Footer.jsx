import React from "react";

export default function Footer() {
  return (
    <footer
      id="bantuan"
      className="bg-[#0F235B] text-blue-100 pt-12 pb-8 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-5">
            <a
              href="#"
              className="inline-block text-xl font-extrabold text-white tracking-tight"
            >
              jelajah<span className="text-[#F97316]">.</span>
            </a>
            <p className="text-xs sm:text-sm text-blue-200/80 leading-relaxed mt-3 max-w-xs">
              Teman perjalanan untuk menemukan penginapan yang tepat, nyaman,
              dan sesuai anggaran.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3.5">
              Jelajahi
            </h4>
            <ul className="space-y-2.5 text-xs text-blue-200/80">
              <li>
                <a href="#hotel" className="hover:text-white transition-colors">
                  Hotel Indonesia
                </a>
              </li>
              <li>
                <a href="#promo" className="hover:text-white transition-colors">
                  Promo hotel
                </a>
              </li>
              <li>
                <a
                  href="#destinasi"
                  className="hover:text-white transition-colors"
                >
                  Destinasi populer
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3.5">
              Bantuan
            </h4>
            <ul className="space-y-2.5 text-xs text-blue-200/80">
              <li>
                <a
                  href="#bantuan"
                  className="hover:text-white transition-colors"
                >
                  Pusat bantuan
                </a>
              </li>
              <li>
                <a
                  href="#bantuan"
                  className="hover:text-white transition-colors"
                >
                  Cara pemesanan
                </a>
              </li>
              <li>
                <a
                  href="#bantuan"
                  className="hover:text-white transition-colors"
                >
                  Kebijakan pembatalan
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3.5">
              Hubungi kami
            </h4>
            <p className="text-xs text-blue-200/80">Senin–Minggu, 24 jam</p>
            <p className="text-sm font-bold text-white mt-1.5">0800-123-456</p>
          </div>
        </div>

        <div className="pt-6 text-center text-[11px] text-blue-200/60">
          © 2026 Jelajah. Demo Front End untuk pembelajaran.
        </div>
      </div>
    </footer>
  );
}
