import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, removeFromCart }) => {
  if (cart.length === 0) {
    return <p className="text-white">Twój koszyk jest pusty.</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-white text-3xl font-bold mb-6 text-center">
      <i className="fas fa-shopping-cart mr-2"></i>Twój Koszyk</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
            <div className="flex items-center">
              <img
                src={`http://localhost:5000/images/${item.image}`} // Zmiana ścieżki do obrazu
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p>{item.price} zł</p>
                {/* Wyświetlanie ilości produktów */}
                <p>Ilość: {item.quantity}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
                onClick={() => removeFromCart(item)}
              >
                Usuń
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Dodajemy przycisk "Przejdź do kasy" */}
      <div className="mt-6 text-center space-x-2">
        <Link to="/checkout">
          <button className="mt-4 w-40 bg-lime-600 text-white py-2 rounded-md hover:bg-lime-500 transition duration-300">
            Przejdź do kasy
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
