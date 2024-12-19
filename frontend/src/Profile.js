import React from 'react';
import { useUser } from './UserContext';

const Profile = () => {
  const { user } = useUser(); // Odczytujemy dane użytkownika z kontekstu

  if (!user) {
    return <p>Musisz się zalogować, aby zobaczyć swój profil.</p>;
  }

  return (
    <div className="text-white text-center p-4 mt-20">
      <h2 className="text-4xl font-bold">
        <i className="fa-solid fa-heart"></i> Witaj, {user.name}!
      </h2>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default Profile;
