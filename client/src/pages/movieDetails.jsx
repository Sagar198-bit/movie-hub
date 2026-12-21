import { Link, useParams } from "react-router-dom";

import { useGetMovieById } from "../hooks/movie";
import Logo from "../components/Logo";

export const MovieDetails = () => {
    const { id } = useParams();
    const { data: movieData,
        isLoading,
        isError,
        error } = useGetMovieById(id);

    const getTrailerEmbedUrl = (url) => {
        if (!url) return null;

        try {
            const parsedUrl = new URL(url);
            let videoId = parsedUrl.searchParams.get("v");

            if (!videoId && parsedUrl.hostname.includes("youtu.be")) {
                videoId = parsedUrl.pathname.slice(1);
            }

            if (!videoId && parsedUrl.pathname.startsWith("/embed/")) {
                videoId = parsedUrl.pathname.split("/embed/")[1];
            }

            if (videoId) {
                return `https://www.youtube-nocookie.com/embed/${videoId}`;
            }
        } catch {
            return null;
        }

        return null;
    };

    const trailerEmbedUrl = getTrailerEmbedUrl(movieData?.trailerUrl);

    if (!id) {
        return (
            <main className="movie-details-state">
                <Logo />
                <h1>Movie not found</h1>
                <Link className="button button-primary" to="/movies">Back to movies</Link>
            </main>
        );
    }

    if (isLoading) {
        return (
            <main className="loading-screen" role="status">
                <Logo />
                <span className="loading-indicator" aria-hidden="true" />
                <p>Loading movie</p>
            </main>
        );
    }

    if (isError) {
        return (
            <main className="movie-details-state">
                <Logo />
                <h1>Unable to load this movie</h1>
                <p>{error?.message || "Please try again later."}</p>
                <Link className="button button-primary" to="/movies">Back to movies</Link>
            </main>
        );
    }

    return (
        movieData && (
            <main className="movie-details-page">
                <header className="catalog-header movie-details-header">
                    <Logo />
                    <nav className="catalog-nav" aria-label="Movie navigation">
                        <Link to="/movies">Discover</Link>
                        <Link className="active" to="/movies">Movies</Link>
                    </nav>
                    <Link className="details-back" to="/movies">
                        <span aria-hidden="true">←</span> Back
                    </Link>
                </header>

                <section
                    className="details-hero"
                    style={{
                        "--details-image": `url("${movieData.posterUrl || ""}")`,
                    }}
                >
                    <div className="details-backdrop" aria-hidden="true" />
                    <div className="details-content">
                        <div className="details-poster">
                            {movieData.posterUrl ? (
                                <img
                                    src={movieData.posterUrl}
                                    alt={`${movieData.title} poster`}
                                />
                            ) : (
                                <div className="details-poster-placeholder">C</div>
                            )}
                        </div>

                        <div className="details-copy">
                            <p className="eyebrow">NOW FEATURED</p>
                            <h1>{movieData.title}</h1>

                            <div className="details-meta">
                                {movieData.releaseYear && <span>{movieData.releaseYear}</span>}
                                {movieData.genre?.length > 0 && (
                                    <>
                                        <span className="meta-divider" />
                                        <span>{movieData.genre.join(", ")}</span>
                                    </>
                                )}
                            </div>

                            {movieData.description && (
                                <p className="details-description">{movieData.description}</p>
                            )}

                            <div className="details-actions">
                                {trailerEmbedUrl ? (
                                    <a
                                        className="button button-primary"
                                        href="#movie-trailer"
                                    >
                                        <span className="trailer-icon" aria-hidden="true">▶</span>
                                        Watch trailer
                                    </a>
                                ) : (
                                    <button className="button button-primary" type="button" disabled>
                                        Trailer unavailable
                                    </button>
                                )}
                            </div>

                            {trailerEmbedUrl && (
                                <div className="details-trailer" id="movie-trailer">
                                    <iframe
                                        src={`${trailerEmbedUrl}?rel=0`}
                                        title={`${movieData.title} trailer`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <section className="details-overview">
                    <div>
                        <p className="eyebrow">THE STORY</p>
                        <h2>Overview</h2>
                    </div>
                    <p>
                        {movieData.description || "No description is available for this movie."}
                    </p>
                </section>
            </main>
        )
    );
}