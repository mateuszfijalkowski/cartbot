import React, { useState } from "react";

const CategoryMenu = ({ categories }) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const handleMouseEnter = () => {
    setIsDropdownVisible(true);
  };

  const handleMouseLeave = () => {
    setIsDropdownVisible(false);
  };

  return (
    <div
      className="relative z-50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Przycisk Kategorie */}
      <button className="absolute top-24 w-full bg-zinc-800 text-lime-500 py-2 px-4 rounded-md hover:bg-lime-500 hover:text-white transition duration-300 text-xl">
      <i class="fa-solid fa-list mr-2"></i>Kategorie
      </button>
      {/* Lista kategorii */}
      {isDropdownVisible && (
        <ul className="absolute left-0 top-32 bg-white rounded-lg shadow-md mt-2 z-50 w-full">
          {categories.map((category) => (
            <li key={category} className="p-2 hover:bg-lime-200">
              <a
                href={`/products?category=${category}`}
                className="text-black font-semibold block transition duration-300 hover:text-lime-700"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CategoryMenu;
