import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons.jsx";
import { NAV_LINKS, PROFILE, PROJECTS, SOCIALS } from "../constants";
import { scrollToSection, useCopy } from "../hooks";

/** ⌘K command palette: jump to sections, open projects, copy email, etc. */
export default function CommandPalette({ open, onClose, hasResume }) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [copied, copy] = useCopy();

  const commands = useMemo(() => {
    const open = (url) => window.open(url, "_blank", "noopener,noreferrer");
    const list = [
      ...NAV_LINKS.map((l) => ({
        group: "Navigate",
        label: `Go to ${l.label}`,
        icon: "hash",
        run: () => scrollToSection(l.id),
      })),
      { group: "Navigate", label: "Go to Contact", icon: "hash", run: () => scrollToSection("contact") },
      {
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: "copy",
        keepOpen: true,
        run: () => copy(PROFILE.email),
      },
      {
        group: "Actions",
        label: "Send an email",
        icon: "mail",
        run: () => (window.location.href = `mailto:${PROFILE.email}`),
      },
      ...(hasResume
        ? [{ group: "Actions", label: "Download résumé", icon: "download", run: () => open(PROFILE.resumeUrl) }]
        : []),
      ...SOCIALS.map((s) => ({
        group: "Profiles",
        label: `Open ${s.label}`,
        hint: s.handle,
        icon: s.label.toLowerCase(),
        run: () => open(s.url),
      })),
      ...PROJECTS.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.tags.slice(0, 2).join(" · "),
        icon: "folder",
        run: () => open(p.link || p.repo),
      })),
    ];
    return list;
  }, [copy, hasResume]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.group} ${c.label} ${c.hint || ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-idx="${cursor}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const execute = (cmd) => {
    if (!cmd) return;
    cmd.run();
    if (!cmd.keepOpen) onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(results.length - 1, c + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[cursor]);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="palette-search">
              <Icon name="search" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, links…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={`cmd-${cursor}`}
              />
              <kbd>esc</kbd>
            </div>

            <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
              {results.length === 0 && <li className="palette-empty">No matches for “{query}”</li>}
              {results.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                const isCopied = c.keepOpen && copied;
                return (
                  <li key={`${c.group}-${c.label}`} role="presentation">
                    {header && <p className="palette-group">{header}</p>}
                    <button
                      id={`cmd-${i}`}
                      data-idx={i}
                      role="option"
                      aria-selected={i === cursor}
                      className={`palette-item ${i === cursor ? "active" : ""}`}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => execute(c)}
                    >
                      <Icon name={isCopied ? "check" : c.icon} size={16} />
                      <span className="palette-label">{isCopied ? "Copied to clipboard" : c.label}</span>
                      {c.hint && <span className="palette-hint">{c.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="palette-foot mono">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> navigate
              </span>
              <span>
                <kbd>↵</kbd> select
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
