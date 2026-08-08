import { site } from "@/content/site";
import { Action, Container, Display, Eyebrow } from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Closing call to action.
 *
 * Deliberately the least busy block on the page — one sentence, two actions.
 * Everything above has been argument; this is the ask.
 */
export function ContactCTA() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal>
          <Eyebrow index="07" className="mb-10">
            Next
          </Eyebrow>
        </Reveal>

        <Reveal delay={60}>
          <Display size="lg" className="optical-hang max-w-4xl">
            {/* TODO(alexis): make this specific to what you want next —
                a named role, a named industry. Specific asks get answered;
                "let's connect" doesn't. */}
            If you&rsquo;re hiring for someone who can model it{" "}
            <em className="text-accent">and</em> explain it, let&rsquo;s talk.
          </Display>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap gap-3">
            <Action href={`mailto:${site.email}`} variant="solid" external>
              Email me
            </Action>
            <Action href="/contact">Other ways to reach me</Action>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
