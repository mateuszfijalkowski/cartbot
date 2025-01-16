import React, { useState } from 'react';

const FilterSidebar = ({ applyFilters }) => {
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 10000,
    brand: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApplyFilters = () => {
    applyFilters(filters); // Przekazujemy filtry do głównego komponentu
  };

  const handleClearFilters = () => {
    // Resetujemy filtry do domyślnych wartości
    setFilters({
      priceMin: 0,
      priceMax: 10000,
      brand: '',
    });
    applyFilters({
      priceMin: 0,
      priceMax: 10000,
      brand: '',
    });
  };

  return (
    <div className="bg-zinc-800 text-white p-4 rounded-md w-full relative z-10 mt-36">
      <h3 className="text-xl font-bold mb-4"><i class="fa-solid fa-filter mr-2"></i>Filtry</h3>

      {/* Cena minimalna */}
      <div className="mb-4">
        <label className="block">Cena minimalna</label>
        <input
          type="range"
          name="priceMin"
          min="0"
          max="10000"
          value={filters.priceMin}
          onChange={handleChange}
          className="w-full h-2 bg-gray-600 rounded-lg cursor-pointer"
        />
        <p>Od: {filters.priceMin} zł</p>
      </div>

      {/* Cena maksymalna */}
      <div className="mb-4">
        <label className="block">Cena maksymalna</label>
        <input
          type="range"
          name="priceMax"
          min="0"
          max="10000"
          value={filters.priceMax}
          onChange={handleChange}
          className="w-full h-2 bg-gray-600 rounded-lg cursor-pointer"
        />
        <p>Do: {filters.priceMax} zł</p>
      </div>

      {/* Marka */}
      <div className="mb-4">
        <label className="block">Marka</label>
        <select
          name="brand"
          value={filters.brand}
          onChange={handleChange}
          className="w-full p-2 bg-zinc-800 rounded-lg border border-lime-600"
        >
          <option value="">Wybierz markę</option>
          <option value="apple">Apple</option>
          <option value="samsung">Samsung</option>
          <option value="asus">Asus</option>
          <option value="xiaomi">Xiaomi</option>
          <option value="garmin">Garmin</option>
          <option value="TECH-PROTECT">TECH-PROTECT</option>
        </select>
      </div>

      {/* Przycisk do zastosowania filtrów */}
      <button
        onClick={handleApplyFilters}
        className="bg-lime-600 w-full p-2 rounded-md text-white hover:bg-lime-500"
      >
        Zastosuj filtry
      </button>

      {/* Przycisk do wyczyszczenia filtrów */}
      <button
        onClick={handleClearFilters}
        className="bg-red-600 w-full p-2 rounded-md text-white hover:bg-red-500 mt-4"
      >
        Wyczyść filtry
      </button>
    </div>
  );
};

export default FilterSidebar;
