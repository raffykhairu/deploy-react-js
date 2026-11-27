import React from "react";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { destinations } from "../data";

export default function Destinations({ onSelectCity, selectedCity }) {
  return (
    <section id="destinasi" className="py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="JELAJAHI INDONESIA"
          title="Destinasi populer"
          subtitle="Temukan tempat menarik untuk perjalanan berikutnya."
          rightContent={
            <button
              type="button"
              onClick={() => onSelectCity("")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-blue-800 transition-colors cursor-pointer"
            >
              <span>{selectedCity ? "Reset filter" : "Lihat semua"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((item) => {
            const isSelected =
              selectedCity &&
              selectedCity.toLowerCase() === item.name.toLowerCase();

            return (
              <div
                key={item.id}
                onClick={() => onSelectCity(isSelected ? "" : item.name)}
                className={`group relative h-56 rounded-2xl overflow-hidden cursor-pointer bg-slate-200 shadow-sm hover:shadow-md transition-all ${
                  isSelected ? "ring-3 ring-[#1D4ED8]" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

                {item.popular && (
                  <span className="absolute top-3.5 right-3.5 bg-[#F97316] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
                    Terpopuler
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-200 mt-0.5">
                    {item.properties}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
