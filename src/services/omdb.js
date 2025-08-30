const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "909dc5cb"; // fallback para a chave fornecida
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies({ query, page = 1 }) {
  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", API_KEY);
  url.searchParams.set("s", query);
  url.searchParams.set("page", page.toString());

  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha na requisição");
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Nenhum resultado");
  return data; // { Search: [], totalResults: "xx", Response: "True" }
}

export async function getMovieById(imdbID) {
  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", API_KEY);
  url.searchParams.set("i", imdbID);
  url.searchParams.set("plot", "full");

  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha na requisição");
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Filme não encontrado");
  return data;
}