import { useEffect, useMemo, useState } from "react";
import { featuredMovies } from "../data/featuredMovies";
import { apiRequest } from "../services/api";
import Logo from "./Logo";
import MovieCard from "./MovieCard";

export default function Catalog({ user, onLogout }) {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState(user.watchlist || []);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("For you");
  const [catalogError, setCatalogError] = useState("");
  const [watchlistError, setWatchlistError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/movies")
      .then((result) => {
        if (!active) return;
        const fromServer = (result.data || []).map((movie) => ({
          ...movie,
          id: movie._id || movie.id,
          trailerUrl: movie.trailerUrl || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`,
        }));
        setMovies(fromServer.length ? fromServer : featuredMovies);
      })
      .catch((error) => {
        if (!active) return;
        setMovies(featuredMovies);
        setCatalogError(error.message);
      });
    return () => { active = false; };
  }, []);

  const filteredMovies = useMemo(() => movies.filter((movie) => {
    const matchesQuery = `${movie.title} ${(movie.genre || []).join(" ")}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === "For you"
      || (activeFilter === "My list" && watchlist.includes(movie.id))
      || (activeFilter !== "My list" && (movie.genre || []).some((genre) => genre.toLowerCase().includes(activeFilter.toLowerCase())));
    return matchesQuery && matchesFilter;
  }), [activeFilter, movies, query, watchlist]);

  const featured = movies.find((movie) => movie.backdropUrl)
    || (movies[0] && { ...movies[0], backdropUrl: featuredMovies[0].backdropUrl })
    || featuredMovies[0];
  const rows = activeFilter === "For you" && !query
    ? [
      { title: "Picked for your next movie night", items: filteredMovies },
      { title: "Your list", items: movies.filter((movie) => watchlist.includes(movie.id)) },
    ]
    : [{ title: activeFilter === "My list" ? "Your list" : `${activeFilter} movies`, items: filteredMovies }];

  async function toggleWatchlist(movie) {
    const selected = !watchlist.includes(movie.id);
    const nextWatchlist = selected ? [...watchlist, movie.id] : watchlist.filter((id) => id !== movie.id);
    setWatchlistError("");
    setWatchlist(nextWatchlist);
    try {
      const result = await apiRequest("/auth/watchlist", {
        method: "PATCH",
        body: JSON.stringify({ movieId: movie.id, selected }),
      });
      setWatchlist(result.data.watchlist);
    } catch (error) {
      setWatchlist(watchlist);
      setWatchlistError(error.message);
    }
  }

  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <Logo />
        <nav className="catalog-nav">
          <button className={activeFilter === "For you" ? "active" : ""} onClick={() => setActiveFilter("For you")}>Discover</button>
          <button className={activeFilter === "My list" ? "active" : ""} onClick={() => setActiveFilter("My list")}>My list <span>{watchlist.length}</span></button>
        </nav>
        <div className="catalog-tools">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input aria-label="Search movies" placeholder="Find a movie..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <span className="user-avatar" title={user.name}>{(user.name || user.email || "C").slice(0, 1).toUpperCase()}</span>
          <button className="logout-button" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      {activeFilter === "For you" && !query && (
        <section className="featured-hero" style={{ "--hero-image": `url("${featured.backdropUrl || featuredMovies[0].backdropUrl}")` }}>
          <div className="featured-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE CINEWAVE SPOTLIGHT</p>
            <p className="featured-kicker">TONIGHT'S FEATURE</p>
            <h1>{featured.title}</h1>
            <p className="featured-description">{featured.description}</p>
            <div className="featured-meta"><span>{featured.releaseYear || "2024"}</span><span className="meta-divider" /><span>{(featured.genre || ["Adventure", "Drama"]).join(" · ")}</span><span className="rating-badge">★ 9.2</span></div>
            <div className="featured-actions">
              <a className="button button-primary" href={featured.trailerUrl || featuredMovies[0].trailerUrl} target="_blank" rel="noreferrer">▶ <span>Watch trailer</span></a>
              <button className="button button-quiet" onClick={() => toggleWatchlist(featured)}>{watchlist.includes(featured.id) ? "✓" : "+"}<span>{watchlist.includes(featured.id) ? "In My List" : "My List"}</span></button>
            </div>
          </div>
          <div className="hero-counter"><span>01</span> / 04</div>
        </section>
      )}

      <section className="catalog-content">
        <div className="catalog-welcome">
          <div><p className="eyebrow">GOOD EVENING, {(user.name || "MOVIE LOVER").split(" ")[0].toUpperCase()}</p><h2>Make it a movie night.</h2></div>
          {catalogError && <p className="inline-notice">Showing our handpicked collection. {catalogError}</p>}
        </div>
        <div className="filter-bar">
          {["For you", "Drama", "Action", "Sci-Fi", "Animation"].map((filter) => (
            <button key={filter} className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)}>{filter}</button>
          ))}
        </div>
        {watchlistError && <p className="inline-error" role="alert">{watchlistError}</p>}
        {rows.map((row) => (
          <section className="movie-row" key={row.title}>
            <div className="row-heading"><h2>{row.title}</h2><span>{row.items.length.toString().padStart(2, "0")} FILMS</span></div>
            {row.items.length ? (
              <div className="movie-grid">{row.items.map((movie) => <MovieCard key={movie.id} movie={movie} selected={watchlist.includes(movie.id)} onToggle={toggleWatchlist} />)}</div>
            ) : (
              <div className="empty-list"><span>✳</span><p>{activeFilter === "My list" ? "Your list is waiting for its first pick." : "No films match that search just yet."}</p><small>{activeFilter === "My list" ? "Tap + on any movie to save it for later." : "Try another title or genre."}</small></div>
            )}
          </section>
        ))}
        <footer className="catalog-footer"><Logo /><span>Find your next favorite, one story at a time.</span></footer>
      </section>
    </main>
  );
}
