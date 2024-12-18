import React, { useState } from 'react';

const FilterSidebar = ({ applyFilters }) => {
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 10000,
    category: '',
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

  return (
    <div className="bg-gray-800 text-white p-4 rounded-md w-96">
      <h3 className="text-xl font-bold mb-4">Filtry</h3>
      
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

      {/* Kategoria */}
      <div className="mb-4">
        <label className="block">Kategoria</label>
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="w-full p-2 bg-gray-700 rounded-md"
        >
          <option value="">Wybierz kategorię</option>
          <option value="smartphone">Smartfony</option>
          <option value="laptop">Laptopy</option>
          <option value="tablet">Tablety</option>
        </select>
      </div>

      {/* Marka */}
      <div className="mb-4">
        <label className="block">Marka</label>
        <select
          name="brand"
          value={filters.brand}
          onChange={handleChange}
          className="w-full p-2 bg-gray-700 rounded-md"
        >
          <option value="">Wybierz markę</option>
          <option value="apple">Apple</option>
          <option value="samsung">Samsung</option>
          <option value="asus">Asus</option>
        </select>
      </div>

      {/* Przycisk do zastosowania filtrów */}
      <button
        onClick={handleApplyFilters}
        className="bg-lime-600 w-full p-2 rounded-md text-white hover:bg-lime-500"
      >
        Zastosuj filtry
      </button>
    </div>
  );
};

export default FilterSidebar;
