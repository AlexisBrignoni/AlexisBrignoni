"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

/**
 * Theme toggle.
 *
 * The initial resolution happens in an inline <script> in layout.tsx (before
 * paint, no flash). This component only handles the click and keeps its own
 * label in sync — it reads the DOM on mount rather than assuming a default,
 * so it can't disagree with what's already on screen.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute(
      "data-theme",
    ) as Theme | null;
    setTheme(current ?? "light");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode / storage disabled — the toggle still works for the session.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      // Rendered before hydration resolves the theme, so keep the label
      // generic until we know which way it flips.
      aria-label={
        theme ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Switch colour theme"
      }
      className="grid size-9 place-items-center rounded-full border border-rule text-ink-muted transition-colors duration-300 hover:border-accent hover:text-accent"
    >
      {/* Half-filled circle, drawn rather than typed — the ◐ glyph renders at
          wildly different sizes across fonts and all but disappeared here. */}
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <circle cx="8" cy="8" r="5.25" />
        <path
          d="M8 2.75a5.25 5.25 0 0 1 0 10.5z"
          fill="currentColor"
          stroke="none"
          className={theme === "dark" ? "opacity-100" : "opacity-0"}
        />
        <path
          d="M8 2.75a5.25 5.25 0 0 0 0 10.5z"
          fill="currentColor"
          stroke="none"
          className={theme === "dark" ? "opacity-0" : "opacity-100"}
        />
      </svg>
    </button>
  );
}
