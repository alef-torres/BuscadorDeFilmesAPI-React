import { Routes, Route, Link } from "react-router-dom";
import Search from "./pages/Search";
import Details from "./pages/Details";

export default function App() {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <Link to="/" style={{ textDecoration: "none", fontWeight: 700 }}>🎬 OMDb Finder</Link>
        <nav style={{ marginLeft: "auto" }}>
          <a href="https://www.omdbapi.com/" target="_blank" rel="noreferrer">API Docs</a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Search />} />
        <Route path="/movie/:imdbID" element={<Details />} />
      </Routes>
    </div>
  );
}