// frontend/src/App.js
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Products from './Products'
import Cart from './Cart'
import Checkout from './Checkout'

function App() {
  const [cart, setCart] = useState([])

  const handleAddToCart = (product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (product) => {
    setCart(cart.filter((item) => item.id !== product.id))
  }

  return (
    <Router>
      <div className="App">
        <header className="bg-blue-500 text-white p-4">
          <h1 className="text-xl">Sklep Internetowy</h1>
          <nav>
            <Link to="/" className="text-white mr-4">
              Produkty
            </Link>
            <Link to="/cart" className="text-white">
              Koszyk ({cart.length})
            </Link>
          </nav>
        </header>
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
        </Routes>
      </div>
      <div className="text-red-500">Testowanie Tailwind CSS</div>
    </Router>
  )
}

export default App
