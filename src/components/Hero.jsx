import React from "react";
import { ShieldCheck, Headphones, Tag, Clock } from "lucide-react";
import SearchPanel from "./SearchPanel";

export default function Hero({ onSearch }) {
  return (
    <section className="pt-4 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-[#132968] min-h-[390px] sm:min-h-[420px] flex flex-col justify-between p-7 sm:p-12 pb-20 sm:pb-24">
          {/* Background Image with Navy Gradient Overlay */}
          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80"
            alt="Resort Pool"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F235B]/95 via-[#162F73]/85 to-[#1E3A8A]/45" />

          {/* Top Content */}
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-medium text-blue-100 mb-6">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span>Waktunya liburan, waktunya hemat</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-[1.15] tracking-tight mb-4">
              Temukan tempat
              <br />
              istirahat <span className="text-[#F97316]">terbaik.</span>
            </h1>

            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-md mb-7">
              Jelajahi ribuan hotel dan penginapan pilihan untuk perjalanan yang
              lebih berkesan.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-blue-100/90 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-300" />
                <span>Harga transparan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-blue-300" />
                <span>Bantuan 24/7</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-blue-300" />
                <span>Promo setiap hari</span>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping SearchPanel */}
        <div className="relative z-20 -mt-12 sm:-mt-14 px-2 sm:px-6">
          <SearchPanel onSearch={onSearch} />
        </div>
      </div>
    </section>
  );
}
