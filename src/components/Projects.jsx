import { forwardRef, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icons.jsx";
import { PROJECTS } from "../constants";

const ALL = "All";
const INITIAL_VISIBLE = 6;

function ProjectLinks({ p }) {
  return (
    <div className="project-links">
      <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} source code on GitHub`}>
        <Icon name="github" size={17} />
        <span>Code</span>
      </a>
      {p.link && (
        <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}>
          <Icon name="arrowUpRight" size={17} />
          <span>Live</span>
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ p, index }) {
  return (
    <motion.article
      className="featured"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <div className="featured-index mono" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="featured-body">
        <p className="featured-meta mono">
          {p.category} · {p.year}
        </p>
        <h3 className="featured-title">{p.title}</h3>
        <p className="featured-desc">{p.description}</p>
        {p.highlights && (
          <ul className="featured-highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <div className="featured-foot">
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <ProjectLinks p={p} />
        </div>
      </div>
    </motion.article>
  );
}

const ProjectCard = forwardRef(function ProjectCard({ p }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      className="project"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-top">
        <span className="folder">
          <Icon name="folder" size={30} />
        </span>
        <ProjectLinks p={p} />
      </div>
      <p className="project-meta mono">
        {p.category} · {p.year}
      </p>
      <h3 className="project-title">
        <a href={p.link || p.repo} target="_blank" rel="noreferrer" className="stretched">
          {p.title}
        </a>
      </h3>
      <p className="project-desc">{p.description}</p>
      <ul className="tags">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </motion.article>
  );
});

export default function Projects() {
  const [filter, setFilter] = useState(ALL);
  const [expanded, setExpanded] = useState(false);

  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  const categories = useMemo(() => [ALL, ...new Set(rest.map((p) => p.category))], [rest]);
  const filtered = filter === ALL ? rest : rest.filter((p) => p.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  return (
    <section className="section" id="projects">
      <SectionHeading
        num="03"
        title="Selected work"
        kicker="A few systems I'm proud of, followed by the rest of the archive. Everything is open source."
      />

      <div className="featured-list">
        {featured.map((p, i) => (
          <FeaturedCard key={p.title} p={p} index={i} />
        ))}
      </div>

      <div className="archive-head">
        <h3 className="archive-title">More projects</h3>
        <div className="filters" role="tablist" aria-label="Filter projects by category">
          <LayoutGroup id="filters">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`filter ${filter === c ? "active" : ""}`}
                onClick={() => {
                  setFilter(c);
                  setExpanded(false);
                }}
              >
                {filter === c && (
                  <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="filter-label">{c}</span>
                <span className="filter-count mono">
                  {c === ALL ? rest.length : rest.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </LayoutGroup>
        </div>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length > INITIAL_VISIBLE && (
        <div className="archive-more">
          <button className="btn btn-sm" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Show less" : `Show all ${filtered.length}`}
          </button>
        </div>
      )}

      <p className="archive-note">
        Looking for something else? The full archive of 40+ repositories is on{" "}
        <a href="https://github.com/codewithuv?tab=repositories" target="_blank" rel="noreferrer">
          GitHub <Icon name="arrowUpRight" size={13} />
        </a>
      </p>
    </section>
  );
}
