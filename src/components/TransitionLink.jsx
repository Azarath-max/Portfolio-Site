import { forwardRef } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router-dom";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Router link that crossfades route changes with the View Transitions API.
// Falls back to a normal client-side navigation when unsupported or reduced motion.
const TransitionLink = forwardRef(function TransitionLink(
  { to, onClick, ...props },
  ref,
) {
  const navigate = useNavigate();

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion()
    ) {
      return;
    }

    event.preventDefault();
    const transition = document.startViewTransition(() => {
      flushSync(() => navigate(to));
    });
    // A faster navigation can skip this one; the rejection is expected.
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  };

  return <Link ref={ref} to={to} onClick={handleClick} {...props} />;
});

export default TransitionLink;
