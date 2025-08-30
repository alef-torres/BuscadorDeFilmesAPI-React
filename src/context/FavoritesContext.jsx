import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const value = useMemo(() => ({
    favorites,
    isFavorite: (imdbID) => favorites.some((f) => f.imdbID === imdbID),
    addFavorite: (movie) => {
      setFavorites((prev) => (prev.some((f) => f.imdbID === movie.imdbID) ? prev : [...prev, movie]));
    },
    removeFavorite: (imdbID) => {
      setFavorites((prev) => prev.filter((f) => f.imdbID !== imdbID));
    },
    toggleFavorite: (movie) => {
      setFavorites((prev) =>
        prev.some((f) => f.imdbID === movie.imdbID)
          ? prev.filter((f) => f.imdbID !== movie.imdbID)
          : [...prev, movie]
      );
    },
  }), [favorites, setFavorites]);

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites deve ser usado dentro de FavoritesProvider");
  return ctx;
}