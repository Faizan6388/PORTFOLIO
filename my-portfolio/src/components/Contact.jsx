import { motion } from "motion/react";

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-watermark">
        06
      </div>

      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>06</span>
        <span>CONTACT</span>
      </motion.div>

      <div className="contact-content">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="contact-small-text">
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's build
            <br />
            <span>something great.</span>
          </h2>
        </motion.div>

        <motion.div
          className="contact-action"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >

          <p>
            I'm always open to discussing new opportunities,
            interesting projects and ideas.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="contact-email"
          >
            faizank0han@gmail.com
            <span>↗</span>
          </a>

          <div className="contact-links">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              https://github.com/Faizan6388
              <span>↗</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/faizan-khan-7b7631250
              <span>↗</span>
            </a>

          </div>

        </motion.div>

      </div>

      <div className="contact-footer">

        <span>© 2026 Faizan Khan</span>

        <span>
          Designed & built with React
        </span>

      </div>

    </section>
  );
}

export default Contact;