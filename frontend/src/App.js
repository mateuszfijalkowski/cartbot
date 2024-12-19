import React, { useState, useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from 'react-router-dom'
import Products from './Products'
import Cart from './Cart'
import Checkout from './Checkout'
import Register from './Register'
import Login from './Login'
import { UserProvider } from './UserContext'
import Profile from './Profile' // Komponent profilu
import ProductDetails from './ProductDetails' // Komponent szczegółów produktu
import OrderConfirmation from './OrderConfirmation'
import Contact from './Contact' // Importujemy komponent Kontakt
import '@fortawesome/fontawesome-free/css/all.min.css'

function App() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart')) || [],
  )
  const [showMessage, setShowMessage] = useState('') // Stan powiadomienia
  const [user, setUser] = useState(null) // Stan użytkownika

  // Sprawdzanie, czy użytkownik jest zapisany w localStorage po załadowaniu aplikacji
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'))
    if (storedUser) {
      setUser(storedUser) // Ustawiamy użytkownika w stanie, jeśli istnieje w localStorage
    }
  }, [])

  const handleAddToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id)

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
      setCart(updatedCart)
      localStorage.setItem('cart', JSON.stringify(updatedCart)) // Zapisujemy zmiany w localStorage
    } else {
      const updatedCart = [...cart, { ...product, quantity: 1 }]
      setCart(updatedCart)
      localStorage.setItem('cart', JSON.stringify(updatedCart)) // Zapisujemy zmiany w localStorage
    }

    setShowMessage(`${product.name} został dodany do koszyka!`)
    setTimeout(() => {
      setShowMessage('')
    }, 1500)
  }

  const removeFromCart = (product) => {
    const updatedCart = cart
      .map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0)
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart)) // Zapisujemy zmiany w localStorage
  }

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData)) // Zapisujemy dane użytkownika w localStorage
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user') // Usuwamy użytkownika z localStorage
  }

  return (
    <UserProvider>
      <Router>
        <div className="App">
          <Header cart={cart} user={user} logout={logout} />
          {showMessage && (
            <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 bg-gray-900 z-50">
              <div className="bg-green-600 text-white py-4 px-6 rounded-md shadow-md w-72 text-center">
                <i class="fa-solid fa-cart-arrow-down text-3xl"></i> <p></p>
                {showMessage}
              </div>
            </div>
          )}
          <Routes>
            <Route
              path="/"
              element={<Products handleAddToCart={handleAddToCart} />}
            />
            <Route
              path="/cart"
              element={<Cart cart={cart} removeFromCart={removeFromCart} />}
            />
            <Route path="/checkout" element={<Checkout cart={cart} />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="/register" element={<Register login={login} />} />
            <Route path="/login" element={<Login login={login} />} />
            <Route
              path="/product/:id"
              element={<ProductDetails handleAddToCart={handleAddToCart} />}
            />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/contact" element={<Contact />} />{' '}
            {/* Nowa trasa kontaktowa */}
          </Routes>
          <Footer /> {/* Dodanie stopki na stronie */}
        </div>
      </Router>
    </UserProvider>
  )
}

const Header = ({ cart, user, logout }) => {
  const navigate = useNavigate()
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)

  const handleLogout = () => {
    logout()
    navigate('/') // Przekierowanie na stronę główną po wylogowaniu
  }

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
            Produkty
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
  )
}

const Footer = () => {
  return (
    <footer className="fixed bottom-4 left-4">
      <Link
        to="/contact"
        className="text-lime-600 py-2 px-4 rounded-md hover:bg-lime-500"
      >
        <i class="fa-solid fa-phone mr-1"></i> Kontakt
      </Link>
    </footer>
  )
}

export default App
