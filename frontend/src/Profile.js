import React from "react";

const Profile = ({ user, favorites, handleToggleFavorite }) => {
  if (!user) {
    return (
      <div className="text-white text-center mt-20">
        Musisz być zalogowany, aby zobaczyć swoje ulubione produkty!
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-24">
      <h2 className="text-4xl font-bold mb-6 text-white">
        Profil użytkownika
        <span className="text-lime-500 text-4xl ml-4">({user.email})</span>
      </h2>

      <h3 className="text-2xl text-white mb-4">Ulubione produkty:</h3>

      {favorites.length === 0 ? (
        <p className="text-white">
          Nie masz jeszcze żadnych ulubionych produktów.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 border rounded-lg shadow-md flex flex-col justify-between"
            >
              <div>
                <img
                  src={`http://localhost:3000/images/${product.image}`} // Dynamiczny link do obrazu
                  alt={product.name}
                  className="w-full h-48 object-contain mb-4 rounded-md"
                />
                <h4 className="text-lg font-bold mb-2 text-center">
                  {product.name}
                </h4>
                <p className="text-gray-600 text-center mb-2">
                  {product.description}
                </p>
                <p className="font-bold text-lg mb-4 text-center">
                  {product.price} zł
                </p>
              </div>
              <button
                className="mt-auto bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition duration-300"
                onClick={() => handleToggleFavorite(product)}
              >
                Usuń z ulubionych
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
