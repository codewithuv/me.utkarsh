import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { JOURNEY } from "../constants";

export default function Journey() {
  return (
    <section className="section" id="journey">
      <SectionHeading
        num="04"
        title="Journey"
        kicker="How the work above came together, year by year."
      />

      <ol className="timeline">
        {JOURNEY.map((e, n) => (
          <motion.li
            key={e.period + e.title}
            className="timeline-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: n * 0.08 }}
          >
            <span className={`timeline-dot ${n === 0 ? "current" : ""}`} aria-hidden="true" />
            <p className="mono period">
              {e.period}
              {n === 0 && <span className="now-badge">now</span>}
            </p>
            <h3 className="role">
              {e.title}
              {e.org && <span className="company"> @ {e.org}</span>}
            </h3>
            <p className="role-desc">{e.description}</p>
            {e.tags && (
              <ul className="tags">
                {e.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
