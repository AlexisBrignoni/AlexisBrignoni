import Link from "next/link";
import type { Route } from "next";
import { publishedCaseStudies } from "@/content/work";
import { buildMetadata } from "@/lib/seo";
import {
  Container,
  Display,
  Eyebrow,
  Rule,
  Tag,
} from "@/components/primitives";
import { Reveal } from "@/components/motion";

export const metadata = buildMetadata({
  title: "Work",
  description:
    "Selected data science and analytics projects — problem, approach, and what changed as a result.",
  path: "/work/",
});

/**
 * Work index.
 *
 * An indexed table rather than a card grid. It scans fast, it holds many
 * entries without degrading, and it looks like a body of work rather than a
 * portfolio of assignments.
 */
export default function WorkIndexPage() {
  return (
    <>
      <Container className="pt-32 sm:pt-40 lg:pt-48">
        <Reveal>
          <Eyebrow>Work</Eyebrow>
          <Display size="xl" as="h1" className="optical-hang mt-8 max-w-5xl">
            Selected <span className="italic text-accent">work</span>
          </Display>
          <p className="mt-8 max-w-xl text-lead text-ink-muted">
            {/* TODO(alexis): one paragraph on how you pick problems. This is
                the frame everything below is read through. */}
            Projects where the interesting part wasn&rsquo;t the model — it was
            deciding what was worth measuring.
          </p>
        </Reveal>
      </Container>

      <Container className="pb-28 pt-20 sm:pb-36 sm:pt-28">
        {publishedCaseStudies.length === 0 ? (
          <>
            <Rule />
            <p className="py-16 text-ink-muted">
              No published case studies yet. Add entries in{" "}
              <code className="font-mono text-sm">src/content/work.ts</code>.
            </p>
          </>
        ) : (
          <ul>
            {publishedCaseStudies.map((study, i) => (
              <Reveal as="li" key={study.slug} delay={i * 60}>
                <Link
                  href={`/work/${study.slug}` as Route}
                  className="group block border-t border-rule py-9 transition-colors duration-500 hover:bg-paper-sunken/50 last:border-b"
                >
                  <div className="grid-editorial items-baseline gap-y-4">
                    <p className="eyebrow tabular col-span-2 text-accent lg:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </p>

                    <div className="col-span-10 lg:col-span-5">
                      <h2 className="font-display text-display-sm transition-colors duration-300 group-hover:text-accent">
                        {study.title}
                      </h2>
                      <p className="mt-2 max-w-lg text-ink-muted">
                        {study.summary}
                      </p>
                    </div>

                    <div className="col-span-12 flex flex-wrap gap-2 lg:col-span-3 lg:col-start-7">
                      {study.stack.slice(0, 3).map((tool) => (
                        <Tag key={tool}>{tool}</Tag>
                      ))}
                    </div>

                    <p className="eyebrow col-span-6 text-ink-faint lg:col-span-2 lg:col-start-10">
                      {study.category}
                    </p>

                    <p className="eyebrow tabular col-span-6 text-right text-ink-faint lg:col-span-1">
                      {study.year}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
