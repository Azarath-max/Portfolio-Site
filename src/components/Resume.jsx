import { FileText } from "lucide-react";
import {
  education,
  experience,
  profile,
  projects,
  quickFacts,
  skillGroups,
} from "../data/portfolioData.js";
import TransitionLink from "./TransitionLink.jsx";
import "./Resume.css";

const location = quickFacts.find((fact) => fact.label === "Location")?.value;

export default function Resume() {
  return (
    <section id="resume" className="section reveal">
      <div className="container resume">
        <header className="resume-header">
          <div>
            <h1 className="resume-name">{profile.name}</h1>
            <p className="resume-role">
              {profile.titleLine1} {profile.titleLine2} · {profile.tagline}
            </p>
            <p className="resume-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {location && <span> · {location}</span>}
            </p>
            <p className="resume-contact">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer me"
              >
                GitHub
              </a>
              <span> · </span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer me"
              >
                LinkedIn
              </a>
            </p>
          </div>

          <a
            className="btn btn-secondary resume-download"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={16} />
            Download PDF
          </a>
        </header>

        <section className="resume-block">
          <h2 className="resume-heading">Summary</h2>
          <p className="resume-body">{profile.summary}</p>
        </section>

        <section className="resume-block">
          <h2 className="resume-heading">Experience</h2>
          {experience.map((job) => (
            <article className="resume-item" key={job.company}>
              <div className="resume-item-head">
                <h3>{job.role}</h3>
                <span className="resume-period">{job.period}</span>
              </div>
              <p className="resume-meta">{job.company}</p>
              <ul className="resume-list">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-block">
          <h2 className="resume-heading">Education</h2>
          <div className="resume-item-head">
            <h3>{education.degree}</h3>
            <span className="resume-period">{education.period}</span>
          </div>
          <p className="resume-meta">
            {education.school}
            {education.location ? ` · ${education.location}` : ""}
          </p>
        </section>

        <section className="resume-block">
          <h2 className="resume-heading">Skills</h2>
          <dl className="resume-skills">
            {skillGroups.map((group) => (
              <div className="resume-skill-row" key={group.category}>
                <dt>{group.category}</dt>
                <dd>{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-block">
          <h2 className="resume-heading">Selected projects</h2>
          <ul className="resume-projects">
            {projects.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <TransitionLink
                  to={`/projects/${project.slug}`}
                  className="resume-project-link"
                >
                  {project.title}
                </TransitionLink>
                {project.techStack && (
                  <span className="resume-project-tech">
                    {" — "}
                    {project.techStack.slice(0, 4).join(", ")}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="resume-note">
            Full write-ups are on the{" "}
            <TransitionLink to="/projects">projects page</TransitionLink>.
          </p>
        </section>
      </div>
    </section>
  );
}
