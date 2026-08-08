import Link from "next/link";

export const metadata = { title: "Concept — Model Card" };

/**
 * CONCEPT 05 — MODEL CARD
 *
 * Premise: the site is a model card. That's the standard document ML teams
 * publish alongside a released model — Model Details, Intended Use,
 * Out-of-Scope Use, Training Data, Evaluation, Limitations. Presenting a
 * person in that format is a joke that only lands if you know the form,
 * which makes it a fast credential with exactly the people doing the hiring.
 *
 * The section that does the real work is Limitations. Candidates never
 * volunteer weaknesses; a model card requires them. Being the one person
 * who states hers plainly, in a format that makes it look like rigour
 * rather than confession, is a genuinely strong move.
 *
 * Risk, stated plainly: a non-technical recruiter may not get the reference.
 * It stays readable to them — it's just a well-organised page — but the
 * wit lands only with ML people.
 */

const BG = "#0C0F11";
const PANEL = "#13181B";
const INK = "#E8EDEA";
const MUTED = "#7E8A87";
const LINE = "#232A2E";
const ACCENT = "#B8FF3C";

export default function ModelCardConcept() {
  return (
    <div className="min-h-screen" style={{ background: BG, color: INK }}>
      {/* ── Repo-style header ───────────────────────────────────────── */}
      <header
        className="px-6 py-5 sm:px-10"
        style={{ borderBottom: `1px solid ${LINE}` }}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[13px]">
          <span style={{ color: MUTED }}>alexis-brignoni</span>
          <span style={{ color: MUTED }}>/</span>
          <span className="font-semibold">data-scientist</span>
          <span
            className="ml-2 px-2 py-0.5 text-[10px] tracking-[0.12em]"
            style={{ border: `1px solid ${LINE}`, color: MUTED }}
          >
            v3.2
          </span>
          <span
            className="px-2 py-0.5 text-[10px] tracking-[0.12em]"
            style={{ background: ACCENT, color: BG }}
          >
            AVAILABLE
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "supervised-learning",
            "clustering",
            "recommender-systems",
            "data-storytelling",
            "en",
            "buffalo-ny",
          ].map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 font-mono text-[10px]"
              style={{ background: PANEL, color: MUTED }}
            >
              {t}
            </span>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
        <h1 className="text-[9vw] font-semibold leading-[1] tracking-[-0.03em] sm:text-[4.4vw]">
          Model Card for{" "}
          <span style={{ color: ACCENT }}>Alexis&nbsp;Brignoni</span>
        </h1>

        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed" style={{ color: MUTED }}>
          A data scientist trained on statistics, machine learning, and four
          years of explaining both to people who did not ask for the
          methodology. Optimised for decisions, not dashboards.
        </p>

        <Section id="model-details" title="Model Details">
          <Facts
            rows={[
              ["Developed by", "SUNY Buffalo State University"],
              ["Model type", "Human, generalist — analysis → narrative"],
              ["Languages", "Python, SQL, R, English, Spanish"],
              ["Finetuned from", "BS Fashion & Textile Technology"],
              ["License", "Full-time, contract, or collaboration"],
            ]}
          />
        </Section>

        <Section id="intended-use" title="Intended Use">
          <ul className="space-y-3">
            {[
              "Framing a vague business question as something measurable.",
              "End-to-end modelling: acquisition, cleaning, training, evaluation.",
              "Translating a result into a recommendation a non-technical stakeholder will act on.",
            ].map((t) => (
              <Bullet key={t}>{t}</Bullet>
            ))}
          </ul>
        </Section>

        <Section id="out-of-scope" title="Out-of-Scope Use">
          <ul className="space-y-3">
            {[
              "Distributed systems engineering. I can read it; I would not own it.",
              "Work where the conclusion is decided before the analysis starts.",
            ].map((t) => (
              <Bullet key={t} muted>
                {t}
              </Bullet>
            ))}
          </ul>
        </Section>

        <Section id="evaluation" title="Evaluation">
          <div style={{ border: `1px solid ${LINE}` }}>
            <table className="w-full text-left">
              <thead>
                <tr style={{ borderBottom: `1px solid ${LINE}` }}>
                  {["Task", "Metric", "Result", "Baseline"].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 font-mono text-[10px] tracking-[0.14em]"
                      style={{ color: MUTED }}
                    >
                      {h.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cosmetics recommender", "Precision@10", "0.41", "0.31"],
                  ["Cosmetics recommender", "Catalogue coverage", "78%", "44%"],
                  ["Food product clustering", "Silhouette", "0.62", "0.38"],
                ].map((r, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${LINE}` }}>
                    <td className="px-4 py-3 text-[14px]">{r[0]}</td>
                    <td className="px-4 py-3 font-mono text-[13px]" style={{ color: MUTED }}>
                      {r[1]}
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-[13px] tabular-nums"
                      style={{ color: ACCENT }}
                    >
                      {r[2]}
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-[13px] tabular-nums"
                      style={{ color: MUTED }}
                    >
                      {r[3]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-mono text-[11px]" style={{ color: MUTED }}>
            {/* TODO(alexis): these are placeholders — replace with real
                numbers, or delete the row. A fabricated metric on a model
                card is the one thing this format cannot survive. */}
            Figures shown are placeholders pending real evaluation runs.
          </p>
        </Section>

        <Section id="limitations" title="Limitations">
          <ul className="space-y-3">
            {[
              "Deep learning experience is coursework-grade, not production-grade.",
              "Strongest on tabular and behavioural data; least practised on unstructured text at scale.",
              "Will spend longer than expected on the write-up, and will argue that this is the job.",
            ].map((t) => (
              <Bullet key={t} muted>
                {t}
              </Bullet>
            ))}
          </ul>
        </Section>

        <Section id="get-started" title="How to Get Started">
          <pre
            className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed"
            style={{ background: PANEL, border: `1px solid ${LINE}` }}
          >
            <code>
              <span style={{ color: MUTED }}>{"# reach out directly\n"}</span>
              {"from alexis import "}
              <span style={{ color: ACCENT }}>Brignoni</span>
              {"\n\n"}
              {"me = "}
              <span style={{ color: ACCENT }}>Brignoni</span>
              {"(location="}
              <span style={{ color: ACCENT }}>&quot;Buffalo, NY&quot;</span>
              {")\n"}
              {"me.contact("}
              <span style={{ color: ACCENT }}>&quot;alexisbrignoni@gmail.com&quot;</span>
              {")"}
            </code>
          </pre>

          <a
            href="mailto:alexisbrignoni@gmail.com"
            className="mt-6 inline-block px-5 py-3 font-mono text-[12px] tracking-[0.1em] transition-opacity hover:opacity-80"
            style={{ background: ACCENT, color: BG }}
          >
            EMAIL ME →
          </a>
        </Section>
      </main>

      <footer
        className="px-6 py-8 sm:px-10"
        style={{ borderTop: `1px solid ${LINE}` }}
      >
        <Link
          href="/concepts"
          className="font-mono text-[11px] underline-offset-4 hover:underline"
          style={{ color: MUTED }}
        >
          ← ALL CONCEPTS
        </Link>
      </footer>
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-8">
      <h2 className="font-mono text-[15px]">
        <span style={{ color: MUTED }}>## </span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid gap-px" style={{ background: LINE }}>
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr]"
          style={{ background: BG }}
        >
          <dt className="font-mono text-[12px]" style={{ color: MUTED }}>
            {k}
          </dt>
          <dd className="text-[14px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Bullet({
  children,
  muted,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed">
      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0" style={{ background: ACCENT }} />
      <span style={{ color: muted ? MUTED : INK }}>{children}</span>
    </li>
  );
}
