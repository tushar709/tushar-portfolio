
import { useState } from "react";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certificates from "./Certificates";
import Contact from "./Contact";
import "./App.css";

function App() {
  // Mobile navigation state
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">

        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          TUSHAR<span>.</span>
        </a>

        <div
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#certificates" onClick={closeMenu}>Certificates</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a
          href="#contact"
          className="nav-button"
          onClick={closeMenu}
        >
          Let's Connect ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        {/* Hero Content */}
        <div className="hero-content">

          <div className="availability">
            <span className="green-dot"></span>
            Open to AI/ML & Software Internships
          </div>

          <p className="intro">
            HELLO, I'M TUSHAR SEN
          </p>

          <h1>
            I build <span>intelligent</span>
            <br />
            solutions with AI.
          </h1>

          <p className="description">
            AI/ML Developer and Software Engineer pursuing
            Integrated M.Tech in Artificial Intelligence
            at VIT Bhopal University.
          </p>

          {/* Hero Buttons */}
          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View Projects ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              download="Tushar_Sen_Resume.pdf"
              className="btn-resume"
            >
              Download Resume ↗
            </a>

          </div>

          {/* Core Technologies */}
          <div className="technologies">

            <p>MY CORE TECHNOLOGIES</p>

            <div className="tech-list">
              <span>Python</span>
              <span>C++</span>
              <span>Java</span>
              <span>PyTorch</span>
              <span>OpenCV</span>
              <span>Machine Learning</span>
            </div>

          </div>

        </div>

        {/* Profile Image */}
        <div className="profile-container">

          <div className="profile-frame">

            <img
              src="/profile.png"
              alt="Tushar Sen"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div className="profile-placeholder">
              <span>TS</span>
              <p>TUSHAR SEN</p>
              <small>AI/ML DEVELOPER</small>
            </div>

          </div>

          <div className="profile-label">
            <span className="green-dot"></span>
            Building intelligent systems
          </div>

        </div>

      </section>

      {/* About Section */}
      <section className="section" id="about">

        <p className="section-tag">
          01 / ABOUT ME
        </p>

        <h2>
          Bridging AI research
          <br />
          and software development.
        </h2>

        <p className="section-description">
          I am pursuing an Integrated M.Tech in Artificial
          Intelligence at VIT Bhopal University. I enjoy
          developing intelligent applications using machine
          learning, computer vision and Python.
        </p>

      </section>

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <Projects />

      {/* Education Section */}
      <Education />

      {/* Certificates Section */}
      <Certificates />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer>
        © 2026 Tushar Sen. Built with passion and code.
      </footer>

    </div>
  );
}

export default App;
