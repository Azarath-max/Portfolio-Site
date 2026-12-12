import { useEffect } from "react";

// Adds a subtle pointer-follow glow to elements matching `selector` inside ref.
// Sets CSS vars (--glow-x, --glow-y, --glow-opacity). No-op for touch/reduced motion.
export default function usePointerGlow(ref, selector, key) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const cards = Array.from(root.querySelectorAll(selector));
    const cleanups = cards.map((card) => {
      const onMove = (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
        card.style.setProperty("--glow-opacity", "1");
      };

      const onLeave = () => {
        card.style.setProperty("--glow-opacity", "0");
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [ref, selector, key]);
}
