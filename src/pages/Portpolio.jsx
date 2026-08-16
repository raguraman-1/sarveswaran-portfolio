import { Link } from "react-router-dom";
import "./Portpolio.css";

function Portfolio() {
  const projects = [
    {
      number: "01",
      title: "Operation Theatre Management System",
      description:
        "A desktop-based management system designed to manage operation theatre-related information and workflows efficiently.",
      category: "Desktop Application",
      technologies: ["Java", "Java Swing", "MySQL", "JDBC"],
      status: "Completed",
    },

    {
      number: "02",
      title: "DrainX",
      description:
        "An IoT-based smart drain monitoring and alert system designed to detect abnormal water levels and flow conditions before drainage problems become serious.",
      category: "IoT / Smart System",
      technologies: ["ESP32", "Ultrasonic Sensor", "Flow Sensor", "LoRaWAN"],
      status: "Prototype",
    },

    {
      number: "03",
      title: "TriGuard Smart Safety Helmet",
      description:
        "A smart motorcycle safety helmet system that helps prevent the motorcycle from starting unless the helmet is properly worn.",
      category: "IoT / Embedded System",
      technologies: ["ESP32", "Bluetooth", "MPU6050", "IoT"],
      status: "Prototype",
    },

    {
      number: "04",
      title: "Task Management System",
      description:
        "A web-based task management system for managing users, projects, tasks, comments, attachments and notifications.",
      category: "Web Application",
      technologies: ["Node.js", "Express.js", "PostgreSQL", "React"],
      status: "In Development",
    },

    {
      number: "05",
      title: "Blackjack Game",
      description:
        "A console-based Blackjack game developed to practice object-oriented programming, game logic and user interaction.",
      category: "Programming Project",
      technologies: ["C++", "OOP", "Game Logic"],
      status: "Completed",
    },

    {
      number: "06",
      title: "Animated Login & Signup",
      description:
        "A modern animated authentication interface created with responsive layouts, transitions and interactive form elements.",
      category: "Frontend",
      technologies: ["HTML", "CSS", "JavaScript"],
      status: "Completed",
    },
  ];

  return (
    <main className="portfolio-page">

      {/* ================= HEADER ================= */}

      <section className="portfolio-header">

        <p className="portfolio-label">
          MY WORK
        </p>

        <h1>
          Selected <span>Projects</span>
        </h1>

        <p className="portfolio-intro">
          A collection of projects I've built while exploring software
          development, IoT, embedded systems and modern web technologies.
        </p>

      </section>


      {/* ================= PROJECT GRID ================= */}

      <section className="projects-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.number}
          >

            {/* CARD TOP */}

            <div className="project-top">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-status">
                {project.status}
              </span>

            </div>


            {/* PROJECT CONTENT */}

            <div className="project-content">

              <p className="project-category">
                {project.category}
              </p>

              <h2>
                {project.title}
              </h2>

              <p className="project-description">
                {project.description}
              </p>

            </div>


            {/* TECHNOLOGIES */}

            <div className="technology-list">

              {project.technologies.map((technology) => (

                <span key={technology}>
                  {technology}
                </span>

              ))}

            </div>


            {/* CARD FOOTER */}

            <div className="project-footer">

              <a
                href="#contact"
                className="project-link"
              >
                View Project
                <span>→</span>
              </a>

            </div>

          </article>

        ))}

      </section>


      {/* ================= BOTTOM CTA ================= */}

      <section className="portfolio-cta">

        <div>

          <p>
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>

        </div>

        <Link
          to="/contact"
          className="portfolio-cta-button"
        >
          Let's Talk
          <span>→</span>
        </Link>

      </section>

    </main>
  );
}

export default Portfolio;