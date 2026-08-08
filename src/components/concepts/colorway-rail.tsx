"use client";

import { useEffect, useState } from "react";

/**
 * Fixed swatch rail. Each chip is a colourway in the collection; the active
 * one grows as its panel fills the viewport. Doubles as navigation — the
 * whole site is four colours, so the colours *are* the menu.
 */
export function ColorwayRail({
  swatches,
}: {
  swatches: { id: string; label: string; color: string; ink: string }[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = swatches
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = sections.indexOf(entry.target as HTMLElement);
          if (i >= 0) setActive(i);
        }
      },
      { threshold: 0.55 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [swatches]);

  return (
    <nav
      aria-label="Colourways"
      className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2 sm:flex"
    >
      {swatches.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-current={i === active ? "true" : undefined}
          className="group flex items-center justify-end gap-3"
        >
          <span
            className="font-mono text-[9px] tracking-[0.18em] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ color: swatches[active].ink }}
          >
            {s.label}
          </span>
          <span
            className="block transition-all duration-500"
            style={{
              background: s.color,
              width: i === active ? 34 : 18,
              height: 10,
              outline: `1px solid ${swatches[active].ink}`,
              outlineOffset: 2,
              opacity: i === active ? 1 : 0.55,
            }}
          />
        </a>
      ))}
    </nav>
  );
}
