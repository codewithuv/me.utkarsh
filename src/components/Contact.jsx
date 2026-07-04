import { motion } from "framer-motion";
import { PROFILE, SOCIALS } from "../constants";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow">05. What's next?</p>
        <h2 className="contact-title">Let's build something.</h2>
        <p className="contact-text">
          I'm currently open to new opportunities and interesting projects.
          Whether you have a question, a role, or just want to say hi — my
          inbox is always open.
        </p>
        <a href={`mailto:${PROFILE.email}`} className="btn btn-solid btn-lg">
          Say hello
        </a>
        <a href={`mailto:${PROFILE.email}`} className="contact-email mono">
          {PROFILE.email}
        </a>
        <div className="contact-socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label} ↗
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
