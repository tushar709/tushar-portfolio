
import { useState } from 'react'

const skillGroups = [
  {
    id: 1,
    title: 'Programming',
    icon: '💻',
    description: 'Languages and foundations for software development.',
    color: 'orange',
    skills: ['Python', 'C++', 'Java', 'HTML', 'CSS', 'JavaScript']
  },
  {
    id: 2,
    title: 'AI & Computer Vision',
    icon: '🤖',
    description: 'Building intelligent applications using AI and ML.',
    color: 'green',
    skills: [
      'Machine Learning',
      'PyTorch',
      'Scikit-learn',
      'DistilBERT',
      'CLIP',
      'OpenCV',
      'MediaPipe'
    ]
  },
  {
    id: 3,
    title: 'Tools & Development',
    icon: '🛠️',
    description: 'Tools and technologies used to build and manage projects.',
    color: 'yellow',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Jupyter Notebook',
      'Streamlit',
      'SQL'
    ]
  }
]

function Skills() {
  const [activeFolder, setActiveFolder] = useState(1)

  return (
    <section className="skills-section" id="skills">

      <div className="skills-heading">
        <p className="section-tag">02 / TECH ARSENAL</p>
        <h2>My <span>Skills</span></h2>
        <p>
          Explore the technologies, frameworks and tools
          behind my projects.
        </p>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group) => (
          <div
            key={group.id}
            className={`folder-card ${group.color} ${
              activeFolder === group.id ? 'active' : ''
            }`}
          >

            <div className="folder-top">
              <span className="folder-icon">
                {group.icon}
              </span>

              <h3>{group.title}</h3>
            </div>

            <p className="folder-description">
              {group.description}
            </p>

            {activeFolder === group.id && (
              <div className="folder-skills">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="folder-bottom">
              <span>
                {String(group.id).padStart(2, '0')} ·
                {' '}{String(group.skills.length).padStart(2, '0')} items
              </span>

              <button
                onClick={() =>
                  setActiveFolder(
                    activeFolder === group.id ? null : group.id
                  )
                }
              >
                {activeFolder === group.id ? 'Close ×' : 'Open +'}
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Skills
