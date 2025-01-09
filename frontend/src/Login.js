import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = ({ login }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Wysyłamy dane logowania do backendu
    fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(response => response.json())
      .then(data => {
        if (data.message === 'Zalogowano pomyślnie!') {
          login(data.user);  // Zapisujemy użytkownika w kontekście
          localStorage.setItem('user', JSON.stringify(data.user)); // Zapisujemy dane użytkownika w localStorage
          navigate('/'); // Przekierowanie na stronę główną po zalogowaniu
        } else {
          alert('Błąd logowania');
        }
      })
      .catch(error => {
        alert('Błąd logowania: ' + error.message);
      });
  };
  
  

  return (
    <div className="flex items-center justify-center min-h-screen bg-black-100">
      <div className="bg-white p-8 rounded-lg shadow-lg h-full w-full max-w-screen-xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-lime-600">Logowanie</h2>
        <form onSubmit={handleSubmit}>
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
              Zaloguj
            </button>
          </div>
        </form>
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Nie masz konta?{' '}
            <Link
              to="/register"
              className="text-lime-600 hover:underline"
            >
              Zarejestruj się
            </Link>
          </p>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
