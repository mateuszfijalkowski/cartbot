// frontend/src/Products.js
import React, { useState, useEffect } from 'react';

const Products = ({ handleAddToCart }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/products')
            .then(response => response.json())
            .then(data => setProducts(data))
            .catch(error => console.error('Błąd pobierania produktów:', error));
    }, []);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Nasze Produkty</h1>
            <div className="flex flex-wrap justify-center gap-8">
                {products.map(product => (
                    <div key={product.id} className="w-64 bg-white p-4 border rounded-lg shadow-md transform transition-transform hover:scale-105 duration-300">
                        <img
                            src="https://via.placeholder.com/300x200"
                            alt={product.name}
                            className="w-full h-40 object-cover rounded-t-lg"
                        />
                        <div className="mt-4 text-center">
                            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                            <p className="text-gray-600 mb-2">{product.description}</p>
                            <p className="font-bold text-lg">{product.price} zł</p>
                            <button
                                className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-300"
                                onClick={() => handleAddToCart(product)}
                            >
                                Dodaj do koszyka
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
