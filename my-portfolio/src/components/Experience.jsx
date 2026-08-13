import { motion } from "motion/react";

const experiences = [
  {
    year: "2026 — PRESENT",
    role: "Graduate Trainee",
    company: "Technico Industries",
    description:
      "Currently working as a Graduate Trainee at Technico Industries, while developing an internal company application using React Native, TypeScript, and Firebase to streamline digital workflows and improve operational efficiency.",
    technologies: [
      "React Native",
"TypeScript",
"Firebase",
"Firestore",
"Firebase Authentication",
"Git"
    ],
  },
  {
    year: "2025 — 2026",
    role: "Software Development & AI Projects",
    company: "Academic & Personal Projects",
    description:
      "Designed and developed modern web applications, AI-powered systems and data-driven projects using modern development frameworks and machine learning techniques.",
    technologies: [
      "Python",
      "React",
      "Firebase",
      "AI / ML",
    ],
  },
];

const education = [
  {
    year: "2022 — 2026",
    role: "B.Tech, Computer Science Engineering",
    company:
      "Maharana Pratap Engineering College,(affiliated with Dr. A.P.J. Abdul Kalam Technical University,Lucknow)",
  },
  {
    year: "2021 — 2022",
    role: "Intermediate (12th)",
    company: "KDMA World School",
  },
  {
    year: "2019 — 2020",
    role: "High School (10th)",
    company: "KDMA World School",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">

      <div className="experience-watermark">
        03
      </div>

      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>03</span>
        <span>EXPERIENCE</span>
      </motion.div>

      <motion.div
        className="experience-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>
          Where I've
          <br />
          <span>been building.</span>
        </h2>
      </motion.div>

      <div className="experience-timeline">

        <div className="timeline-line"></div>

        {experiences.map((experience, index) => (
          <motion.div
            className="experience-item"
            key={experience.role}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
          >

            <div className="timeline-dot"></div>

            <div className="experience-year">
              {experience.year}
            </div>

            <div className="experience-card">

              <div className="experience-card-top">
                <span>{experience.company}</span>
                <span>0{index + 1}</span>
              </div>

              <h3>{experience.role}</h3>

              <p>{experience.description}</p>

              <div className="experience-tags">
                {experience.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

            </div>

          </motion.div>
        ))}

      </div>

      <div id="qualification">

      <motion.div
        className="experience-heading"
        style={{ marginTop: "90px" }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>
          My
          <br />
          <span>qualifications.</span>
        </h2>
      </motion.div>

      <div className="experience-timeline">

        <div className="timeline-line"></div>

        {education.map((item, index) => (
          <motion.div
            className="experience-item"
            key={item.role}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
          >

            <div className="timeline-dot"></div>

            <div className="experience-year">
              {item.year}
            </div>

            <div className="experience-card">

              <div className="experience-card-top">
                <span>{item.company}</span>
                <span>0{index + 1}</span>
              </div>

              <h3>{item.role}</h3>

            </div>

          </motion.div>
        ))}

      </div>

      </div>

    </section>
  );
}

export default Experience;