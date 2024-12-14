import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { UserProvider, useUser } from './UserContext';
import Products from './Products';
import Cart from './Cart';
import Checkout from './Checkout';
import Register from './Register';
import Login from './Login';
import Profile from './Profile'; // Komponent profilu
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  const handleAddToCart = (product) => {
    const existingProduct = cart.find(item => item.id === product.id);
  
    if (existingProduct) {
      // Jeśli produkt już istnieje w koszyku, zwiększamy ilość
      const updatedCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart)); // Zapisujemy zmiany w localStorage
    } else {
      // Jeśli produkt nie istnieje w koszyku, dodajemy go z ilością 1
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart)); // Zapisujemy zmiany w localStorage
    }
  };
  

  const removeFromCart = (product) => {
    const updatedCart = cart
      .map(item => item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0); // Usuwamy produkt, jeśli jego ilość wynosi 0
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart)); // Zapisujemy zmiany w localStorage
  };

  return (
    <UserProvider>
      <Router>
        <div className="App">
          <Header cart={cart} />
          <Routes>
            <Route path="/" element={<Products handleAddToCart={handleAddToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
            <Route path="/checkout" element={<Checkout cart={cart} />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  );
}

const Header = ({ cart }) => {
  const { user, logout } = useUser(); // Używamy kontekstu użytkownika
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();  // Funkcja do wylogowania użytkownika z kontekstu
    navigate('/');  // Przekierowanie na stronę główną po wylogowaniu
  };
  

  return (
    <header className="bg-lime-400 text-black p-8">
      <Link to="/" className="text-xl font-bold text-black">
        <i className="fa-solid fa-house mr-4"></i>Sklep Internetowy z wykorzystaniem chatbota
      </Link>
      <nav className="w-full fixed top-4 right-0 bg-green p-4 flex justify-end">
        <Link to="/" className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9">Produkty</Link>
        <Link to="/cart" className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9">
          <i className="fas fa-shopping-cart mr-2"></i>Koszyk ({cart.length})
        </Link>
        {!user ? (
          <>
            <Link to="/login" className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9">
              <i className="fa-solid fa-right-to-bracket mr-2"></i>Zaloguj się
            </Link>
            <Link to="/register" className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9">
              <i className="fa-solid fa-id-card mr-2"></i>Zarejestruj się
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9">
              <i className="fa-solid fa-user mr-2"></i>Profil
            </Link>
            <button onClick={handleLogout} className="bg-black text-white py-2 px-4 rounded-md hover:bg-red-500 mr-9">
              Wyloguj się
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default App;
