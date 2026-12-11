import { FileText, Github, Linkedin, Mail } from "lucide-react";
import TransitionLink from "./TransitionLink.jsx";
import { profile, quickFacts } from "../data/portfolioData.js";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container-wide hero-grid">
        <div className="hero-main">
          <p className="hero-name">{profile.shortName}</p>
          <h1 className="hero-title">
            {profile.titleLine1}
            <br />
            {profile.titleLine2}
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            <TransitionLink to="/experience" className="btn btn-primary">
              View Experience
            </TransitionLink>
            <TransitionLink to="/contact" className="btn btn-secondary">
              Contact Me
            </TransitionLink>
            {profile.resume && (
              <a
                href={profile.resume}
                className="btn btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={16} />
                Résumé
              </a>
            )}
          </div>

          <div className="hero-social">
            <a
              className="icon-link"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer me"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              className="icon-link"
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer me"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              className="icon-link"
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Quick facts">
          {quickFacts.map((fact) => (
            <div className="hero-panel-row" key={fact.label}>
              <span className="hero-panel-label">{fact.label}</span>
              <span className="hero-panel-value">{fact.value}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
