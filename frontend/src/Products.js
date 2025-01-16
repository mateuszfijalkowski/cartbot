import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FilterSidebar from "./FilterSidebar";
import { useLocation } from "react-router-dom";
import CategoryMenu from "./CategoryMenu";

const Products = ({ handleAddToCart, handleToggleFavorite, favorites }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [accessoryIndex, setAccessoryIndex] = useState(0); // Indeks dla slidera akcesoriów
  const categories = [
    "smartphone",
    "laptop",
    "tablet",
    "sluchawki",
    "akcesoria",
    "smartwatch",
  ];
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  useEffect(() => {
    const filterByCategory = (category) => {
      const filtered = products.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    };

    fetch("http://localhost:5000/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);

        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get("category");
        if (category) {
          filterByCategory(category);
        }
      })
      .catch((error) => console.error("Błąd pobierania produktów:", error));
  }, [location.search]);

  const applyFilters = (newFilters) => {
    let filtered = [...products];

    if (newFilters.priceMin) {
      filtered = filtered.filter(
        (product) => product.price >= newFilters.priceMin
      );
    }
    if (newFilters.priceMax) {
      filtered = filtered.filter(
        (product) => product.price <= newFilters.priceMax
      );
    }
    if (newFilters.brand) {
      filtered = filtered.filter(
        (product) => product.brand === newFilters.brand
      );
    }

    setFilteredProducts(filtered);
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );

    setFilteredProducts(filtered);
  };

  const groupProductsByCategory = (products) => {
    return products.reduce((grouped, product) => {
      if (!grouped[product.category]) {
        grouped[product.category] = [];
      }
      grouped[product.category].push(product);
      return grouped;
    }, {});
  };

  const groupedProducts = groupProductsByCategory(filteredProducts);

  // Funkcja do obsługi przesuwania slidera
  const handleSlide = (direction) => {
    const accessories = groupedProducts["akcesoria"] || [];
    const maxIndex = accessories.length - 3; // Liczba maksymalnych przesunięć
    if (direction === "left" && accessoryIndex > 0) {
      setAccessoryIndex(accessoryIndex - 1);
    } else if (direction === "right" && accessoryIndex < maxIndex) {
      setAccessoryIndex(accessoryIndex + 1);
    }
  };

  return (
    <div className="flex">
      <div className="w-1/4 p-4">
        <CategoryMenu categories={categories} />
        <FilterSidebar applyFilters={applyFilters} />
      </div>

      <div className="w-3/4 p-4">
        <h2 className="text-4xl font-bold mb-6 text-white text-center mt-20">
          Nasze Produkty
        </h2>

        <div className="relative w-full mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Szukaj produktu..."
            className="w-full h-14 pl-10 pr-4 py-2 bg-white text-black rounded-full focus:outline-none focus:ring-2 focus:ring-lime-500"
          />
          <i className="absolute left-3 top-1/2 transform -translate-y-1/2 text-lime-600 fa-solid fa-magnifying-glass"></i>
        </div>

        {Object.keys(groupedProducts).map((category) => (
          <div key={category} className="mb-10">
            <h2 className="text-3xl font-semibold text-white mb-4 mt-4">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </h2>

            {category === "akcesoria" ? (
              <div className="relative">
                <div className="flex overflow-hidden">
                  {groupedProducts[category]
                    .slice(accessoryIndex, accessoryIndex + 3)
                    .map((product) => (
                      <div
                        key={product.id}
                        className="w-96 bg-white p-4 border rounded-lg shadow-md transform transition-transform hover:scale-105 duration-300 w-full flex flex-col justify-between mx-2"
                      >
                        <img
                          src={`http://localhost:3000/images/${product.image}`}
                          alt={product.name}
                          className="w-full h-80 object-contain rounded-lg"
                        />
                        <div className="mt-4 text-center flex-grow">
                          <Link
                            to={`/product/${product.id}`}
                            className="text-xl font-semibold mb-2 text-black hover:text-lime-600"
                          >
                            {product.name.split("\n").map((line, index) => (
                              <span key={index}>
                                {line}
                                <br />
                              </span>
                            ))}
                          </Link>
                          <p className="text-gray-600 mb-2">
                            {product.description}
                          </p>
                          <p className="font-bold text-lg">{product.price} zł</p>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <button
                            className="flex-grow bg-lime-600 text-white px-4 py-2 rounded-md hover:bg-lime-500 transition duration-300 mr-4"
                            onClick={() => handleAddToCart(product)}
                          >
                            Dodaj do koszyka
                          </button>
                          <button
                            className={`w-10 h-10 flex items-center justify-center border-2 ${
                              favorites.some((fav) => fav.id === product.id)
                                ? "bg-red-500 text-white"
                                : "border-red-500 text-red-500"
                            } rounded-full hover:bg-red-500 hover:text-white transition duration-300`}
                            onClick={() => handleToggleFavorite(product)}
                          >
                            <i className="fa-solid fa-heart"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
                {/* Przyciski slidera */}
                <button
                  onClick={() => handleSlide("left")}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-lime-600 text-white px-3 py-2 rounded-full shadow hover:bg-lime-500 transition duration-300 z-10"
                  disabled={accessoryIndex === 0}
                >
                  {"<"}
                </button>
                <button
                  onClick={() => handleSlide("right")}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-lime-600 text-white px-3 py-2 rounded-full shadow hover:bg-lime-500 transition duration-300 z-10"
                  disabled={accessoryIndex >= groupedProducts[category].length - 3}
                >
                  {">"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {groupedProducts[category].map((product) => (
                  <div
                    key={product.id}
                    className="w-96 bg-white p-4 border rounded-lg shadow-md transform transition-transform hover:scale-105 duration-300 w-full flex flex-col justify-between"
                  >
                    <img
                      src={`http://localhost:3000/images/${product.image}`}
                      alt={product.name}
                      className="w-full h-80 object-contain rounded-lg"
                    />
                    <div className="mt-4 text-center flex-grow">
                      <Link
                        to={`/product/${product.id}`}
                        className="text-xl font-semibold mb-2 text-black hover:text-lime-600"
                      >
                        {product.name.split("\n").map((line, index) => (
                          <span key={index}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </Link>
                      <p className="text-gray-600 mb-2">
                        {product.description}
                      </p>
                      <p className="font-bold text-lg">{product.price} zł</p>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <button
                        className="flex-grow bg-lime-600 text-white px-4 py-2 rounded-md hover:bg-lime-500 transition duration-300 mr-4"
                        onClick={() => handleAddToCart(product)}
                      >
                        Dodaj do koszyka
                      </button>
                      <button
                        className={`w-10 h-10 flex items-center justify-center border-2 ${
                          favorites.some((fav) => fav.id === product.id)
                            ? "bg-red-500 text-white"
                            : "border-red-500 text-red-500"
                        } rounded-full hover:bg-red-500 hover:text-white transition duration-300`}
                        onClick={() => handleToggleFavorite(product)}
                      >
                        <i className="fa-solid fa-heart"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
