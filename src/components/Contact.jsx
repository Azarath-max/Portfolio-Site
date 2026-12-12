import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolioData.js";
import "./Contact.css";

const services = [
  {
    title: "Backend APIs",
    text: "Python/FastAPI services with validation, tests, and clear API docs.",
  },
  {
    title: "Workflow automation",
    text: "n8n pipelines that connect forms, APIs, LLMs, and team tools with guardrails.",
  },
  {
    title: "AI-assisted features",
    text: "LLM integrations where model output is validated before it drives an action.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section reveal">
      <div className="container-wide">
        <h1 className="section-heading">Let's Connect</h1>

        <div className="contact-grid">
          <div className="contact-main">
            <p className="contact-text">
              I'm open to entry-level software roles, freelance automation work,
              and technical collaborations. The best way to reach me is email.
            </p>

            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={16} />
                Email Me
              </a>
              <a
                className="btn btn-secondary"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer me"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                className="btn btn-secondary"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer me"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>

            <p className="contact-email-text">
              Or reach me directly at{" "}
              <span className="contact-email-value">{profile.email}</span>
            </p>
          </div>

          <aside className="contact-services" aria-label="What I can help with">
            <p className="contact-services-label">What I can help with</p>
            <ul className="contact-services-list">
              {services.map((service, index) => (
                <li
                  className="contact-service stagger-item"
                  style={{ "--i": index }}
                  key={service.title}
                >
                  <h2 className="contact-service-title">{service.title}</h2>
                  <p className="contact-service-text">{service.text}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
