import { motion } from "motion/react";

const skills = [
  {
    name: "Python",
    category: "Programming",
    symbol: "PY",
  },
  {
    name: "Java",
    category: "Programming",
    symbol: "JV",
  },
  {
    name: "C++",
    category: "Programming",
    symbol: "C+",
  },
  {
    name: "JavaScript",
    category: "Web",
    symbol: "JS",
  },
  {
    name: "React",
    category: "Web",
    symbol: "⚛",
  },
  {
    name: "SQL",
    category: "Database",
    symbol: "DB",
  },
  {
    name: "Firebase",
    category: "Backend",
    symbol: "FB",
  },
  {
    name: "Power BI",
    category: "Analytics",
    symbol: "BI",
  },
  {
    name: "Tableau",
    category: "Analytics",
    symbol: "TB",
  },
  {
    name: "AI / ML",
    category: "Artificial Intelligence",
    symbol: "AI",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-watermark">
        02
      </div>

      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>02</span>
        <span>SKILLS & TECHNOLOGIES</span>
      </motion.div>

      <div className="skills-header">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Tools I use to
          <br />
          <span>build ideas.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          A constantly evolving toolkit built around software
          development, data, artificial intelligence and modern
          web technologies.
        </motion.p>

      </div>

      <div className="skills-grid">

        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.5,
              delay: index * 0.09,
              ease: "easeOut",
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
          >

            <div className="skill-symbol">
              {skill.symbol}
            </div>

            <div className="skill-info">
              <h3>{skill.name}</h3>
              <span>{skill.category}</span>
            </div>

            <div className="skill-arrow">
              ↗
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Skills;