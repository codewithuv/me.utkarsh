import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icons.jsx";
import { SKILLS } from "../constants";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHeading
        num="02"
        title="Tech stack"
        kicker="Tools I've used to ship the projects below, grouped by where they sit in the stack."
      />

      <div className="skills-grid">
        {SKILLS.map((grp, n) => (
          <motion.div
            key={grp.group}
            className="skill-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: (n % 3) * 0.08 }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
            }}
          >
            <div className="skill-head">
              <span className="skill-icon">
                <Icon name={grp.icon} size={18} />
              </span>
              <h3 className="skill-title">{grp.group}</h3>
              <span className="skill-count mono">{String(grp.items.length).padStart(2, "0")}</span>
            </div>
            <ul className="chips">
              {grp.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
