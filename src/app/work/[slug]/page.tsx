import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { getCaseStudy, publishedCaseStudies } from "@/content/work";
import { buildMetadata } from "@/lib/seo";
import {
  Action,
  Container,
  Display,
  Eyebrow,
  ImagePlate,
  MetricBlock,
  Rule,
  Tag,
} from "@/components/primitives";
import { Reveal } from "@/components/motion";

/** Static export needs the full slug list at build time. */
export function generateStaticParams() {
  return publishedCaseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return buildMetadata({ title: "Not found" });

  return buildMetadata({
    title: study.title,
    description: study.summary,
    path: `/work/${study.slug}/`,
    image: study.coverImage,
  });
}

/**
 * Case study.
 *
 * Structure is fixed on purpose: metadata rail → metrics → narrative. A
 * reader who only looks at the rail and the metrics should still come away
 * knowing what you did and whether it worked.
 */
export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = publishedCaseStudies.findIndex((c) => c.slug === study.slug);
  const next = publishedCaseStudies[(index + 1) % publishedCaseStudies.length];

  return (
    <article>
      {/* ── Masthead ──────────────────────────────────────────────── */}
      <Container className="pt-32 sm:pt-40 lg:pt-48">
        <Reveal>
          <Link
            href="/work"
            className="eyebrow link-draw text-ink-muted transition-colors hover:text-accent"
          >
            &#8592;&nbsp;&nbsp;All work
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Eyebrow>{study.category}</Eyebrow>
            <span aria-hidden className="h-px w-8 bg-rule-strong" />
            <Eyebrow>{study.year}</Eyebrow>
          </div>

          {/* Deliberately one step down from the homepage's display-xl:
              case study titles are long, and at xl they wrap to four lines
              and swamp the summary underneath. */}
          <Display size="lg" as="h1" className="optical-hang mt-8 max-w-4xl">
            {study.title}
          </Display>

          <p className="mt-9 max-w-2xl text-lead text-ink-muted">
            {study.summary}
          </p>
        </Reveal>
      </Container>

      {/* ── Cover ─────────────────────────────────────────────────── */}
      <Container className="mt-16 sm:mt-20">
        <Reveal>
          <ImagePlate
            src={study.coverImage}
            alt={study.coverAlt}
            ratio="16/9"
            priority
            label={`Cover — ${study.title}`}
          />
        </Reveal>
      </Container>

      {/* ── Metadata rail ─────────────────────────────────────────── */}
      <Container className="mt-16 sm:mt-20">
        <Rule />
        <dl className="grid-editorial gap-y-8 py-10">
          <MetaItem label="Role" value={study.role} span="lg:col-span-3" />
          <MetaItem label="Context" value={study.context} span="lg:col-span-3" />
          {study.timeline ? (
            <MetaItem
              label="Timeline"
              value={study.timeline}
              span="lg:col-span-2"
            />
          ) : null}

          <div className="col-span-12 lg:col-span-4">
            <dt className="eyebrow text-ink-faint">Stack</dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </dd>
          </div>
        </dl>
        <Rule />
      </Container>

      {/* ── Metrics ───────────────────────────────────────────────── */}
      {study.metrics.length > 0 ? (
        <Container className="mt-16 sm:mt-20">
          <Reveal>
            <Eyebrow className="mb-10">Outcomes</Eyebrow>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {study.metrics.map((metric, i) => (
                <MetricBlock key={i} {...metric} />
              ))}
            </div>
          </Reveal>
        </Container>
      ) : null}

      {/* ── Narrative ─────────────────────────────────────────────── */}
      <Container className="mt-24 sm:mt-32">
        <div className="flex flex-col gap-16 sm:gap-20">
          {study.sections.map((section, i) => (
            <Reveal key={i} as="section" className="grid-editorial gap-y-6">
              <div className="col-span-12 lg:col-span-3">
                <Eyebrow
                  index={String(i + 1).padStart(2, "0")}
                  className="lg:sticky lg:top-28"
                >
                  {section.heading}
                </Eyebrow>
              </div>

              <div className="col-span-12 lg:col-span-7 lg:col-start-5">
                <div className="max-w-2xl space-y-6 text-lead text-ink-muted">
                  {section.body.map((paragraph, p) => (
                    <p key={p}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {study.links && study.links.length > 0 ? (
          <div className="mt-20 flex flex-wrap gap-3">
            {study.links.map((link) => (
              <Action key={link.href} href={link.href} external>
                {link.label}
              </Action>
            ))}
          </div>
        ) : null}
      </Container>

      {/* ── Next ──────────────────────────────────────────────────── */}
      {next && next.slug !== study.slug ? (
        <Container className="mt-28 sm:mt-36">
          <Rule />
          <Link
            href={`/work/${next.slug}` as Route}
            className="group flex flex-col gap-4 py-12 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <Eyebrow className="mb-4">Next case study</Eyebrow>
              <Display
                as="p"
                size="md"
                className="transition-colors duration-300 group-hover:text-accent"
              >
                {next.title}
              </Display>
            </div>
            <span
              aria-hidden
              className="font-display text-display-md text-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2"
            >
              &#8594;
            </span>
          </Link>
        </Container>
      ) : null}
    </article>
  );
}

function MetaItem({
  label,
  value,
  span,
}: {
  label: string;
  value: string;
  span: string;
}) {
  return (
    <div className={`col-span-6 ${span}`}>
      <dt className="eyebrow text-ink-faint">{label}</dt>
      <dd className="mt-3 text-ink">{value}</dd>
    </div>
  );
}
