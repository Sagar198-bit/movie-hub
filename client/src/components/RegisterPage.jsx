import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useState } from "react";
import { useRegister } from "../hooks/register";

export default function RegisterPage() {
  const [loginDetails, setLoginDetails] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { mutate: registerMutation, isPending } = useRegister();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setLoginDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!loginDetails.name || !loginDetails.email || !loginDetails.password) {
      return;
    }

    registerMutation(loginDetails);
  };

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

        <form onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              type="text"
              name="name"
              value={loginDetails.name}
              onChange={handleChange}
              autoComplete="name"
              required
              placeholder="Alex Morgan"
            />
          </label>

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
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="At least 8 characters"
            />
          </label>

          <button
            className="button button-primary auth-submit"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Creating..." : "Create account"}

            <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="auth-note">
          Registration is a preview; account creation is not connected yet.
        </p>
      </section>
    </main>
  );
}
