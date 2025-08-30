import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieById } from "../services/omdb";
import { useFavorites } from "../context/FavoritesContext";

export default function Details() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await getMovieById(imdbID);
        setMovie(data);
        setError("");
      } catch (err) {
        setError(err.message || "Erro ao buscar detalhes");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [imdbID]);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;
  if (!movie) return <p>Nada encontrado.</p>;

  const posterSrc = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=No+Image";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
      <img src={posterSrc} alt={movie.Title} style={{ width: 240, borderRadius: 12 }} />

      <div>
        <h1 style={{ marginTop: 0 }}>{movie.Title} ({movie.Year})</h1>
        <p><strong>Diretor:</strong> {movie.Director}</p>
        <p><strong>Elenco:</strong> {movie.Actors}</p>
        <p><strong>Gênero:</strong> {movie.Genre}</p>
        <p><strong>Duração:</strong> {movie.Runtime}</p>
        <p><strong>Idioma:</strong> {movie.Language}</p>
        <p><strong>País:</strong> {movie.Country}</p>
        {movie.Ratings?.length > 0 && (
          <div>
            <strong>Avaliações:</strong>
            <ul>
              {movie.Ratings.map((r) => (
                <li key={r.Source}>{r.Source}: {r.Value}</li>
              ))}
            </ul>
          </div>
        )}

        <p style={{ marginTop: 16 }}>{movie.Plot}</p>

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button onClick={() => toggleFavorite({
            Title: movie.Title,
            Year: movie.Year,
            Poster: movie.Poster,
            imdbID: movie.imdbID,
            Type: movie.Type
          })}>
            {isFavorite(movie.imdbID) ? "★ Remover dos favoritos" : "☆ Adicionar aos favoritos"}
          </button>
          <Link to="/">
            <button>Voltar</button>
          </Link>
        </div>
      </div>
    </div>
  );
}