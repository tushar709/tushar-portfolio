
const certificates = [
  {
    title: "Introduction to Soft Computing",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jan – Mar 2026",
    category: "Artificial Intelligence",
    result: "Elite · 70%",
    file: "/certificates/soft-computing.pdf",
  },
  {
    title: "Google IT Support",
    issuer: "Google · Coursera",
    date: "February 2026",
    category: "IT & Networking",
    result: "Professional Certificate",
    file: "/certificates/google-it-support.pdf",
  },
  {
    title: "AWS Technical Essentials",
    issuer: "Amazon Web Services",
    date: "September 2025",
    category: "Cloud Computing",
    result: "Completion Certificate",
    file: "/certificates/aws-technical-essentials.pdf",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jan – Apr 2025",
    category: "Cloud Computing",
    result: "Elite · 60%",
    file: "/certificates/cloud-computing.pdf",
  },
  {
    title: "National Financial Literacy Quiz",
    issuer: "NISM · SEBI",
    date: "2026",
    category: "Achievement",
    result: "College Round · Participation",
    file: "/certificates/financial-literacy-quiz.pdf",
  },
];

function Certificates() {
  return (
    <section className="certificates-section" id="certificates">

      <div className="certificates-heading">
        <p className="section-tag">
          05 / PROFESSIONAL CREDENTIALS
        </p>

        <h2>
          Certificates<span>.</span>
        </h2>

        <p>
          Certifications and achievements reflecting
          my continuous learning and technical growth.
        </p>
      </div>

      <div className="certificate-count">
        <span>VERIFIED LEARNING</span>
        <strong>{String(certificates.length).padStart(2, "0")} CREDENTIALS</strong>
      </div>

      <div className="certificates-grid">
        {certificates.map((certificate, index) => (
          <article className="certificate-card" key={certificate.title}>

            <div className="certificate-top">
              <span className="certificate-index">
                0{index + 1}
              </span>

              <span className="certificate-icon">✦</span>
            </div>

            <div className="certificate-content">

              <span className="certificate-category">
                {certificate.category}
              </span>

              <h3>{certificate.title}</h3>

              <p className="certificate-issuer">
                {certificate.issuer}
              </p>

              <p className="certificate-date">
                {certificate.date}
              </p>

              <span className="certificate-result">
                {certificate.result}
              </span>

              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-button"
              >
                View Certificate ↗
              </a>

            </div>
          </article>
        ))}
      </div>

      <p className="certificate-footer">
        Always learning. Always building.
      </p>

    </section>
  );
}

export default Certificates;
