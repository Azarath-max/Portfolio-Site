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
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="jp-mark-gradient" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--brand-mark)" />
                <stop offset="100%" stopColor="var(--brand-mark-end)" />
              </linearGradient>
            </defs>
            {/* J */}
            <path
              d="M7 6H15V20.5C15 24.09 12.31 26.5 8.75 26.5C6.8 26.5 5.35 25.86 4.25 24.7L6.45 22.4C7.02 23.02 7.8 23.4 8.8 23.4C10.52 23.4 11.6 22.35 11.6 20.35V9.1H7V6Z"
              fill="url(#jp-mark-gradient)"
            />
            {/* P */}
            <path
              d="M17.5 6H23.2C27.1 6 29.5 8.35 29.5 11.9C29.5 15.45 27.1 17.8 23.2 17.8H20.9V26H17.5V6ZM20.9 14.85H22.95C25 14.85 26.05 13.72 26.05 11.9C26.05 10.08 25 8.95 22.95 8.95H20.9V14.85Z"
              fill="url(#jp-mark-gradient)"
            />
            {/* Geometric accent cut */}
            <path
              d="M15 13.5L17.5 11V16L15 18.5V13.5Z"
              fill="var(--brand-mark)"
              opacity="0.9"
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
