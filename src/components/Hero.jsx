import "./Hero.css";
import profileImage from "../assets/profile.png";

function Hero() {
  return (
    <section className="hero">

      {/* Left Content */}
      <div className="hero-content">

        <p className="intro">Hi, I'm</p>

        <h1>
          Raguraman
        </h1>

        <h2>MIT Undergraduate</h2>

        <p className="description">
          I'm a Management and Information Technology undergraduate passionate
          about building efficient digital solutions through technology,
          creativity, and continuous learning.
        </p>

        <div className="hero-buttons">
          <a href="/Sarveswaran_CV.pdf" className="btn primary">
            Download CV
          </a>

          <a href="/contact" className="btn secondary">
            Let's Talk
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:your-email@gmail.com">
            Email
          </a>
        </div>

      </div>

      {/* Right Image */}
      <div className="hero-image">
        <img
          src={profileImage}
          alt="Sarveswaran Raguraman"
        />
      </div>

    </section>
  );
}

export default Hero;