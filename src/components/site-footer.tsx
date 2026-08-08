import Link from "next/link";
import type { Route } from "next";
import { nav, site, socials } from "@/content/site";
import { Container, Display, Eyebrow, Rule } from "@/components/primitives";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper-sunken/40">
      <Container className="py-16 sm:py-20">
        {/* The footer doubles as the final call to action — by the time
            someone reaches it they've decided, and the email should be the
            largest thing on screen. */}
        <Eyebrow className="mb-6">Get in touch</Eyebrow>

        <a
          href={`mailto:${site.email}`}
          className="link-draw font-display text-display-md break-words transition-colors duration-300 hover:text-accent sm:text-display-lg"
        >
          {site.email}
        </a>

        <Rule className="mt-14 mb-8" />

        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href as Route}
                className="eyebrow link-draw text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {socials
              .filter((s) => s.featured)
              .map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target={s.platform === "email" ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  className="eyebrow link-draw text-ink-muted transition-colors hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="eyebrow text-ink-faint">
            &copy; {year} {site.name}
          </p>
          <p className="eyebrow text-ink-faint">{site.location}</p>
        </div>

        {/* Oversized wordmark as the closing gesture. Decorative only —
            hidden from assistive tech since the name is already in the header. */}
        <Display
          as="p"
          size="xl"
          aria-hidden
          className="optical-hang mt-12 select-none text-rule-strong"
        >
          {site.name}
        </Display>
      </Container>
    </footer>
  );
}
