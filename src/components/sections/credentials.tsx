import { certifications, education, speaking } from "@/content/credentials";
import { Display, Eyebrow, Section } from "@/components/primitives";
import { Reveal } from "@/components/motion";

/**
 * Credentials — education, certifications, speaking.
 *
 * Three columns of one section rather than three sections, because
 * individually none of them deserves a full stop in the page's rhythm.
 * Each block hides itself when its content array is empty, so deleting the
 * stub data in credentials.ts is a valid way to remove it.
 */
export function Credentials() {
  const hasAny =
    education.length > 0 || certifications.length > 0 || speaking.length > 0;
  if (!hasAny) return null;

  return (
    <Section id="credentials" index="05" eyebrow="Credentials">
      <Reveal>
        <Display size="lg" className="optical-hang max-w-3xl">
          Trained in two disciplines. It shows in the work.
        </Display>
      </Reveal>

      <div className="mt-16 grid-editorial gap-y-14">
        {/* ── Education ─────────────────────────────────────────────── */}
        {education.length > 0 ? (
          <Reveal className="col-span-12 lg:col-span-5">
            <Eyebrow className="border-t border-rule pt-5">Education</Eyebrow>

            <div className="mt-8 flex flex-col gap-9">
              {education.map((entry, i) => (
                <div key={i}>
                  <p className="eyebrow tabular text-ink-faint">
                    {entry.start ? `${entry.start} — ` : null}
                    {entry.end}
                  </p>
                  <h3 className="mt-3 font-display text-display-sm">
                    {entry.credential}
                    {entry.field ? (
                      <span className="text-ink-muted">, {entry.field}</span>
                    ) : null}
                  </h3>
                  <p className="mt-1.5 text-ink-muted">{entry.institution}</p>
                  {entry.notes && entry.notes.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {entry.notes.map((note, n) => (
                        <li key={n} className="text-sm text-ink-muted">
                          {note}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        {/* ── Certifications ────────────────────────────────────────── */}
        {certifications.length > 0 ? (
          <Reveal delay={80} className="col-span-12 sm:col-span-6 lg:col-span-3 lg:col-start-7">
            <Eyebrow className="border-t border-rule pt-5">
              Certifications
            </Eyebrow>

            <ul className="mt-8 flex flex-col gap-6">
              {certifications.map((cert, i) => (
                <li key={i}>
                  <p className="eyebrow tabular text-ink-faint">{cert.year}</p>
                  <p className="mt-2 leading-snug text-ink">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-draw hover:text-accent"
                      >
                        {cert.name}
                      </a>
                    ) : (
                      cert.name
                    )}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {/* ── Speaking ──────────────────────────────────────────────── */}
        {speaking.length > 0 ? (
          <Reveal delay={140} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <Eyebrow className="border-t border-rule pt-5">Speaking</Eyebrow>

            <ul className="mt-8 flex flex-col gap-6">
              {speaking.map((talk, i) => (
                <li key={i}>
                  <p className="eyebrow tabular text-ink-faint">
                    {talk.year} · {talk.kind}
                  </p>
                  <p className="mt-2 leading-snug text-ink">
                    {talk.href ? (
                      <a
                        href={talk.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-draw hover:text-accent"
                      >
                        {talk.title}
                      </a>
                    ) : (
                      talk.title
                    )}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{talk.venue}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
