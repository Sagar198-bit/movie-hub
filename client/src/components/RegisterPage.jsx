import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <div className="auth-backdrop" />
      <header className="site-header auth-header">
        <Logo />
        <Link to="/">Back to home</Link>
      </header>
      <section className="auth-card">
        <p className="eyebrow">YOUR NEXT FAVORITE FILM IS HERE</p>
        <h1>Create your account</h1>
        <p className="auth-intro">One account. A whole world of stories.</p>
        <form>
          <label>
            Your name
            <input autoComplete="name" required placeholder="Alex Morgan" />
          </label>
          <label>
            Email address
            <input type="email" autoComplete="email" required placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="At least 8 characters"
            />
          </label>
          <button className="button button-primary auth-submit" type="button">
            Create account
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-note">Registration is a preview; account creation is not connected yet.</p>
      </section>
    </main>
  );
}
