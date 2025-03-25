import React, { useState, useEffect } from "react";

const Chatbot = ({ cart, favorites }) => {
  const [messages, setMessages] = useState([]);
  const [userMessage, setUserMessage] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [activeInput, setActiveInput] = useState(null);
  const [isReminderSet, setIsReminderSet] = useState(false);
  const [isFavoriteReminderSet, setIsFavoriteReminderSet] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Błąd pobierania produktów:", error));
  }, []);

  useEffect(() => {
    if (favorites && favorites.length > 0) {
      const latestFavorite = favorites[favorites.length - 1];

      const isAlreadyAdded = messages.some(
        (message) =>
          message.sender === "bot" && message.text.includes(latestFavorite.name)
      );

      if (!isAlreadyAdded) {
        const message = {
          text: `😍 Ooo! Widzę, że spodobał Ci się <strong>${latestFavorite.name}</strong>. Sprawdź szczegóły tego produktu tutaj:`,
          link: `/product/${latestFavorite.id}`,
          sender: "bot",
          id: `favorite-${latestFavorite.id}`,
        };

        setMessages((prevMessages) => [...prevMessages, message]);

        if (!isChatbotOpen) {
          setIsFavoriteReminderSet(true);
        }
      }
    }
  }, [favorites, isChatbotOpen, messages]);


  useEffect(() => {
    if (isChatbotOpen) {
      setMessages((prevMessages) =>
        prevMessages.filter(
          (message) =>
            !(
              message.sender === "bot" &&
              message.text.includes("Widzę, że spodobał Ci się")
            )
        )
      );
      setIsFavoriteReminderSet(false);
    }
  }, [isChatbotOpen]);

  const sendWelcomeMessage = () => {
    const welcomeMessage = {
      text: "Cześć! Jak mogę Ci pomóc? 😄 ",
      sender: "bot",
    };
    const instructionsMessage = {
      text: `🔽 Skorzystaj z komend, które wspomogą Cię podczas dokonywania zakupów 👍<br />
      - <b>Szukam [produkt] </b> (np. Szukam laptop)<br />
      - <b>Porównaj [marka] i [marka] w kategorii [produkt] </b> (np. Porównaj Samsung i Apple w kategorii smartphone) <br /> <br />
      <b> Lub użyj gotowych przycisków poniżej. </b>`,
      sender: "bot",
    };
    setMessages([welcomeMessage, instructionsMessage]);
  };

  const sendFinalizationSteps = () => {
    const finalizationMessage = {
      text: `
      <p> 👋 Hej! W Twoim koszyku są produkty 🛒 <br> Do finalizacji zamówienia zostały Ci tylko <strong>3 kroki</strong>:</p>
      <ul>
        <li>1️⃣ Przejdź do koszyka i kliknij "Przejdź do kasy".</li>
        <li>2️⃣ Wypełnij dane kontaktowe i wybierz metodę płatności.</li>
        <li>3️⃣ Zatwierdź zamówienie!</li>
      </ul>
    `,
      sender: "bot",
    };
    setMessages((prevMessages) => [...prevMessages, finalizationMessage]);
  };

  useEffect(() => {
    if (cart && cart.length > 0 && !isReminderSet) {
      const timer = setTimeout(() => {
        setIsReminderSet(true);
        sendFinalizationSteps();
      }, 2 * 60 * 1000); // 5 sekund dla testów, później zmienić na 2 * 60 * 1000 dla 2 minut

      return () => clearTimeout(timer);
    }
  }, [cart, isReminderSet]);

  useEffect(() => {
    const sentMessages = new Set();
  
    if (cart && cart.length > 0) {
      const productIdsInCart = cart.map((product) => product.id);
  
      productIdsInCart.forEach((productId) => {
        fetch(`http://localhost:5000/products/${productId}/accessories`)
          .then((response) => response.json())
          .then((accessories) => {
            if (accessories.length > 0) {
              const productInCart = cart.find((p) => p.id === productId);
  
              const messageId = `accessory-${productId}`;

              if (!sentMessages.has(messageId)) {
                sentMessages.add(messageId);

                const accessoryLinks = accessories
                  .map(
                    (accessory) =>
                      `<a href="/product/${accessory.id}" target="_blank" class="text-lime-600 underline">${accessory.name}</a>`
                  )
                  .join(", ");
  
                const message = {
                  text: `🧐 Znaleźliśmy idealnie pasujące akcesoria do produktu <strong>${productInCart.name}</strong>, który dodałeś do swojego koszyka. 🛒 <br> Przyjrzyj się tym produktom klikając w poniższe linki 😁. <br> ${accessoryLinks}.`,
                  sender: "bot",
                  id: messageId,
                };
  
                setMessages((prevMessages) => [...prevMessages, message]);
  
                if (!isChatbotOpen) {
                  setIsReminderSet(true);
                }
              }
            }
          })
          .catch((error) =>
            console.error("Błąd pobierania akcesoriów:", error)
          );
      });
    }
  }, [cart, isChatbotOpen]);
  
  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
    if (!isChatbotOpen) {
      sendWelcomeMessage();

      if (isReminderSet) {
        sendFinalizationSteps();
        setIsReminderSet(false);
      }
    }
  };

  const handleRecommendations = (category) => {
    const filteredProducts = products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );

    if (filteredProducts.length > 0) {
      const productLinks = filteredProducts
        .map(
          (product) =>
            `<a href="/product/${product.id}" target="_blank" class="text-lime-500 underline">${product.name}</a> - ${product.description}`
        )
        .join("<br />");

      const viewAllLink = `<br /><br /><a href="/products?category=${category}" target="_self" class="text-lime-500 underline"> ⏩ Zobacz wszystkie produkty w kategorii ${category}</a>`;

      const headerText = `<p class="text-black font-bold mb-2">Poniżej znajdziesz wszystkie produkty w ofercie sklepu w wybranej kategorii 😀</p>`;

      return headerText + productLinks + viewAllLink;
    } else {
      return "Przepraszam, nie mamy produktów w tej kategorii.";
    }
  };

  const handleSendMessage = () => {
    if (userMessage.trim() !== "") {
      const newMessage = { text: userMessage, sender: "user" };
      setMessages([...messages, newMessage]);

      let botResponse = "";
      switch (true) {
        case userMessage.toLowerCase().includes("smartphone"):
          botResponse = handleRecommendations("smartphone");
          break;
        case userMessage.toLowerCase().includes("laptop"):
          botResponse = handleRecommendations("laptop");
          break;
        case userMessage.toLowerCase().includes("tablet"):
          botResponse = handleRecommendations("tablet");
          break;
        case userMessage.toLowerCase().includes("smartwatch"):
          botResponse = handleRecommendations("smartwatch");
          break;
        case userMessage.toLowerCase().includes("słuchawki"):
          botResponse = handleRecommendations("sluchawki");
          break;
        case userMessage.toLowerCase().includes("akcesoria"):
          botResponse = handleRecommendations("akcesoria");
          break;
        default:
          botResponse = "Przepraszam, nie rozumiem tego pytania.";
          break;
      }

      const compareMatch = userMessage.match(
        /porównaj (\w+) i (\w+) w kategorii (\w+)/i
      );

      if (compareMatch) {
        const [, keyword1, keyword2, category] = compareMatch;
        const validCategories = [
          "smartphone",
          "laptop",
          "tablet",
          "sluchawki",
          "smartwatch",
        ];

        if (!validCategories.includes(category.toLowerCase())) {
          const botResponse = `Podana kategoria "${category}" jest nieprawidłowa. Dostępne kategorie to: ${validCategories.join(
            ", "
          )}.`;
          const botMessage = { text: botResponse, sender: "bot" };
          setMessages((prevMessages) => [...prevMessages, botMessage]);
        } else {
          const botResponse = handleCompareProducts(
            keyword1,
            keyword2,
            category
          );
          const botMessage = { text: botResponse, sender: "bot" };
          setMessages((prevMessages) => [...prevMessages, botMessage]);
        }

        setUserMessage("");
        return;
      }

      const botMessage = { text: botResponse, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);

      setUserMessage("");
    }
  };

  const handleCompareProducts = (keyword1, keyword2, category) => {
    const filteredProducts = products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );

    const product1 = filteredProducts.find((product) =>
      product.name.toLowerCase().includes(keyword1.toLowerCase())
    );

    const product2 = filteredProducts.find((product) =>
      product.name.toLowerCase().includes(keyword2.toLowerCase())
    );

    if (!product1 || !product2) {
      return "Nie znaleziono obu produktów w wybranej kategorii. Upewnij się, że podałeś odpowiednie słowa kluczowe i kategorię.";
    }

    let details1, details2;
    try {
      details1 = JSON.parse(product1.detailed_description);
      details2 = JSON.parse(product2.detailed_description);
    } catch (error) {
      return "Błąd podczas odczytywania szczegółów technicznych produktów.";
    }

    const categoryAttributes = {
      laptop: ["Procesor", "RAM", "Dysk SSD", "Karta graficzna", "Ekran"],
      smartphone: [
        "Wyświetlacz",
        "Pamięć wbudowana [GB]",
        "Procesor",
        "Aparat",
        "Komunikacja",
      ],
      tablet: [
        "Wyświetlacz",
        "Pamięć wbudowana [GB]",
        "Procesor",
        "Komunikacja",
      ],
      smartwatch: ["Rodzaj", "Pulsoksymetr", "Komunikacja", "GPS"],
      sluchawki: ["Typ słuchawek", "Czas pracy [h]", "Kolor"],
      akcesoria: ["Typ", "Materiał", "Długość [m]"],
    };

    const attributes = categoryAttributes[category.toLowerCase()] || [];

    const comparisonTable = `
      <table class="w-full text-left border-collapse mt-4">
        <thead>
          <tr>
            <th class="border-b-2 py-2 px-4">Atrybut</th>
            <th class="border-b-2 py-2 px-4">${product1.name}</th>
            <th class="border-b-2 py-2 px-4">${product2.name}</th>
          </tr>
        </thead>
        <tbody>
          ${attributes
            .map((key) => {
              const value1 = details1[key] || "Brak danych";
              const value2 = details2[key] || "Brak danych";
              return `
                <tr>
                  <td class="border-b py-2 px-4">${key}</td>
                  <td class="border-b py-2 px-4">${value1}</td>
                  <td class="border-b py-2 px-4">${value2}</td>
                </tr>
              `;
            })
            .join("")}
          <tr>
            <td class="border-b py-2 px-4">Cena</td>
            <td class="border-b py-2 px-4">${
              product1.price || "Brak danych"
            } zł</td>
            <td class="border-b py-2 px-4">${
              product2.price || "Brak danych"
            } zł</td>
          </tr>
        </tbody>
      </table>
    `;

    const viewAllLink = `
      <p class="mt-4">
        <a href="/products?category=${category}" target="_self" class="text-lime-500 underline">
          Zobacz bardziej szczegółowy opis oraz resztę produktów w kategorii ${category}
        </a>
      </p>
    `;

    return `
      <p class="text-black font-bold mb-2">Porównanie wybranych produktów w kategorii <span class="text-lime-500">${category}</span>:</p>
      ${comparisonTable}
      ${viewAllLink}
    `;
  };

  const handleCheckOrderStatus = () => {
    if (orderNumber.trim() !== "") {
      const randomDays = Math.floor(Math.random() * 4) + 2; // Losowa liczba od 2 do 5
      const botResponse = `Twoje zamówienie zostało wysłane i jest w drodze. Przewidywana dostawa: ${randomDays} dni.`;

      const botMessage = { text: botResponse, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);

      setOrderNumber("");
    } else {
      const botResponse = "Proszę podać numer zamówienia.";
      const botMessage = { text: botResponse, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    }
  };

  const handleButtonClick = (buttonText) => {
    const userMessage = { text: buttonText, sender: "user" };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    switch (buttonText) {
      case "Status zamówienia":
        setActiveInput("orderStatus");
        const botMessage = {
          text: "Proszę podaj numer swojego zamówienia, a sprawdzę jego status.",
          sender: "bot",
        };
        setMessages((prevMessages) => [...prevMessages, botMessage]);
        break;
      case "Pomoc techniczna":
        const helpMessage = {
          text: `
              <p>
                Zespół wsparcia technicznego jest dostępny w godzinach pracy
                sklepu. Zapraszamy do kontaktu pod zakładką Kontakt.
              </p>
              <a 
                href="/contact" 
                class="mt-2 inline-block text-white hover:text-lime-800 bg-lime-600 py-1 px-3 rounded-md"
              >
                Przejdź do kontaktu
              </a>
            `,
          sender: "bot",
        };
        setMessages((prevMessages) => [...prevMessages, helpMessage]);
        break;

      case "Wysyłka":
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            text: "Zazwyczaj wysyłka z naszego sklepu zajmuje od 2 do 5 dni roboczych.",
            sender: "bot",
          },
        ]);
        break;
      case "Metody płatności":
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            text: "Oferujemy płatności kartą, przelewem online oraz przy odbiorze.",
            sender: "bot",
          },
        ]);
        break;
      default:
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: "Przepraszam, nie rozumiem tego pytania.", sender: "bot" },
        ]);
        break;
    }
  };

  return (
    <div>
      <button
        className={`fixed bottom-4 left-5 z-50 p-3 bg-lime-600 rounded-full text-black size-16 flex items-center justify-center ${
          (isFavoriteReminderSet || isReminderSet) && !isChatbotOpen
            ? "animate-bounce"
            : ""
        }`}
        onClick={() => {
          toggleChatbot();
          setIsFavoriteReminderSet(false);
          if (isReminderSet) {
            setIsReminderSet(false);
          }
        }}
      >
        {isChatbotOpen ? (
          <i className="fa-solid fa-x"></i>
        ) : (
          <i className="fa-solid fa-robot text-3xl"></i>
        )}
      </button>

      {isChatbotOpen && (
        <div className="chatbot-container fixed bottom-16 left-5 p-4 rounded-lg shadow-lg z-50 mb-8">
          <div className="chatbot-header flex justify-between items-center">
            <h3 className="text-white">Chatbot</h3>
            <button className="text-white" onClick={toggleChatbot}>
              <i className="fa-solid fa-x"></i>
            </button>
          </div>

          <div className="chatbot-messages overflow-y-auto p-2 border-b">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message mb-2 ${
                  message.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <p
                  className={
                    message.sender === "user"
                      ? "bg-lime-600 text-white p-2 rounded-md"
                      : "bg-gray-200 p-2 rounded-md"
                  }
                  dangerouslySetInnerHTML={{
                    __html: message.link
                      ? `${message.text} <a href="${message.link}" class="text-lime-600 underline ml-2" target="_blank" rel="noopener noreferrer">Zobacz szczegóły</a>`
                      : message.text,
                  }}
                ></p>
              </div>
            ))}

            {activeInput === "orderStatus" && (
              <div className="mt-4">
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="Wpisz numer zamówienia"
                  className="w-full p-2 mt-2 mb-2 bg-white text-black border rounded-md"
                />
                <button
                  onClick={() => {
                    handleCheckOrderStatus();
                    setActiveInput(null);
                  }}
                  className="bg-lime-600 text-white py-1 px-3 rounded-md hover:bg-lime-500"
                >
                  Sprawdź status
                </button>
              </div>
            )}
          </div>

          <div className="chatbot-buttons mt-4">
            <button
              onClick={() => handleButtonClick("Status zamówienia")}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2 hover:bg-lime-400"
            >
              <i className="fa-brands fa-shopify mr-2"></i> Status zamówienia
            </button>
            <button
              onClick={() => handleButtonClick("Wysyłka")}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2 hover:bg-lime-400"
            >
              <i className="fa-solid fa-truck-fast mr-2"></i> Wysyłka
            </button>
            <button
              onClick={() => handleButtonClick("Metody płatności")}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2 hover:bg-lime-400"
            >
              <i className="fa-regular fa-credit-card mr-2"></i> Metody
              płatności
            </button>
            <button
              onClick={() => handleButtonClick("Pomoc techniczna")}
              className="w-full p-2 bg-lime-600 text-black rounded-md mb-2 hover:bg-lime-400"
            >
              <i className="fa-regular fa-circle-question mr-2"></i> Pomoc
              techniczna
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
              className="ml-2 p-2 rounded-md"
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
