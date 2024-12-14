// frontend/src/Checkout.js
import React, { useState } from 'react';

const Checkout = ({ cart }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Zamówienie zostało złożone!');
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h2 className="text-white text-3xl font-bold mb-6">Podsumowanie zamówienia</h2>
            <div>
                <h3 className="text-white text-2xl mb-4">
                <i className="fas fa-shopping-cart mr-2"></i>Produkty w koszyku:</h3>
                {cart.map((product) => (
                    <div key={product.id} className="text-white mb-2">
                        <p>{product.name} - {product.price} zł</p>
                    </div>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="mt-4">
                <div className="mb-4">
                    <label className="text-white block text-lg font-medium mb-2">
                        Imię i nazwisko
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="text-black w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <div className="mb-4">
                    <label className="text-white block text-lg font-medium mb-2">
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="text-black w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <div className="mb-4">
                    <label className="text-white block text-lg font-medium mb-2">
                        Adres
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="text-black w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <button
                    type="submit"
                    className="bg-lime-600 text-white px-4 py-2 rounded-md w-full mt-4 hover:bg-lime-500 transition duration-300"
                >
                    Złóż zamówienie
                </button>
            </form>
        </div>
    );
};

export default Checkout;
