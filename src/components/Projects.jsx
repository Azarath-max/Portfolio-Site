import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, Globe, X } from "lucide-react";
import { projects } from "../data/portfolioData.js";
import "./Projects.css";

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

// Project groups render in this order. A project joins a group via its `category`.
const PROJECT_GROUPS = [
  {
    key: "backend",
    label: "Backend & full-stack",
    note: "Python and FastAPI services with tests, CI, and deployed documentation.",
  },
  {
    key: "automation",
    label: "Workflow automation",
    note: "n8n pipelines that validate input, call an LLM, and route the result.",
  },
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
      <h4>{label}</h4>
      {body}
    </section>
  );
}

function ProjectCard({ project, onImageClick, onOpenDetails }) {
  return (
    <article
      className={`project-card ${project.status === "Completed" ? "project-card--completed" : ""}`}
    >
      {project.image && (
        <button
          className="project-image-button"
          onClick={onImageClick}
          aria-label={`View larger screenshot of ${project.title}`}
        >
          <img
            className="project-image"
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        </button>
      )}

      <div className="project-card-body">
        <div className="project-header">
          <h3>{project.title}</h3>
          {project.status !== "Completed" && (
            <span
              className={`project-status project-status--${project.status.toLowerCase().replace(" ", "-")}`}
            >
              {project.status}
            </span>
          )}
        </div>

        <p className="project-summary">{project.summary}</p>

        {project.techStack && (
          <div className="project-tech-tags">
            {project.techStack.map((tech) => (
              <span className="project-tech-tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="project-actions">
        {project.details && (
          <button className="btn btn-secondary" onClick={onOpenDetails}>
            View details
          </button>
        )}
        {project.link && (
          <a
            className="project-link"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={15} /> Repository <ExternalLink size={13} />
          </a>
        )}
        {project.liveLink && (
          <a
            className="project-link project-link--live"
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={15} /> {project.liveLabel || "Live demo"}{" "}
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const detailsRef = useRef(null);
  const lightboxRef = useRef(null);

  const openDetails = (project) => {
    setActiveProject(project);
    setDetailsOpen(true);
  };

  const openLightbox = (project) => {
    setLightboxImage({ src: project.image, title: project.title });
    setLightboxOpen(true);
  };

  // showModal() has no declarative equivalent, so keep it in step with state.
  useEffect(() => {
    const dialog = detailsRef.current;
    if (detailsOpen && dialog && !dialog.open) dialog.showModal();
  }, [detailsOpen]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (lightboxOpen && dialog && !dialog.open) dialog.showModal();
  }, [lightboxOpen]);

  // A modal dialog makes the page inert but does not stop it scrolling.
  useEffect(() => {
    if (!detailsOpen && !lightboxOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [detailsOpen, lightboxOpen]);

  // Clicking the dialog element itself means the backdrop; clicks on content don't count.
  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <section id="projects" className="section reveal">
      <div className="projects-wrap">
        <h2 className="section-heading">Projects</h2>
        <p className="projects-intro">
          Backend services and automation systems built with Python, FastAPI, n8n,
          REST APIs, databases, and AI integrations. Open any project for its
          architecture, implementation, and testing notes. Developed with
          AI-assisted workflows, directed and reviewed by me.
        </p>

        {PROJECT_GROUPS.map((group) => {
          const groupProjects = projects.filter(
            (project) => project.category === group.key,
          );
          if (groupProjects.length === 0) return null;

          return (
            <div className="project-group" key={group.key}>
              <h3 className="project-group-heading">{group.label}</h3>
              <p className="project-group-note">{group.note}</p>

              <div className="projects-grid">
                {groupProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    onImageClick={() => openLightbox(project)}
                    onOpenDetails={() => openDetails(project)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <dialog
        ref={detailsRef}
        className="project-dialog"
        aria-labelledby="project-detail-title"
        onClose={() => setDetailsOpen(false)}
        onClick={closeOnBackdrop}
      >
        {activeProject && (
          <>
            <div className="detail-panel-header">
              <h3 id="project-detail-title">{activeProject.title}</h3>
              <button
                className="detail-close"
                onClick={() => detailsRef.current?.close()}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="detail-panel-body">
              {DETAIL_SECTIONS.filter(
                (s) => activeProject.details[s.key],
              ).map((s) => (
                <DetailSection
                  key={s.key}
                  sectionKey={s.key}
                  label={s.label}
                  value={activeProject.details[s.key]}
                />
              ))}
            </div>

            {(activeProject.link || activeProject.liveLink) && (
              <div className="detail-panel-footer">
                {activeProject.link && (
                  <a
                    className="project-link"
                    href={activeProject.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={15} /> View repository{" "}
                    <ExternalLink size={13} />
                  </a>
                )}
                {activeProject.liveLink && (
                  <a
                    className="project-link project-link--live"
                    href={activeProject.liveLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe size={15} />{" "}
                    {activeProject.liveLabel || "Live demo"}{" "}
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </dialog>

      <dialog
        ref={lightboxRef}
        className="lightbox-dialog"
        aria-label={
          lightboxImage
            ? `${lightboxImage.title} screenshot, enlarged`
            : "Enlarged screenshot"
        }
        onClose={() => setLightboxOpen(false)}
        onClick={closeOnBackdrop}
      >
        {lightboxImage && (
          <>
            <button
              className="lightbox-close"
              onClick={() => lightboxRef.current?.close()}
              aria-label="Close enlarged screenshot"
            >
              <X size={22} />
            </button>
            <img
              className="lightbox-image"
              src={lightboxImage.src}
              alt={`Enlarged screenshot of ${lightboxImage.title}`}
            />
          </>
        )}
      </dialog>
    </section>
  );
}
