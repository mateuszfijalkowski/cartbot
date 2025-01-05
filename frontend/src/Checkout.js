import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = ({ cart, setCart }) => { // Dodano `setCart` do props
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState(''); // Wybrana metoda płatności
    const navigate = useNavigate(); // Hook do nawigacji

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!paymentMethod) {
            alert('Proszę wybrać metodę płatności.');
            return;
        }

        // Przygotowujemy dane zamówienia
        const orderData = {
            userId: 1, // Zakładamy, że użytkownik ma ID 1
            cart: cart,
            name: name,
            email: email,
            address: address,
            paymentMethod: paymentMethod, // Dodajemy metodę płatności
        };

        try {
            const response = await fetch('http://localhost:5000/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            const data = await response.json();
            if (response.ok) {
                // Reset koszyka
                setCart([]);
                localStorage.removeItem('cart'); // Usuwamy koszyk z localStorage

                alert(data.message); // Powiadomienie o złożeniu zamówienia
                navigate('/order-confirmation'); // Przekierowanie na stronę potwierdzenia zamówienia
            } else {
                alert(`Błąd: ${data.message}`);
            }
        } catch (error) {
            alert('Wystąpił błąd podczas składania zamówienia');
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto mt-20">
            <h2 className="text-white text-3xl font-bold mb-6">Podsumowanie zamówienia</h2>
            <div>
                <h3 className="text-white text-2xl mb-4">
                    <i className="fas fa-shopping-cart mr-2"></i>Produkty w koszyku:
                </h3>
                {cart.map((product) => (
                    <div key={product.id} className="text-white mb-2">
                        <p>&#8594; {product.name} - {product.price} zł (Ilość: {product.quantity})</p>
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
                            className="text-black w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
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
                            className="text-black w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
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
                            className="text-black w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                            required
                        />
                    </label>
                </div>
                <div className="mb-4">
                    <label className="text-white block text-lg font-medium mb-2">
                        Wybierz metodę płatności
                        <select
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="text-black w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                            required
                        >
                            <option value="">-- Wybierz --</option>
                            <option value="karta">Płatność kartą</option>
                            <option value="przelew">Przelew bankowy</option>
                            <option value="pobranie">Płatność przy odbiorze</option>
                        </select>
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
