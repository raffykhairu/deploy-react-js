import React, { useState, useMemo } from "react";
import { SlidersHorizontal } from "lucide-react";
import SectionTitle from "./SectionTitle";
import HotelCard from "./HotelCard";

export default function HotelList({
  hotels,
  filterCity,
  onOpenDetail,
  onResetFilter,
}) {
  const [minRating, setMinRating] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");

  const processedHotels = useMemo(() => {
    let list = [...hotels];

    if (minRating === "9") {
      list = list.filter((h) => h.rating >= 9.0);
    } else if (minRating === "8.5") {
      list = list.filter((h) => h.rating >= 8.5);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => a.recommendedRank - b.recommendedRank);
    }

    return list;
  }, [hotels, minRating, sortBy]);

  const isFilteredByCity = Boolean(filterCity && filterCity.trim());

  return (
    <section id="hotel" className="py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow={isFilteredByCity ? undefined : "PILIHAN UNTUK ANDA"}
          title={
            isFilteredByCity
              ? `Hotel pilihan: ${filterCity.trim()}`
              : "Rekomendasi penginapan"
          }
          subtitle="Akomodasi pilihan dengan ulasan dan harga terbaik."
        />

        {/* Filter & Sort Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs px-4 py-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p className="text-xs sm:text-sm text-slate-600">
              <span className="font-bold text-slate-900">
                {processedHotels.length} penginapan
              </span>{" "}
              ditemukan
            </p>
            {isFilteredByCity && (
              <button
                type="button"
                onClick={onResetFilter}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
              >
                Tampilkan semua kota
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Rating Filter */}
            <div className="inline-flex items-center gap-1.5 border border-slate-200 rounded-xl px-3 py-1.5 bg-white">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs text-slate-500">Rating</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="text-xs font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="all">Semua</option>
                <option value="9">9.0+ Luar biasa</option>
                <option value="8.5">8.5+ Sangat baik</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div className="inline-flex items-center gap-1.5 border border-slate-200 rounded-xl px-3 py-1.5 bg-white">
              <span className="text-xs text-slate-500">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="recommended">Rekomendasi</option>
                <option value="price-asc">Harga terendah</option>
                <option value="price-desc">Harga tertinggi</option>
                <option value="rating-desc">Rating tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid of Hotel Cards */}
        {processedHotels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processedHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center">
            <p className="text-base font-bold text-slate-800">
              Penginapan tidak ditemukan
            </p>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Coba ubah kata kunci destinasi atau atur ulang filter pencarian.
            </p>
            <button
              type="button"
              onClick={onResetFilter}
              className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-blue-800 transition cursor-pointer"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
