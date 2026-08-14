import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">

      {/* ================= HEADER ================= */}

      <section className="contact-header">

        <p className="contact-label">
          GET IN TOUCH
        </p>

        <h1>
          Let's <span>Connect</span>
        </h1>

        <p className="contact-intro">
          Have a project, idea, or opportunity?
          I'd love to hear from you. Feel free to reach out
          and let's create something meaningful together.
        </p>

      </section>


      {/* ================= CONTACT CONTENT ================= */}

      <section className="contact-container">


        {/* ================= LEFT SIDE ================= */}

        <div className="contact-info">

          <p className="contact-small-title">
            CONTACT ME
          </p>

          <h2>
            Let's work
            <br />
            <span>together.</span>
          </h2>

          <p className="contact-description">
            Whether you have a project in mind, want to discuss
            an opportunity, or simply want to connect, you can
            reach me through the following platforms.
          </p>


          {/* EMAIL */}

          <a
            href="mailto:sarveswaranraguraman@gmail.com"
            className="contact-item"
          >

            <div className="contact-icon">
              <i className="fa-solid fa-envelope"></i>
            </div>

            <div>
              <span>Email</span>
              <strong>sarveswaranraguraman@gmail.com</strong>
            </div>

          </a>


          {/* LINKEDIN */}

          <a
            href="https://www.linkedin.com/in/sarveswaran-raguraman-4ab906333/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BAk8gc%2FPeROGpGgeOUWKUhQ%3D%3D"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >

            <div className="contact-icon">
              <i className="fa-brands fa-linkedin-in"></i>
            </div>

            <div>
              <span>LinkedIn</span>
              <strong>Connect with me</strong>
            </div>

          </a>


          {/* GITHUB */}

          <a
            href="https://github.com/raguraman-1"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >

            <div className="contact-icon">
              <i className="fa-brands fa-github"></i>
            </div>

            <div>
              <span>GitHub</span>
              <strong>View my projects</strong>
            </div>

          </a>


          {/* LOCATION */}

          <div className="contact-item">

            <div className="contact-icon">
              <i className="fa-solid fa-location-dot"></i>
            </div>

            <div>
              <span>Location</span>
              <strong>Sri Lanka</strong>
            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="contact-form-container">

          <form
  action="https://formspree.io/f/meajzozd"
  method="POST"
>
            <input
              type="hidden"
              name="_subject"
              value="New message from Raguraman Portfolio"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />


            {/* NAME */}

            <div className="form-group">

              <label htmlFor="name">
                Your Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />

            </div>


            {/* SUBJECT */}

            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                required
              />

            </div>


            {/* MESSAGE */}

            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
              ></textarea>

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="contact-submit"
            >
              Send Message
              <span>→</span>
            </button>

          </form>

        </div>

      </section>


      {/* ================= FOOTER MESSAGE ================= */}

      <section className="contact-bottom">

        <p>
          I'M ALWAYS OPEN TO NEW OPPORTUNITIES
        </p>

        <h3>
          Let's turn an idea into
          <span> reality.</span>
        </h3>

      </section>

    </main>
  );
}

export default Contact;