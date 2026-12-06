import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const projects = [
  {
    number: "01",
    year: "2025",
    category: "COMPUTER VISION · ML",
    title: "Intelligent AI Attendance System",
    description:
      "Automated classroom attendance management using Face Recognition, Voice Recognition, and QR Code subject registration. Features an SVC facial recognition pipeline, student/teacher login portals, class management, and SQL database integration.",
    highlights: [
      "Facial feature extraction + Support Vector Classifier (SVC)",
      "Voice recognition, QR generation & automated Present/Absent marking",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "OpenCV",
      "Scikit-learn",
      "SVC",
      "SQL",
    ],
    image: "/projects/ai%20attendance.jpg",
    github: "https://github.com/tushar709",
    status: "Completed",
  },
  {
    number: "02",
    year: "2024",
    category: "UNSUPERVISED ML",
    title: "Smart Cart",
    description:
      "Intelligent customer segmentation system analyzing purchasing behavior and engagement patterns through unsupervised machine learning to power targeted marketing, customer retention, and data-driven decisions.",
    highlights: [
      "K-Means clustering with feature scaling & exploratory data analysis",
      "PCA dimensionality reduction & interactive cluster visualization",
    ],
    technologies: [
      "Python",
      "Jupyter Notebook",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "PCA",
    ],
    image: "/projects/smart%20cart.jpg",
    github: "https://github.com/tushar709/smart-cart",
    status: "Completed",
  },
  {
    number: "03",
    year: "2026",
    category: "AI RESEARCH",
    title: "Multimodal Fake News Detection",
    description:
      "Multimodal AI research pipeline fusing news article text, visual media embeddings, and source credibility signals to detect potentially misleading information across platforms.",
    highlights: [
      "Cross-modal alignment with DistilBERT text & CLIP visual encoders",
      "End-to-end PyTorch verification & credibility scoring architecture",
    ],
    technologies: ["Python", "PyTorch", "DistilBERT", "CLIP"],
    image: "/projects/fake_news.png",
    github: "https://github.com/tushar709/multimodal-fake-news-detection.git",
    status: "Ongoing Research",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <Reveal className="section-heading projects-heading">
        <p className="section-tag">03 / SELECTED WORK</p>
        <h2>
          Featured Projects<span>.</span>
        </h2>
        <p className="section-subtitle">
          Applied machine learning, computer vision, and full-stack software
          built from research to working products.
        </p>
      </Reveal>

      <StaggerGrid className="project-showcase">
        {projects.map((project) => (
          <StaggerItem key={project.number} className="showcase-card-wrapper">
            <motion.article
              className="showcase-card"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <span>{project.number}</span>
                  <p>{project.title}</p>
                  <small>{project.category}</small>
                </div>

                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="project-image-overlay" />

                <span
                  className={`project-status ${
                    project.status === "Ongoing Research" ? "ongoing" : ""
                  }`}
                >
                  {project.status === "Ongoing Research" && (
                    <Sparkles size={12} aria-hidden="true" />
                  )}
                  {project.status}
                </span>
              </div>

              <div className="project-content">
                <div className="project-meta-row">
                  <p className="project-category">
                    {project.number} / {project.category}
                  </p>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-button"
                >
                  View on GitHub <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}

export default Projects;
