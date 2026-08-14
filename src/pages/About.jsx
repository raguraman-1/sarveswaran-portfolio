import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* ================= HERO / HEADING ================= */}

      <section className="about-hero">

        <div className="about-heading">

          <p className="about-small-title">
            Get To Know Me
          </p>

          <h1>
            About <span>Me</span>
          </h1>

          <div className="about-heading-line"></div>

          <p className="about-intro">
            A Management and Information Technology undergraduate
            passionate about technology, creativity, and building
            meaningful digital solutions.
          </p>

        </div>

      </section>


      {/* ================= ABOUT CONTENT ================= */}

      <section className="about-content">

        {/* LEFT SIDE */}

        <div className="about-story">

          <p className="section-label">
            WHO I AM
          </p>

          <h2>
            Turning ideas into
            <span> digital solutions.</span>
          </h2>

          <p>
            I'm a Management and Information Technology undergraduate
            with a strong interest in software development, technology,
            and digital innovation.
          </p>

          <p>
            I enjoy creating practical applications and exploring
            different technologies to solve real-world problems.
            Through every project, I focus on learning new skills,
            improving my problem-solving abilities, and creating
            solutions that are simple and useful.
          </p>

          <p>
            My journey combines both technology and management,
            allowing me to understand not only how systems are built,
            but also how technology can be used effectively to create
            value.
          </p>

        </div>


        {/* RIGHT SIDE */}

        <div className="about-info">

          <div className="info-card">

            <div className="info-icon">
              🎓
            </div>

            <div>
              <span>Education</span>
              <h3>MIT Undergraduate</h3>
            </div>

          </div>


          <div className="info-card">

            <div className="info-icon">
              💻
            </div>

            <div>
              <span>Focus</span>
              <h3>Technology & Software</h3>
            </div>

          </div>


          <div className="info-card">

            <div className="info-icon">
              🚀
            </div>

            <div>
              <span>Interests</span>
              <h3>Digital Innovation</h3>
            </div>

          </div>


          <div className="info-card">

            <div className="info-icon">
              🧠
            </div>

            <div>
              <span>Mindset</span>
              <h3>Learn • Build • Improve</h3>
            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section className="about-skills">

        <div className="skills-heading">

          <p className="section-label">
            WHAT I DO
          </p>

          <h2>
            My <span>Interests</span>
          </h2>

        </div>


        <div className="skills-grid">

          <div className="skill-box">
            <h3>Software Development</h3>
            <p>
              Building practical and user-focused software
              applications.
            </p>
          </div>


          <div className="skill-box">
            <h3>Web Development</h3>
            <p>
              Creating modern, responsive and clean web
              experiences.
            </p>
          </div>


          <div className="skill-box">
            <h3>Problem Solving</h3>
            <p>
              Understanding problems and developing effective
              technical solutions.
            </p>
          </div>


          <div className="skill-box">
            <h3>Continuous Learning</h3>
            <p>
              Exploring new technologies and continuously
              improving my skills.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default About;