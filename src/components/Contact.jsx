import { motion } from "framer-motion";
import Icon from "./Icons.jsx";
import { PROFILE, SOCIALS } from "../constants";
import { useCopy } from "../hooks";

export default function Contact({ hasResume }) {
  const [copied, copy] = useCopy();

  return (
    <section className="section contact" id="contact">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow mono">05 · What's next</p>
        <h2 className="contact-title">
          Have a role or a hard problem? <span className="gradient">Let's talk.</span>
        </h2>
        <p className="contact-text">
          I'm open to full-time software engineering roles — especially backend and full-stack
          work on Java, .NET or Node. I usually reply within a day.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${PROFILE.email}?subject=Hello%20Utkarsh`} className="btn btn-solid btn-lg">
            <Icon name="mail" size={18} /> Email me
          </a>
          {hasResume && (
            <a href={PROFILE.resumeUrl} className="btn btn-lg" target="_blank" rel="noreferrer">
              <Icon name="download" size={18} /> Résumé
            </a>
          )}
        </div>

        <button
          className={`copy-email mono ${copied ? "copied" : ""}`}
          onClick={() => copy(PROFILE.email)}
          aria-live="polite"
        >
          <span>{PROFILE.email}</span>
          <Icon name={copied ? "check" : "copy"} size={15} />
          <span className="copy-label">{copied ? "Copied" : "Copy"}</span>
        </button>

        <div className="contact-socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              <Icon name={s.label.toLowerCase()} size={18} />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
