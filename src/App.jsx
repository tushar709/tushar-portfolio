import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Sun,
  X,
} from "lucide-react";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certificates from "./Certificates";
import Contact from "./Contact";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal, ScrollProgressBar } from "./MotionPrimitives";
import "./App.css";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const heroHighlights = [
  { value: "7.84", label: "Integrated M.Tech GPA" },
  { value: "03+", label: "AI & ML Projects" },
  { value: "06", label: "Verified Credentials" },
];

const coreTech = [
  "Python",
  "C++",
  "Java",
  "PyTorch",
  "Scikit-learn",
  "OpenCV",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const email = "tusharsen508@gmail.com";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowScrollTop(y > 380);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio">
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-orb orb-primary" />
          <div className="ambient-orb orb-secondary" />
          <div className="ambient-grid" />
        </div>

        {/* ================= NAVBAR ================= */}
        <header className={`navbar-wrap ${scrolled ? "scrolled" : ""}`}>
          <ScrollProgressBar />

          <nav className="navbar">
            <a href="#home" className="logo" onClick={closeMenu}>
              TUSHAR<span>.</span>
            </a>

            <div className="nav-links-desktop">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="theme-toggle-icon"
                  >
                    {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <a href="#contact" className="nav-button" onClick={closeMenu}>
                Let&apos;s Connect <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                className="menu-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-navigation"
                className="nav-links-mobile"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              >
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* ================= HERO SECTION ================= */}
        <section className="hero" id="home">
          <div className="hero-content">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <span className="green-dot" />
              Open to AI/ML &amp; Software Internships
            </motion.div>

            <motion.p
              className="intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            >
              HELLO, I&apos;M TUSHAR SEN
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
            >
              I build <span>intelligent</span>
              <br />
              solutions with AI.
            </motion.h1>

            <motion.p
              className="description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
            >
              AI/ML Developer and Software Engineer pursuing an Integrated
              M.Tech in Artificial Intelligence at VIT Bhopal University —
              turning machine learning, computer vision, and clean software
              architecture into practical tools.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
            >
              <a href="#projects" className="primary-btn">
                View Projects <ArrowUpRight size={16} />
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>

              <a
                href="/documents/resume.pdf"
                download="Tushar_Sen_Resume.pdf"
                className="btn-resume"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              className="technologies"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_OUT_EXPO }}
            >
              <p>MY CORE TECHNOLOGIES</p>
              <div className="tech-list">
                {coreTech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            className="profile-container"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
          >
            <motion.div
              className="profile-frame"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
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
            </motion.div>

            <div className="profile-label">
              <span className="green-dot" />
              Building intelligent systems · Bhopal, IN
            </div>
          </motion.div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section className="section about-section" id="about">
          <Reveal>
            <p className="section-tag">01 / ABOUT ME</p>
            <h2>
              Bridging AI research
              <br />
              and software development<span>.</span>
            </h2>
            <p className="section-description">
              I am pursuing an Integrated M.Tech in Artificial Intelligence at
              VIT Bhopal University (2023–2028). I enjoy building end-to-end
              intelligent applications using machine learning, computer vision,
              and Python, grounded in strong computer science fundamentals like
              Data Structures &amp; Algorithms, DBMS, and Operating Systems.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="about-metrics">
            {heroHighlights.map((item) => (
              <div key={item.label} className="metric-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </Reveal>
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
          <div className="footer-top">
            <div className="footer-column">
              <h4>Navigation</h4>
              <a href="#about">About Me</a>
              <a href="#skills">Tech Arsenal</a>
              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#certificates">Credentials</a>
            </div>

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
                href="https://www.linkedin.com/in/tushar-sen-1245bb351"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href={`mailto:${email}`}>Email</a>
              <a href="#contact">Contact Form</a>
            </div>

            <div className="footer-column workspace-column">
              <h4>Workspace</h4>
              <p>Ashta &amp; Bhopal, India · IST (UTC+5:30)</p>
              <div className="footer-status">
                <span />
                git: open to internships
              </div>
              <a href="#contact" className="footer-conversation">
                Start a conversation <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="footer-column email-column">
              <p>Copy my email directly.</p>
              <div className="email-copy-box">
                <span>
                  <Mail size={13} className="email-icon" aria-hidden="true" />
                  {email}
                </span>

                <button type="button" onClick={handleCopyEmail}>
                  {emailCopied ? (
                    <>
                      <Check size={12} /> COPIED
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> COPY
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <Reveal className="footer-wordmark">
            <motion.div
              className="wordmark-sticker sticker-terminal"
              animate={{ y: [0, -6, 0], rotate: [7, 4, 7] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span />
              <span />
              <span />
              <strong>›_</strong>
            </motion.div>

            <motion.div
              className="wordmark-sticker sticker-code-left"
              animate={{ y: [0, 6, 0], rotate: [-9, -6, -9] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            >
              &lt; /&gt;
            </motion.div>

            <h1>TUSHAR</h1>

            <motion.div
              className="wordmark-sticker sticker-ai"
              animate={{ scale: [1, 1.05, 1], rotate: [-8, -5, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              AI/ML
              <br />
              LAB
            </motion.div>

            <motion.div
              className="wordmark-sticker sticker-code-right"
              animate={{ y: [0, -7, 0], rotate: [9, 12, 9] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              &lt;/&gt;
            </motion.div>

            <motion.div
              className="wordmark-sticker sticker-braces"
              animate={{ y: [0, 5, 0], rotate: [5, 8, 5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              {"{ }"}
            </motion.div>
          </Reveal>

          <div className="footer-bottom">
            <span>© 2026 Tushar Sen. All rights reserved.</span>
            <span>Designed &amp; built with precision and code.</span>
          </div>
        </footer>

        {/* ================= FLOATING ACTION BUTTONS ================= */}
        <div className="floating-actions">
          <AnimatePresence>
            {showScrollTop && (
              <motion.a
                href="#home"
                className="back-to-top"
                aria-label="Back to top"
                title="Back to top"
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: 10 }}
                transition={{ duration: 0.25 }}
              >
                <ArrowUp size={18} />
              </motion.a>
            )}
          </AnimatePresence>

          <a
            href="#contact"
            className="floating-contact"
            aria-label="Contact me"
            title="Contact me"
          >
            <MessageSquare size={18} />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
