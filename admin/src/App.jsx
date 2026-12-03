import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to sign in. Please try again.");
      }

      setFeedback({
        type: "success",
        message: result.message || "Signed in successfully.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof TypeError
            ? "Unable to reach the server. Check your connection and try again."
            : error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="admin-login">
      <section className="login-visual" aria-label="MovieHub administration">
        <div className="visual-topline">
          <a className="brand" href="/" aria-label="MovieHub home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M5 10.5h22v16H5z" />
                <path d="m5 10.5 3-6h22l-3 6M12 4.5l-3 6m11-6-3 6m11-6-3 6" />
                <path d="M14 15v7l6-3.5-6-3.5Z" />
              </svg>
            </span>
            <span>movie<span className="brand-highlight">hub</span></span>
          </a>
          <span className="admin-label">ADMIN CONSOLE</span>
        </div>

        <div className="visual-content">
          <span className="eyebrow"><span /> YOUR CONTROL ROOM</span>
          <h1>Every great story starts behind the scenes.</h1>
          <p>Manage your movie universe from one place.</p>
        </div>

        <div className="visual-footer">
          <div className="film-strip" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <p>CURATE. MANAGE. INSPIRE.</p>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="mobile-brand brand" aria-label="MovieHub">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M5 10.5h22v16H5z" />
                <path d="m5 10.5 3-6h22l-3 6M12 4.5l-3 6m11-6-3 6m11-6-3 6" />
                <path d="M14 15v7l6-3.5-6-3.5Z" />
              </svg>
            </span>
            <span>movie<span className="brand-highlight">hub</span></span>
          </div>

          <div className="login-heading">
            <span className="eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your administrator credentials to continue.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="admin@moviehub.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>
            </div>
            <div className="password-input">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="show-password"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {feedback && (
              <p className={`feedback feedback-${feedback.type}`} role="status">
                {feedback.message}
              </p>
            )}

            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign in"}
              {!isSubmitting && <span aria-hidden="true">&rarr;</span>}
            </button>
          </form>

          <p className="secure-note">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="3" y="7" width="10" height="7" rx="1.5" />
              <path d="M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7M8 9.5v2" />
            </svg>
            Secure administrator access
          </p>
        </div>
        <footer className="panel-footer">
          <span>© {new Date().getFullYear()} MovieHub</span>
          <span>ADMIN PORTAL</span>
        </footer>
      </section>
    </main>
  );
};
