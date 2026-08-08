import Link from "next/link";
import { bodoni, oswald } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Vault" };

/**
 * CONCEPT 11 — VAULT
 *
 * Not the gallery — the room behind it. Museum collection storage: works
 * hung on a sliding mesh rack pulled out into the aisle, crates stencilled
 * with shipping marks, condition tags on string, and an accession ledger.
 *
 * Why storage instead of a gallery: a gallery shows you what someone chose
 * to display. Storage implies a *collection* — that what's on the rack is a
 * selection from more. For a portfolio with three projects in it, that
 * implication is worth a great deal.
 *
 * All of it is CSS: the mesh is a crosshatch gradient, the tags are cards on
 * SVG string, the crates are stencilled rectangles.
 */

const CONCRETE = "#4A4844";
const WALL = "#3A3835";
const RACK = "#6E6A62";
const LABEL = "#EDE7D9";
const INK = "#1E1C19";
const TAG = "#E4D9BE";
const RED = "#A83C2E";
const CRATE = "#8A6C43";

const WORKS = [
  {
    acc: "2024.011",
    title: "Personalized Cosmetics Recommender",
    medium: "Python, scikit-learn, pandas",
    dims: "40,000 customers × 312 SKUs",
    cond: "STABLE",
    tone: "#7A3140",
    art: "scatter" as const,
  },
  {
    acc: "2023.004",
    title: "Food Product Clustering",
    medium: "Python, k-means, PCA",
    dims: "Unlabelled catalogue, 8 clusters retained",
    cond: "STABLE",
    tone: "#2C5340",
    art: "clusters" as const,
  },
  {
    acc: "2026.001",
    title: "Untitled (in progress)",
    medium: "To be determined",
    dims: "—",
    cond: "INCOMING",
    tone: "#4A4257",
    art: "none" as const,
  },
];

