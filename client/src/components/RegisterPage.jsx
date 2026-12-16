import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useState } from "react";
import { useRegister } from "../hooks/register";
import { useForm } from "react-hook-form"
export default function RegisterPage() {
  const [loginDetails, setLoginDetails] = useState({
    name: "",
    email: "",
    password: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const { mutate: registerMutation, isPending } = useRegister();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setLoginDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (data) => {

    if (!loginDetails.name || !loginDetails.email || !loginDetails.password) {
      return;
    }

    registerMutation(loginDetails);
    reset();
  };


  return (

    <form onSubmit={handleSubmit(onSubmit)}>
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
                {...register("name", {
                  required: "Name is required",
                })}
              />
              {errors.name && <p>{errors.name.message}</p>}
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
                {...register, {
                  required: "Email is Required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  }
                }}
              />
              {errors.email && <p>{errors.email.message}</p>}
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={loginDetails.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={6}
                required
                placeholder="At least 6 characters"
                {
                ...register, {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                }
                }
              />
              {errors.password && <p>{errors.password.message}</p>}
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
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </section>
      </main>


    </form>

  );
}
