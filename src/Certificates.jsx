import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal } from "./MotionPrimitives";

const certificates = [
  {
    title: "Introduction to Soft Computing",
    issuer: "NPTEL · IIT Kharagpur",
    issuerGroup: "NPTEL",
    track: "ai-cloud",
    year: "2026",
    date: "Jan – Mar 2026",
    category: "Artificial Intelligence",
    result: "Elite · 70%",
    file: "/certificates/soft-computing.pdf",
  },
  {
    title: "Google IT Support",
    issuer: "Google · Coursera",
    issuerGroup: "Google",
    track: "it-security",
    year: "2026",
    date: "February 2026",
    category: "IT & Networking",
    result: "Professional Certificate",
    file: "/certificates/google-it-support.pdf",
  },
  {
    title: "IT Security",
    issuer: "Google · Coursera",
    issuerGroup: "Google",
    track: "it-security",
    year: "2026",
    date: "2026",
    category: "Cybersecurity",
    result: "Course Certificate",
    file: "/certificates/Coursera%20it.pdf",
  },
  {
    title: "AWS Training",
    issuer: "Amazon Web Services",
    issuerGroup: "AWS",
    track: "ai-cloud",
    year: "2025",
    date: "September 2025",
    category: "Cloud Computing",
    result: "Completion Certificate",
    file: "/certificates/aws%20training%20certificate.pdf",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL · IIT Kharagpur",
    issuerGroup: "NPTEL",
    track: "ai-cloud",
    year: "2025",
    date: "Jan – Apr 2025",
    category: "Cloud Computing",
    result: "Elite · 60%",
    file: "/certificates/cloud-computing.pdf",
  },
  {
    title: "National Financial Literacy Quiz",
    issuer: "NISM · SEBI",
    issuerGroup: "NISM",
    track: "achievements",
    year: "2026",
    date: "2026",
    category: "Achievement",
    result: "College Round · Participation",
    file: "/certificates/financial-literacy-quiz.pdf",
  },
];

const tabs = [
  { id: "all", label: "All Credentials", Icon: Layers },
  { id: "ai-cloud", label: "AI & Cloud", Icon: Award },
  { id: "it-security", label: "IT & Security", Icon: ShieldCheck },
];

const issuers = ["All Issuers", "NPTEL", "Google", "AWS", "NISM"];

function Certificates() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedIssuer, setSelectedIssuer] = useState("All Issuers");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredCertificates = certificates.filter((certificate) => {
    const matchesTab = activeTab === "all" || certificate.track === activeTab;
    const matchesIssuer =
      selectedIssuer === "All Issuers" ||
      certificate.issuerGroup === selectedIssuer;
    return matchesTab && matchesIssuer;
  });

  const total = filteredCertificates.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  const goToPrevious = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const goToNext = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current + 1) % total);
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSelectedIssuer("All Issuers");
    setActiveIndex(0);
  };

  const changeIssuer = (issuer) => {
    setSelectedIssuer(issuer);
    setActiveIndex(0);
  };

  const visibleCertificates = filteredCertificates
    .map((certificate, index) => {
      if (total === 1) {
        return { certificate, index, position: 0 };
      }

      let position = (index - safeIndex + total) % total;
      if (position > total / 2) {
        position -= total;
      }

      return { certificate, index, position };
    })
    .filter(({ position }) => Math.abs(position) <= 1)
    .sort((a, b) => a.position - b.position);

  return (
    <section className="certificates-section" id="certificates">
      <Reveal className="section-heading credentials-heading">
        <div>
          <p className="section-tag">05 / PROFESSIONAL CREDENTIALS</p>
          <h2>
            Verified <span>Credentials</span>
          </h2>
          <p className="credentials-subtitle">
            Verified certificates and achievements across artificial
            intelligence, cloud computing, IT security, and networking.
          </p>
        </div>
      </Reveal>

      {/* Tabs */}
      <div className="credentials-tabs" role="tablist" aria-label="Credential categories">
        {tabs.map(({ id, label, Icon }) => {
          const count =
            id === "all"
              ? certificates.length
              : certificates.filter((c) => c.track === id).length;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={activeTab === id ? "active" : ""}
              onClick={() => changeTab(id)}
            >
              <Icon size={15} aria-hidden="true" />
              {label}
              <span>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      {/* Issuer filters */}
      <div className="issuer-filters">
        {issuers.map((issuer) => (
          <button
            key={issuer}
            type="button"
            className={selectedIssuer === issuer ? "selected" : ""}
            onClick={() => changeIssuer(issuer)}
          >
            {issuer}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <Reveal delay={0.08} className="credentials-carousel">
        <div className="carousel-header">
          <div className="carousel-label">
            <span className="orange-dot" />
            <strong>Certificates</strong>
            <span className="carousel-hint">
              · Click side cards or use arrow buttons
            </span>
          </div>

          {total > 0 && (
            <div className="carousel-controls">
              <span className="carousel-counter">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next certificate"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {total > 0 ? (
          <div
            className={`certificate-carousel-track ${
              total === 1 ? "single-card" : total === 2 ? "two-cards" : ""
            }`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleCertificates.map(({ certificate, index, position }) => (
                <motion.article
                  key={certificate.title}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{
                    opacity: position === 0 ? 1 : 0.78,
                    scale: position === 0 ? 1.03 : 0.96,
                    y: 0,
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className={`credential-card ${
                    position === 0
                      ? "center-card"
                      : position < 0
                      ? "left-card"
                      : "right-card"
                  }`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveIndex(index);
                    } else if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      goToPrevious();
                    } else if (event.key === "ArrowRight") {
                      event.preventDefault();
                      goToNext();
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Select ${certificate.title}`}
                >
                  <div className="credential-card-top">
                    <span className="issuer-pill">
                      {certificate.issuerGroup}
                    </span>
                    <span className="credential-year">{certificate.year}</span>
                  </div>

                  <div className="certificate-preview">
                    <p className="preview-category">
                      {certificate.result.toUpperCase()}
                    </p>
                    <p className="preview-name">Tushar Sen</p>
                    <h3>{certificate.title}</h3>
                  </div>

                  <p className="credential-description">
                    {certificate.category} · {certificate.issuer}
                  </p>

                  <p className="credential-date">{certificate.date}</p>

                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credential-view-button"
                    onClick={(event) => event.stopPropagation()}
                  >
                    View Certificate <ArrowUpRight size={14} />
                  </a>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="credentials-empty">
            <Award size={32} aria-hidden="true" />
            <h3>No certificates match this filter</h3>
            <p>Try switching the category tab or selecting All Issuers.</p>
          </div>
        )}
      </Reveal>

      <p className="certificate-footer">Always learning. Always building.</p>
    </section>
  );
}

export default Certificates;