export default function VaultConcept() {
  return (
    <div
      className={`${bodoni.variable} ${oswald.variable} min-h-screen`}
      style={{
        background: `linear-gradient(180deg, ${WALL} 0%, ${CONCRETE} 45%, #2E2C29 100%)`,
        color: LABEL,
        fontFamily: "var(--font-oswald)",
      }}
    >
      {/* ── Door plate ──────────────────────────────────────────────── */}
      <header className="px-6 pt-12 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.34em] opacity-70">
              COLLECTION STORAGE — ROOM B
            </p>
            <h1
              className="mt-2 text-[11vw] leading-[0.9] sm:text-[4.6vw]"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              The Brignoni Collection
            </h1>
          </div>
          <div className="text-right text-[10px] tracking-[0.24em] opacity-70">
            <p>ACCESS: OPEN</p>
            <p>CLIMATE: 21°C / 48% RH</p>
            <p>REGISTRAR: A. BRIGNONI</p>
          </div>
        </div>
      </header>

      {/* ── The rack, pulled out into the aisle ─────────────────────── */}
      <main className="px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-[10px] tracking-[0.3em] opacity-70">
            RACK 03 — EXTENDED
          </p>

          <div
            className="relative overflow-x-auto px-6 py-10"
            style={{
              // Mesh panel: a crosshatch on a dark ground.
              backgroundColor: "#33312E",
              backgroundImage: `repeating-linear-gradient(0deg, ${RACK}66 0 1px, transparent 1px 22px), repeating-linear-gradient(90deg, ${RACK}66 0 1px, transparent 1px 22px)`,
              border: `2px solid ${RACK}`,
              boxShadow: "inset 0 0 60px rgba(0,0,0,.6)",
            }}
          >
            <div className="flex min-w-max items-start gap-10">
              {WORKS.map((w) => (
                <HungWork key={w.acc} work={w} />
              ))}
            </div>
          </div>

          {/* Rack rail */}
          <div className="h-2 w-full" style={{ background: RACK, boxShadow: "0 8px 18px -8px #000" }} />
          <div className="mx-auto h-3 w-[92%]" style={{ background: "#2A2825" }} />
        </div>

        {/* ── Crates ──────────────────────────────────────────────────── */}
        <div className="mx-auto mt-16 max-w-6xl">
          <p className="mb-4 text-[10px] tracking-[0.3em] opacity-70">
            FLOOR — AWAITING UNPACKING
          </p>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              ["EDUCATION", "2 ITEMS", "SUNY BUFFALO STATE"],
              ["EXPERIENCE", "SEE LEDGER", "FRAGILE — THIS WAY UP"],
              ["CORRESPONDENCE", "1 ITEM", "OPEN IMMEDIATELY"],
            ].map(([name, count, note]) => (
              <Crate key={name} name={name} count={count} note={note} />
            ))}
          </div>
        </div>

        {/* ── Accession ledger ────────────────────────────────────────── */}
        <div className="mx-auto mt-16 max-w-6xl">
          <p className="mb-4 text-[10px] tracking-[0.3em] opacity-70">
            ACCESSION LEDGER
          </p>
          <div className="overflow-x-auto" style={{ background: "#2E2C29", border: `1px solid ${RACK}` }}>
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr style={{ borderBottom: `1px solid ${RACK}` }}>
                  {["ACC. NO.", "OBJECT", "MEDIUM", "DIMENSIONS", "COND."].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-[9px] tracking-[0.2em] opacity-70">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WORKS.map((w) => (
                  <tr key={w.acc} style={{ borderBottom: `1px solid ${RACK}55` }}>
                    <td className="px-4 py-3 text-[12px] tabular-nums" style={{ color: "#D8B26A" }}>
                      {w.acc}
                    </td>
                    <td className="px-4 py-3 text-[15px]" style={{ fontFamily: "var(--font-bodoni)" }}>
                      {w.title}
                    </td>
                    <td className="px-4 py-3 text-[12px] opacity-80">{w.medium}</td>
                    <td className="px-4 py-3 text-[12px] opacity-80">{w.dims}</td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-0.5 text-[9px] tracking-[0.18em]"
                        style={{
                          border: `1px solid ${w.cond === "STABLE" ? LABEL : RED}`,
                          color: w.cond === "STABLE" ? LABEL : RED,
                        }}
                      >
                        {w.cond}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Enquiries ───────────────────────────────────────────────── */}
        <div className="mx-auto mt-16 flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.3em] opacity-70">
              ENQUIRIES &amp; LOANS
            </p>
            <a
              href="mailto:alexisbrignoni@gmail.com"
              className="mt-2 block text-[clamp(20px,4vw,42px)] leading-none underline-offset-8 hover:underline"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              alexisbrignoni@gmail.com
            </a>
          </div>
          <Link href="/concepts" className="text-[10px] tracking-[0.28em] opacity-70 hover:opacity-100">
            ← ALL CONCEPTS
          </Link>
        </div>
      </main>
    </div>
  );
}

/* ── A work hung on the rack ──────────────────────────────────────── */

function HungWork({ work }: { work: (typeof WORKS)[number] }) {
  return (
    <figure className="w-[260px] shrink-0">
      {/* Hanging wire */}
      <svg width="260" height="34" className="block" aria-hidden>
        <path d="M130 0 L96 32 M130 0 L164 32" stroke={RACK} strokeWidth="1.5" fill="none" />
        <circle cx="130" cy="3" r="3" fill={RACK} />
      </svg>

      {/* Frame → mat → work */}
      <div
        className="p-2.5"
        style={{ background: "#151412", border: `2px solid #0C0B0A`, boxShadow: "0 18px 30px -18px #000" }}
      >
        <div className="p-4" style={{ background: "#E9E2D2" }}>
          <div
            className="relative aspect-4/5 w-full overflow-hidden"
            style={{
              background: `linear-gradient(155deg, ${work.tone} 0%, #171618 100%)`,
              boxShadow: "inset 0 0 30px rgba(0,0,0,.45)",
            }}
          >
            <WorkArt kind={work.art} />
          </div>
        </div>
      </div>

      {/* Condition tag on string */}
      <div className="relative flex justify-end pr-6">
        <svg width="60" height="26" className="absolute right-14 top-0" aria-hidden>
          <path d="M56 0 C40 8, 30 14, 20 24" stroke={TAG} strokeWidth="1" fill="none" opacity="0.8" />
        </svg>
        <div
          className="mt-5 w-[150px] px-3 py-2"
          style={{ background: TAG, color: INK, transform: "rotate(-3deg)", boxShadow: "0 8px 14px -8px #000" }}
        >
          <span
            aria-hidden
            className="absolute right-[86px] top-[22px] block size-2 rounded-full"
            style={{ background: WALL }}
          />
          <p className="text-[9px] tracking-[0.16em]" style={{ color: RED }}>
            ACC. {work.acc}
          </p>
          <p className="mt-1 text-[11px] leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
            {work.title}
          </p>
        </div>
      </div>

      <figcaption className="mt-8">
        <p className="text-[9px] tracking-[0.2em] opacity-60">{work.medium}</p>
        <p className="text-[9px] tracking-[0.2em] opacity-60">{work.dims}</p>
      </figcaption>
    </figure>
  );
}

