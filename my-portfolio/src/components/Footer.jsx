import { motion } from "motion/react";
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">

      <div className="footer-glow"></div>

      <div className="footer-container">

        {/* TOP SECTION */}
        <motion.div
          className="footer-top"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          {/* BRAND */}
          <div className="footer-brand">
            <span className="footer-logo">
              FAIZAN.
            </span>

            <p>
              Computer Science Engineer
              <br />
              building digital experiences.
            </p>
          </div>

          {/* NAVIGATION */}
          <div className="footer-navigation">

            <div className="footer-column">
              <span className="footer-heading">
                NAVIGATE
              </span>

              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-column">
              <span className="footer-heading">
                CONNECT
              </span>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a href="mailto:faizank0han@gmail.com">
                Email ↗
              </a>
            </div>

          </div>

        </motion.div>


        {/* MAIN FOOTER CONTENT */}
        <div className="footer-main">

          {/* LEFT CONTENT */}
          <motion.div
            className="footer-message"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <span className="footer-small-label">
              HAVE AN IDEA?
            </span>

            <h2 className="footer-big-text">
              LET'S BUILD
              <br />
              <span>SOMETHING.</span>
            </h2>

            <p className="footer-description">
              I'm always interested in working on meaningful
              projects, creative ideas and interesting
              technology.
            </p>

            <a
              href="#contact"
              className="footer-contact-button"
            >
              <span>Let's Connect</span>
              <span>↗</span>
            </a>

          </motion.div>


          {/* ANIME CHARACTER */}
          <motion.div
            className="footer-character"
            initial={{
              opacity: 0,
              x: 80,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            animate={{
              y: [0, -8, 0],
            }}
          >

            <div className="footer-character-image">
              <video
                src="/videos/ending.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="footer-character-video"
              />
            </div>

          </motion.div>

        </div>


        {/* BOTTOM */}
        <div className="footer-bottom">

          <span>
            © {currentYear} Faizan Khan. All rights reserved.
          </span>

          <div className="footer-bottom-right">

            <span>
              Built with React
            </span>

            <button
              className="back-to-top"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
            >
              BACK TO TOP ↑
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;