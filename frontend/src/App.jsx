import "./App.css";

function App() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>
            Hi, I'm <span>Thiru Murugan</span>
          </h1>
          <h2>Electronics & Instrumentation Engineering Student</h2>
          <p>
            Passionate about Web Development, IoT, Embedded Systems, and
            creating innovative solutions through technology.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I am a passionate Engineering student with interests in MERN Stack
          Development, IoT, Embedded Systems, and Software Engineering. I enjoy
          building real-world projects and continuously learning new
          technologies.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>MongoDB</li>
          <li>C Programming</li>
          <li>Python</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Smart Nutrient Monitoring and Auto-Dosing System</h3>
          <p>
            IoT-based hydroponic farming system that monitors nutrient levels
            and automatically controls nutrient dosing for optimal plant growth.
          </p>
        </div>

        <div className="project-card">
          <h3>Personal Portfolio Website</h3>
          <p>
            A modern responsive portfolio website built using React to showcase
            skills, projects, and achievements.
          </p>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p>Email: thirumurugan@example.com</p>
        <p>Location: Perundurai, Tamil Nadu</p>

        <div className="social-links">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}

export default App;