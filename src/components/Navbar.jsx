import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons.jsx";
import { NAV_LINKS, PROFILE } from "../constants";
import { scrollToSection, useActiveSection } from "../hooks";

const sectionIds = [...NAV_LINKS.map((l) => l.id), "contact"];
const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export default function Navbar({ onOpenPalette, hasResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open; close it with Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <motion.header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <button className="logo" onClick={() => go("home")} aria-label="Back to top">
        <span className="logo-mark" aria-hidden="true">
          {PROFILE.firstName[0]}
          {PROFILE.lastName[0]}
        </span>
        <span className="logo-text">
          {PROFILE.firstName}
          <span className="accent">.{PROFILE.lastName.toLowerCase()}</span>
        </span>
      </button>

      <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
        {NAV_LINKS.slice(1).map((link, n) => (
          <button
            key={link.id}
            className={`nav-link ${active === link.id ? "active" : ""}`}
            aria-current={active === link.id ? "true" : undefined}
            onClick={() => go(link.id)}
          >
            <span className="num">0{n + 1}</span>
            {link.label}
          </button>
        ))}
        {hasResume && (
          <a className="nav-link" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
            Résumé
          </a>
        )}
        <button className="btn btn-sm" onClick={() => go("contact")}>
          Let's talk
        </button>
      </nav>

      <div className="nav-tools">
        <button
          className="kbd-trigger"
          onClick={onOpenPalette}
          aria-label="Open command palette"
          title="Quick navigation"
        >
          <Icon name="search" size={15} />
          <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
        </button>

        <button
          className={`burger ${open ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && <div className="nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
    </motion.header>
  );
}
