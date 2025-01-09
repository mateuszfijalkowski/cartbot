import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FilterSidebar from './FilterSidebar';
import Chatbot from './Chatbot';
import { Link } from 'react-router-dom';
import CategoryMenu from "./CategoryMenu";

const ProductsPage = ({ handleAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 10000,
    brand: '',
  });
  const [loading, setLoading] = useState(true); // Stan ładowania
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(''); // Aktywna kategoria
  const categories = ["smartphone", "laptop", "tablet", "sluchawki", "akcesoria", "smartwatch"];

  useEffect(() => {
    // Pobieranie produktów z backendu
    fetch('http://localhost:5000/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false); // Produkty załadowane

        // Obsługa kategorii z parametrów URL
        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get('category');
        if (category) {
          setActiveCategory(category);
          filterByCategory(data, category);
        }
      })
      .catch((error) => {
        console.error('Błąd pobierania produktów:', error);
        setLoading(false); // Wyłączenie stanu ładowania w razie błędu
      });
  }, [location.search]);

  const filterByCategory = (products, category) => {
    const filtered = products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
    setFilteredProducts(filtered);
  };

  const applyFilters = (newFilters) => {
    setFilters(newFilters);

    let filtered = [...products];

    if (activeCategory) {
      filtered = filtered.filter(
        (product) => product.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (newFilters.priceMin) {
      filtered = filtered.filter((product) => product.price >= newFilters.priceMin);
    }
    if (newFilters.priceMax) {
      filtered = filtered.filter((product) => product.price <= newFilters.priceMax);
    }
    if (newFilters.brand) {
      filtered = filtered.filter((product) => product.brand === newFilters.brand);
    }

    setFilteredProducts(filtered);
  };

  const clearFilters = () => {
    setFilters({
      priceMin: 0,
      priceMax: 10000,
      brand: '',
    });
    setFilteredProducts(products);
    setActiveCategory(''); // Reset kategorii
  };

  if (loading) {
    return <p className="text-center text-white">Ładowanie produktów...</p>;
  }

  return (
    <div className="flex">
      <div className="w-1/4 p-4">
        {/* Przycisk Kategorie */}
        <CategoryMenu categories={categories} />
        {/* Sidebar z filtrami */}
        <FilterSidebar applyFilters={applyFilters} clearFilters={clearFilters} />
      </div>
  
      <div className="w-3/4 p-4">
        <h2 className="text-4xl font-bold mb-6 text-white text-center mt-20">
          {activeCategory ? `Produkty w kategorii: ${activeCategory}` : "Nasze Produkty"}
        </h2>
  
        {filteredProducts.length === 0 ? (
          <p className="text-white text-center text-2xl">
            Brak produktów pasujących do wybranych filtrów.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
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
                  <p className="text-gray-600 mb-2">{product.description}</p>
                  <p className="font-bold text-lg">{product.price} zł</p>
                </div>
                <button
                  className="mt-4 w-full bg-lime-600 text-white py-2 rounded-md hover:bg-lime-500 transition duration-300"
                  onClick={() => handleAddToCart(product)}
                >
                  Dodaj do koszyka
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
  
      <Chatbot />
    </div>
  );
};

export default ProductsPage;
