import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const education = [
  {
    index: "01",
    period: "2023 — Present",
    duration: "2023 – 2028",
    degree: "Integrated M.Tech in Artificial Intelligence",
    institution: "VIT Bhopal University",
    location: "Bhopal, Madhya Pradesh",
    scoreLabel: "GPA",
    scoreValue: "7.84",
    status: "Currently Pursuing",
    isCurrent: true,
    description:
      "Pursuing a 5-year integrated master's degree specializing in Artificial Intelligence, Machine Learning, Computer Vision, and core Computer Science foundations.",
    highlights: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "AI & Machine Learning",
    ],
  },
  {
    index: "02",
    period: "2022 — 2023",
    duration: "Class XII",
    degree: "Higher Secondary School (MP Board)",
    institution: "Talent Innovative HR SEC School",
    location: "Ashta, Madhya Pradesh",
    scoreLabel: "Percentage",
    scoreValue: "77.8%",
    status: "Completed",
    isCurrent: false,
    description:
      "Completed senior secondary education under the Madhya Pradesh Board with a strong foundation in mathematics, science, and analytical problem solving.",
    highlights: ["MP Board", "Higher Secondary"],
  },
  {
    index: "03",
    period: "2020 — 2021",
    duration: "Class X",
    degree: "Secondary School (MP Board)",
    institution: "Talent Innovative HR SEC School",
    location: "Ashta, Madhya Pradesh",
    scoreLabel: "Percentage",
    scoreValue: "65.5%",
    status: "Completed",
    isCurrent: false,
    description:
      "Completed secondary schooling under the Madhya Pradesh Board, building early fundamentals in computing and quantitative reasoning.",
    highlights: ["MP Board", "Secondary School"],
  },
];

const activities = [
  {
    title: "Discipline Committee Member",
    context: "Advitya 2024 & Vivan 2023",
    description:
      "Coordinated campus event operations, crowd management, and student discipline across VIT Bhopal's flagship cultural and sports fests.",
    Icon: ShieldCheck,
  },
  {
    title: "Team Member — Artificial Intelligence Club",
    context: "VIT Bhopal University",
    description:
      "Collaborating with peers on AI/ML workshops, technical discussions, and applied machine learning projects.",
    Icon: Sparkles,
  },
  {
    title: "Organizing Team Member",
    context: "Convocation 2023 · VIT Bhopal",
    description:
      "Supported planning, logistics, and on-ground execution for the university's 2023 Convocation ceremony.",
    Icon: Users,
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <Reveal className="section-heading education-heading">
        <p className="section-tag">04 / ACADEMIC JOURNEY</p>
        <h2>
          Education &amp; Leadership<span>.</span>
        </h2>
        <p className="section-subtitle">
          My formal academic progression from school to pursuing an Integrated
          M.Tech in Artificial Intelligence, alongside campus leadership.
        </p>
      </Reveal>

      <div className="education-timeline">
        <motion.div
          className="timeline-spine"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        />

        <StaggerGrid className="education-list" stagger={0.14}>
          {education.map((item) => (
            <StaggerItem key={item.index} className="education-timeline-item">
              <div
                className={`timeline-node ${item.isCurrent ? "current" : ""}`}
                aria-hidden="true"
              >
                <GraduationCap size={16} />
              </div>

              <motion.article
                className={`education-card ${item.isCurrent ? "is-current" : ""}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <div className="education-card-top">
                  <div className="education-badges">
                    <span
                      className={`education-status ${
                        item.isCurrent ? "active" : "done"
                      }`}
                    >
                      {item.isCurrent && <span className="status-pulse" />}
                      {item.status}
                    </span>

                    <span className="education-period-pill">
                      <Calendar size={13} aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <div className="education-score-badge">
                    <Award size={14} aria-hidden="true" />
                    <span>{item.scoreLabel}:</span>
                    <strong>{item.scoreValue}</strong>
                  </div>
                </div>

                <div className="education-card-body">
                  <div className="education-details">
                    <h3>{item.degree}</h3>

                    <div className="education-institution-row">
                      <h4>{item.institution}</h4>
                      <span className="education-location">
                        <MapPin size={13} aria-hidden="true" />
                        {item.location}
                      </span>
                      <span className="education-duration-tag">
                        {item.duration}
                      </span>
                    </div>

                    <p>{item.description}</p>

                    <div className="education-highlights">
                      {item.highlights.map((tag) => (
                        <span key={tag} className="education-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="education-number" aria-hidden="true">
                    {item.index}
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Extra-Curricular Activities */}
      <Reveal delay={0.1} className="activities-block">
        <div className="activities-header">
          <p className="section-tag">BEYOND ACADEMICS</p>
          <h3>Extra-Curricular &amp; Campus Involvement</h3>
        </div>

        <StaggerGrid className="activities-grid" stagger={0.1}>
          {activities.map((activity) => {
            const IconComponent = activity.Icon;
            return (
              <StaggerItem key={activity.title}>
                <motion.div
                  className="activity-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                >
                  <div className="activity-icon" aria-hidden="true">
                    <IconComponent size={19} />
                  </div>
                  <span className="activity-context">{activity.context}</span>
                  <h4>{activity.title}</h4>
                  <p>{activity.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Reveal>
    </section>
  );
}

export default Education;
