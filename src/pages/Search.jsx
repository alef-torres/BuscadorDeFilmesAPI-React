import { useEffect, useState } from "react";
import { searchMovies } from "../services/omdb";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import { useFavorites } from "../context/FavoritesContext";

export default function Search() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { favorites } = useFavorites();

  async function load() {
    if (!query.trim()) {
      setResults([]);
      setTotalResults(0);
      return;
    }
    try {
      setLoading(true);
      setError("");
      const data = await searchMovies({ query, page });
      setResults(data.Search || []);
      setTotalResults(Number(data.totalResults) || 0);
    } catch (err) {
      setResults([]);
      setTotalResults(0);
      setError(err.message || "Erro ao buscar filmes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const onSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    load();
  };

  return (
    <div>
      <form onSubmit={onSubmit} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Busque por título (ex: Star Wars)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Buscar</button>
      </form>

      <section style={{ marginBottom: 12 }}>
        <strong>Favoritos:</strong> {favorites.length}
      </section>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!loading && !error && results.length === 0 && query && (
        <p>Nenhum filme encontrado para "{query}".</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: 16
      }}>
        {results.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      <Pagination page={page} totalResults={totalResults} onPageChange={setPage} />
    </div>
  );
}