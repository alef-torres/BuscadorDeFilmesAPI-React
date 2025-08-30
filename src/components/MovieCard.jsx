import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie }) {
  const { Title, Year, Poster, imdbID, Type } = movie;
  const { isFavorite, toggleFavorite } = useFavorites();

  const posterSrc = Poster && Poster !== "N/A" ? Poster : "https://via.placeholder.com/300x445?text=No+Image";

  return (
    <div style={{
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      padding: 12,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }}>
      <img src={posterSrc} alt={Title} style={{ width: "100%", borderRadius: 12, objectFit: "cover" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <strong>{Title}</strong>
        <small>{Year} • {Type}</small>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <Link to={`/movie/${imdbID}`}>
          <button>Ver detalhes</button>
        </Link>
        <button onClick={() => toggleFavorite(movie)}>
          {isFavorite(imdbID) ? "★ Remover" : "☆ Favoritar"}
        </button>
      </div>
    </div>
  );
}