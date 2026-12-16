import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Logo from "./Logo";
import { useLogin } from "../hooks/login";

export default function LoginPage() {
  const navigate = useNavigate();
  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });

  const { mutate: loginMutation, isPending } = useLogin();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setLoginDetails((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!loginDetails.email || !loginDetails.password) return;
    loginMutation(loginDetails, {
      onSuccess: () => navigate("/movies"),
    });
  };

  return (
    <main className="auth-page">
      <div className="auth-backdrop" />
      <header className="site-header auth-header">
        <Logo />
        <Link to="/">Back to home</Link>
      </header>
      <section className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Sign in to Cinewave</h1>
        <p className="auth-intro">Pick up right where your next movie night begins.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Email address
            <input
              type="email"
              name="email"
              value={loginDetails.email}
              onChange={handleChange}
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={loginDetails.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
              placeholder="Enter your password"
            />
          </label>
          <button
            className="button button-primary auth-submit"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Signing in..." : "Sign in"}
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          New to Cinewave? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
