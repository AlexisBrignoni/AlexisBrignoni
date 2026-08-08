import Link from "next/link";
import { anton, oswald } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — One Sheet" };

/**
 * CONCEPT 09 — ONE SHEET
 *
 * A film poster, then a cinema lobby of them.
 *
 * The detail that makes a poster read as a real poster is the billing block:
 * that squashed slab of all-caps condensed type at the bottom, set far
 * smaller than anyone would choose, with the credits in a fixed order. Get
 * that right and everything above it is believed. Get it wrong and the whole
 * thing looks like a template.
 *
 * Poster art is built from geometry — halftone dots, a horizon, a burst —
 * so there is nothing to photograph or license.
 */

const INK = "#08070A";
const CREAM = "#F2ECE1";

export default function OneSheetConcept() {
  return (
    <div
      className={`${anton.variable} ${oswald.variable} min-h-screen`}
      style={{ background: INK, color: CREAM, fontFamily: "var(--font-oswald)" }}
    >
      {/* ── The one sheet ───────────────────────────────────────────── */}
      <section className="px-4 py-10 sm:px-8 sm:py-16">
        <article
          className="relative mx-auto aspect-[2/3] w-full max-w-[720px] overflow-hidden"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 8%, #3C1116 0%, #170A10 45%, #08070A 100%)",
            boxShadow: "0 50px 90px -40px #000",
          }}
        >
          <SunBurst />
          <Halftone />

          {/* Tagline */}
          <p className="absolute inset-x-0 top-[7%] text-center text-[clamp(9px,1.5vw,13px)] tracking-[0.34em] opacity-85">
            SHE READ THE DATA. NOBODY WANTED TO HEAR IT.
          </p>

          {/* Title treatment */}
          <div className="absolute inset-x-0 top-[21%] px-6 text-center">
            <h1
              className="text-[clamp(46px,13.5vw,104px)] leading-[0.82] tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              BRIGNONI
            </h1>
            <p className="mt-3 text-[clamp(9px,1.6vw,14px)] tracking-[0.42em]" style={{ color: "#E8B24C" }}>
              A DATA SCIENTIST
            </p>
          </div>

          {/* Pull quote — the review line every poster carries. Without it
              the middle third of the sheet is dead space. */}
          <div className="absolute inset-x-0 top-[45%] px-8 text-center">
            <p className="text-[clamp(13px,2.4vw,22px)] tracking-[0.2em]" style={{ color: "#E8B24C" }}>
              ★★★★★
            </p>
            <p className="mx-auto mt-2 max-w-[80%] text-[clamp(10px,1.8vw,15px)] leading-snug tracking-[0.12em]">
              &ldquo;THE CLEAREST TWENTY MINUTES IN THE WHOLE QUARTER.&rdquo;
            </p>
            <p className="mt-1.5 text-[clamp(7px,1.2vw,10px)] tracking-[0.28em] opacity-65">
              — EVERY STAKEHOLDER WHO NEEDED AN ANSWER
            </p>
          </div>

          {/* Laurels */}
          <div className="absolute inset-x-0 top-[59%] flex flex-wrap items-center justify-center gap-6 px-6">
            <Laurel top="M.S." bottom="DATA SCI." />
            <Laurel top="B.S." bottom="TEXTILES" />
            <Laurel top="OPEN" bottom="TO HIRE" />
          </div>

          {/* Release strip */}
          <p className="absolute inset-x-0 top-[76%] text-center text-[clamp(11px,2.2vw,19px)] tracking-[0.3em]">
            BUFFALO, NEW YORK — AVAILABLE NOW
          </p>

          <BillingBlock />
        </article>
      </section>

      {/* ── Lobby ───────────────────────────────────────────────────── */}
      <section className="px-4 pb-20 sm:px-8">
        <p className="mb-6 text-center text-[11px] tracking-[0.4em] opacity-70">
          ALSO SHOWING
        </p>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
          {[
            {
              title: "MATCH",
              sub: "COSMETICS RECOMMENDER",
              tag: "40,000 CUSTOMERS. ONE METRIC.",
              year: "2024",
              from: "#2B1554",
              to: "#0B0616",
              accent: "#C0A2FF",
            },
            {
              title: "CLUSTER",
              sub: "FOOD PRODUCT CLUSTERING",
              tag: "NOTHING WAS LABELLED.",
              year: "2023",
              from: "#0C3A2E",
              to: "#04140F",
              accent: "#5FE0A8",
            },
            {
              title: "UNTITLED",
              sub: "NEXT PROJECT",
              tag: "IN PRODUCTION.",
              year: "2026",
              from: "#3A2A08",
              to: "#140E04",
              accent: "#E8B24C",
            },
          ].map((p) => (
            <article
              key={p.title}
              className="group relative aspect-[2/3] overflow-hidden transition-transform duration-500 hover:-translate-y-2"
              style={{
                background: `radial-gradient(110% 70% at 50% 12%, ${p.from} 0%, ${p.to} 100%)`,
                boxShadow: "0 24px 48px -26px #000",
              }}
            >
              <Halftone />
              <p className="absolute inset-x-0 top-6 px-4 text-center text-[9px] tracking-[0.26em] opacity-80">
                {p.tag}
              </p>
              <h3
                className="absolute inset-x-0 top-[34%] px-3 text-center text-[clamp(28px,5.5vw,44px)] leading-[0.85]"
                style={{ fontFamily: "var(--font-anton)", color: p.accent }}
              >
                {p.title}
              </h3>
              <p className="absolute inset-x-0 top-[54%] px-4 text-center text-[9px] tracking-[0.24em] opacity-85">
                {p.sub}
              </p>
              <p className="absolute inset-x-0 bottom-5 text-center text-[9px] tracking-[0.3em] opacity-60">
                {p.year}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <a
            href="mailto:alexisbrignoni@gmail.com"
            className="text-[clamp(18px,4vw,40px)] leading-none"
            style={{ fontFamily: "var(--font-anton)", color: "#E8B24C" }}
          >
            BOOK THE SCREENING →
          </a>
          <Link href="/concepts" className="text-[11px] tracking-[0.3em] opacity-70 hover:opacity-100">
            ← ALL CONCEPTS
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ── Poster furniture ─────────────────────────────────────────────── */

/**
 * The billing block. Credits run in the industry's fixed order, the type is
 * squashed horizontally, and it is deliberately too small to read
 * comfortably — all three are what make it look real rather than designed.
 */
function BillingBlock() {
  return (
    <div className="absolute inset-x-0 bottom-0 px-[6%] pb-[4%]">
      <div className="mx-auto max-w-[86%] text-center">
        <p
          className="text-[clamp(5px,1.05vw,9px)] leading-[1.5] tracking-[0.02em] opacity-90"
          style={{ transform: "scaleX(0.86)", transformOrigin: "center" }}
        >
          SUNY BUFFALO STATE UNIVERSITY PRESENTS A BRIGNONI ANALYSIS
          &ldquo;BRIGNONI&rdquo; STARRING PYTHON SQL R TABLEAU POWER BI
          CASTING BY PANDAS EDITED BY SCIKIT-LEARN VISUAL EFFECTS BY MATPLOTLIB
          MUSIC BY THE HUM OF A LAPTOP FAN DIRECTOR OF PHOTOGRAPHY DATA
          STORYTELLING EXECUTIVE PRODUCERS STAKEHOLDERS WHO NEEDED AN ANSWER BY
          FRIDAY WRITTEN AND DIRECTED BY ALEXIS BRIGNONI
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[clamp(6px,1vw,9px)] tracking-[0.2em] opacity-70">
          <span style={{ border: `1px solid ${CREAM}`, padding: "1px 5px" }}>
            RATED M.S.
          </span>
          <span>FOR MATHEMATICAL CONTENT</span>
          <span>ALEXISBRIGNONI.COM</span>
        </div>
      </div>
    </div>
  );
}

/** Radiating light behind the title — pure CSS conic gradient. */
function SunBurst() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[30%] block aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2"
      style={{
        background:
          "conic-gradient(from 0deg, rgba(232,178,76,.22) 0 4deg, transparent 4deg 13deg)",
        maskImage: "radial-gradient(circle, #000 0%, transparent 72%)",
        WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 72%)",
      }}
    />
  );
}

