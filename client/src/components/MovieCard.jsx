export default function MovieCard({ movie, selected, onToggle }) {
  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <img src={movie.posterUrl} alt={`${movie.title} poster`} loading="lazy" />
        <button
          className={`watchlist-toggle${selected ? " is-selected" : ""}`}
          onClick={() => onToggle(movie)}
          aria-label={`${selected ? "Remove" : "Add"} ${movie.title} ${selected ? "from" : "to"} your list`}
          title={selected ? "Remove from My List" : "Add to My List"}
        >
          {selected ? "✓" : "+"}
        </button>
        <a className="poster-play" href={movie.trailerUrl} target="_blank" rel="noreferrer" aria-label={`Watch ${movie.title} trailer`}>▶</a>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p>{movie.releaseYear || "New"} <span>·</span> {(movie.genre || ["Movie"]).slice(0, 2).join(" / ")}</p>
      </div>
    </article>
  );
}
