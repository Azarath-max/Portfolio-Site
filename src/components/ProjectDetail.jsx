import { useParams } from "react-router-dom";
import { Github, Globe } from "lucide-react";
import { projects } from "../data/portfolioData.js";
import TransitionLink from "./TransitionLink.jsx";
import NotFound from "./NotFound.jsx";
import "./ProjectDetail.css";

// Order and labels for the detail sections. A section only renders if the project has it.
const DETAIL_SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "flow", label: "How it works" },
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

function FlowChart({ steps }) {
  return (
    <div className="project-flow" aria-label="Project flow">
      {steps.map((step, index) => {
        const kind = step.kind || "process";
        return (
          <div className="project-flow-row" key={`${index}-${step.label}`}>
            <div className={`project-flow-node project-flow-node--${kind}`}>
              <span className="project-flow-index" aria-hidden="true">
                {index + 1}
              </span>
              <span className="project-flow-label">{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="project-flow-arrow" aria-hidden="true">
                <span className="project-flow-line" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function DetailSection({ sectionKey, label, value }) {
  let body;
  if (typeof value === "string") {
    body = <p>{value}</p>;
  } else if (sectionKey === "flow") {
    body = <FlowChart steps={value} />;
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
          <div className="project-detail-meta-item stagger-item" style={{ "--i": 0 }}>
            <span className="project-detail-meta-label">Type</span>
            <span className="project-detail-meta-value">{groupLabel}</span>
          </div>
          {project.techStack && (
            <div className="project-detail-meta-item stagger-item" style={{ "--i": 1 }}>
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

        {project.demoVideo ? (
          <figure className="project-demo-video">
            <video
              controls
              playsInline
              preload="metadata"
              width="1280"
              height="720"
              poster={project.demoVideo.poster}
              aria-label={`${project.title} demo video`}
            >
              {project.demoVideo.webm && (
                <source src={project.demoVideo.webm} type="video/webm" />
              )}
              {project.demoVideo.mp4 && (
                <source src={project.demoVideo.mp4} type="video/mp4" />
              )}
              {project.liveLink && (
                <a href={project.liveLink}>
                  Watch the walkthrough on the automation site
                </a>
              )}
            </video>
            <figcaption>
              {project.demoVideo.caption && (
                <span>{project.demoVideo.caption}</span>
              )}
              {project.demoVideo.credit && (
                <span className="project-demo-video-credit">
                  {project.demoVideo.credit}
                  {project.demoVideo.creditUrl && (
                    <>
                      {" — "}
                      <a
                        href={project.demoVideo.creditUrl}
                        target="_blank"
                        rel="license noreferrer"
                      >
                        license
                      </a>
                    </>
                  )}
                </span>
              )}
            </figcaption>
          </figure>
        ) : (
          project.image && (
            <img
              className="project-detail-image"
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              decoding="async"
            />
          )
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
