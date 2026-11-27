import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import HotelList from "./components/HotelList";
import Promo from "./components/Promo";
import Footer from "./components/Footer";
import HotelDetailModal from "./components/HotelDetailModal";
import { hotels as allHotels } from "./data";

export default function App() {
  const [filterKeyword, setFilterKeyword] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const handleSearch = ({ destination }) => {
    const cleaned = destination.trim();
    // Jika diisi "Bali, Indonesia" (default awal) atau kosong, tampilkan semua atau filter sesuai input
    if (!cleaned || cleaned.toLowerCase() === "bali, indonesia") {
      setFilterKeyword("");
    } else {
      setFilterKeyword(cleaned);
    }

    const hotelSection = document.getElementById("hotel");
    if (hotelSection) {
      hotelSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectCity = (city) => {
    setFilterKeyword(city);
    if (city) {
      const hotelSection = document.getElementById("hotel");
      if (hotelSection) {
        hotelSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const filteredHotels = useMemo(() => {
    const query = filterKeyword.trim().toLowerCase();
    if (!query) return allHotels;

    return allHotels.filter(
      (hotel) =>
        hotel.city.toLowerCase().includes(query) ||
        hotel.location.toLowerCase().includes(query) ||
        hotel.name.toLowerCase().includes(query),
    );
  }, [filterKeyword]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header onResetFilter={() => setFilterKeyword("")} />

      <main className="flex-1">
        <Hero onSearch={handleSearch} />
        <Destinations
          onSelectCity={handleSelectCity}
          selectedCity={filterKeyword}
        />
        <HotelList
          hotels={filteredHotels}
          filterCity={filterKeyword}
          onOpenDetail={(hotel) => setSelectedHotel(hotel)}
          onResetFilter={() => setFilterKeyword("")}
        />
        <Promo
          onExplorePromo={() => {
            setFilterKeyword("");
            const hotelSection = document.getElementById("hotel");
            if (hotelSection) {
              hotelSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
        />
      </main>

      <Footer />

      <HotelDetailModal
        hotel={selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </div>
  );
}
