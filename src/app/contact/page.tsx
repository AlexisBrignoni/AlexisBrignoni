import { site, socials } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { Container, Display, Eyebrow, Rule } from "@/components/primitives";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about data science and analytics roles.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <Container className="pt-32 pb-28 sm:pt-40 sm:pb-36 lg:pt-48">
      <Reveal>
        <Eyebrow>Contact</Eyebrow>
        <Display size="xl" as="h1" className="optical-hang mt-8 max-w-4xl">
          Let&rsquo;s <span className="italic text-accent">talk</span>.
        </Display>
      </Reveal>

      <div className="mt-20 grid-editorial gap-y-16">
        <Reveal delay={80} className="col-span-12 lg:col-span-6">
          <Rule className="mb-8" />
          <p className="max-w-lg text-lead text-ink-muted">
            {/* TODO(alexis): set expectations. What you want to hear about,
                and how fast you reply. Both raise the odds of a real message. */}
            Best for roles, contract work, and collaborations in data science
            and analytics. I usually reply within a couple of days.
          </p>

          <ContactForm />
        </Reveal>

        <Reveal delay={140} className="col-span-12 lg:col-span-4 lg:col-start-9">
          <Rule className="mb-8" />

          <Eyebrow className="mb-6">Direct</Eyebrow>
          <a
            href={`mailto:${site.email}`}
            className="link-draw font-display text-display-sm break-words hover:text-accent"
          >
            {site.email}
          </a>

          <Eyebrow className="mt-14 mb-6">Elsewhere</Eyebrow>
          <ul className="flex flex-col">
            {socials
              .filter((s) => s.platform !== "email")
              .map((s) => (
                <li key={s.platform} className="border-t border-rule">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between py-4 text-ink transition-colors duration-300 hover:text-accent"
                  >
                    <span>{s.label}</span>
                    {/* U+FE0E forces text presentation — without it Chromium
                        renders U+2197 as a blue emoji arrow. */}
                    <span
                      aria-hidden
                      className="text-accent transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                    >
                      &#8599;&#65038;
                    </span>
                  </a>
                </li>
              ))}
          </ul>

          <Eyebrow className="mt-14 mb-4">Based in</Eyebrow>
          <p className="text-ink-muted">{site.location}</p>
        </Reveal>
      </div>
    </Container>
  );
}
