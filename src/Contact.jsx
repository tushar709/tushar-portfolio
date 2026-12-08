import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal } from "./MotionPrimitives";

const CONTACT_EMAIL = "tusharsen508@gmail.com";
const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || "2d66fcc1-9b19-43ff-b8c9-b97702f4b152";
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedFallback, setCopiedFallback] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2000);
    } catch {
      window.location.href = buildMailtoHref();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      if (WEB3FORMS_KEY) {
        const body = new FormData();
        body.append("access_key", WEB3FORMS_KEY);
        body.append("subject", `New Portfolio Message from ${form.name}`);
        body.append("from_name", "Tushar Sen Portfolio");
        body.append("replyto", form.email);
        body.append("name", form.name);
        body.append("email", form.email);
        body.append("message", form.message);

        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body,
        });

        const payload = await res.json().catch(() => ({}));
        if (!res.ok || !payload.success) {
          throw new Error(payload.message || "Email relay could not send.");
        }
      } else if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(e.currentTarget),
        });

        if (!res.ok) {
          throw new Error("Could not deliver via Formspree.");
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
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

        const rawText = await response.text();
        let data = {};
        try {
          data = JSON.parse(rawText);
        } catch {
          data = {};
        }

        if (response.status >= 500) {
          throw new Error("RELAY_DOWN");
        }

        if (
          !response.ok ||
          data.success === "false" ||
          data.success === false
        ) {
          throw new Error(data.message || "RELAY_DOWN");
        }
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      const rawMsg = error?.message || "";
      const isNetworkOrRelayDown =
        rawMsg === "RELAY_DOWN" ||
        rawMsg.toLowerCase().includes("failed to fetch") ||
        rawMsg.toLowerCase().includes("network") ||
        rawMsg.toLowerCase().includes("load failed");

      setErrorMessage(
        isNetworkOrRelayDown
          ? "The online form relay (FormSubmit) is currently down/unreachable. Use either option below to reach me directly."
          : rawMsg ||
              "Could not send via web form right now. Use either option below to reach me directly."
      );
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
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-direct-item"
            >
              <span className="contact-direct-icon" aria-hidden="true">
                <Mail size={16} />
              </span>
              <span>{CONTACT_EMAIL}</span>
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

            <a href={`mailto:${CONTACT_EMAIL}`}>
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
              className="contact-submit-btn"
              disabled={status === "sending"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            >
              <Send size={15} />
              {status === "sending" ? "Sending..." : "Send Message"}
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
                  <AlertCircle size={16} className="form-status-icon" />
                  <div className="form-status-body">
                    <span>{errorMessage}</span>
                    <div className="form-fallback-actions">
                      <a
                        href={buildMailtoHref()}
                        className="form-fallback-link"
                      >
                        <Mail size={13} />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyFallback}
                        className="form-fallback-link"
                      >
                        {copiedFallback ? (
                          <>
                            <Check size={13} />
                            Copied {CONTACT_EMAIL}
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            Copy Email
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === "sending" && (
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
