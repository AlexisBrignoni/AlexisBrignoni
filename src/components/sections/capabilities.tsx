import { skillGroups } from "@/content/experience";
import { Display, Eyebrow, Section } from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Capabilities.
 *
 * Grouped with a sentence of framing each, because a flat tag cloud gives a
 * reader no way to tell "I ship this weekly" from "I used it in a course".
 * The group descriptions are the persuasion; the lists are just evidence.
 */
export function Capabilities() {
  return (
    <Section id="capabilities" index="03" eyebrow="Capabilities">
      <Reveal>
        <Display size="lg" className="optical-hang max-w-3xl">
          The full arc — acquisition through the conversation that follows.
        </Display>
      </Reveal>

      <div className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 60}>
            <div className="h-full bg-paper p-8 lg:p-10">
              <Eyebrow index={String(i + 1).padStart(2, "0")}>
                {group.title}
              </Eyebrow>

              {group.description ? (
                <p className="mt-5 text-ink-muted">{group.description}</p>
              ) : null}

              <ul className="mt-7 flex flex-col">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-rule py-2.5 text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
