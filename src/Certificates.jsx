
import { useState } from "react";

const certificates = [
  {
    title: "Introduction to Soft Computing",
    issuer: "NPTEL · IIT Kharagpur",
    issuerGroup: "NPTEL",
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
    year: "2026",
    date: "February 2026",
    category: "IT & Networking",
    result: "Professional Certificate",
    file: "/certificates/google-it-support.pdf",
  },
  {
    title: "AWS Technical Essentials",
    issuer: "Amazon Web Services",
    issuerGroup: "AWS",
    year: "2025",
    date: "September 2025",
    category: "Cloud Computing",
    result: "Completion Certificate",
    file: "/certificates/aws-technical-essentials.pdf",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL · IIT Kharagpur",
    issuerGroup: "NPTEL",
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
    year: "2026",
    date: "2026",
    category: "Achievement",
    result: "College Round · Participation",
    file: "/certificates/financial-literacy-quiz.pdf",
  },
];

const issuers = ["All Issuers", "NPTEL", "Google", "AWS", "NISM"];

function Certificates() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedIssuer, setSelectedIssuer] = useState("All Issuers");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredCertificates =
    activeTab === "badges"
      ? []
      : certificates.filter((certificate) => {
          return (
            selectedIssuer === "All Issuers" ||
            certificate.issuerGroup === selectedIssuer
          );
        });

  const total = filteredCertificates.length;

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const goToNext = () => {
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
      let position = (index - activeIndex + total) % total;

      if (position > total / 2) {
        position -= total;
      }

      return { certificate, index, position };
    })
    .filter(({ position }) => Math.abs(position) <= 1);

  return (
    <section className="certificates-section" id="certificates">

      {/* Heading */}
      <div className="credentials-heading">
        <div>
          <p className="section-tag">
            05 / PROFESSIONAL CREDENTIALS
          </p>

          <h2>
            Professional <span>Credentials</span>
          </h2>

          <p className="credentials-subtitle">
            Verified certificates and achievements across
            machine learning, cloud, and software engineering.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="credentials-tabs">
        <button
          className={activeTab === "all" ? "active" : ""}
          onClick={() => changeTab("all")}
        >
          ◈ All <span>05</span>
        </button>

        <button
          className={activeTab === "certificates" ? "active" : ""}
          onClick={() => changeTab("certificates")}
        >
          ♙ Certificates <span>05</span>
        </button>

        <button
          className={activeTab === "badges" ? "active" : ""}
          onClick={() => changeTab("badges")}
        >
          ◉ Skill Badges <span>00</span>
        </button>
      </div>

      {/* Issuer filters */}
      {activeTab !== "badges" && (
        <div className="issuer-filters">
          {issuers.map((issuer) => (
            <button
              key={issuer}
              className={
                selectedIssuer === issuer ? "selected" : ""
              }
              onClick={() => changeIssuer(issuer)}
            >
              {issuer}
            </button>
          ))}
        </div>
      )}

      {/* Carousel */}
      <div className="credentials-carousel">

        <div className="carousel-header">
          <div className="carousel-label">
            <span className="orange-dot"></span>
            <strong>
              {activeTab === "badges" ? "Skill Badges" : "Certificates"}
            </strong>
            <span className="carousel-hint">
              · Click side cards or use arrow buttons
            </span>
          </div>

          {total > 0 && (
            <div className="carousel-controls">
              <span className="carousel-counter">
                {String(activeIndex + 1).padStart(2, "0")} /
                {" "}{String(total).padStart(2, "0")}
              </span>

              <button
                onClick={goToPrevious}
                aria-label="Previous certificate"
              >
                ‹
              </button>

              <button
                onClick={goToNext}
                aria-label="Next certificate"
              >
                ›
              </button>
            </div>
          )}
        </div>

        {total > 0 ? (
          <div className="certificate-carousel-track">
            {visibleCertificates.map(
              ({ certificate, index, position }) => (
                <article
                  key={certificate.title}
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
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Select ${certificate.title}`}
                >
                  <div className="credential-card-top">
                    <span className="issuer-pill">
                      {certificate.issuerGroup}
                    </span>
                    <span className="credential-year">
                      {certificate.year}
                    </span>
                  </div>

                  <div className="certificate-preview">
                    <p className="preview-category">
                      {certificate.result.includes("Skill")
                        ? "SKILL BADGE"
                        : "CERTIFICATE OF COMPLETION"}
                    </p>

                    <p className="preview-name">Tushar Sen</p>

                    <h3>{certificate.title}</h3>
                  </div>

                  <p className="credential-description">
                    {certificate.category} · {certificate.issuer}
                  </p>

                  <p className="credential-date">
                    {certificate.date}
                  </p>

                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credential-view-button"
                    onClick={(event) => event.stopPropagation()}
                  >
                    View Certificate ↗
                  </a>
                </article>
              )
            )}
          </div>
        ) : (
          <div className="credentials-empty">
            <span>✦</span>
            <h3>No skill badges added yet</h3>
            <p>
              Your skill badges will appear here when you add them.
            </p>
          </div>
        )}

      </div>

      <p className="certificate-footer">
        Always learning. Always building.
      </p>

    </section>
  );
}

export default Certificates;
