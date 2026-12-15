import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons.jsx";
import { PROFILE, SOCIALS } from "../constants";
import { useTypewriter, scrollToSection, usePrefersReducedMotion } from "../hooks";

// three.js is ~600 KB — load it after the text has painted
const HeroScene = lazy(() => import("./canvas/HeroScene.jsx"));

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero({ hasResume }) {
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(PROFILE.roles);

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <Suspense fallback={<div className="hero-canvas" />}>
        <HeroScene />
      </Suspense>
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-inner">
        <motion.p className="status-pill" {...fade(0.05)}>
          <span className="status-dot" aria-hidden="true" />
          {PROFILE.availability}
          <span className="status-sep" aria-hidden="true">·</span>
          <Icon name="pin" size={14} />
          {PROFILE.location}
        </motion.p>

        <motion.h1 className="hero-title" {...fade(0.18)}>
          {PROFILE.firstName} <span className="gradient">{PROFILE.lastName}</span>
        </motion.h1>

        <motion.p className="hero-sub" {...fade(0.3)} aria-label={PROFILE.headline}>
          <span aria-hidden="true">
            {reduced ? PROFILE.roles[0] : typed}
            <span className="caret" />
          </span>
        </motion.p>

        <motion.p className="hero-tagline" {...fade(0.42)}>
          {PROFILE.tagline}
        </motion.p>

        <motion.div className="hero-cta" {...fade(0.54)}>
          <button className="btn btn-solid" onClick={() => scrollToSection("projects")}>
            View selected work <Icon name="arrowRight" size={16} />
          </button>
          {hasResume ? (
            <a className="btn" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
              <Icon name="download" size={16} /> Résumé
            </a>
          ) : (
            <button className="btn" onClick={() => scrollToSection("contact")}>
              Get in touch
            </button>
          )}
        </motion.div>

        <motion.div className="hero-socials" {...fade(0.66)}>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
            >
              <Icon name={s.label.toLowerCase()} size={18} />
            </a>
          ))}
          <span className="hero-socials-rule" aria-hidden="true" />
          <a className="mono hero-mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
        </motion.div>
      </div>

      <button className="scroll-hint" onClick={() => scrollToSection("about")} aria-label="Scroll to About">
        <span className="mouse">
          <span className="wheel" />
        </span>
        scroll
      </button>
    </section>
  );
}
