import { site } from "@/content/site";
import {
  Action,
  Display,
  ImagePlate,
  Section,
} from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Intro — the About preview on the homepage.
 *
 * Portrait left, prose right, both hung off the same top rule. The portrait
 * is 3:4 rather than square because a portrait crop reads as editorial and a
 * square reads as a profile picture.
 */
export function Intro() {
  return (
    <Section id="about" index="01" eyebrow="About">
      <div className="grid-editorial gap-y-12">
        <Reveal className="col-span-12 sm:col-span-8 lg:col-span-4">
          <ImagePlate
            ratio="3/4"
            // TODO(alexis): public/images/portrait.jpg — 3:4 crop, ~1200px wide.
            // Worth the cost of a real photographer; it's the single biggest
            // jump in perceived seniority you can buy for this site.
            label="Portrait — 3:4"
          />
          <p className="eyebrow mt-4 text-ink-faint normal-case tracking-normal">
            {/* TODO(alexis): caption, or delete. Editorial layouts use captions
                as texture — even "Buffalo, 2025" earns its place. */}
            Caption
          </p>
        </Reveal>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Reveal delay={80}>
            <Display size="md" className="optical-hang">
              {/* TODO(alexis): a short thesis statement, not a heading.
                  Something with a point of view. */}
              A model nobody acts on is a hobby. I build the ones that change
              what a business does on Monday.
            </Display>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-8 max-w-xl space-y-5 text-ink-muted">
              {site.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-9">
              <Action href="/about">More about me</Action>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
