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
import '@fortawesome/fontawesome-free/css/all.min.css'

function App() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || [],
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
    }, 3000)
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
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-lime-600 text-white py-2 px-4 rounded-lg shadow-md">
              {showMessage}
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
          </Routes>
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
    <header className="bg-lime-400 text-black p-8">
      <Link to="/" className="text-xl font-bold text-black">
        <i className="fa-solid fa-house mr-4"></i>Sklep Internetowy z
        wykorzystaniem chatbota
      </Link>
      <nav className="w-full fixed top-4 right-0 bg-green p-4 flex justify-end">
        <Link
          to="/"
          className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9"
        >
          Produkty
        </Link>
        <Link
          to="/cart"
          className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9"
        >
          <i className="fas fa-shopping-cart mr-2"></i>Koszyk ({totalQuantity})
        </Link>
        {!user ? (
          <>
            <Link
              to="/login"
              className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9"
            >
              <i className="fa-solid fa-right-to-bracket mr-2"></i>Zaloguj się
            </Link>
            <Link
              to="/register"
              className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9"
            >
              <i className="fa-solid fa-id-card mr-2"></i>Zarejestruj się
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/profile"
              className="bg-black text-white py-2 px-4 rounded-md hover:bg-lime-900 mr-9"
            >
              <i className="fa-solid fa-user mr-2"></i>Profil
            </Link>
            <button
              onClick={handleLogout}
              className="bg-black text-white py-2 px-4 rounded-md hover:bg-red-500 mr-9"
            >
              Wyloguj się
            </button>
          </>
        )}
      </nav>
    </header>
  )
}

export default App
