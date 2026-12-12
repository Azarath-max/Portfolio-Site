import { about, highlights } from "../data/portfolioData.js";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section reveal">
      <div className="container-wide about-grid">
        <div>
          <h1 className="section-heading">About</h1>
          <div className="about-text">
            {about.split(/\n\n+/).map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
          </div>
        </div>

        <aside className="about-highlights" aria-label="Highlights">
          {highlights.map((item, index) => (
            <div
              className="about-highlight-row stagger-item"
              style={{ "--i": index }}
              key={item.label}
            >
              <span className="about-highlight-label">{item.label}</span>
              <span className="about-highlight-value">{item.value}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
