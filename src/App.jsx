import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import { useAssetExists } from "./hooks";
import { PROFILE } from "./constants";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const hasResume = useAssetExists(PROFILE.resumeUrl);

  // ⌘K / Ctrl+K opens the command palette from anywhere
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} hasResume={hasResume} />
      <main id="main">
        <Hero hasResume={hasResume} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact hasResume={hasResume} />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        hasResume={hasResume}
      />
    </>
  );
}
