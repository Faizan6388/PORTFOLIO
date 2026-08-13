import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

function WelcomeIntro() {
  const [visible, setVisible] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = () => {
    setVisible(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="welcome-intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <video
            ref={videoRef}
            className="welcome-intro-video"
            src="/videos/opening.mp4"
            autoPlay
            muted
            playsInline
            onEnded={handleClose}
          />

          <button
            className="welcome-intro-skip"
            onClick={handleClose}
          >
            Skip ↦
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WelcomeIntro;