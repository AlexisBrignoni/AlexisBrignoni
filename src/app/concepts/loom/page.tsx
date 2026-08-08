import Link from "next/link";
import { archivo } from "@/lib/concept-fonts";
import { LoomCanvas } from "@/components/concepts/loom-canvas";

export const metadata = { title: "Concept — Loom" };

/**
 * CONCEPT 01 — LOOM
 *
 * Premise: a textile and a dataset are the same object seen twice. Both are
 * a grid, both encode information in the interlacing, and a weaving draft is
 * literally a binary matrix — the Jacquard loom is the ancestor of the punch
 * card. So the site is cloth: the name is woven in, projects are drafts, and
 * skills are thread counts.
 *
 * This is the direction that could only belong to someone with your two
 * degrees. Nobody in data science has it, and nobody in fashion has it.
 */
export default function LoomConcept() {
  return (
    <div className={`${archivo.variable} min-h-screen bg-[#0B0A09] text-[#EFE6D8]`}>
      {/* ── Hero: the cloth ─────────────────────────────────────────── */}
      <section className="relative h-[86vh] min-h-[560px] w-full overflow-hidden">
        <LoomCanvas lines={["ALEXIS", "BRIGNONI"]} />

        {/* The mark is decorative in canvas; this is the real heading. */}
        <h1 className="sr-only">Alexis Brignoni</h1>

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-start justify-between">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#EFE6D8]/55">
              PLAIN WEAVE / 2-HARNESS
              <br />
              WARP 1,440 ENDS · WEFT VARIABLE
            </p>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#EFE6D8]/55">
              BUFFALO, NY
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p
              className="max-w-md text-lg leading-snug"
              style={{ fontFamily: "var(--font-archivo)" }}
            >
              Data science and textiles are the same craft: structure you
              can&rsquo;t see until someone builds it thread by thread.
            </p>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#C0492C]">
              ↓ SCROLL TO UNPICK
            </p>
          </div>
        </div>
      </section>

      {/* ── Thread count / capabilities as a specification ──────────── */}
      <section className="border-t border-[#EFE6D8]/12 px-6 py-20 sm:px-10">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#EFE6D8]/45">
          COMPOSITION
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["MACHINE LEARNING", "34%"],
            ["STATISTICAL ANALYSIS", "26%"],
            ["DATA STORYTELLING", "22%"],
            ["MERCHANDISING INSTINCT", "18%"],
          ].map(([label, pct]) => (
            <div key={label} className="border-t border-[#EFE6D8]/15 pt-4">
              <p
                className="text-4xl tabular-nums"
                style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
              >
                {pct}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-[#EFE6D8]/60">
                {label}
              </p>
              {/* Composition bar reads as a fibre-content label on a garment. */}
              <div className="mt-4 h-1 w-full bg-[#EFE6D8]/12">
                <div className="h-full bg-[#C0492C]" style={{ width: pct }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Work as weaving drafts ──────────────────────────────────── */}
      <section className="border-t border-[#EFE6D8]/12 px-6 py-20 sm:px-10">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#EFE6D8]/45">
          DRAFTS — SELECTED WORK
        </p>

        <ul className="mt-10">
          {[
            ["01", "Personalized Cosmetics Recommender", "2024", "TWILL 2/2"],
            ["02", "Food Product Clustering", "2023", "SATIN 5-END"],
            ["03", "Your next project", "2025", "PLAIN"],
          ].map(([n, title, year, structure]) => (
            <li
              key={n}
              className="group grid grid-cols-12 items-center gap-4 border-t border-[#EFE6D8]/15 py-7 transition-colors hover:bg-[#EFE6D8]/[0.04]"
            >
              <span className="col-span-2 font-mono text-[10px] tracking-[0.18em] text-[#C0492C] sm:col-span-1">
                {n}
              </span>
              <span
                className="col-span-10 text-2xl sm:col-span-6 sm:text-3xl"
                style={{ fontFamily: "var(--font-archivo)", fontWeight: 700 }}
              >
                {title}
              </span>
              <span className="col-span-6 font-mono text-[10px] tracking-[0.18em] text-[#EFE6D8]/50 sm:col-span-3">
                {structure}
              </span>
              <span className="col-span-6 text-right font-mono text-[10px] tracking-[0.18em] text-[#EFE6D8]/50 sm:col-span-2">
                {year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ConceptFooter />
    </div>
  );
}

function ConceptFooter() {
  return (
    <footer className="border-t border-[#EFE6D8]/12 px-6 py-10 sm:px-10">
      <Link
        href="/concepts"
        className="font-mono text-[10px] tracking-[0.18em] text-[#EFE6D8]/50 underline-offset-4 hover:text-[#C0492C] hover:underline"
      >
        ← ALL CONCEPTS
      </Link>
    </footer>
  );
}
