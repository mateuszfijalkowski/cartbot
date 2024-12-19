// frontend/src/Contact.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate(); // Hook do nawigacji

  const handleBackToStore = () => {
    navigate('/'); // Przenosi na stronę główną
  };

  return (
    <div className="mt-6 text-center text-left text-white space-x-2">
      <h1 className="text-4xl font-bold mb-6">Kontakt z nami</h1>
      <p className="text-3xl text-white mb-4">Skontaktuj się z nami pod poniższymi danymi:</p>
      
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Adres</h2>
        <p>ul. Przykładowa 1, 00-001 Warszawa, Polska</p>
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Telefon</h2>
        <p>(+48) 123 456 789</p>
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-semibold">E-mail</h2>
        <p>kontakt@example.com</p>
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Godziny otwarcia</h2>
        <p>Poniedziałek - Piątek: 8:00 - 16:00</p>
      </div>

      {/* Przyciski */}
      <button
        onClick={handleBackToStore}
        className="bg-black text-white py-2 px-6 rounded-md hover:bg-lime-500 transition duration-300 mr-2 mt-4"
      >
        Wróć do sklepu
      </button>
    </div>
  );
};

export default Contact;
