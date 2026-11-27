import React, { useState } from "react";
import { X, MapPin, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency";

export default function HotelDetailModal({ hotel, onClose }) {
  const [booked, setBooked] = useState(false);

  if (!hotel) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Top Image */}
        <div className="relative h-60 sm:h-64 bg-slate-200">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-slate-700 flex items-center justify-center shadow-md transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-7">
          {/* Rating Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-[#1D4ED8] text-white text-xs font-bold px-2.5 py-1 rounded-md">
              {hotel.rating.toFixed(1)}
            </span>
            <span className="text-sm font-semibold text-slate-700">
              {hotel.ratingText}
            </span>
          </div>

          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {hotel.name}
          </h3>
          <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>{hotel.location}</span>
          </p>

          <div className="mt-6">
            <p className="text-xs font-bold text-slate-800 mb-2.5">
              Fasilitas unggulan
            </p>
            <div className="flex flex-wrap gap-2">
              {hotel.facilities.map((facility, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#1D4ED8] text-xs font-semibold"
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>

          {/* Price & CTA Footer */}
          <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400">Harga mulai dari</p>
              <p className="text-2xl font-extrabold text-slate-900 leading-tight mt-0.5">
                {formatCurrency(hotel.price)}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                per malam · data simulasi
              </p>
            </div>

            {booked ? (
              <div className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs sm:text-sm font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Pesana berhasil!</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/25 transition cursor-pointer"
              >
                Pesan sekarang
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
