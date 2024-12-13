// frontend/src/Cart.js
import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, removeFromCart }) => {
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Koszyk</h2>
            {cart.length === 0 ? (
                <p>Twój koszyk jest pusty.</p>
            ) : (
                <div>
                    {cart.map((product, index) => (
                        <div key={index} className="flex items-center justify-between border p-4 mb-4 rounded-lg shadow-md">
                            <div className="flex-1">
                                <h3 className="font-semibold">{product.name}</h3>
                                <p>{product.description}</p>
                                <p className="font-bold">{product.price} zł</p>
                            </div>
                            <button
                                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-300"
                                onClick={() => removeFromCart(product)}
                            >
                                Usuń
                            </button>
                        </div>
                    ))}
                    <hr />
                    <div className="mt-4">
                        <p className="text-xl font-semibold">
                            Razem: {cart.reduce((total, product) => total + product.price, 0)} zł
                        </p>
                    </div>
                    <Link to="/checkout" className="mt-4 block w-full bg-yellow-500 text-white py-2 rounded-md text-center hover:bg-yellow-600 transition duration-300">
                        Przejdź do kasy
                    </Link>
                </div>
            )}
            <div className="cart">
                {cart.length === 0 ? (
                    <p>Twój koszyk jest pusty</p>
                ) : (
                    <ul>
                        {cart.map((item, index) => (
                            <li key={index}>
                                {item.name} - {item.price} zł
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>

    );
};

export default Cart;
