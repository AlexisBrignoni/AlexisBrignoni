import Link from "next/link";
import type { Route } from "next";
import type { CaseStudy } from "@/types";
import { featuredCaseStudies } from "@/content/work";
import {
  Action,
  Display,
  Eyebrow,
  ImagePlate,
  Section,
  Tag,
} from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Selected Work.
 *
 * Alternating spreads rather than a card grid. A grid says "here are some
 * projects"; a spread says "here is a piece of work" — and since a recruiter
 * will open at most one of these, the job of the list is to make the first
 * one irresistible rather than to show volume.
 */
export function SelectedWork() {
  if (featuredCaseStudies.length === 0) return null;

  return (
    <Section id="work" index="02" eyebrow="Selected Work">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <Display size="lg" className="optical-hang max-w-3xl">
            Work chosen for what it changed, not what it used.
          </Display>
        </Reveal>
        <Reveal delay={80}>
          <Action href="/work">All work</Action>
        </Reveal>
      </div>

      <div className="mt-20 flex flex-col gap-24 sm:gap-32">
        {featuredCaseStudies.map((study, i) => (
          <WorkSpread key={study.slug} study={study} index={i} />
        ))}
      </div>
    </Section>
  );
}

function WorkSpread({ study, index }: { study: CaseStudy; index: number }) {
  // Flip the spread every other entry so the eye zig-zags down the page.
  const flipped = index % 2 === 1;

  return (
    <Reveal as="article">
      <Link href={`/work/${study.slug}` as Route} className="group block">
        <div className="grid-editorial items-center gap-y-8">
          <div
            className={cn(
              "col-span-12 lg:col-span-7",
              flipped && "lg:order-2 lg:col-start-6",
            )}
          >
            <ImagePlate
              src={study.coverImage}
              alt={study.coverAlt}
              ratio="3/2"
              label={`Cover — ${study.title}`}
            />
          </div>

          <div
            className={cn(
              "col-span-12 lg:col-span-4",
              flipped ? "lg:order-1 lg:col-start-1" : "lg:col-start-9",
            )}
          >
            <Eyebrow index={String(index + 1).padStart(2, "0")}>
              {study.category} · {study.year}
            </Eyebrow>

            <Display
              as="h3"
              size="sm"
              className="mt-5 transition-colors duration-300 group-hover:text-accent"
            >
              {study.title}
            </Display>

            <p className="mt-4 text-ink-muted">{study.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.slice(0, 4).map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </div>

            <p className="eyebrow mt-8 inline-flex items-center gap-2 text-accent">
              Read case study
              <span
                aria-hidden
                className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
