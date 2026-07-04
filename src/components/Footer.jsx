import { PROFILE, SOCIALS } from "../constants";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="socials">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <p className="mono muted">
        Designed & built by {PROFILE.name} · React + Three.js (R3F) · ©{" "}
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
