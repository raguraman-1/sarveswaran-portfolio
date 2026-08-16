import { Link } from "react-router-dom";
import profileImage from "../assets/profile.png";

function Home() {
  return (
    <section className="hero" id="home">

      {/* ================= LEFT CONTENT ================= */}
      <div className="hero-content">

        <p className="intro">
          Hi, I'm
        </p>

        <h1>
          Raguraman
        </h1>

        <h2>
          MIT Undergraduate
        </h2>

        <p className="description">
          I'm a Management and Information Technology undergraduate
          passionate about building efficient digital solutions through
          technology, creativity, and continuous learning.
        </p>

        {/* ================= BUTTONS ================= */}
        <div className="buttons">

          <a
            href="/Sarveswaran_CV.pdf"
            className="btn primary"
            download
          >
            Download CV
            <span>↓</span>
          </a>

          <Link
            to="/contact"
            className="btn secondary"
          >
            Let's Talk
            <span>→</span>
          </Link>

        </div>

        {/* ================= SOCIAL LINKS ================= */}
        <div className="social-links">

          {/* GitHub */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="fa-brands fa-github"></i>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>

          {/* Email */}
          <a
            href="mailto:your-email@gmail.com"
            aria-label="Email"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>

        </div>

      </div>


      {/* ================= PROFILE IMAGE ================= */}
      <div className="hero-image">

        <img
          src={profileImage}
          alt="Sarveswaran Raguraman"
        />

      </div>

    </section>
  );
}

export default Home;