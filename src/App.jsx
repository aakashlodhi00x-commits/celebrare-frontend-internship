import React, { useState, useReducer, useCallback, useMemo } from "react";
import { useFetchPhotos } from "./hooks/useFetchPhotos";
import { favoritesReducer, initialState } from "./store/favoritesReducer";

const App = () => {
  // Requirement 6: Custom Hook use kiya data ke liye
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState("");

  // Requirement 5: useReducer for favorites
  const [favorites, dispatch] = useReducer(favoritesReducer, initialState);

  // Requirement 7: useCallback for search optimization
  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  // Requirement 7: useMemo to filter data (Performance)
  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [photos, searchTerm]);

  if (loading)
    return (
      <div className="text-center mt-20 font-bold text-xl">
        Loading Awesome Photos...
      </div>
    );
  if (error)
    return <div className="text-red-500 text-center mt-20">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Photo Gallery
      </h1>

      {/* Search Bar - Requirement 4 */}
      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Search by author name..."
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none shadow-sm transition-all"
          onChange={handleSearch}
        />
      </div>

      {/* Responsive Grid - Requirement 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => {
          const isFavorite = favorites.some((fav) => fav.id === photo.id);
          return (
            <div
              key={photo.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-56 object-cover"
                loading="lazy"
              />
              <div className="p-4 flex justify-between items-center">
                <p className="text-gray-700 font-semibold truncate mr-2">
                  {photo.author}
                </p>
                <button
                  onClick={() =>
                    dispatch({ type: "TOGGLE_FAVORITE", payload: photo })
                  }
                  className="focus:outline-none transform active:scale-125 transition-transform"
                >
                  <span
                    className={`text-2xl ${isFavorite ? "text-red-500" : "text-gray-300"}`}
                  >
                    {isFavorite ? "❤️" : "🤍"}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPhotos.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No photos found for "{searchTerm}"
        </p>
      )}
    </div>
  );
};

export default App;
