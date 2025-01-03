import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [userMessage, setUserMessage] = useState('');
  const [orderNumber, setOrderNumber] = useState(''); // Zarządzanie numerem zamówienia
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const handleSendMessage = () => {
    if (userMessage.trim() !== '') {
      // Dodaj wiadomość użytkownika
      const newMessage = { text: userMessage, sender: 'user' };
      setMessages([...messages, newMessage]);

      let botResponse = '';
      switch (userMessage.toLowerCase()) {
        case 'cześć':
          botResponse = 'Witaj! Jak mogę Ci pomóc?';
          break;
        case 'status zamówienia':
          botResponse = 'Proszę podaj numer swojego zamówienia, a sprawdzę jego status.';
          break;
        case 'wysyłka':
          botResponse = 'Zazwyczaj wysyłka z naszego sklepu zajmuje od 2 do 5 dni roboczych.';
          break;
        case 'płatność':
          botResponse = 'Oferujemy płatności kartą, przelewem online oraz przy odbiorze.';
          break;
        default:
          botResponse = 'Przepraszam, nie rozumiem tego pytania.';
          break;
      }

      const botMessage = { text: botResponse, sender: 'bot' };
      setMessages([...messages, newMessage, botMessage]);

      setUserMessage('');
    }
  };

  // Funkcja obsługująca numer zamówienia
  const handleCheckOrderStatus = () => {
    if (orderNumber) {
      console.log(`Sprawdzam status zamówienia: ${orderNumber}`);
      // Można dodać logikę sprawdzania statusu na podstawie numeru
    } else {
      console.log("Numer zamówienia nie został podany.");
    }
  };

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  const handleButtonClick = (buttonText) => {
    const userMessage = `${buttonText}`;
    setMessages([...messages, { text: userMessage, sender: 'user' }]);

    let botResponse = '';
    switch (buttonText) {
      case 'Status zamówienia':
        botResponse = (
          <div>
            <p>Proszę podaj numer swojego zamówienia, a sprawdzę jego status.</p>
            <input
              type="text"
              value={orderNumber} // Podłączamy wartość stanu do pola tekstowego
              placeholder="Wpisz numer zamówienia"
              className="w-full p-2 mt-2 mb-2 bg-white text-black border rounded-md"
            />
            <button
              onClick={handleCheckOrderStatus}
              className="bg-lime-600 text-white py-1 px-3 rounded-md hover:text-lime-800"
            >
              Sprawdź status
            </button>
          </div>
        );
        break;
      case 'Wysyłka':
        botResponse = 'Zazwyczaj wysyłka z naszego sklepu zajmuje od 2 do 5 dni roboczych.';
        break;
      case 'Metody płatności':
        botResponse = 'Oferujemy płatności kartą, przelewem online oraz przy odbiorze.';
        break;
      case 'Pomoc techniczna':
        botResponse = (
          <div>
            <p>
              Zespół wsparcia technicznego jest dostępny w godzinach pracy sklepu. Zapraszamy do kontaktu pod zakładką Kontakt.
            </p>
            <Link to="/contact" className="mt-2 inline-block text-white hover:text-lime-800 bg-lime-600 py-1 px-3 rounded-md">
              Przejdź do kontaktu
            </Link>
          </div>
        );
        break;
      default:
        botResponse = 'Przepraszam, nie rozumiem tego pytania.';
        break;
    }

    const botMessage = { text: botResponse, sender: 'bot' };
    setMessages((prevMessages) => [...prevMessages, botMessage]);
  };

  return (
    <div>
      {/* Przycisk do otwierania/klikania chatbota */}
      <button
        className="fixed bottom-4 left-5 z-50 p-3 bg-lime-600 rounded-full text-black size-16 flex items-center justify-center"
        onClick={toggleChatbot}
      >
        {isChatbotOpen ? <i className="fa-solid fa-x"></i> : <i className="fa-solid fa-comments"></i>}
      </button>

      {/* Okno chatbota */}
      {isChatbotOpen && (
        <div className="chatbot-container fixed bottom-16 left-5 w-[600px] max-h-[80vh] p-4 bg-zinc-800 rounded-lg shadow-lg z-50 mb-8">
          <div className="chatbot-header flex justify-between items-center">
            <h3 className="text-white">Chatbot</h3>
            <button
              className="text-white"
              onClick={toggleChatbot} // Zamykanie chatbota po kliknięciu w X
            >
              <i className="fa-solid fa-x"></i>
            </button>
          </div>

          <div className="chatbot-messages overflow-y-auto h-full p-2 border-b">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message mb-2 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}
              >
                <p
                  className={
                    message.sender === 'user'
                      ? 'bg-lime-600 text-white p-2 rounded-md'
                      : 'bg-gray-200 p-2 rounded-md'
                  }
                >
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="chatbot-buttons mt-4">
            <button
              onClick={() => handleButtonClick('Status zamówienia')}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2"
            >
              <i class="fa-brands fa-shopify mr-2"></i> Status zamówienia
            </button>
            <button
              onClick={() => handleButtonClick('Wysyłka')}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2"
            >
              <i class="fa-solid fa-truck-fast mr-2"></i> Wysyłka
            </button>
            <button
              onClick={() => handleButtonClick('Metody płatności')}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2"
            >
               <i class="fa-regular fa-credit-card mr-2"></i> Metody płatności
            </button>
            <button
              onClick={() => handleButtonClick('Pomoc techniczna')}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2"
            >
              <i class="fa-regular fa-circle-question mr-2"></i> Pomoc techniczna
            </button>
          </div>

          <div className="chatbot-input flex">
            <input
              type="text"
              className="w-full p-2 border rounded-md"
              placeholder="Napisz wiadomość..."
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
            />
            <button
              className="ml-2 p-2 bg-lime-600 text-white rounded-md"
              onClick={handleSendMessage}
            >
              Wyślij
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
