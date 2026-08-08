import Link from "next/link";
import { bodoni, caveat, oswald } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Shelf" };

/**
 * CONCEPT 07 — SHELF
 *
 * A bookshop. Every section of the site is a book on the shelf, spine out.
 *
 * The whole thing is CSS — no illustration to commission. A spine reads as a
 * physical object because of three cheap tricks stacked together: a gradient
 * that fakes the curve of the binding, gilt bands near head and tail, and
 * variation in height and width so the row has a silhouette instead of being
 * a bar chart.
 *
 * The detail that sells it is the shelf-talker: the little handwritten staff
 * pick card taped under one book. It's the thing that makes it a *bookshop*
 * rather than a bookshelf, and it gives you somewhere to say "start here" in
 * your own voice.
 */

const WOOD = "#2B211A";
const WOOD_LIGHT = "#463628";
const SHELF_TOP = "#7A5C3E";
const SHELF_FACE = "#5A422C";
const GILT = "#C9A55C";

type Book = {
  title: string;
  sub?: string;
  color: string;
  ink: string;
  w: number;
  h: number;
  lean?: boolean;
  pick?: boolean;
};

const WORKS: Book[] = [
  { title: "PERSONALIZED COSMETICS RECOMMENDER", sub: "VOL. I", color: "#6E2A2A", ink: "#F0E2C8", w: 54, h: 300, pick: true },
  { title: "FOOD PRODUCT CLUSTERING", sub: "VOL. II", color: "#23402F", ink: "#E8DCC0", w: 44, h: 282 },
  { title: "ON READING A DATASET", color: "#B8862F", ink: "#2A1D0C", w: 38, h: 296 },
  { title: "NOTES ON UNCERTAINTY", color: "#1E2C4A", ink: "#DCE3F0", w: 62, h: 268, lean: true },
  { title: "A FIELD GUIDE TO STAKEHOLDERS", color: "#E5D9BE", ink: "#3A2E1C", w: 46, h: 290 },
  { title: "THE CLUSTERING PROBLEM", color: "#205A56", ink: "#DFF0EC", w: 36, h: 276 },
  { title: "FAILURES, COLLECTED", color: "#4A2A47", ink: "#EEDCEC", w: 50, h: 302 },
];

const AUTHOR: Book[] = [
  { title: "ABOUT THE AUTHOR", color: "#A64B23", ink: "#F6E6D4", w: 58, h: 288 },
  { title: "CURRICULUM VITAE", sub: "8TH ED.", color: "#1A1A1C", ink: "#D9D4C8", w: 42, h: 300 },
  { title: "TWO DEGREES", color: "#6E7E5C", ink: "#F1F0E2", w: 36, h: 272 },
  { title: "CORRESPONDENCE", color: "#7C3B52", ink: "#F7E2E8", w: 48, h: 294 },
  { title: "TESTIMONY", color: "#2F4858", ink: "#DDE9EF", w: 34, h: 264, lean: true },
];

/**
 * Unlabelled filler. A real shelf is full — a half-empty plank reads as a
 * bug, not as whitespace. These carry no content and aren't interactive.
 */
const FILLER: Book[] = [
  { title: "", color: "#514036", ink: "#514036", w: 26, h: 258 },
  { title: "", color: "#3E3630", ink: "#3E3630", w: 20, h: 246 },
  { title: "", color: "#5E4B3C", ink: "#5E4B3C", w: 30, h: 270 },
  { title: "", color: "#463A44", ink: "#463A44", w: 22, h: 252 },
  { title: "", color: "#37423C", ink: "#37423C", w: 28, h: 264 },
  { title: "", color: "#4C3F2E", ink: "#4C3F2E", w: 18, h: 240 },
];

