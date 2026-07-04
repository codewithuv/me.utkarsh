import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { EXPERIENCE } from "../constants";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHeading num="04." title="Experience" />

      <div className="timeline">
        {EXPERIENCE.map((e, n) => (
          <motion.div
            key={e.period}
            className="timeline-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: n * 0.1 }}
          >
            <div className="timeline-dot" aria-hidden="true" />
            <p className="mono period">{e.period}</p>
            <h3 className="role">
              {e.role} <span className="company">@ {e.company}</span>
            </h3>
            <p className="role-desc">{e.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
