import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { PROJECTS } from "../constants";

function FolderIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="34"
      height="34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading num="03." title="Selected projects" />

      <p className="projects-intro">
        All of these are open source — contributions, ideas and pull requests
        are always welcome. Look for the{" "}
        <span className="contribute-badge inline">Open to contribute</span> tag.
      </p>

      <div className="projects-grid">
        {PROJECTS.map((p, n) => (
          <motion.article
            key={p.title}
            className={`project ${p.accent}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: (n % 2) * 0.1 }}
          >
            <div className="project-top">
              <span className="folder">
                <FolderIcon />
              </span>
              <div className="project-links">
                <a href={p.repo} target="_blank" rel="noreferrer">
                  Code
                </a>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer">
                    Live ↗
                  </a>
                )}
                {p.openToContribute && (
                  <a
                    className="contribute-link"
                    href={`${p.repo}/fork`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    🤝 Contribute
                  </a>
                )}
              </div>
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.openToContribute && (
              <span className="contribute-badge">Open to contribute</span>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
