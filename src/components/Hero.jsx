import { motion } from "framer-motion";
import HeroScene from "./canvas/HeroScene.jsx";
import { PROFILE } from "../constants";
import { useTypewriter, scrollToSection } from "../hooks";

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  const typed = useTypewriter(PROFILE.roles);

  return (
    <section className="hero" id="home">
      <HeroScene />

      <div className="hero-inner">
        <motion.p className="eyebrow" {...fade(0.1)}>
          Hi, my name is
        </motion.p>

        <motion.h1 className="hero-title" {...fade(0.25)}>
          {PROFILE.firstName} <span className="gradient">{PROFILE.lastName}</span>
        </motion.h1>

        <motion.h2 className="hero-sub" {...fade(0.4)}>
          {typed}
          <span className="caret" aria-hidden="true" />
        </motion.h2>

        <motion.p className="hero-tagline" {...fade(0.55)}>
          {PROFILE.tagline}
        </motion.p>

        <motion.div className="hero-cta" {...fade(0.7)}>
          <button className="btn btn-solid" onClick={() => scrollToSection("projects")}>
            View my work
          </button>
          <button className="btn" onClick={() => scrollToSection("contact")}>
            Get in touch
          </button>
        </motion.div>
      </div>

      <button
        className="scroll-hint"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About"
      >
        <span className="mouse">
          <span className="wheel" />
        </span>
        scroll
      </button>
    </section>
  );
}
