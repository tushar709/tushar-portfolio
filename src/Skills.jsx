import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, BrainCircuit, Code2, Plus, Wrench, X } from "lucide-react";
import { EASE_OUT_EXPO } from "./motionConstants";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const skillGroups = [
  {
    id: 1,
    title: "Programming & Web",
    Icon: Code2,
    description:
      "Core programming languages and web foundations for scalable software systems.",
    accent: "ember",
    skills: ["Python", "C++", "Java", "HTML", "CSS", "JavaScript", "SQL"],
  },
  {
    id: 2,
    title: "AI & Computer Vision",
    Icon: BrainCircuit,
    description:
      "Supervised, unsupervised, and multimodal learning pipelines for real-world problems.",
    accent: "mint",
    skills: [
      "Machine Learning",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "MediaPipe",
      "DistilBERT",
      "CLIP",
      "K-Means & PCA",
    ],
  },
  {
    id: 3,
    title: "Tools & Workflows",
    Icon: Wrench,
    description:
      "Developer tools, automation workflows, and rapid prototyping environments.",
    accent: "amber",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Visual Studio Code",
      "Jupyter Notebook",
      "Streamlit",
    ],
  },
];

const coursework = [
  "Data Structures & Algorithms",
  "Database Management Systems (DBMS)",
  "Operating Systems",
  "Artificial Intelligence & Machine Learning",
];

function Skills() {
  const [openFolders, setOpenFolders] = useState([1, 2, 3]);

  const toggleFolder = (id) => {
    setOpenFolders((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="skills-section" id="skills">
      <Reveal className="section-heading skills-heading">
        <p className="section-tag">02 / TECH ARSENAL</p>
        <h2>
          Technical <span>Skills</span>
        </h2>
        <p className="section-subtitle">
          Languages, machine learning frameworks, and engineering workflows
          powering my projects and academic research.
        </p>
      </Reveal>

      <StaggerGrid className="skills-grid">
        {skillGroups.map((group) => {
          const isOpen = openFolders.includes(group.id);
          const IconComponent = group.Icon;

          return (
            <StaggerItem key={group.id}>
              <motion.div
                layout
                className={`folder-card ${group.accent} ${isOpen ? "active" : ""}`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <div className="folder-top">
                  <span className="folder-icon-badge" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={2} />
                  </span>
                  <h3>{group.title}</h3>
                </div>

                <p className="folder-description">{group.description}</p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="folder-skills"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    >
                      {group.skills.map((skill, idx) => (
                        <motion.span
                          key={skill}
                          className="skill-tag"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.03, duration: 0.25 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="folder-bottom">
                  <span>
                    {String(group.id).padStart(2, "0")} ·{" "}
                    {String(group.skills.length).padStart(2, "0")} items
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleFolder(group.id)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? (
                      <>
                        Collapse <X size={13} />
                      </>
                    ) : (
                      <>
                        Expand <Plus size={13} />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      <Reveal delay={0.12} className="coursework-panel">
        <div className="coursework-header">
          <span className="coursework-icon" aria-hidden="true">
            <BookOpen size={16} />
          </span>
          <span>CORE ACADEMIC COURSEWORK</span>
        </div>
        <div className="coursework-list">
          {coursework.map((subject) => (
            <span key={subject} className="coursework-pill">
              {subject}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Skills;
