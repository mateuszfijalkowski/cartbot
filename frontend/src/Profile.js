import React from 'react';
import { useUser } from './UserContext';

const Profile = () => {
  const { user } = useUser();

  if (!user) {
    return <p>Musisz się zalogować, aby zobaczyć swój profil.</p>;
  }

  return (
    <div className="text-white p-4">
      <h2 className="text-3xl font-bold">Witaj, {user.name}!</h2>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default Profile;
