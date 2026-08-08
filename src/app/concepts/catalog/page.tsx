import Link from "next/link";
import { courierPrime } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Catalog" };

/**
 * CONCEPT 06 — CATALOG
 *
 * Premise: a library card catalogue. Typed cards on manila stock, ruled
 * lines, call numbers, date stamps, the punch hole along the bottom edge.
 *
 * This is the analogue counterpart to the other two — no screen metaphor
 * anywhere in it. The whole site is set in a typewriter face, which is a
 * genuinely unusual thing for a website to do and is most of why it doesn't
 * look like anything else. Size and ink weight carry the hierarchy instead
 * of type families.
 *
 * Warm, physical, and deliberately not pastel: manila, oxblood, stamp red.
 */

const STOCK = "#DDD0B4"; // manila drawer
const CARD = "#F4EEDF"; // card stock
const INK = "#1B1813";
const FADE = "#6E6455";
const RULE = "#C6B695";
const STAMP = "#A3352C";

export default function CatalogConcept() {
  return (
    <div
      className={`${courierPrime.variable} min-h-screen px-4 py-10 sm:px-8 sm:py-16`}
      style={{
        background: STOCK,
        color: INK,
        fontFamily: "var(--font-courier)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* ── Drawer label ────────────────────────────────────────────── */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
          <p className="text-[11px] tracking-[0.2em]">
            CARD CATALOGUE — DRAWER 1 OF 1
          </p>
          <p className="text-[11px] tracking-[0.2em]" style={{ color: FADE }}>
            BRI — BRZ
          </p>
        </div>

        {/* ── The main card ───────────────────────────────────────────── */}
        <Card className="pb-16">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="text-[11px] tracking-[0.18em]" style={{ color: FADE }}>
                QA 276.4
                <br />
                .B75 2026
              </p>
            </div>

            <Stamp>CATALOGUED</Stamp>
          </div>

          <h1 className="mt-10 text-[8vw] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[3.6vw]">
            Brignoni, Alexis.
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-[1.9]">
            Data scientist &amp; analytics professional : statistical
            analysis, machine learning, and the plain-English sentence that
            makes a result usable / by Alexis Brignoni. — Buffalo, New York :
            available for hire, 2026.
          </p>

          <div className="mt-10 grid gap-x-10 gap-y-3 text-[13px] sm:grid-cols-2">
            <Field label="SUBJECTS">
              Machine learning. — Statistical inference. — Recommender
              systems. — Data storytelling.
            </Field>
            <Field label="LANGUAGES">Python. SQL. R. English. Spanish.</Field>
            <Field label="DEGREES">
              M.S. Data Science &amp; Analytics. B.S. Fashion &amp; Textile
              Technology.
            </Field>
            <Field label="AVAILABILITY">
              On the shelf. Not currently on loan.
            </Field>
          </div>

          <PunchHole />
        </Card>

        {/* ── Work, as further cards ──────────────────────────────────── */}
        <p className="mb-6 mt-16 text-[11px] tracking-[0.2em]">
          SEE ALSO — 3 ENTRIES
        </p>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              call: "QA 278\n.B75",
              title: "Personalized Cosmetics Recommender.",
              body: "An AI recommender built on a custom customer-similarity metric, for a category where fit is subjective and returns are expensive.",
              year: "2024",
            },
            {
              call: "QA 278.5\n.B75",
              title: "Food Product Clustering.",
              body: "Unsupervised classification of food products by nutritional profile, turning an unlabelled catalogue into a navigable structure.",
              year: "2023",
            },
            {
              call: "—",
              title: "Next entry.",
              body: "Awaiting accession.",
              year: "—",
            },
          ].map((c) => (
            <Card key={c.title} className="pb-12 transition-transform duration-500 hover:-translate-y-1">
              <p
                className="whitespace-pre-line text-[10px] leading-[1.5] tracking-[0.16em]"
                style={{ color: FADE }}
              >
                {c.call}
              </p>
              <h2 className="mt-6 text-[19px] font-bold leading-snug">
                {c.title}
              </h2>
              <p className="mt-3 text-[13px] leading-[1.85]">{c.body}</p>
              <p
                className="mt-6 text-[11px] tracking-[0.16em]"
                style={{ color: FADE }}
              >
                ACCESSIONED {c.year}
              </p>
              <PunchHole />
            </Card>
          ))}
        </div>

        {/* ── Date-due slip as the contact card ───────────────────────── */}
        <Card className="mt-16">
          <p className="text-[11px] tracking-[0.2em]" style={{ color: FADE }}>
            DATE DUE
          </p>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
            <a
              href="mailto:alexisbrignoni@gmail.com"
              className="text-[clamp(17px,3.4vw,32px)] font-bold underline underline-offset-[6px]"
            >
              alexisbrignoni@gmail.com
            </a>
            <Stamp>RETURN TO</Stamp>
          </div>

          {/* Ruled date-due lines, mostly blank — the joke is that she is
              available, so nobody has stamped it out. */}
          <div className="mt-10 space-y-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-px w-full"
                style={{ background: RULE }}
              />
            ))}
          </div>
        </Card>

        <div className="mt-10 flex justify-between text-[11px] tracking-[0.18em]">
          <span style={{ color: FADE }}>ALEXIS BRIGNONI · BUFFALO, NY</span>
          <Link href="/concepts" className="underline underline-offset-4">
            ← ALL CONCEPTS
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Card stock ───────────────────────────────────────────────────── */

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`relative overflow-hidden px-7 py-8 sm:px-10 sm:py-10 ${className}`}
      style={{
        background: CARD,
        // Ruled card stock. The 30px rhythm is the ruling, not the text
        // leading — real cards have the two disagree, and that mismatch is
        // most of why this reads as paper.
        backgroundImage: `repeating-linear-gradient(0deg, transparent 0 29px, ${RULE}55 29px 30px)`,
        boxShadow: "0 1px 0 rgba(0,0,0,.18), 0 10px 22px -14px rgba(0,0,0,.5)",
      }}
    >
      {children}
    </article>
  );
}

/** The punched hole along the bottom edge that the drawer rod runs through. */
function PunchHole() {
  return (
    <span
      aria-hidden
      className="absolute bottom-4 left-1/2 block size-4 -translate-x-1/2 rounded-full"
      style={{ background: STOCK, boxShadow: "inset 0 1px 2px rgba(0,0,0,.35)" }}
    />
  );
}

/** Rubber stamp — rotated, outlined, deliberately slightly off-register. */
function Stamp({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block px-3 py-1.5 text-[11px] font-bold tracking-[0.22em]"
      style={{
        color: STAMP,
        border: `2px solid ${STAMP}`,
        transform: "rotate(-4deg)",
        opacity: 0.85,
      }}
    >
      {children}
    </span>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.18em]" style={{ color: FADE }}>
        {label}
      </p>
      <p className="mt-1.5 leading-[1.85]">{children}</p>
    </div>
  );
}
