import Logo from "./Logo";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main className="landing-page">
      <div className="landing-backdrop" />
      <header className="site-header landing-header">
        <Logo />
        <nav aria-label="Landing page navigation">
          <a className="header-link" href="#highlights">Explore</a>
          <Link className="header-link" to="/login">Login</Link>
          <Link className="header-link" to="/register">Register</Link>
        </nav>
      </header>
      <section className="landing-content">
        <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL CINEMA</p>
        <h1>Stories worth<br />staying in for<span>.</span></h1>
        <p className="landing-copy">Find your next favorite. Build a watchlist that feels like you. Your movie night starts here.</p>
        <div className="landing-actions">
          <Link className="button button-primary landing-cta" to="/register">Create your account <span aria-hidden="true">→</span></Link>
          <a className="text-link" href="#highlights">Explore the highlights</a>
        </div>
        <div className="landing-proof">
          <div className="avatar-stack" aria-hidden="true"><i>J</i><i>M</i><i>A</i></div>
          <span>Made for people who love a good story</span>
        </div>
      </section>
      <div id="highlights" className="landing-stats" aria-label="Cinewave highlights">
        <div><strong>01</strong><span>Find a film<br />for every mood</span></div>
        <div><strong>02</strong><span>Keep your picks<br />in one place</span></div>
        <div><strong>03</strong><span>Make tonight<br />a movie night</span></div>
      </div>
      <span className="landing-caption">A LITTLE LESS SCROLLING. A LOT MORE WATCHING.</span>
    </main>
  );
}
