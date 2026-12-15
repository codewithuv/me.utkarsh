import Icon from "./Icons.jsx";
import { PROFILE, SOCIALS } from "../constants";
import { scrollToSection } from "../hooks";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="mono muted">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, Three.js & Framer Motion
        </p>
        <div className="socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
              <Icon name={s.label.toLowerCase()} size={17} />
            </a>
          ))}
          <button className="to-top mono" onClick={() => scrollToSection("home")}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
