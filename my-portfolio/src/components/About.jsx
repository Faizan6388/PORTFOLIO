import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  const displayRef = useRef(null);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.round(latest) + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, suffix]);

  return (
    <strong ref={ref}>
      <span ref={displayRef}>0{suffix}</span>
    </strong>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
<div className="about-watermark">01</div>
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>01</span>
        <span>ABOUT ME</span>
      </motion.div>

      <div className="about-content">

  <div className="about-accent-line"></div>

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>
            I build things
            <br />
            <span>with purpose.</span>
          </h2>
        </motion.div>

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p>
            I'm Faizan Khan, a Computer Science Engineer passionate
            about technology, software development and intelligent
            systems.
          </p>

          <p>
            I enjoy turning ideas into practical digital products —
            from modern web applications to AI-powered solutions.
            My focus is on creating experiences that are useful,
            scalable and visually engaging.
          </p>

          <div className="about-stats">

            <div className="stat">
              <Counter value={10} suffix="+" />
              <span>Projects</span>
            </div>

            <div className="stat">
              <Counter value={5} suffix="+" />
              <span>Technologies</span>
            </div>

            <div className="stat">
              <strong>∞</strong>
              <span>Curiosity</span>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;