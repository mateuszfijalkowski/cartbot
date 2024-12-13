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
            <h2 className="text-3xl font-bold mb-6">Podsumowanie zamówienia</h2>
            <div>
                <h3 className="text-2xl mb-4">Produkty w koszyku:</h3>
                {cart.map((product) => (
                    <div key={product.id} className="mb-2">
                        <p>{product.name} - {product.price} zł</p>
                    </div>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="mt-4">
                <div className="mb-4">
                    <label className="block text-lg font-medium mb-2">
                        Imię i nazwisko
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <div className="mb-4">
                    <label className="block text-lg font-medium mb-2">
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <div className="mb-4">
                    <label className="block text-lg font-medium mb-2">
                        Adres
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full border p-2 mt-2 rounded-md"
                            required
                        />
                    </label>
                </div>
                <button
                    type="submit"
                    className="bg-green-500 text-white px-4 py-2 rounded-md w-full mt-4 hover:bg-green-600 transition duration-300"
                >
                    Złóż zamówienie
                </button>
            </form>
        </div>
    );
};

export default Checkout;