/** Printed halftone — a dot grid, faded toward the bottom of the sheet. */
function Halftone() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, rgba(255,255,255,.16) 1px, transparent 1.4px)",
        backgroundSize: "6px 6px",
        maskImage: "linear-gradient(180deg, #000 0%, transparent 70%)",
        WebkitMaskImage: "linear-gradient(180deg, #000 0%, transparent 70%)",
      }}
    />
  );
}

/**
 * Festival laurel.
 *
 * Two arcs of leaves that open upward and meet at the bottom. Leaves are
 * placed by polar angle around the centre and rotated to sit tangent to the
 * arc — placing them by an ad-hoc sin/cos mix instead just piles them at the
 * top, which is exactly what the first attempt did.
 *
 * SVG angles: 0° points right, 90° points *down*.
 */
function Laurel({ top, bottom }: { top: string; bottom: string }) {
  const CX = 34;
  const CY = 36;
  const R = 25;
  const COUNT = 7;

  const leaf = (from: number, to: number, i: number, key: string) => {
    const a = from + ((to - from) * i) / (COUNT - 1);
    const rad = (a * Math.PI) / 180;
    const x = CX + R * Math.cos(rad);
    const y = CY + R * Math.sin(rad);
    return (
      <ellipse
        key={key}
        cx={x}
        cy={y}
        rx={2.1}
        ry={4.8}
        transform={`rotate(${a + 90} ${x} ${y})`}
        fill={CREAM}
        opacity={0.8}
      />
    );
  };

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 68 68" className="h-[clamp(66px,11vw,94px)]" role="presentation">
        {/* left arc: bottom → upper-left */}
        {Array.from({ length: COUNT }, (_, i) => leaf(103, 208, i, `l${i}`))}
        {/* right arc: bottom → upper-right */}
        {Array.from({ length: COUNT }, (_, i) => leaf(77, -28, i, `r${i}`))}
        <text
          x="34"
          y="32"
          textAnchor="middle"
          fontSize="11"
          letterSpacing="0.5"
          fill={CREAM}
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {top}
        </text>
        {/* Kept to ~5px: the wreath is only ~34 units wide at this height, so
            anything larger runs out through the leaves. */}
        <text
          x="34"
          y="44"
          textAnchor="middle"
          fontSize="5"
          letterSpacing="0.3"
          fill={CREAM}
          opacity="0.8"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {bottom}
        </text>
      </svg>
    </div>
  );
}
