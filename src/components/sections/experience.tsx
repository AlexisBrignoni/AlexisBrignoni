import { experience } from "@/content/experience";
import { Display, Section, Tag } from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Experience.
 *
 * A ruled ledger, not a timeline with dots. Dates sit in their own column on
 * the left so the whole history is scannable in one vertical pass — which is
 * exactly how it gets read.
 */
export function Experience() {
  if (experience.length === 0) return null;

  return (
    <Section id="experience" index="04" eyebrow="Experience">
      <Reveal>
        <Display size="lg" className="optical-hang max-w-3xl">
          Where the work happened.
        </Display>
      </Reveal>

      <div className="mt-16">
        {experience.map((entry, i) => (
          <Reveal key={`${entry.organization}-${i}`} delay={i * 60}>
            <article className="grid-editorial gap-y-4 border-t border-rule py-10 lg:py-12">
              <div className="col-span-12 lg:col-span-3">
                <p className="eyebrow tabular text-ink-faint">
                  {entry.start} &mdash; {entry.end}
                </p>
                {entry.location ? (
                  <p className="eyebrow mt-2 text-ink-faint">{entry.location}</p>
                ) : null}
              </div>

              <div className="col-span-12 lg:col-span-8 lg:col-start-5">
                <h3 className="font-display text-display-sm">{entry.role}</h3>
                <p className="mt-1 text-ink-muted">{entry.organization}</p>

                {entry.summary ? (
                  <p className="mt-5 max-w-2xl text-ink-muted">{entry.summary}</p>
                ) : null}

                {entry.highlights.length > 0 ? (
                  <ul className="mt-6 max-w-2xl space-y-3">
                    {entry.highlights.map((highlight, h) => (
                      <li key={h} className="flex gap-4">
                        <span
                          aria-hidden
                          className="mt-3 h-px w-4 shrink-0 bg-accent"
                        />
                        <span className="text-ink-muted">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {entry.stack && entry.stack.length > 0 ? (
                  <div className="mt-7 flex flex-wrap gap-2">
                    {entry.stack.map((tool) => (
                      <Tag key={tool}>{tool}</Tag>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
