import React, { useState } from 'react';
import { useUser } from './UserContext';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const { login } = useUser();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log('Response:', data);

      if (response.ok) {
        toast.success('Zarejestrowano pomyślnie! Teraz możesz się zalogować.', {
          position: 'top-right',
          autoClose: 3000,
        });
        navigate('/login');
      } else {
        toast.error(`Błąd rejestracji: ${data.message}`, {
          position: 'top-right',
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error('Błąd rejestracji:', error);
      toast.error('Wystąpił błąd podczas rejestracji. Spróbuj ponownie.', {
        position: 'top-right',
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black-100">
      <div className="bg-white p-8 rounded-lg shadow-lg h-full w-full max-w-screen-xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-lime-600">Rejestracja</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-lime-600">Imię</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Wpisz swoje imię"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-lime-600">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Wpisz swój email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-lime-600">Hasło</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Wpisz swoje hasło"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
              required
            />
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full bg-lime-600 text-white py-2 rounded-lg hover:bg-lime-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              Zarejestruj
            </button>
          </div>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Register;
