import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal } from "./MotionPrimitives";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/tusharsen508@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: "New Portfolio Contact Message",
            _template: "table",
          }),
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        data.success === "false" ||
        data.success === false
      ) {
        throw new Error(data.message || "Message sending failed");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <Reveal className="section-heading contact-heading">
        <p className="section-tag">06 / GET IN TOUCH</p>
        <h2>
          Let&apos;s work
          <br />
          together<span>.</span>
        </h2>
        <p className="section-subtitle">
          Have an internship opportunity, AI/ML collaboration, or project idea?
          My inbox is always open.
        </p>
      </Reveal>

      <div className="contact-grid">
        <Reveal delay={0.08} className="contact-info">
          <div className="availability">
            <span className="availability-dot" />
            Open to AI/ML &amp; Software Internships
          </div>

          <h3>Let&apos;s create something meaningful.</h3>

          <p className="contact-description">
            I&apos;m always interested in learning, collaborating, and building
            impactful intelligent systems.
          </p>

          <div className="contact-direct-list">
            <a href="mailto:tusharsen508@gmail.com" className="contact-direct-item">
              <span className="contact-direct-icon" aria-hidden="true">
                <Mail size={16} />
              </span>
              <span>tusharsen508@gmail.com</span>
              <ArrowUpRight size={15} className="contact-arrow" />
            </a>

            <a href="tel:+918349220697" className="contact-direct-item">
              <span className="contact-direct-icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              <span>+91-8349220697</span>
              <ArrowUpRight size={15} className="contact-arrow" />
            </a>

            <div className="contact-direct-item static">
              <span className="contact-direct-icon" aria-hidden="true">
                <MapPin size={16} />
              </span>
              <span>Ashta &amp; Bhopal, Madhya Pradesh, India</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/tushar709"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/tushar-sen-1245bb351"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>

            <a href="mailto:tusharsen508@gmail.com">
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your opportunity or project..."
              value={form.message}
              onChange={handleChange}
              rows="5"
              required
            />

            <motion.button
              type="submit"
              disabled={status === "Sending..."}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            >
              <Send size={15} />
              {status === "Sending..." ? "Sending..." : "Send Message"}
            </motion.button>

            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.div
                  key="success"
                  className="form-status success"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <CheckCircle2 size={16} />
                  <span>
                    Message sent successfully! Thank you for reaching out.
                  </span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  key="error"
                  className="form-status error"
                  role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <AlertCircle size={16} />
                  <span>
                    Message could not be sent. Please try again or email me
                    directly.
                  </span>
                </motion.div>
              )}

              {status === "Sending..." && (
                <motion.div
                  key="sending"
                  className="form-status"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  Sending your message. Please wait...
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
