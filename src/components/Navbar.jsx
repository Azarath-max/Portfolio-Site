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
              <linearGradient id="jp-mark-gradient" x1="8" y1="7" x2="24" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--brand-mark)" />
                <stop offset="100%" stopColor="var(--brand-mark-end)" />
              </linearGradient>
            </defs>
            {/* Outer chamfered frame */}
            <path
              d="M9 2.5H23L29.5 9V23L23 29.5H9L2.5 23V9L9 2.5Z"
              stroke="url(#jp-mark-gradient)"
              strokeWidth="1.2"
              strokeLinejoin="miter"
            />
            {/* Inner corner accents */}
            <path
              d="M9.5 5.5H7.5V7.5M22.5 5.5H24.5V7.5M9.5 26.5H7.5V24.5M22.5 26.5H24.5V24.5"
              stroke="var(--brand-mark)"
              strokeWidth="0.9"
              strokeLinecap="square"
              opacity="0.75"
            />
            {/* J */}
            <path
              d="M9.2 9H14.8V19.8C14.8 22.45 12.9 24.2 10.25 24.2C8.85 24.2 7.8 23.74 6.95 22.9L8.55 21.15C9 21.68 9.55 21.95 10.3 21.95C11.55 21.95 12.35 21.15 12.35 19.65V11.2H9.2V9Z"
              fill="url(#jp-mark-gradient)"
            />
            {/* P */}
            <path
              d="M17 9H21.35C24.2 9 26 10.75 26 13.35C26 15.95 24.2 17.7 21.35 17.7H19.45V23.8H17V9ZM19.45 15.55H21.1C22.55 15.55 23.45 14.7 23.45 13.35C23.45 12 22.55 11.15 21.1 11.15H19.45V15.55Z"
              fill="url(#jp-mark-gradient)"
            />
            {/* Geometric accent cut */}
            <path
              d="M15.1 14.1L17 12.2V16.1L15.1 18V14.1Z"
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
