import { useEffect, useRef, useState } from "react";
import "../styles/addMovie.css";
import { useCreateMovie } from "../hooks/useMovie";
import { useLogout } from "../hooks/useAuth";
const initialMovie = {
  title: "",
  description: "",
  genre: "",
  releaseYear: "",
  trailerUrl: "",
};

export const AddMovie = () => {
  const [movie, setMovie] = useState(initialMovie);
  const [posterFile, setPosterFile] = useState(null);
  const [posterPreview, setPosterPreview] = useState("");
  const [posterError, setPosterError] = useState(false);
  const posterInputRef = useRef(null);
  const { mutate: logoutMutation } = useLogout()
  const { mutate: movieMutation, isPending } = useCreateMovie();
  useEffect(() => {
    return () => {
      if (posterPreview) {
        URL.revokeObjectURL(posterPreview);
      }
    };
  }, [posterPreview]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMovie((currentMovie) => ({ ...currentMovie, [name]: value }));
  };

  const handlePosterChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    setPosterFile(file);
    setPosterPreview(file ? URL.createObjectURL(file) : "");
    setPosterError(false);
  };

  const genres = movie.genre
    .split(",")
    .map((genre) => genre.trim())
    .filter(Boolean);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!posterFile) {
      setPosterError(true);
      return;
    }

    const formData = new FormData();
    formData.append("title", movie.title);
    formData.append("description", movie.description);
    formData.append("genre", movie.genre);
    formData.append("releaseYear", movie.releaseYear);
    formData.append("trailer", movie.trailerUrl);
    formData.append("poster", posterFile);

    movieMutation(formData, {
      onSuccess: () => {
        setMovie(initialMovie);
        setPosterFile(null);
        setPosterPreview("");
        setPosterError(false);
        if (posterInputRef.current) {
          posterInputRef.current.value = "";
        }
      },
    });
  };

  const handleLogoout = (event) => {
    event.preventDefault()


    logoutMutation()

  }

  return (
    <main className="movie-editor">
      <header className="movie-editor__topbar">
        <a className="movie-editor__brand" href="/" aria-label="MovieHub admin">
          <span className="movie-editor__brand-mark" aria-hidden="true">
            MH
          </span>
          <span>
            movie<span>hub</span>
          </span>
        </a>
        <button onClick={handleLogoout} className="movie-editor__logout" type="button">
          Logout
        </button>
        {/*<div className="movie-editor__breadcrumb" aria-label="Breadcrumb">
          <span>CATALOG</span>
          <span aria-hidden="true">/</span>
          <strong>ADD MOVIE</strong>
        </div>*/}
        {/* <span className="movie-editor__draft">NEW ENTRY</span> */}
      </header>

      <div className="movie-editor__content">
        <div className="movie-editor__heading">
          <div>
            <p className="movie-editor__eyebrow">MOVIE CATALOG</p>
            <h1>Add a new movie</h1>
            <p className="movie-editor__intro">
              Fill in the details below to prepare a movie for your catalog.
            </p>
          </div>
          <span className="movie-editor__step">
            <span>01</span> / 01
          </span>
        </div>

        <div className="movie-editor__layout">
          <form
            className="movie-editor__form"
            onSubmit={handleSubmit}
          >
            <section className="movie-editor__section">
              <div className="movie-editor__section-heading">
                <span className="movie-editor__section-number">01</span>
                <div>
                  <h2>Movie information</h2>
                  <p>The essential details viewers will see.</p>
                </div>
              </div>

              <div className="movie-editor__fields">
                <label className="movie-editor__field movie-editor__field--full">
                  <span>
                    Movie title <b aria-hidden="true">*</b>
                  </span>
                  <input
                    name="title"
                    type="text"
                    value={movie.title}
                    onChange={handleChange}
                    placeholder="e.g. The Grand Budapest Hotel"
                    autoComplete="off"
                    required
                  />
                </label>

                <label className="movie-editor__field movie-editor__field--full">
                  <span>Description</span>
                  <textarea
                    name="description"
                    value={movie.description}
                    onChange={handleChange}
                    placeholder="Write a short synopsis for this movie..."
                    rows={5}
                  />
                  <small>A concise overview works best.</small>
                </label>

                <label className="movie-editor__field">
                  <span>Genres</span>
                  <input
                    name="genre"
                    type="text"
                    value={movie.genre}
                    onChange={handleChange}
                    placeholder="Drama, Adventure"
                  />
                  <small>Separate multiple genres with commas.</small>
                </label>

                <label className="movie-editor__field">
                  <span>Release year</span>
                  <input
                    name="releaseYear"
                    type="number"
                    min="1888"
                    value={movie.releaseYear}
                    onChange={handleChange}
                    placeholder="e.g. 2024"
                  />
                  <small>Must be 1888 or later.</small>
                </label>
              </div>
            </section>

            <section className="movie-editor__section">
              <div className="movie-editor__section-heading">
                <span className="movie-editor__section-number">02</span>
                <div>
                  <h2>Media & links</h2>
                  <p>Upload poster artwork and add a trailer link.</p>
                </div>
              </div>

              <div className="movie-editor__fields">
                <div className="movie-editor__field movie-editor__field--full">
                  <span>Poster image</span>
                  <input
                    id="poster-upload"
                    ref={posterInputRef}
                    className="movie-editor__file-input"
                    type="file"
                    accept="image/*"
                    aria-label="Upload poster image"
                    onChange={handlePosterChange}
                  />
                  <label
                    className="movie-editor__upload"
                    htmlFor="poster-upload"
                  >
                    <span
                      className="movie-editor__upload-icon"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" />
                        <path d="M5 14.5v4A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-4" />
                      </svg>
                    </span>
                    <span className="movie-editor__upload-copy">
                      <strong>
                        {posterFile?.name || "Choose a poster image"}
                      </strong>
                      <small>Browse files on your device</small>
                    </span>
                    <span className="movie-editor__browse">Browse</span>
                  </label>
                  <small>
                    Image files only. The poster appears in the preview.
                  </small>
                </div>

                <label className="movie-editor__field movie-editor__field--full">
                  <span>Trailer URL</span>
                  <input
                    name="trailerUrl"
                    type="url"
                    value={movie.trailerUrl}
                    onChange={handleChange}
                    placeholder="https://youtube.com/watch?v=..."
                  />
                </label>
              </div>
            </section>

            <div className="movie-editor__actions">
              <p>
                <b>*</b> Required field
              </p>
              <button
                type="submit"
                disabled={isPending}
                className="movie-editor__submit"
              >
                <span aria-hidden="true">{isPending ? "…" : "＋"}</span>
                {isPending ? "Uploading..." : "Add movie"}
              </button>
            </div>
          </form>

          <aside className="movie-editor__preview" aria-label="Movie preview">
            <div className="movie-editor__preview-heading">
              <div>
                <p className="movie-editor__eyebrow">LIVE PREVIEW</p>
                <h2>Catalog card</h2>
              </div>
              <span className="movie-editor__live-dot" aria-label="Live" />
            </div>

            <div className="movie-editor__poster">
              {posterPreview && !posterError ? (
                <img
                  src={posterPreview}
                  alt={movie.title ? `${movie.title} poster` : "Movie poster"}
                  onError={() => setPosterError(true)}
                />
              ) : (
                <div className="movie-editor__poster-placeholder">
                  <span className="movie-editor__reel" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>POSTER ARTWORK</span>
                  {posterError && <small>Could not preview this image</small>}
                </div>
              )}
              {movie.releaseYear && (
                <span className="movie-editor__year">{movie.releaseYear}</span>
              )}
            </div>

            <div className="movie-editor__preview-details">
              <h3>{movie.title || "Your movie title"}</h3>
              <p>
                {genres.length > 0
                  ? genres.join(" · ")
                  : "Your selected genres"}
              </p>
              <div className="movie-editor__preview-rule" />
              <p className="movie-editor__preview-description">
                {movie.description || "A short description will appear here."}
              </p>
            </div>

            <p className="movie-editor__preview-note">
              This is a preview only. Movie details are not saved.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
};
