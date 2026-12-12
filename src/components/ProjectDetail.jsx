import { useParams } from "react-router-dom";
import { Github, Globe } from "lucide-react";
import { projects } from "../data/portfolioData.js";
import TransitionLink from "./TransitionLink.jsx";
import NotFound from "./NotFound.jsx";
import "./ProjectDetail.css";

// Order and labels for the detail sections. A section only renders if the project has it.
const DETAIL_SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "what_i_learned", label: "What I learned" },
  { key: "what_i_did", label: "What I did" },
  { key: "problem", label: "Problem solved" },
  { key: "technologies", label: "Technologies" },
  { key: "architecture", label: "Architecture" },
  { key: "implementation", label: "Implementation" },
  { key: "challenges", label: "Technical challenges" },
  { key: "testing", label: "Testing" },
  { key: "future", label: "Future improvements" },
];

function DetailSection({ sectionKey, label, value }) {
  let body;
  if (typeof value === "string") {
    body = <p>{value}</p>;
  } else if (sectionKey === "technologies") {
    body = (
      <div className="project-tech-tags">
        {value.map((item) => (
          <span className="project-tech-tag" key={item}>
            {item}
          </span>
        ))}
      </div>
    );
  } else if (sectionKey === "architecture") {
    body = (
      <ol className="detail-steps">
        {value.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  } else {
    body = (
      <ul className="detail-list">
        {value.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <section className="detail-section">
      <h2>{label}</h2>
      {body}
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFound />;

  const groupLabel =
    project.category === "automation"
      ? "Workflow automation"
      : "Backend & full-stack";

  return (
    <section id="project-detail" className="section reveal">
      <div className="container project-detail">
        <TransitionLink to="/projects" className="back-link">
          ← All projects
        </TransitionLink>

        <p className="eyebrow">{groupLabel}</p>
        <h1 className="section-heading project-detail-title">
          {project.title}
        </h1>
        <p className="project-detail-summary">{project.summary}</p>

        <div className="project-detail-meta" aria-label="Project details">
          <div className="project-detail-meta-item">
            <span className="project-detail-meta-label">Type</span>
            <span className="project-detail-meta-value">{groupLabel}</span>
          </div>
          <div className="project-detail-meta-item">
            <span className="project-detail-meta-label">Status</span>
            <span className="project-detail-meta-value">{project.status}</span>
          </div>
          {project.techStack && (
            <div className="project-detail-meta-item">
              <span className="project-detail-meta-label">Stack</span>
              <span className="project-detail-meta-value">
                {project.techStack.slice(0, 4).join(", ")}
                {project.techStack.length > 4 ? " +" : ""}
              </span>
            </div>
          )}
        </div>

        {(project.link || project.liveLink) && (
          <div className="project-detail-actions">
            {project.liveLink && (
              <a
                className="btn btn-primary"
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
              >
                <Globe size={16} /> {project.liveLabel || "Live demo"}
              </a>
            )}
            {project.link && (
              <a
                className="btn btn-secondary"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> View source
              </a>
            )}
          </div>
        )}

        {project.image && (
          <img
            className="project-detail-image"
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        )}

        <div className="project-detail-sections">
          {DETAIL_SECTIONS.filter((section) => project.details?.[section.key]).map(
            (section) => (
              <DetailSection
                key={section.key}
                sectionKey={section.key}
                label={section.label}
                value={project.details[section.key]}
              />
            ),
          )}
        </div>

        <div className="project-detail-footer">
          <TransitionLink to="/projects" className="project-link">
            ← Back to all projects
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
