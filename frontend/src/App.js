import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import Products from "./Products";
import ProductsPage from "./ProductsPage";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Register from "./Register";
import Login from "./Login";
import { UserProvider } from "./UserContext";
import Profile from "./Profile";
import ProductDetails from "./ProductDetails";
import OrderConfirmation from "./OrderConfirmation";
import Contact from "./Contact";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Chatbot from "./Chatbot";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [user, setUser] = useState(null); // Zalogowany użytkownik
  const [favorites, setFavorites] = useState([]); // Ulubione produkty
  const [showMessage, setShowMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatbotReminderActive, setIsChatbotReminderActive] = useState(false);
  const [chatbotMessages, setChatbotMessages] = useState([]);
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetch(`http://localhost:5000/favorites?userId=${user.id}`)
        .then((res) => res.json())
        .then((data) => setFavorites(data.favorites || []))
        .catch((err) =>
          console.error("Błąd pobierania ulubionych produktów:", err)
        );
    }
  }, [user]);

  const handleAddToCart = (product) => {
    setIsOrderPlaced(false); // reset, gdy użytkownik dodaje nowy produkt
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }

    setShowMessage(`${product.name} został dodany do koszyka!`); // Wyświetlamy powiadomienie
    setTimeout(() => {
      setShowMessage("");
    }, 1500); // Ukrywamy powiadomienie po 1,5 sekundy
  };

  const removeFromCart = (product) => {
    // usuń z koszyka
    const updatedCart = cart
      .map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  <Chatbot cart={cart} isOrderPlaced={isOrderPlaced} />;

  const handleToggleFavorite = (product) => {
    if (!user) {
      toast.error("Musisz być zalogowany, aby dodać produkt do ulubionych!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });
      return;
    }
  
    setFavorites((prevFavorites) => {
      const isAlreadyFavorite = prevFavorites.some(
        (fav) => fav.id === product.id
      );
  
      const updatedFavorites = isAlreadyFavorite
        ? prevFavorites.filter((fav) => fav.id !== product.id)
        : [...prevFavorites, product];
  
      fetch("http://localhost:5000/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, favorites: updatedFavorites }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.message === "Ulubione produkty zapisane.") {
            // Toast
            toast.success(
              isAlreadyFavorite
                ? `${product.name} został usunięty z ulubionych.`
                : `${product.name} dodano do ulubionych!`,
              {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
              }
            );
  
            // Powiadomienie do chatbota TYLKO przy dodaniu do ulubionych
            if (!isAlreadyFavorite) {
              setChatbotMessages((prevMessages) => [
                ...prevMessages,
                {
                  text: `O! Widzę, że spodobał Ci się produkt: <a href="/product/${product.id}" target="_blank">${product.name}</a>. Sprawdź szczegóły!`,
                  sender: "bot",
                },
              ]);
  
              // Aktywacja powiadomienia w chatbocie
              setIsChatbotReminderActive(true); // Ustawia flagę dla "pingu"
            }
          }
        })
        .catch((err) =>
          toast.error("Nie udało się zapisać ulubionych produktów.", {
            position: "top-center",
            autoClose: 3000,
            theme: "colored",
          })
        );
  
      return updatedFavorites;
    });
  };
  
  // Funkcja do wysyłania wiadomości do chatbota i aktywowania powiadomienia
  const sendFavoriteToChatbot = (product) => {
    setChatMessages((prevMessages) => [
      ...prevMessages,
      {
        text: `O! Widzę, że spodobał Ci się produkt <strong>${product.name}</strong>. Możesz zobaczyć więcej szczegółów tutaj:`,
        link: `/product/${product.id}`,
        sender: "bot",
      },
    ]);

    // Wywołanie powiadomienia na przycisku chatbota
    setIsChatbotReminderActive(true);
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    alert("Zalogowano pomyślnie!");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast.error("Wylogowano pomyślnie.", {
      position: "top-center",
      autoClose: 3000,
      theme: "colored",
    });
  };

  return (
    <UserProvider>
      <Router>
        <div className="App">
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />

          <Header cart={cart} user={user} logout={logout} />
          {showMessage && (
            <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 bg-gray-900 z-50">
              <div className="bg-green-600 text-white py-4 px-6 rounded-md shadow-md w-72 text-center">
                <i className="fa-solid fa-cart-arrow-down text-3xl"></i>
                <p>{showMessage}</p>
              </div>
            </div>
          )}
          <Chatbot
            cart={cart}
            favorites={favorites} // Przekazanie ulubionych
            messages={chatMessages}
            setMessages={setChatMessages}
            isChatbotReminderActive={isChatbotReminderActive}
            setIsChatbotReminderActive={setIsChatbotReminderActive}
          />

          <Routes>
            <Route
              path="/"
              element={
                <Products
                  user={user}
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite}
                  handleAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/products"
              element={<ProductsPage handleAddToCart={handleAddToCart} />}
            />

            <Route
              path="/cart"
              element={<Cart cart={cart} removeFromCart={removeFromCart} />}
            />
            <Route
              path="/checkout"
              element={
                <Checkout
                  cart={cart}
                  setCart={setCart} // przekazanie funkcji setCart do resetowania koszyka
                />
              }
            />
            <Route
              path="/profile"
              element={
                <Profile
                  user={user}
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite} // Przekazanie funkcji
                />
              }
            />

            <Route path="/register" element={<Register login={login} />} />
            <Route path="/login" element={<Login login={login} />} />
            <Route
              path="/product/:id"
              element={<ProductDetails handleAddToCart={handleAddToCart} />}
            />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </UserProvider>
  );
}

const Header = ({ cart, user, logout }) => {
  const navigate = useNavigate();
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-lime-400 text-black p-4 w-full fixed top-0 left-0 z-50">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-black">
          <i className="fa-solid fa-house mr-4"></i>Sklep Internetowy z
          wykorzystaniem chatbota
        </Link>
        <nav className="flex space-x-4">
          <Link
            to="/"
            className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900"
          >
            Wszystkie produkty
          </Link>
          <Link
            to="/cart"
            className="bg-black text-white mr-4 py-2 px-4 rounded-md hover:bg-lime-900"
          >
            <i className="fas fa-shopping-cart mr-4"></i>Koszyk ({totalQuantity}
            )
          </Link>
          {!user ? (
            <>
              <Link
                to="/login"
                className="bg-black text-white mr-4 py-2 px-4 rounded-md hover:bg-lime-900"
              >
                <i className="fa-solid fa-right-to-bracket mr-4"></i>Zaloguj się
              </Link>
              <Link
                to="/register"
                className="bg-black text-white mr-4 py-2 px-4 rounded-md hover:bg-lime-900"
              >
                <i className="fa-solid fa-id-card mr-4"></i>Zarejestruj się
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                className="bg-black text-white mr-4 py-2 px-4 rounded-md hover:bg-lime-900"
              >
                <i className="fa-solid fa-user mr-4"></i>Profil
              </Link>
              <button
                onClick={handleLogout}
                className="bg-black text-white mr-4 py-2 px-4 rounded-md hover:bg-red-500"
              >
                Wyloguj się
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  const [showButton, setShowButton] = useState(false);

  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition === documentHeight) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <footer
      className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 transition-opacity duration-300 ${
        showButton ? "opacity-100" : "opacity-0"
      }`}
    >
      <Link
        to="/contact"
        className="text-lime-600 py-2 px-8 text-xl w-[250px] text-center rounded-md hover:bg-lime-500 transition duration-300"
      >
        <i className="fa-solid fa-phone mr-2"></i> Kontakt
      </Link>
    </footer>
  );
};

export default App;
