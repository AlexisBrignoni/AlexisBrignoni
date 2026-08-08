import { testimonials } from "@/content/credentials";
import { Container, Eyebrow, Rule } from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Testimonials.
 *
 * Set as pull quotes in the display serif rather than as cards with avatars.
 * A quote that looks like a magazine pull quote gets read; a quote in a
 * rounded box with a headshot gets recognised as a testimonial widget and
 * skipped.
 *
 * Hides itself entirely when the array is empty — one padded quote is worse
 * than none.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-y border-rule bg-paper-sunken/40 py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <Eyebrow index="06" className="mb-14">
          References
        </Eyebrow>

        <div className="flex flex-col gap-16 sm:gap-20">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 80}>
              <figure className="grid-editorial gap-y-6">
                <blockquote className="col-span-12 lg:col-span-8">
                  <p className="font-display text-display-md text-balance">
                    <span aria-hidden className="text-accent">
                      &ldquo;
                    </span>
                    {t.quote}
                    <span aria-hidden className="text-accent">
                      &rdquo;
                    </span>
                  </p>
                </blockquote>

                <figcaption className="col-span-12 lg:col-span-3 lg:col-start-10">
                  <Rule className="mb-5" />
                  <p className="text-ink">{t.name}</p>
                  <p className="mt-1 text-sm text-ink-muted">{t.title}</p>
                  <p className="text-sm text-ink-muted">{t.organization}</p>
                  {t.source ? (
                    <p className="eyebrow mt-4 text-ink-faint">{t.source}</p>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
