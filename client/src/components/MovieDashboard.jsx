import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getAllMovies } from "../service/movie.api.js";
import Logo from "./Logo";

export const MovieDashboard = () => {
  const {
    data: movies = [],
    isPending,
    error,
  } = useQuery({
    queryKey: ["movies"],
    queryFn: getAllMovies,
  });
  const hasNoMovies =
    error?.response?.status === 404 ||
    (!isPending && !error && movies.length === 0);

  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <Logo />
        <nav className="catalog-nav" aria-label="Movie navigation">
          <a className="active" href="#discover">Discover</a>
          <a href="#movies">Movies</a>
        </nav>
        <div className="catalog-tools">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input type="search" placeholder="Search movies" aria-label="Search movies" />
          </label>
          <span className="user-avatar" aria-label="Your profile">C</span>
          <Link className="logout-button" to="/">Sign out</Link>
        </div>
      </header>

      <section
        className="featured-hero"
        id="discover"
        style={{
          "--hero-image":
            "url(https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=85)",
        }}
      >
        <div className="featured-copy">
          <p className="eyebrow">CINEWAVE PRESENTS</p>
          <p className="featured-kicker">FEATURED FILM</p>
          <h1>Dune: Part Two</h1>
          <p className="featured-description">
            A journey beyond imagination. Return to Arrakis for an epic story
            of destiny, courage, and the fight for a world worth saving.
          </p>
          <div className="featured-meta">
            <span>2024</span>
            <span className="meta-divider" />
            <span>2h 46m</span>
            <span className="meta-divider" />
            <span>Sci-Fi</span>
            <span className="rating-badge">★ 8.6</span>
          </div>
          <div className="featured-actions">
            <a className="button button-primary" href="#movies">Explore movies <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <p className="hero-counter"><span>01</span> / 01</p>
      </section>

      <section className="catalog-content" id="movies">
        <div className="catalog-welcome">
          <div>
            <p className="eyebrow">YOUR NEXT FAVORITE IS HERE</p>
            <h2>Explore movies</h2>
          </div>
          <p className="inline-notice">A hand-picked collection for your next movie night.</p>
        </div>

        <div className="filter-bar" aria-label="Movie genres">
          <span className="active">All movies</span>
          <span>Action</span>
          <span>Comedy</span>
          <span>Drama</span>
          <span>Sci-Fi</span>
          <span>Romance</span>
        </div>

        <section className="movie-row" aria-labelledby="movie-list-heading">
          <div className="row-heading">
            <h2 id="movie-list-heading">All movies</h2>
            <span>{isPending ? "LOADING" : `${movies.length} MOVIES`}</span>
          </div>
          <div className="movie-grid">
            {isPending && (
              <div className="empty-list" role="status">
                <p>Loading movies...</p>
              </div>
            )}
            {error && !hasNoMovies && (
              <div className="empty-list" role="alert">
                <p>Could not load movies.</p>
                <small>Please try again later.</small>
              </div>
            )}
            {hasNoMovies && (
              <div className="empty-list">
                <p>No movies available yet.</p>
              </div>
            )}
            {!isPending &&
              !error &&
              movies.map((movie) => (
                <article className="movie-card" key={movie._id}>
                  <div className="poster-wrap">
                    {movie.posterUrl && (
                      <img
                        src={movie.posterUrl}
                        alt={`${movie.title} poster`}
                        loading="lazy"
                      />
                    )}
                    <span className="poster-play" aria-hidden="true">▶</span>
                  </div>
                  <div className="movie-card-info">
                    <h3>{movie.title}</h3>
                    <p>
                      {movie.releaseYear || "Year unknown"}
                      {movie.genre?.length > 0 && (
                        <>
                          <span>·</span>
                          {movie.genre.join(", ")}
                        </>
                      )}
                    </p>
                  </div>
                </article>
              ))}
          </div>
        </section>

        <footer className="catalog-footer">
          <Logo />
          <span>Find a film for every mood.</span>
        </footer>
      </section>
    </main>
  );
}
