import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { SKILLS } from "../constants";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHeading num="02." title="Tech stack" />

      <div className="skills-grid">
        {SKILLS.map((grp, n) => (
          <motion.div
            key={grp.group}
            className="skill-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: n * 0.09 }}
          >
            <h3 className="skill-title">{grp.group}</h3>
            <div className="chips">
              {grp.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
