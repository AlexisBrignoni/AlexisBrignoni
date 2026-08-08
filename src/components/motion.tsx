"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   RevealRoot
   Sets the flag that arms the reveal CSS. Because the hiding rule is scoped
   under [data-reveal-root], content stays visible if JS never runs — the
   enhancement can't fail into a blank page.
   --------------------------------------------------------------------------- */
export function RevealRoot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    root.setAttribute("data-reveal-root", "");

    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");

    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      },
      // Fire a little before the element reaches the viewport so the motion
      // finishes as it arrives rather than starting once it's already read.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}

/* ---------------------------------------------------------------------------
   Reveal — wrap anything that should rise into place.
   `delay` staggers siblings; keep it under ~300ms or the page feels slow.
   --------------------------------------------------------------------------- */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  return (
    <Tag
      data-reveal=""
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------------------
   Marquee
   Content is duplicated once and the track translates -50%, so the loop is
   seamless. aria-hidden on the copy keeps screen readers from reading it twice.
   --------------------------------------------------------------------------- */
export function Marquee({
  items,
  speed = 42,
  className,
}: {
  items: string[];
  /** Seconds for one full cycle. Slower reads as more expensive. */
  speed?: number;
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span className="font-display text-display-sm whitespace-nowrap px-6">
            {item}
          </span>
          <span aria-hidden className="text-accent">
            &#9679;
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "group relative flex overflow-hidden py-6",
        // Fade the ends into the page ground instead of cutting them off.
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className="flex will-change-transform motion-reduce:animate-none"
        style={{ animation: `marquee-track ${speed}s linear infinite` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
