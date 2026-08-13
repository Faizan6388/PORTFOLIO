import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const certifications = [
  {
    id: "kpmg",
    title: "Audit Job Simulation",
    issuer: "KPMG · Forage",
    description:
      "Analyzed client data to flag audit risk areas using data analytics.",
    image: "/certifications/kpmg.jpg",
  },
  {
    id: "ey",
    title: "Technology Risk Job Simulation",
    issuer: "EY · Forage",
    description:
      "Explored IT risks and IT General Controls (ITGCs), practiced risk assessment.",
    image: "/certifications/ey.jpg",
  },
  {
    id: "deloitte",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Tableau · Forage",
    description:
      "Built dashboards and interpreted data trends.",
    image: "/certifications/deloitte.jpg",
  },
  {
    id: "tcs-nqt",
    title: "Cognitive Skills Certification",
    issuer: "TCS NQT",
    description:
      "Certified in cognitive skills as part of the TCS National Qualifier Test.",
    image: "/certifications/tcs-nqt.jpg",
  },
  {
    id: "hackerrank",
    title: "Software Engineering Intern",
    issuer: "HackerRank · Virtual Internship",
    description:
      "Completed a virtual software engineering internship program.",
    image: "/certifications/hackerrank.jpg",
  },
  {
    id: "aws",
    title: "Software Development with Amazon Q Developer",
    issuer: "AWS Training & Certification",
    description:
      "Completed hands-on training on software development using Amazon Q Developer.",
    image: "/certifications/aws.jpg",
  },
];

function Certifications() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section className="certifications-section" id="certifications">

      <div className="certifications-watermark">
        05
      </div>

      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>05</span>
        <span>CERTIFICATIONS</span>
      </motion.div>

      <motion.div
        className="certifications-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>
          Proof of
          <br />
          <span>the work.</span>
        </h2>

        <p>
          Job simulations and certifications from industry programs,
          click any card to view the certificate.
        </p>
      </motion.div>

      <div className="certifications-grid">

        {certifications.map((cert, index) => (
          <motion.div
            className="certification-card"
            key={cert.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelected(cert)}
          >

            <motion.div
              className="certification-thumb-wrap"
              layoutId={`cert-image-${cert.id}`}
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="certification-thumb"
              />
              <span className="certification-zoom-icon">⤢</span>
            </motion.div>

            <div className="certification-info">
              <span className="certification-issuer">{cert.issuer}</span>
              <h3>{cert.title}</h3>
              <p>{cert.description}</p>
            </div>

          </motion.div>
        ))}

      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="certification-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="certification-modal"
              onClick={(event) => event.stopPropagation()}
            >

              <button
                className="certification-close"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ✕
              </button>

              <motion.div
                className="certification-full-wrap"
                layoutId={`cert-image-${selected.id}`}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="certification-full-image"
                />
              </motion.div>

              <motion.div
                className="certification-modal-info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <span className="certification-issuer">
                  {selected.issuer}
                </span>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
              </motion.div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default Certifications;