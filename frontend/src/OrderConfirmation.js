// frontend/src/OrderConfirmation.js
import React from 'react'
import { Link } from 'react-router-dom'

const OrderConfirmation = () => {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-white text-5xl font-bold mb-6">
        <i class="fa-solid fa-handshake"></i> Zamówienie zostało złożone!
      </h1>
      <p className="text-white text-4xl mb-6">
        Dziękujemy za zakupy! <p></p>Twoje zamówienie zostało pomyślnie złożone{' '}
        <i class="fa-solid fa-basket-shopping"></i>
      </p>
      <h2 className="text-white text-2xl mb-6">
        Wkrótce będziemy Cię informować o dostawie{' '}
        <i class="fa-solid fa-truck-fast"></i>
      </h2>
      <Link
        to="/"
        className="bg-lime-600 text-white px-4 py-2 rounded-md w-full mt-4 hover:bg-lime-500 transition duration-300"
      >
        Wróć do sklepu
      </Link>
    </div>
  )
}

export default OrderConfirmation
