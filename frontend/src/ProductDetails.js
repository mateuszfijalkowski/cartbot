import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const ProductDetails = ({ handleAddToCart }) => {
  const { id } = useParams() // Używamy useParams, aby uzyskać ID produktu z URL
  const [product, setProduct] = useState(null)
  const navigate = useNavigate() // Używamy useNavigate do nawigacji

  useEffect(() => {
    // Pobieramy szczegóły produktu z backendu
    fetch(`http://localhost:5000/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error('Błąd pobierania produktu:', error))
  }, [id])

  const handleAddToCartClick = () => {
    if (product) {
      handleAddToCart(product) // Dodajemy produkt do koszyka
    }
  }

  const handleBackClick = () => {
    navigate('/') // Przekierowanie do strony głównej z produktami
  }

  if (!product) {
    return <p>Ładowanie...</p>
  }

  const description = JSON.parse(product.detailed_description) // Parsowanie szczegółowego opisu (jeśli jest w formacie JSON)

  return (
    <div className="p-4 max-w-4xl mx-auto text-white mt-20">
      <h2 className="text-3xl font-bold mb-6">{product.name}</h2>

      <div className="flex justify-center mb-6">
        <img
          src={`http://localhost:3000/images/${product.image}`}
          alt={product.name}
          className="w-full h-80 object-contain rounded-lg"
        />
      </div>

      <div className="space-y-4 mb-6">
        <h3 className="text-3xl font-semibold">Szczegóły produktu:</h3>
        {/* Wyświetlamy szczegółowy opis produktu */}
        <div className="space-y-2">
          {Object.keys(description).map((key, index) => (
            <div key={index} className="mb-2">
              <p className="font-bold text-xl">{key}:</p>
              <p className="text-lg">{description[key]}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-2xl font-bold underline underline-offset-4 mb-6">
        {product.price} zł
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={handleAddToCartClick}
          className="bg-lime-600 text-white py-2 px-6 rounded-md hover:bg-lime-500 transition duration-300"
        >
          Dodaj do koszyka
        </button>
        <button
          onClick={handleBackClick}
          className="bg-black text-white py-2 px-6 rounded-md hover:bg-lime-500 transition duration-300"
        >
          Wróć do produktów
        </button>
      </div>
    </div>
  )
}

export default ProductDetails
