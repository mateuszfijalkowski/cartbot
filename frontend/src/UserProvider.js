// UserContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  return useContext(UserContext); // Hook do używania użytkownika w komponentach
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Sprawdzamy, czy użytkownik jest zapisany w localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) {
      setUser(savedUser); // Załadowanie użytkownika z localStorage
    }
  }, []);

  const login = (user) => {
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user)); // Zapisujemy użytkownika w localStorage
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user'); // Usuwamy użytkownika z localStorage
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
