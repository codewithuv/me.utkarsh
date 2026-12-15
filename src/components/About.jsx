import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icons.jsx";
import { ABOUT, PROFILE, PROJECTS } from "../constants";
import { useCountUp } from "../hooks";

function Stat({ stat, delay }) {
  const target = stat.key === "projects" ? PROJECTS.length : stat.value;
  const [ref, value] = useCountUp(target, { start: stat.plain ? target - 8 : 0 });
  return (
    <motion.div
      ref={ref}
      className="stat"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay }}
    >
      <div className="stat-value">
        {value}
        {stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHeading num="01" title="About" kicker="Engineer first, framework second." />

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <ul className="highlights">
            {ABOUT.highlights.map((h) => (
              <li key={h}>
                <Icon name="check" size={16} />
                {h}
              </li>
            ))}
          </ul>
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
              alt={`Portrait of ${PROFILE.name}`}
              width="877"
              height="1000"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.classList.add("photo-empty");
              }}
            />
            <span className="photo-placeholder">Add your photo →&#10;public/profile.jpg</span>
          </div>
          <p className="photo-caption mono">
            <Icon name="pin" size={13} /> {PROFILE.location} · remote / hybrid / on-site
          </p>
        </motion.div>
      </div>

      <div className="stats-row">
        {ABOUT.stats.map((s, n) => (
          <Stat key={s.label} stat={s} delay={n * 0.08} />
        ))}
      </div>
    </section>
  );
}
