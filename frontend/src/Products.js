import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FilterSidebar from './FilterSidebar'; // Komponent do filtrowania

const Products = ({ handleAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: 'all', // Domyślnie pokazujemy wszystkie produkty
    priceMin: 0,
    priceMax: 10000,
  });

  useEffect(() => {
    // Pobieranie produktów z backendu
    fetch('http://localhost:5000/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data); // Na początku wyświetlamy wszystkie produkty
      })
      .catch((error) => console.error('Błąd pobierania produktów:', error));
  }, []);
  

  // Funkcja do stosowania filtrów
  const applyFilters = (newFilters) => {
    setFilters(newFilters);

    let filtered = [...products];

    // Filtrujemy po cenie
    if (newFilters.priceMin) {
      filtered = filtered.filter((product) => product.price >= newFilters.priceMin);
    }
    if (newFilters.priceMax) {
      filtered = filtered.filter((product) => product.price <= newFilters.priceMax);
    }
    
    // Filtrujemy po kategorii
    if (newFilters.category && newFilters.category !== 'all') {
      filtered = filtered.filter((product) => product.category === newFilters.category);
    }

    // Filtrujemy po marce (jeśli dostępna)
    if (newFilters.brand) {
      filtered = filtered.filter((product) => product.brand === newFilters.brand);
    }

    setFilteredProducts(filtered);
  };

  return (
    <div className="flex">
      <div className="w-1/4 p-4">
        {/* Sidebar z filtrami */}
        <FilterSidebar applyFilters={applyFilters} />
      </div>

      <div className="w-3/4 p-4">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">Nasze Produkty</h2>
        <div className="grid grid-cols-3 gap-4">
          {/* Wyświetlanie przefiltrowanych produktów */}
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="w-96 bg-white p-4 border rounded-lg shadow-md transform transition-transform hover:scale-105 duration-300"
            >
              <img
                src={`http://localhost:3000/images/${product.image}`} // Dynamiczny link do obrazu
                alt={product.name}
                className="w-full h-80 object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                {/* Przycisk z nazwą produktu, który przekierowuje na stronę szczegółów */}
                <Link
                  to={`/product/${product.id}`}
                  className="text-xl font-semibold mb-2 text-black hover:text-lime-600"
                >
                  {product.name}
                </Link>
                <p className="text-gray-600 mb-2">{product.description}</p>
                <p className="font-bold text-lg">{product.price} zł</p>
                <button
                  className="mt-4 w-full bg-lime-600 text-white py-2 rounded-md hover:bg-lime-500 transition duration-300"
                  onClick={() => handleAddToCart(product)}
                >
                  Dodaj do koszyka
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
