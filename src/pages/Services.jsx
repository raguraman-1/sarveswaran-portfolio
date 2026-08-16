import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <section className="services-page" id="services">

      {/* ================= HEADER ================= */}
      <div className="services-header">

        <p className="services-small-title">
          What I Do
        </p>

        <h1>
          My <span>Services</span>
        </h1>

        <p className="services-intro">
          I create practical and modern digital solutions by combining
          technology, creativity, and problem-solving.
        </p>

      </div>


      {/* ================= SERVICES ================= */}
      <div className="services-grid">

        {/* WEB DEVELOPMENT */}
        <div className="service-card">

          <div className="service-number">
            01
          </div>

          <div className="service-icon">
            <i className="fa-solid fa-code"></i>
          </div>

          <h2>
            Web Development
          </h2>

          <p>
            Building responsive, modern, and user-friendly websites
            using modern web technologies with clean and maintainable code.
          </p>

          <div className="service-tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>

        </div>


        {/* MOBILE DEVELOPMENT */}
        <div className="service-card">

          <div className="service-number">
            02
          </div>

          <div className="service-icon">
            <i className="fa-solid fa-mobile-screen-button"></i>
          </div>

          <h2>
            Mobile App Development
          </h2>

          <p>
            Developing mobile applications with intuitive interfaces,
            practical functionality, and a strong focus on user experience.
          </p>

          <div className="service-tags">
            <span>Android</span>
            <span>Java</span>
            <span>Kotlin</span>
            <span>Firebase</span>
          </div>

        </div>


        {/* UI UX DESIGN */}
        <div className="service-card">

          <div className="service-number">
            03
          </div>

          <div className="service-icon">
            <i className="fa-solid fa-pen-ruler"></i>
          </div>

          <h2>
            UI / UX Design
          </h2>

          <p>
            Designing clean and engaging user interfaces with a focus
            on usability, consistency, accessibility, and visual quality.
          </p>

          <div className="service-tags">
            <span>Figma</span>
            <span>Wireframes</span>
            <span>Prototypes</span>
            <span>UI Design</span>
          </div>

        </div>


        {/* IoT */}
        <div className="service-card">

          <div className="service-number">
            04
          </div>

          <div className="service-icon">
            <i className="fa-solid fa-microchip"></i>
          </div>

          <h2>
            IoT Solutions
          </h2>

          <p>
            Creating smart connected systems using sensors,
            microcontrollers, communication technologies, and
            real-time monitoring.
          </p>

          <div className="service-tags">
            <span>ESP32</span>
            <span>Sensors</span>
            <span>IoT</span>
            <span>LoRa</span>
          </div>

        </div>

      </div>


      {/* ================= BOTTOM MESSAGE ================= */}
      <div className="services-bottom">

        <p>
          Have a project in mind?
        </p>

        <Link to="/contact">
          Let's Work Together
          <span>→</span>
        </Link>

      </div>

    </section>
  );
}

export default Services;