import { useEffect, useState } from "react";
import { motion } from "motion/react";
import MagneticButton from "./MagneticButton";
import heroCharacter from "../assets/hero-character.png";

function Hero() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="hero">

      {/* Interactive background */}
      <div className="hero-background">
       

        <motion.div
          className="mouse-glow"
          animate={{
            x: mousePosition.x - 250,
            y: mousePosition.y - 250,
          }}
          transition={{
            type: "spring",
            stiffness: 50,
            damping: 20,
            mass: 0.5,
          }}
        />

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <div className="hero-grid"></div>

      </div>

      {/* Hero content */}
      <div className="hero-content">

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.7,
          }}
        >
          Hello, I'm Faizan 👋
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.8,
          }}
        >
          Building digital
          <br />
          <span>experiences</span>
          <br />
          that matter.
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.9,
            duration: 0.7,
          }}
        >
          Computer Science Engineer focused on building
          modern web applications, AI-powered solutions
          and intelligent digital experiences.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.1,
            duration: 0.7,
          }}
        >
          <MagneticButton
  href="#projects"
  className="hero-primary-button"
>
  View My Work
  <span>↗</span>
 </MagneticButton>

<button
  type="button"
  className="hero-secondary-button"
  onClick={() => {
    const fileId = "1W7gSGCyPDYOSb7avwo7NqMG_g0EgrYDO";

    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "Faizan-Khan-Resume.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }}
>
  <span>Download Resume</span>
  <span className="resume-arrow">↓</span>
</button>
        </motion.div>

      </div>
      <motion.div
  className="hero-visual"
  initial={{ opacity: 0, scale: 0.8, x: 50 }}
  animate={{
    opacity: 1,
    scale: 1,
    x: 0,
    rotateX: (mousePosition.y / window.innerHeight - 0.5) * -6,
    rotateY: (mousePosition.x / window.innerWidth - 0.5) * 6,
  }}
  transition={{
    opacity: {
      delay: 0.8,
      duration: 1,
    },
    scale: {
      delay: 0.8,
      duration: 1,
    },
    x: {
      delay: 0.8,
      duration: 1,
    },
    rotateX: {
      type: "spring",
      stiffness: 60,
      damping: 15,
    },
    rotateY: {
      type: "spring",
      stiffness: 60,
      damping: 15,
    },
  }}
  style={{
    transformStyle: "preserve-3d",
  }}
>
  <div className="hero-character-glow"></div>

  <motion.img
    src={heroCharacter}
    alt="Faizan coding illustration"
    className="hero-character-image"
    animate={{ y: [0, -14, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
</motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span>SCROLL TO EXPLORE</span>

        <div className="scroll-line"></div>
      </motion.div>

    </section>
  );
}

export default Hero;
