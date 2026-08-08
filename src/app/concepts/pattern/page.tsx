import Link from "next/link";
import { archivo } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Pattern" };

const PAPER = "#F1ECE2";
const INK = "#17150F";
const RED = "#C3372B";
const BLUE = "#2F5D8C";

/**
 * CONCEPT 02 — PATTERN
 *
 * Premise: the site is a tech pack. Fashion production runs on pattern
 * pieces, grainlines, notches, dimension callouts and spec tables — a visual
 * language built entirely around *making something to precision from a
 * document*. That happens to be exactly what a good data scientist does, and
 * it is a vocabulary no engineering portfolio has ever borrowed.
 *
 * The bet: it reads as rigour rather than decoration, so it stays safe with
 * conservative employers while being impossible to confuse with anyone else.
 */
export default function PatternConcept() {
  return (
    <div
      className={`${archivo.variable} min-h-screen`}
      style={{
        background: PAPER,
        color: INK,
        // Draughting paper: 8px grid, barely there.
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(23,21,15,.055) 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, rgba(23,21,15,.055) 0 1px, transparent 1px 8px)",
      }}
    >
      {/* ── Sheet header ────────────────────────────────────────────── */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-3 sm:px-8"
        style={{ borderColor: INK }}
      >
        <Mono>TECH PACK — AB / SS26</Mono>
        <Mono>SHEET 1 OF 4</Mono>
        <Mono>SCALE 1:1</Mono>
        <Mono color={RED}>STATUS: OPEN TO OFFERS</Mono>
      </header>

      {/* ── Piece 01: the identity block ────────────────────────────── */}
      <section className="px-6 pb-24 pt-16 sm:px-10">
        <div className="mx-auto max-w-6xl">
          {/* Dimension callout across the top of the piece */}
          <DimensionLine label="FULL BLEED — 1440" />

          <div className="relative mt-3">
            {/* Cut line */}
            <div
              className="relative px-6 py-14 sm:px-14 sm:py-20"
              style={{
                border: `1.5px dashed ${INK}`,
              }}
            >
              <Notch className="left-1/4 top-0 -translate-y-1/2" />
              <Notch className="left-3/4 top-0 -translate-y-1/2" />
              <Notch className="bottom-0 left-1/2 translate-y-1/2" />

              <div className="absolute left-3 top-3">
                <Mono>PIECE 01 — IDENTITY · CUT 1</Mono>
              </div>

              <div className="flex items-center gap-8 sm:gap-14">
                <Grainline />

                <div className="min-w-0">
                  <h1
                    className="text-[13vw] leading-[0.84] tracking-[-0.03em] sm:text-[9.5vw]"
                    style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
                  >
                    ALEXIS
                    <br />
                    BRIGNONI
                  </h1>

                  <p className="mt-7 max-w-lg text-[15px] leading-relaxed">
                    Data scientist. Trained first in textiles, which is where I
                    learned that a specification is only as good as the person
                    who has to cut from it.
                  </p>
                </div>
              </div>
            </div>

            {/* Annotations with leader lines, in the margin */}
            <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
              <Annotation n="1" color={RED}>
                MS DATA SCIENCE &amp; ANALYTICS — SUNY BUFFALO STATE
              </Annotation>
              <Annotation n="2" color={RED}>
                BS FASHION &amp; TEXTILE TECHNOLOGY (MERCHANDISING)
              </Annotation>
              <Annotation n="3" color={BLUE}>
                SEAM ALLOWANCE: 2 WEEKS&rsquo; NOTICE
              </Annotation>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bill of materials = capabilities ────────────────────────── */}
      <section
        className="border-t px-6 py-16 sm:px-10"
        style={{ borderColor: INK }}
      >
        <div className="mx-auto max-w-6xl">
          <Mono>BILL OF MATERIALS</Mono>

          <table className="mt-8 w-full border-collapse text-left">
            <thead>
              <tr style={{ borderBottom: `1.5px solid ${INK}` }}>
                {["REF", "COMPONENT", "SPECIFICATION", "QTY"].map((h) => (
                  <th key={h} className="py-2.5 pr-4">
                    <Mono>{h}</Mono>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["A-01", "Python", "pandas / scikit-learn / NumPy", "DAILY"],
                ["A-02", "SQL", "Warehousing, window functions", "DAILY"],
                ["B-01", "Machine Learning", "Supervised + unsupervised", "CORE"],
                ["B-02", "Statistical Analysis", "Inference, experiment design", "CORE"],
                ["C-01", "Tableau / Power BI", "Executive reporting", "AS SPEC'D"],
                ["C-02", "Data Storytelling", "The part that changes minds", "ALWAYS"],
              ].map(([ref, comp, spec, qty]) => (
                <tr
                  key={ref}
                  style={{ borderBottom: `1px solid rgba(23,21,15,.18)` }}
                >
                  <td className="py-3 pr-4 align-top">
                    <Mono color={RED}>{ref}</Mono>
                  </td>
                  <td
                    className="py-3 pr-4 align-top text-[15px]"
                    style={{ fontFamily: "var(--font-archivo)", fontWeight: 600 }}
                  >
                    {comp}
                  </td>
                  <td className="py-3 pr-4 align-top text-[15px] opacity-75">
                    {spec}
                  </td>
                  <td className="py-3 align-top">
                    <Mono>{qty}</Mono>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Work as pattern pieces ──────────────────────────────────── */}
      <section
        className="border-t px-6 py-16 sm:px-10"
        style={{ borderColor: INK }}
      >
        <div className="mx-auto max-w-6xl">
          <Mono>PIECES — SELECTED WORK</Mono>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["02", "COSMETICS RECOMMENDER", "CUT 1 · 2024"],
              ["03", "FOOD PRODUCT CLUSTERING", "CUT 1 · 2023"],
              ["04", "NEXT PIECE", "TO BE DRAFTED"],
            ].map(([n, title, meta]) => (
              <article
                key={n}
                className="relative p-6 transition-colors hover:bg-[rgba(195,55,43,.05)]"
                style={{ border: `1.5px dashed ${INK}` }}
              >
                <Notch className="left-1/2 top-0 -translate-y-1/2" />
                <Mono>PIECE {n}</Mono>
                <h3
                  className="mt-6 text-xl leading-tight"
                  style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
                >
                  {title}
                </h3>
                <div className="mt-10 flex items-end justify-between">
                  <Mono color={RED}>{meta}</Mono>
                  <Mono>→</Mono>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer
        className="border-t px-6 py-8 sm:px-10"
        style={{ borderColor: INK }}
      >
        <Link href="/concepts" className="underline-offset-4 hover:underline">
          <Mono>← ALL CONCEPTS</Mono>
        </Link>
      </footer>
    </div>
  );
}

/* ── Draughting marks ─────────────────────────────────────────────── */

function Mono({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      className="font-mono text-[10px] tracking-[0.16em]"
      style={{ color: color ?? "inherit" }}
    >
      {children}
    </span>
  );
}

/** Balance notch — the little tick that tells you where two pieces align. */
function Notch({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute ${className}`}
      style={{
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderTop: `8px solid ${INK}`,
      }}
    />
  );
}

/** Grainline: the double-headed arrow that says which way the fabric runs. */
function Grainline() {
  return (
    <div aria-hidden className="hidden shrink-0 sm:block">
      <svg width="26" height="240" viewBox="0 0 26 240" fill="none">
        <path
          d="M13 6 L13 234"
          stroke={INK}
          strokeWidth="1.5"
        />
        <path d="M13 2 L6 16 L20 16 Z" fill={INK} />
        <path d="M13 238 L6 224 L20 224 Z" fill={INK} />
      </svg>
      <p
        className="mt-2 font-mono text-[9px] tracking-[0.2em]"
        style={{ writingMode: "vertical-rl", color: INK }}
      >
        GRAINLINE
      </p>
    </div>
  );
}

/** Dimension callout — tick-ended line with the measurement centred on it. */
function DimensionLine({ label }: { label: string }) {
  return (
    <div aria-hidden className="flex items-center gap-3">
      <span className="block h-3 w-px" style={{ background: INK }} />
      <span className="h-px flex-1" style={{ background: INK }} />
      <Mono>{label}</Mono>
      <span className="h-px flex-1" style={{ background: INK }} />
      <span className="block h-3 w-px" style={{ background: INK }} />
    </div>
  );
}

/** Circled reference number + margin note, as a pattern annotation. */
function Annotation({
  n,
  children,
  color,
}: {
  n: string;
  children: React.ReactNode;
  color: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className="mt-px grid size-5 shrink-0 place-items-center rounded-full font-mono text-[10px]"
        style={{ border: `1px solid ${color}`, color }}
      >
        {n}
      </span>
      <span className="h-px w-4 shrink-0" style={{ background: color, marginTop: 10 }} />
      <Mono>{children}</Mono>
    </div>
  );
}
