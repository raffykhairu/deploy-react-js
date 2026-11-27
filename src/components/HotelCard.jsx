import React, { useState } from "react";
import {
  Heart,
  MapPin,
  Star,
  Waves,
  Utensils,
  Wifi,
  Sparkles,
  Dumbbell,
} from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency";

function FacilityIcon({ name }) {
  const lower = name.toLowerCase();
  if (
    lower.includes("kolam") ||
    lower.includes("pool") ||
    lower.includes("pantai")
  ) {
    return <Waves className="w-3.5 h-3.5 text-slate-400" />;
  }
  if (lower.includes("restoran") || lower.includes("sarapan")) {
    return <Utensils className="w-3.5 h-3.5 text-slate-400" />;
  }
  if (lower.includes("wifi")) {
    return <Wifi className="w-3.5 h-3.5 text-slate-400" />;
  }
  if (lower.includes("kebugaran")) {
    return <Dumbbell className="w-3.5 h-3.5 text-slate-400" />;
  }
  return <Sparkles className="w-3.5 h-3.5 text-slate-400" />;
}

export default function HotelCard({ hotel, onOpenDetail }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />

        {hotel.badge && (
          <span className="absolute top-3 left-3 bg-[#F97316] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm">
            {hotel.badge}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          aria-label="Simpan favorit"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-sm transition cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              liked ? "fill-rose-500 text-rose-500" : "text-slate-500"
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Stars */}
          <div className="flex items-center gap-0.5 mb-1.5">
            {Array.from({ length: hotel.stars }).map((_, idx) => (
              <Star
                key={idx}
                className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
              />
            ))}
          </div>

          {/* Hotel Name */}
          <h3 className="text-base font-bold text-slate-900 leading-snug">
            {hotel.name}
          </h3>

          {/* Location */}
          <p className="flex items-center gap-1 text-xs text-slate-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{hotel.location}</span>
          </p>

          {/* Facilities */}
          <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            {hotel.facilities.map((fac, idx) => (
              <span key={idx} className="inline-flex items-center gap-1">
                <FacilityIcon name={fac} />
                <span>{fac}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Rating & Price Footer */}
        <div className="mt-5 pt-3 border-t border-slate-100">
          <div className="flex items-end justify-between gap-2 mb-3.5">
            {/* Rating */}
            <div>
              <div className="flex items-center gap-1.5">
                <span className="bg-[#1D4ED8] text-white text-xs font-bold px-2 py-0.5 rounded-md">
                  {hotel.rating.toFixed(1)}
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {hotel.ratingText}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {hotel.reviews.toLocaleString("id-ID")} ulasan
              </p>
            </div>

            {/* Price */}
            <div className="text-right">
              {hotel.originalPrice && (
                <p className="text-[11px] text-slate-400 line-through">
                  {formatCurrency(hotel.originalPrice)}
                </p>
              )}
              <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                {formatCurrency(hotel.price)}
              </p>
              <p className="text-[10px] text-slate-400">per malam</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(hotel)}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/50 text-xs sm:text-sm font-semibold text-[#1D4ED8] transition-colors cursor-pointer"
          >
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}
