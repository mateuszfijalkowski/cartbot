import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Cart = ({ cart, removeFromCart }) => {
  const [showMessage, setShowMessage] = useState('') // Stan powiadomienia
  const calculateTotalPrice = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2)
  }
  const navigate = useNavigate() // Używamy useNavigate do nawigacji

  
  const handleRemoveFromCart = (item) => {
    removeFromCart(item); // Usuwamy przedmiot z koszyka
    setShowMessage(`${item.name} został usunięty z koszyka!`); // Wyświetlamy powiadomienie
    setTimeout(() => {
      setShowMessage(''); // Ukrywamy powiadomienie po 1,5 sekundy
    }, 1500);
  };
  const handleBackToStore = () => {
    navigate('/') // Przekierowanie do strony głównej z produktami
  }

  return (
    <div className="p-4">
      {/* Wyświetlanie powiadomienia o usunięciu produktu */}
      {showMessage && (
        <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 bg-gray-900 z-50">
          <div className="bg-red-600 text-white py-4 px-6 rounded-md shadow-md w-72 text-center">
            <i className="fa-solid fa-face-frown text-3xl"></i>
            <p>{showMessage}</p>
          </div>
        </div>
      )}

      <h1 className="text-white text-3xl font-bold mb-6 text-center mt-20">
        <i className="fas fa-shopping-cart mr-2"></i> Twój Koszyk
      </h1>
      <div className="space-y-4">
        {cart.length === 0 ? (
          <p className="text-white text-center text-5xl py-9 mt-20">Twój koszyk jest pusty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
              <div className="flex items-center">
                <img
                  src={`http://localhost:3000/images/${item.image}`} // Zmiana ścieżki do obrazu
                  alt={item.name}
                  className="w-60 h-60 object-contain rounded-lg"
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-lime-600">{item.name}</h3>
                  <p>{item.price} zł</p>
                  <p>Ilość: {item.quantity}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
                  onClick={() => handleRemoveFromCart(item)} // Wywołanie funkcji do usuwania
                >
                  Usuń
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dodajemy przycisk "Przejdź do kasy" oraz "Wróć do produktów" */}
      <div className="mt-6 text-center space-x-2">
        <div className="font-bold text-lg text-white">Całkowita cena: {calculateTotalPrice()} zł</div>
        <Link to="/checkout">
          <button className="bg-lime-600 text-white py-2 px-6 rounded-md hover:bg-lime-500 transition duration-300 mr-2 mt-4">
            Przejdź do kasy
          </button>
        </Link>
        <button
          onClick={handleBackToStore}
          className="bg-black text-white py-2 px-6 rounded-md hover:bg-lime-500 transition duration-300 mr-2 mt-4"
        >
          Wróć do produktów
        </button>
      </div>
    </div>
  );
};

export default Cart