export default function ShelfConcept() {
  return (
    <div
      className={`${bodoni.variable} ${caveat.variable} ${oswald.variable} min-h-screen`}
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, ${WOOD_LIGHT} 0%, ${WOOD} 55%, #1C150F 100%)`,
        color: "#EFE3CD",
      }}
    >
      {/* ── Shop sign ───────────────────────────────────────────────── */}
      <header className="px-6 pt-14 text-center sm:pt-20">
        <div
          className="mx-auto inline-block px-10 py-6"
          style={{ border: `2px solid ${GILT}`, boxShadow: `0 0 0 6px ${WOOD}, 0 18px 40px -18px #000` }}
        >
          <p
            className="text-[10px] tracking-[0.4em]"
            style={{ fontFamily: "var(--font-oswald)", color: GILT }}
          >
            EST. 2026 · BUFFALO, N.Y.
          </p>
          <h1
            className="mt-2 text-[10vw] leading-[0.95] sm:text-[4.2vw]"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Brignoni &amp; Co.
          </h1>
          <p
            className="mt-1 text-[10px] tracking-[0.32em]"
            style={{ fontFamily: "var(--font-oswald)", color: GILT }}
          >
            PURVEYORS OF ANALYSIS
          </p>
        </div>
      </header>

      {/* ── Shelves ─────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-8">
        <Shelf label="SELECTED WORKS" books={WORKS} />
        <div className="h-20" />
        <Shelf label="THE AUTHOR" books={AUTHOR} fillerFrom={3} />

        {/* ── What opening one looks like ──────────────────────────── */}
        <p
          className="mb-6 mt-24 text-center text-[10px] tracking-[0.32em]"
          style={{ fontFamily: "var(--font-oswald)", color: GILT }}
        >
          ↓ TAKE ONE DOWN
        </p>

        <OpenBook />
      </main>

      <footer className="px-6 pb-14 text-center">
        <Link
          href="/concepts"
          className="text-[10px] tracking-[0.28em] underline-offset-4 hover:underline"
          style={{ fontFamily: "var(--font-oswald)", color: GILT }}
        >
          ← ALL CONCEPTS
        </Link>
      </footer>
    </div>
  );
}

/* ── Shelf ────────────────────────────────────────────────────────── */

function Shelf({
  label,
  books,
  fillerFrom = 0,
}: {
  label: string;
  books: Book[];
  /** Offset into FILLER so the two shelves don't repeat the same spines. */
  fillerFrom?: number;
}) {
  const pickIndex = books.findIndex((b) => b.pick);
  const filler = [...FILLER.slice(fillerFrom), ...FILLER.slice(0, fillerFrom)];

  return (
    <section>
      <div className="flex items-end gap-4 overflow-x-auto pb-0 pl-2">
        <Bookend />
        {books.map((b) => (
          <Spine key={b.title} book={b} />
        ))}
        {filler.map((b, i) => (
          <Spine key={`filler-${i}`} book={b} filler />
        ))}
        <Bookend flip />
      </div>

      {/* The plank. The 6px face below the top surface is what makes it read
          as a board seen slightly from above rather than a coloured line. */}
      <div
        className="relative h-3 w-full rounded-[2px]"
        style={{ background: SHELF_TOP, boxShadow: "0 -14px 26px -14px rgba(0,0,0,.85)" }}
      />
      <div
        className="h-2.5 w-full rounded-b-[3px]"
        style={{ background: SHELF_FACE, boxShadow: "0 12px 22px -12px rgba(0,0,0,.9)" }}
      />

      {/* The shelf-talker hangs *below* the plank, the way it does in a shop.
          It also has to live outside the scrolling row — inside, the row's
          overflow clipped it away entirely. */}
      {pickIndex >= 0 ? (
        <div className="pl-6">
          <ShelfTalker />
        </div>
      ) : null}

      <p
        className="mt-3 pl-2 text-[10px] tracking-[0.3em]"
        style={{ fontFamily: "var(--font-oswald)", color: GILT }}
      >
        {label}
      </p>
    </section>
  );
}

function Spine({ book, filler }: { book: Book; filler?: boolean }) {
  return (
    <div className="relative shrink-0" aria-hidden={filler || undefined}>
      <div
        className={`group relative transition-all duration-300 ease-[cubic-bezier(.2,.8,.3,1)] ${
          filler ? "opacity-70" : "cursor-pointer hover:-translate-y-4"
        }`}
        style={{
          width: book.w,
          height: book.h,
          background: book.color,
          color: book.ink,
          borderRadius: "2px 3px 1px 1px",
          transform: book.lean ? "rotate(4deg)" : undefined,
          transformOrigin: "bottom right",
          boxShadow: "0 10px 18px -10px rgba(0,0,0,.9)",
        }}
      >
        {/* Fake the round of the binding: dark at both edges, light off-centre. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,.42) 0%, rgba(0,0,0,.06) 16%, rgba(255,255,255,.10) 34%, rgba(0,0,0,.05) 62%, rgba(0,0,0,.45) 100%)",
          }}
        />

        {/* Gilt bands at head and tail */}
        <span aria-hidden className="absolute inset-x-1.5 top-4 h-px" style={{ background: GILT, opacity: 0.75 }} />
        <span aria-hidden className="absolute inset-x-1.5 top-[22px] h-px" style={{ background: GILT, opacity: 0.45 }} />
        <span aria-hidden className="absolute inset-x-1.5 bottom-9 h-px" style={{ background: GILT, opacity: 0.45 }} />

        {/* Publisher's device at the tail */}
        <span
          aria-hidden
          className="absolute bottom-4 left-1/2 block size-2 -translate-x-1/2 rotate-45"
          style={{ border: `1px solid ${GILT}`, opacity: 0.8 }}
        />

        <span
          className="absolute inset-x-0 top-8 bottom-14 flex items-start justify-center px-1"
          style={{
            writingMode: "vertical-rl",
            fontFamily: "var(--font-oswald)",
            fontSize: book.w > 48 ? 12 : 10,
            letterSpacing: "0.1em",
            lineHeight: 1.25,
          }}
        >
          {book.title}
          {book.sub ? (
            <span style={{ opacity: 0.6 }}>&nbsp;&nbsp;· {book.sub}</span>
          ) : null}
        </span>
      </div>

    </div>
  );
}

