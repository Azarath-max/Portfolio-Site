import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData.js";
import ThemeToggle from "./ThemeToggle.jsx";
import "./Navbar.css";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleLinkClick = () => setOpen(false);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0;
      setScrollProgress(next);
    };

    const updateActiveSection = () => {
      const offset = 120;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top - offset <= 0) current = id;
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      updateProgress();
      updateActiveSection();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="navbar">
      <div
        className="navbar-progress"
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="navbar-inner container-wide">
        <a
          href="#top"
          className="navbar-brand"
          onClick={handleLinkClick}
          aria-label={`${profile.shortName} home`}
        >
          <svg
            className="navbar-brand-mark"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 5h5v8a2.5 2.5 0 1 1-5 0"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 19V5h3.5a3.5 3.5 0 1 1 0 7H14"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "true" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-right">
          <ThemeToggle />

          <button
            className="navbar-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="navbar-mobile" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "true" : undefined}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
