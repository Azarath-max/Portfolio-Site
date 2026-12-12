import { useEffect, useRef, useState } from "react";
import { ArrowUp, ExternalLink, Github, Globe, X } from "lucide-react";
import { projects } from "../data/portfolioData.js";
import usePointerGlow from "../hooks/usePointerGlow.js";
import TransitionLink from "./TransitionLink.jsx";
import "./Projects.css";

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

function ProjectCard({ project, onImageClick, index }) {
  return (
    <article
      className={`project-card glow-card stagger-item ${project.status === "Completed" ? "project-card--completed" : ""}`}
      style={{ "--i": index }}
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
        <TransitionLink
          to={`/projects/${project.slug}`}
          className="btn btn-secondary"
        >
          View details
        </TransitionLink>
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
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const lightboxRef = useRef(null);
  const gridRef = useRef(null);
  usePointerGlow(gridRef, ".project-card", "projects");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const openLightbox = (project) => {
    setLightboxImage({ src: project.image, title: project.title });
    setLightboxOpen(true);
  };

  // showModal() has no declarative equivalent, so keep it in step with state.
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (lightboxOpen && dialog && !dialog.open) dialog.showModal();
  }, [lightboxOpen]);

  // A modal dialog makes the page inert but does not stop it scrolling.
  useEffect(() => {
    if (!lightboxOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [lightboxOpen]);

  // Clicking the dialog element itself means the backdrop; clicks on content don't count.
  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <section id="projects" className="section reveal">
      <div className="projects-wrap" ref={gridRef}>
        <h1 className="section-heading">Projects</h1>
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
              <h2 className="project-group-heading">{group.label}</h2>
              <p className="project-group-note">{group.note}</p>

              <div className="projects-grid">
                {groupProjects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    onImageClick={() => openLightbox(project)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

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

      <button
        type="button"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} />
      </button>
    </section>
  );
}
