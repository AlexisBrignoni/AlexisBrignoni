"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/primitives";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The header is transparent over the hero and picks up a ground + hairline
  // once you've scrolled past it. Cheap effect, does a lot of work.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change, and lock the body while the overlay is open.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-editorial)]",
          scrolled
            ? "border-b border-rule bg-paper/80 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-6 lg:h-20">
            <Link
              href="/"
              className="font-display text-display-sm leading-none tracking-tight"
            >
              {site.name}
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 md:flex"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className={cn(
                    "eyebrow link-draw transition-colors duration-300",
                    isActive(item.href)
                      ? "text-accent"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {site.resumeUrl ? (
                <a
                  href={site.resumeUrl}
                  className="eyebrow hidden rounded-full border border-rule-strong px-4 py-2 text-ink transition-colors duration-300 hover:border-accent hover:text-accent lg:inline-block"
                >
                  Résumé
                </a>
              ) : null}

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="eyebrow rounded-full border border-rule px-4 py-2 text-ink md:hidden"
              >
                {menuOpen ? "Close" : "Menu"}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Full-bleed overlay menu. Editorial sites use the whole screen for
          navigation rather than a dropdown — it's the one place a portfolio
          can be theatrical without costing usability. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-40 bg-paper md:hidden"
      >
        <Container className="flex h-full flex-col justify-center">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href as Route}
                className="font-display text-display-lg leading-[1.05] transition-colors duration-300 hover:text-accent"
              >
                <span className="eyebrow mr-4 align-middle text-ink-faint">
                  0{i + 1}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              className="eyebrow mt-12 self-start rounded-full border border-rule-strong px-5 py-2.5"
            >
              Résumé
            </a>
          ) : null}
        </Container>
      </div>
    </>
  );
}
