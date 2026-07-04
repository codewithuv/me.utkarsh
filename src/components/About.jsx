import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { ABOUT, PROFILE } from "../constants";

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHeading num="01." title="About me" />

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p>{ABOUT.p1}</p>
          <p>{ABOUT.p2}</p>
          <p className="mono muted">
            Based in {PROFILE.location} · Open to remote & hybrid roles
          </p>
        </motion.div>

        <motion.div
          className="about-photo"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="photo-frame">
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.classList.add("photo-empty");
              }}
            />
            <span className="photo-placeholder">Add your photo →&#10;public/profile.jpg</span>
          </div>
        </motion.div>
      </div>

      <div className="stats-grid stats-row">
        {ABOUT.stats.map((s, n) => (
          <motion.div
            key={s.label}
            className="stat"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: n * 0.09 }}
          >
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
