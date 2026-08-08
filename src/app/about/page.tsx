import { site } from "@/content/site";
import { education } from "@/content/credentials";
import { skillGroups } from "@/content/experience";
import { buildMetadata } from "@/lib/seo";
import {
  Action,
  Container,
  Display,
  Eyebrow,
  ImagePlate,
  Rule,
} from "@/components/primitives";
import { Reveal } from "@/components/motion";

export const metadata = buildMetadata({
  title: "About",
  description: site.tagline,
  path: "/about/",
});

/**
 * About.
 *
 * The long version. The homepage sells; this page is where someone who's
 * already interested goes to confirm the impression — so it can afford to be
 * slower, more personal, and more specific than anything else on the site.
 */
export default function AboutPage() {
  return (
    <>
      <Container className="pt-32 sm:pt-40 lg:pt-48">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <Display size="xl" as="h1" className="optical-hang mt-8 max-w-4xl">
            Two <span className="italic text-accent">disciplines</span>, one
            way of looking.
          </Display>
        </Reveal>
      </Container>

      <Container className="pt-20 sm:pt-24">
        <div className="grid-editorial gap-y-14">
          <Reveal className="col-span-12 sm:col-span-7 lg:col-span-4">
            <ImagePlate ratio="3/4" label="Portrait — 3:4" />
          </Reveal>

          <Reveal delay={80} className="col-span-12 lg:col-span-7 lg:col-start-6">
            {/* TODO(alexis): expand to 4–6 paragraphs. Things worth including,
                roughly in order of how much they differentiate you:
                  · why you moved from merchandising to data science
                  · the kind of problem you're drawn to and why
                  · how you work with people who don't read code
                  · what you're learning right now
                  · one genuinely non-professional thing — it's what makes a
                    person memorable in a stack of forty candidates */}
            <div className="max-w-2xl space-y-6 text-lead text-ink-muted">
              {site.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p className="text-ink-faint">
                TODO(alexis): keep going — see the note in this file for what
                belongs here.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* ── How I work ────────────────────────────────────────────── */}
      <Container className="pt-28 sm:pt-36">
        <Rule className="mb-14" />
        <Eyebrow index="01" className="mb-12">
          How I work
        </Eyebrow>

        <div className="grid gap-12 sm:grid-cols-3">
          {/* TODO(alexis): three principles you actually hold. Specific and
              slightly opinionated beats safe and generic — these are
              conversation starters in an interview. */}
          {[
            {
              title: "Start at the decision",
              body: "TODO(alexis): what you do before touching the data.",
            },
            {
              title: "Simple until it can't be",
              body: "TODO(alexis): how you choose between models.",
            },
            {
              title: "Ship the explanation",
              body: "TODO(alexis): why the write-up is part of the work.",
            },
          ].map((principle, i) => (
            <Reveal key={principle.title} delay={i * 70}>
              <div className="border-t border-rule pt-6">
                <h3 className="font-display text-display-sm">
                  {principle.title}
                </h3>
                <p className="mt-4 text-ink-muted">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── Education ─────────────────────────────────────────────── */}
      <Container className="pt-28 sm:pt-36">
        <Rule className="mb-14" />
        <Eyebrow index="02" className="mb-12">
          Education
        </Eyebrow>

        <div className="flex flex-col">
          {education.map((entry, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="grid-editorial gap-y-3 border-t border-rule py-8">
                <p className="eyebrow tabular col-span-12 text-ink-faint lg:col-span-2">
                  {entry.end}
                </p>
                <div className="col-span-12 lg:col-span-9 lg:col-start-4">
                  <h3 className="font-display text-display-sm">
                    {entry.credential}
                    {entry.field ? (
                      <span className="text-ink-muted">, {entry.field}</span>
                    ) : null}
                  </h3>
                  <p className="mt-1.5 text-ink-muted">{entry.institution}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── Toolkit ───────────────────────────────────────────────── */}
      <Container className="pt-28 sm:pt-36">
        <Rule className="mb-14" />
        <Eyebrow index="03" className="mb-12">
          Toolkit
        </Eyebrow>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 60}>
              <div className="border-t border-rule pt-6">
                <h3 className="eyebrow text-ink">{group.title}</h3>
                <ul className="mt-5 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-ink-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container className="py-28 sm:py-36">
        <Rule className="mb-14" />
        <div className="flex flex-wrap gap-3">
          <Action href="/contact" variant="solid">
            Get in touch
          </Action>
          {site.resumeUrl ? (
            <Action href={site.resumeUrl} external>
              Download résumé
            </Action>
          ) : null}
        </div>
      </Container>
    </>
  );
}
