
const projects = [
  {
    number: '01',
    category: 'COMPUTER VISION',
    title: 'AI Attendance System',
    description:
      'An automated attendance management system using face recognition, voice recognition and QR-based registration.',
    technologies: ['Python', 'OpenCV', 'Streamlit', 'SVC'],
    image: '/projects/ai%20attendance.jpg',
    github: 'https://github.com/tushar709',
    status: 'Completed'
  },
  {
    number: '02',
    category: 'MACHINE LEARNING',
    title: 'Smart Cart',
    description:
      'A machine learning project using K-Means clustering for customer segmentation and data-driven insights.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    image: '/projects/smart%20cart.jpg',
    github: 'https://github.com/tushar709/smart-cart',
    status: 'Completed'
  },
  {
    number: '03',
    category: 'AI RESEARCH',
    title: 'Multimodal Fake News Detection',
    description:
      'A multimodal AI research project combining news text, images and source credibility to identify potentially misleading news.',
    technologies: ['Python', 'PyTorch', 'DistilBERT', 'CLIP'],
    image: '/projects/fake_news.png',
    github: 'https://github.com/tushar709/multimodal-fake-news-detection.git',
    status: 'Ongoing Research'
  }
]

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <p className="section-tag">03 / SELECTED WORK</p>
        <h2>Featured Projects<span>.</span></h2>
        <p>
          A selection of projects where I turn ideas
          into practical applications.
        </p>
      </div>

      <div className="project-showcase">

        {projects.map((project) => (
          <article className="showcase-card" key={project.number}>

            <div className="project-image">
              <div className="image-placeholder">
                <span>{project.number}</span>
                <p>{project.title}</p>
                <small>{project.category}</small>
              </div>

              <img
                src={project.image}
                alt={`${project.title} preview`}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />

              <span className="project-status">
                {project.status}
              </span>
            </div>

            <div className="project-content">

              <p className="project-category">
                {project.number} / {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="github-button"
              >
                View on GitHub <span>↗</span>
              </a>

            </div>

          </article>
        ))}

      </div>
    </section>
  )
}

export default Projects
