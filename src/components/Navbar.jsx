import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData.js";
import ThemeToggle from "./ThemeToggle.jsx";
import TransitionLink from "./TransitionLink.jsx";
import "./Navbar.css";

const navLinks = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => setOpen(false);

  // Keep the parent link active on nested routes such as /projects/draftdesk.
  const isActive = (to) =>
    location.pathname === to || location.pathname.startsWith(`${to}/`);

  return (
    <header className="navbar">
      <div className="navbar-progress" aria-hidden="true" />
      <div className="navbar-inner container-wide">
        <TransitionLink
          to="/"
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
        </TransitionLink>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <TransitionLink
                key={link.to}
                to={link.to}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </TransitionLink>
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
            const active = isActive(link.to);
            return (
              <TransitionLink
                key={link.to}
                to={link.to}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={handleLinkClick}
              >
                {link.label}
              </TransitionLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
