import { motion } from "motion/react";

const projects = [
  {
    number: "01",
    title: "AI Crop Yield Prediction",
    category: "AI / MACHINE LEARNING",
    description:
      "An AI-powered system that predicts crop yield using machine learning models and presents data through an interactive dashboard.",
    technologies: [
      "Python",
      "Machine Learning",
      "Random Forest",
      "Streamlit",
      "Power BI",
    ],
  },
  {
    number: "02",
    title: "Library Management System",
    category: "FULL STACK / FIREBASE",
    description:
      "A modern library management platform with real-time book management, search, category filtering and issue-return workflows.",
    technologies: [
      "React",
      "Firebase",
      "Firestore",
      "JavaScript",
    ],
  },
  {
    number: "03",
    title: "ATS Resume Shortlisting System",
    category: "AI / NLP",
    description:
      "An intelligent resume screening system designed to analyze resumes and identify candidates based on job-related requirements.",
    technologies: [
      "Python",
      "NLP",
      "AI",
      "Data Processing",
    ],
  },
  {
    number: "04",
    title: "AI Assistant",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An AI-powered personal assistant concept designed to interact with users and perform intelligent tasks through natural language.",
    technologies: [
      "Python",
      "AI",
      "Automation",
      "APIs",
    ],
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="projects-watermark">
        04
      </div>

      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>04</span>
        <span>SELECTED PROJECTS</span>
      </motion.div>

      <div className="projects-heading">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Things I've
          <br />
          <span>built.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          A collection of projects where software development,
          artificial intelligence and data come together to solve
          practical problems.
        </motion.p>

      </div>

      <div className="projects-list">

        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -8,
            }}
          >

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-main">

              <div className="project-category">
                {project.category}
              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="project-technologies">

                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

            </div>

            <div className="project-arrow">
              ↗
            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default Projects;