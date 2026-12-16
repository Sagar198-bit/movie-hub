import { Link } from "react-router-dom";
import Logo from "./Logo";

const movies = [
  {
    title: "Dune: Part Two",
    year: "2024",
    genre: "Sci-Fi",
    rating: "8.6",
    poster:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "The Grand Budapest Hotel",
    year: "2014",
    genre: "Comedy",
    rating: "8.1",
    poster:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "The Batman",
    year: "2022",
    genre: "Action",
    rating: "7.8",
    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "Interstellar",
    year: "2014",
    genre: "Sci-Fi",
    rating: "8.7",
    poster:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "La La Land",
    year: "2016",
    genre: "Romance",
    rating: "8.0",
    poster:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "The Green Knight",
    year: "2021",
    genre: "Fantasy",
    rating: "6.6",
    poster:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "Arrival",
    year: "2016",
    genre: "Sci-Fi",
    rating: "7.9",
    poster:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=85",
  },
  {
    title: "Into the Wild",
    year: "2007",
    genre: "Adventure",
    rating: "8.0",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=85",
  },
];

export const MovieDashboard = () => {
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
            <h2 id="movie-list-heading">Popular picks</h2>
            <span>8 MOVIES</span>
          </div>
          <div className="movie-grid">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.title}>
                <div className="poster-wrap">
                  <img src={movie.poster} alt={`${movie.title} poster`} loading="lazy" />
                  <span className="poster-play" aria-hidden="true">▶</span>
                </div>
                <div className="movie-card-info">
                  <h3>{movie.title}</h3>
                  <p>{movie.year}<span>·</span>{movie.genre}<span>·</span>★ {movie.rating}</p>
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
