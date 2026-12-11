import { profile } from "../data/portfolioData.js";
import TransitionLink from "./TransitionLink.jsx";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          {profile.shortName} · {year}
        </p>
        <nav className="footer-links" aria-label="Footer">
          <TransitionLink to="/resume">Résumé</TransitionLink>
          <a href={profile.links.github} target="_blank" rel="noreferrer me">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer me">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
