import React, { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";

export default function SearchPanel({ onSearch }) {
  const [destination, setDestination] = useState("Bali, Indonesia");
  const [checkIn, setCheckIn] = useState("12/12/2026");
  const [checkOut, setCheckOut] = useState("15/12/2026");
  const [guests, setGuests] = useState("2 Dewasa, 1 Kamar");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      destination,
      checkIn,
      checkOut,
      guests,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-100 p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        {/* Destinasi / Nama Hotel */}
        <div className="md:col-span-4">
          <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            DESTINASI / NAMA HOTEL
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Mau menginap di mana?"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition"
          />
        </div>

        {/* Check-in */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            CHECK-IN
          </label>
          <div className="relative">
            <input
              type="text"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full h-11 px-3.5 pr-9 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition"
            />
            <Calendar className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Check-out */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            CHECK-OUT
          </label>
          <div className="relative">
            <input
              type="text"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full h-11 px-3.5 pr-9 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition"
            />
            <Calendar className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Tamu & Kamar */}
        <div className="md:col-span-3">
          <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            TAMU &amp; KAMAR
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition"
          >
            <option value="2 Dewasa, 1 Kamar">2 Dewasa, 1 Kamar</option>
            <option value="1 Dewasa, 1 Kamar">1 Dewasa, 1 Kamar</option>
            <option value="2 Dewasa, 2 Anak, 1 Kamar">
              2 Dewasa, 2 Anak, 1 Kamar
            </option>
            <option value="4 Dewasa, 2 Kamar">4 Dewasa, 2 Kamar</option>
          </select>
        </div>

        {/* Cari Button */}
        <div className="md:col-span-1">
          <button
            type="submit"
            className="w-full h-11 bg-[#F97316] hover:bg-orange-600 active:scale-[0.99] text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/25 transition cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Cari</span>
          </button>
        </div>
      </div>
    </form>
  );
}