/**
 * The handwritten staff-pick card taped to the shelf edge. This is the
 * single most bookshop-specific object there is, and it's the place to say
 * "start here" in a human voice.
 */
function ShelfTalker() {
  return (
    <div
      className="relative z-10 mt-2 w-[190px] px-3 py-2.5"
      style={{
        background: "#F3E7CC",
        color: "#3A2A18",
        transform: "rotate(-2.5deg)",
        boxShadow: "0 10px 18px -8px rgba(0,0,0,.85)",
        fontFamily: "var(--font-caveat)",
      }}
    >
      <p className="text-[11px] uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-oswald)", color: "#8A3B2A" }}>
        Staff pick
      </p>
      <p className="mt-1 text-[17px] leading-tight">
        Start here — this one has the numbers in it. — A.B.
      </p>
    </div>
  );
}

function Bookend({ flip }: { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className="shrink-0"
      style={{
        width: 12,
        height: 210,
        background: "linear-gradient(90deg,#3A3A3E,#6A6A70,#2E2E32)",
        transform: flip ? "scaleX(-1)" : undefined,
        boxShadow: "0 10px 18px -10px rgba(0,0,0,.9)",
      }}
    />
  );
}

/* ── An opened volume ─────────────────────────────────────────────── */

function OpenBook() {
  return (
    <article
      className="mx-auto grid max-w-4xl gap-0 sm:grid-cols-2"
      style={{
        background: "#F4EBD8",
        color: "#2A2118",
        boxShadow: "0 40px 80px -40px #000",
      }}
    >
      <div
        className="p-8 sm:p-10"
        style={{ borderRight: "1px solid rgba(42,33,24,.12)", background: "linear-gradient(270deg, rgba(0,0,0,.14), transparent 22%)" }}
      >
        <p className="text-[9px] tracking-[0.28em]" style={{ fontFamily: "var(--font-oswald)" }}>
          CHAPTER ONE
        </p>
        <h2 className="mt-4 text-[30px] leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
          Personalized Cosmetics Recommender
        </h2>
        <p className="mt-6 text-[14px] leading-[1.85]">
          <span
            className="float-left mr-2 mt-1 text-[46px] leading-[0.78]"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            T
          </span>
          he category punishes a bad guess. Shade and skin-type mismatch drive
          returns, and returns are where the margin goes to die — so the
          interesting problem was never the model, it was deciding what
          &ldquo;similar customer&rdquo; ought to mean.
        </p>
        <p className="mt-4 text-[14px] leading-[1.85]">
          Cosine similarity on purchase history is the obvious move. It failed
          in a specific and instructive way…
        </p>
      </div>

      <div
        className="p-8 sm:p-10"
        style={{ background: "linear-gradient(90deg, rgba(0,0,0,.14), transparent 22%)" }}
      >
        <div style={{ border: "1px solid rgba(42,33,24,.25)" }} className="p-5">
          <p className="text-[9px] tracking-[0.28em]" style={{ fontFamily: "var(--font-oswald)" }}>
            FIG. 1 — RESULTS
          </p>
          <dl className="mt-4 space-y-3 text-[13px]">
            {[
              ["Precision@10", "0.41 (base 0.31)"],
              ["Catalogue coverage", "78% (base 44%)"],
              ["Cold-start served", "62%"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-dotted border-[rgba(42,33,24,.3)] pb-1.5">
                <dt>{k}</dt>
                <dd className="tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p
          className="mt-6 text-[15px] leading-snug"
          style={{ fontFamily: "var(--font-caveat)", color: "#8A3B2A" }}
        >
          Marginalia lives here — the aside you&rsquo;d actually say out loud
          in an interview.
        </p>

        <p className="mt-10 text-center text-[11px]" style={{ fontFamily: "var(--font-bodoni)" }}>
          — 3 —
        </p>
      </div>
    </article>
  );
}
