import TransitionLink from "./TransitionLink.jsx";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section id="not-found" className="section reveal">
      <div className="container not-found">
        <p className="eyebrow">404</p>
        <h1 className="section-heading">Page not found</h1>
        <p className="not-found-text">
          That address doesn't exist. These pages will get you back on track.
        </p>
        <div className="not-found-links">
          <TransitionLink to="/" className="btn btn-primary">
            Back to home
          </TransitionLink>
          <TransitionLink to="/projects" className="btn btn-secondary">
            View projects
          </TransitionLink>
          <TransitionLink to="/contact" className="btn btn-secondary">
            Contact me
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
