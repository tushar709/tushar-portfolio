
const education = [
  {
    period: '2023 — 2027',
    degree: 'Integrated M.Tech in Artificial Intelligence',
    institution: 'VIT Bhopal University',
    description:
      'Focused on Artificial Intelligence, Machine Learning, programming and software development.',
    status: 'Currently Pursuing'
  }
]

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-heading">
        <p className="section-tag">04 / ACADEMIC JOURNEY</p>
        <h2>Education<span>.</span></h2>
        <p>
          My academic journey and continuous learning
          in technology and artificial intelligence.
        </p>
      </div>

      <div className="education-list">

        {education.map((item, index) => (
          <div className="education-card" key={index}>

            <div className="education-period">
              {item.period}
            </div>

            <div className="education-details">
              <span className="education-status">
                {item.status}
              </span>

              <h3>{item.degree}</h3>

              <h4>{item.institution}</h4>

              <p>{item.description}</p>
            </div>

            <div className="education-number">
              0{index + 1}
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Education
