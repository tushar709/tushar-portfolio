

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

  // Email copy state
  const [emailCopied, setEmailCopied] = useState(false);

  const email = "tusharsen508@gmail.com";

  const closeMenu = () => setMenuOpen(false);

  // Copy email to clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);

      setTimeout(() => {
        setEmailCopied(false);
      }, 2000);
    } catch (error) {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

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


      {/* ================= HERO SECTION ================= */}

      <section className="hero" id="home">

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
              href="/documents/resume.pdf"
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


      {/* ================= ABOUT SECTION ================= */}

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


      {/* ================= SKILLS ================= */}

      <Skills />


      {/* ================= PROJECTS ================= */}

      <Projects />


      {/* ================= EDUCATION ================= */}

      <Education />


      {/* ================= CERTIFICATES ================= */}

      <Certificates />


      {/* ================= CONTACT ================= */}

      <Contact />


      {/* ================= CREATIVE FOOTER ================= */}

      <footer className="creative-footer">

        {/* Footer Columns */}
        <div className="footer-top">

          {/* Navigation */}
          <div className="footer-column">

            <h4>Navigation</h4>

            <a href="#about">About Me</a>
            <a href="#skills">Tech Arsenal</a>
            <a href="#projects">Projects</a>
            <a href="#certificates">Credentials</a>

          </div>


          {/* Connect */}
          <div className="footer-column">

            <h4>Connect</h4>

            <a
              href="https://github.com/tushar709"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a href={`mailto:${email}`}>
              Email
            </a>

            <a href="#contact">
              Contact Form
            </a>

          </div>


          {/* Workspace */}
          <div className="footer-column workspace-column">

            <h4>Workspace</h4>

            <p>
              Bhopal, India · IST (UTC+5:30)
            </p>

            <div className="footer-status">
              <span></span>
              git: open to internships
            </div>

            <a
              href="#contact"
              className="footer-conversation"
            >
              Start a conversation ↗
            </a>

          </div>


          {/* Email Copy */}
          <div className="footer-column email-column">

            <p>Copy my email directly.</p>

            <div className="email-copy-box">

              <span>
                <span className="email-icon">✉</span>
                {email}
              </span>

              <button onClick={handleCopyEmail}>
                {emailCopied ? "COPIED" : "COPY"}
              </button>

            </div>

          </div>

        </div>


        {/* Giant TUSHAR Wordmark */}
        <div className="footer-wordmark">

          {/* Terminal Sticker */}
          <div className="wordmark-sticker sticker-terminal">
            <span></span>
            <span></span>
            <span></span>
            <strong>›_</strong>
          </div>

          {/* Left Code Sticker */}
          <div className="wordmark-sticker sticker-code-left">
            &lt; /&gt;
          </div>

          {/* Main Name */}
          <h1>TUSHAR</h1>

          {/* AI/ML Sticker */}
          <div className="wordmark-sticker sticker-ai">
            AI/ML
            <br />
            LAB
          </div>

          {/* Right Code Sticker */}
          <div className="wordmark-sticker sticker-code-right">
            &lt;/&gt;
          </div>

          {/* Braces Sticker */}
          <div className="wordmark-sticker sticker-braces">
            {"{ }"}
          </div>

        </div>


        {/* Footer Bottom */}
        <div className="footer-bottom">

          <span>
            © 2026 Tushar Sen. All rights reserved.
          </span>

          <span>
            Designed & built with passion and code.
          </span>

        </div>

      </footer>


      {/* ================= FLOATING ACTION BUTTONS ================= */}

      <div className="floating-actions">

        <a
          href="#home"
          className="back-to-top"
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </a>

        <a
          href="#contact"
          className="floating-contact"
          aria-label="Contact me"
          title="Contact me"
        >
          ▤
        </a>

      </div>

    </div>
  );
}

export default App;

