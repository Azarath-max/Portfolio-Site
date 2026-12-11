import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemScheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolveScheme() {
  return getStoredScheme() ?? systemScheme();
}

function applyScheme(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = scheme ?? "light dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(resolveScheme);

  useEffect(() => {
    const sync = () => {
      setTheme(resolveScheme());
      // Keep the applied scheme in step when another tab changes the override.
      applyScheme(getStoredScheme());
    };
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    sync();

    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    // Choosing the scheme the OS already uses returns the site to system default.
    const stored = next === systemScheme() ? null : next;

    try {
      if (stored) localStorage.setItem(STORAGE_KEY, stored);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked; the scheme still applies for this visit.
    }

    applyScheme(stored);
    setTheme(next);
  };

  return (
    <button
      className="icon-link theme-toggle"
      onClick={toggleTheme}
      aria-label={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
