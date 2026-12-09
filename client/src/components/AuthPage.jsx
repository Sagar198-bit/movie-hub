import Logo from "./Logo";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";

  return (
    <main className="auth-page">
      <div className="auth-backdrop" />
      <header className="site-header auth-header">
        <Logo />
        <a href="/">Back to home</a>
      </header>
      <section className="auth-card">
        <p className="eyebrow">{isRegister ? "YOUR NEXT FAVORITE FILM IS HERE" : "WELCOME BACK"}</p>
        <h1>{isRegister ? "Create your account" : "Sign in to Cinewave"}</h1>
        <p className="auth-intro">
          {isRegister ? "One account. A whole world of stories." : "Pick up right where your next movie night begins."}
        </p>
        <form>
          {isRegister && (
            <label>
              Your name
              <input autoComplete="name" required placeholder="Alex Morgan" />
            </label>
          )}
          <label>
            Email address
            <input type="email" autoComplete="email" required placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={isRegister ? 8 : undefined}
              required
              placeholder={isRegister ? "At least 8 characters" : "Enter your password"}
            />
          </label>
          <button className="button button-primary auth-submit" type="button">
            {isRegister ? "Create account" : "Sign in"}
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Already have an account?" : "New to Cinewave?"}{" "}
          <a href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Sign in" : "Create an account"}
          </a>
        </p>
        <p className="auth-note">Your account is private. Your movie night is yours.</p>
      </section>
    </main>
  );
}