/**
 * The work inside the frame.
 *
 * Each is a stylised version of the project's actual output — a similarity
 * scatter, a cluster plot — so the "art" is the analysis rather than
 * decoration. Positions come from a small deterministic PRNG: Math.random
 * would give the build and any later render different layouts.
 */
function WorkArt({ kind }: { kind: "scatter" | "clusters" | "none" }) {
  // Mulberry32 — tiny, seeded, good enough for scattering dots.
  const rng = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  if (kind === "none") {
    return (
      <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => (
          <line
            key={i}
            x1={-20 + i * 18}
            y1={0}
            x2={10 + i * 18}
            y2={125}
            stroke="#FFFFFF"
            strokeWidth="0.5"
            opacity="0.12"
          />
        ))}
      </svg>
    );
  }

  if (kind === "clusters") {
    const centres = [
      [32, 40, "#8FE3B8"],
      [66, 62, "#E8D68A"],
      [42, 92, "#9FC4E8"],
    ] as const;
    return (
      <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full" aria-hidden>
        {centres.map(([cx, cy, col], ci) => {
          const r = rng(ci * 97 + 11);
          return (
            <g key={ci}>
              <circle cx={cx} cy={cy} r={17} fill={col} opacity="0.07" />
              {Array.from({ length: 22 }, (_, i) => (
                <circle
                  key={i}
                  cx={cx + (r() - 0.5) * 26}
                  cy={cy + (r() - 0.5) * 26}
                  r={1.1}
                  fill={col}
                  opacity="0.85"
                />
              ))}
            </g>
          );
        })}
      </svg>
    );
  }

  const r = rng(7);
  return (
    <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full" aria-hidden>
      <line x1="12" y1="112" x2="90" y2="30" stroke="#F3C9CE" strokeWidth="0.6" opacity="0.5" />
      {Array.from({ length: 48 }, (_, i) => {
        const x = 10 + r() * 80;
        // Points hug the trend line with a little spread.
        const y = 112 - (x - 12) * 1.05 + (r() - 0.5) * 26;
        return (
          <circle
            key={i}
            cx={x}
            cy={Math.max(8, Math.min(118, y))}
            r={1.2}
            fill="#F3C9CE"
            opacity={0.55 + r() * 0.45}
          />
        );
      })}
    </svg>
  );
}

/* ── Stencilled crate ─────────────────────────────────────────────── */

function Crate({ name, count, note }: { name: string; count: string; note: string }) {
  return (
    <article
      className="relative p-5 transition-transform duration-500 hover:-translate-y-1"
      style={{
        background: `linear-gradient(180deg, ${CRATE} 0%, #6E5435 100%)`,
        border: "2px solid #4A3A24",
        boxShadow: "0 18px 30px -20px #000",
      }}
    >
      {/* Batten boards. Kept to the very top and bottom edges — at bottom-4
          the lower batten ran straight through the stencil note. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-2.5" style={{ background: "rgba(0,0,0,.18)" }} />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-2.5" style={{ background: "rgba(0,0,0,.18)" }} />

      <p className="relative text-[13px] tracking-[0.28em]" style={{ color: "#1F1710" }}>
        {name}
      </p>
      <p className="relative mt-1 text-[9px] tracking-[0.22em]" style={{ color: "#3A2C1B" }}>
        {count}
      </p>
      {/* Stencil mark. Dark ink on a light plate — red-on-brown was
          effectively invisible. */}
      <p
        className="relative mt-6 inline-block px-2 py-1 text-[9px] tracking-[0.2em]"
        style={{
          background: "rgba(240,232,214,.92)",
          border: `1.5px solid ${RED}`,
          color: RED,
          transform: "rotate(-2deg)",
        }}
      >
        {note}
      </p>
    </article>
  );
}
