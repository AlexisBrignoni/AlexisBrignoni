import { site } from "@/content/site";
import { marqueeTerms } from "@/content/experience";
import { Action, Container, Eyebrow, Rule } from "@/components/primitives";
import { Marquee, Reveal } from "@/components/motion";

/**
 * Hero.
 *
 * The whole page hangs off one decision: the name is set enormous in the
 * serif and the tagline sits in the right-hand columns rather than centred
 * beneath it. That asymmetry is what reads as editorial — a centred stack
 * would read as a template no matter how good the type is.
 */
export function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-48">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Eyebrow>{site.role}</Eyebrow>
            <span aria-hidden className="h-px w-10 bg-rule-strong" />
            <Eyebrow>{site.location}</Eyebrow>

            {site.availability ? (
              <span className="eyebrow flex items-center gap-2 rounded-full border border-rule px-3 py-1.5 text-ink-muted">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-accent"
                />
                {site.availability}
              </span>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="optical-hang mt-10 font-display text-display-xl">
            {/* Split so the two words stack as a spread rather than wrapping
                arbitrarily. Edit here if you change the name. */}
            <span className="block">Alexis</span>
            <span className="block italic text-accent">Brignoni</span>
          </h1>
        </Reveal>

        <div className="mt-12 grid-editorial gap-y-10">
          <Reveal delay={160} className="col-span-12 lg:col-span-5">
            <Rule className="mb-6" />
            <p className="eyebrow text-ink-faint">Currently</p>
            <p className="mt-3 text-ink-muted">
              {/* TODO(alexis): one line — what you're working on right now.
                  Present tense. This is the "is this person live?" signal. */}
              Building models and the narratives that make them land, and
              looking for a team where both matter.
            </p>
          </Reveal>

          <Reveal delay={220} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Rule className="mb-6" />
            <p className="text-lead text-balance">{site.tagline}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Action href="/work" variant="solid">
                Selected work
              </Action>
              {site.resumeUrl ? (
                <Action href={site.resumeUrl} external>
                  Résumé
                </Action>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>

      <div className="mt-24 border-y border-rule sm:mt-32">
        <Marquee items={marqueeTerms} />
      </div>
    </section>
  );
}
