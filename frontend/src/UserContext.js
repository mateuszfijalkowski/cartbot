import React, { createContext, useState, useContext } from 'react';

// Tworzymy kontekst dla użytkownika
const UserContext = createContext();

export const useUser = () => {
    return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (userData) => {
        setUser(userData); // Zapisujemy dane użytkownika w stanie
    };

    const logout = () => {
        setUser(null); // Usuwamy dane użytkownika po wylogowaniu
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};
