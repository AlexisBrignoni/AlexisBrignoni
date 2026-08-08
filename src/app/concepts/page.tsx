import Link from "next/link";
import type { Route } from "next";
import { archivo } from "@/lib/concept-fonts";

export const metadata = { title: "Concepts" };

/**
 * Concept index.
 *
 * Three directions, built far enough to judge. These are throwaway — once a
 * direction is chosen, the winner's language gets applied to the real site
 * and this whole folder is deleted.
 */
const CONCEPTS = [
  {
    slug: "loom",
    n: "01",
    name: "LOOM",
    line: "Your name woven as damask. Palette dyed from the dye garden.",
    note: "Chosen direction. Data and textiles are the same grid — the Jacquard loom is the ancestor of the punch card. The figure is differentiated by weave structure, not colour, so it stays quiet; the palette switcher picks a dyestuff rather than a hex value.",
    bg: "#F8F1EC",
    ink: "#3B2530",
  },
  {
    slug: "pattern",
    n: "02",
    name: "PATTERN",
    line: "The site as a garment tech pack — grainlines, notches, spec tables.",
    note: "Borrows fashion-production drafting language to say 'precision'. Distinctive but still legible as rigour, so it stays safe with conservative employers.",
    bg: "#F1ECE2",
    ink: "#17150F",
  },
  {
    slug: "colorway",
    n: "03",
    name: "COLORWAY",
    line: "Four full-bleed colour panels. Type at an almost rude scale.",
    note: "No metaphor, pure conviction — a campaign site. Highest recall, highest risk: it says taste, not rigour, so the case studies have to carry that alone.",
    bg: "#7E2113",
    ink: "#F7E3C9",
  },
];

export default function ConceptsIndex() {
  return (
    <div
      className={`${archivo.variable} min-h-screen bg-[#101010] px-6 py-16 text-[#F0EBE1] sm:px-10`}
    >
      <p className="font-mono text-[10px] tracking-[0.2em] opacity-55">
        DIRECTION STUDIES — PICK ONE, I&rsquo;LL BUILD IT OUT PROPERLY
      </p>

      <h1
        className="mt-8 text-[13vw] leading-[0.85] tracking-[-0.03em] sm:text-[7vw]"
        style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
      >
        THREE WAYS
        <br />
        TO NOT BE BORING
      </h1>

      <ul className="mt-20">
        {CONCEPTS.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/concepts/${c.slug}` as Route}
              className="group grid grid-cols-12 items-start gap-x-6 gap-y-4 border-t border-white/15 py-8 transition-colors hover:bg-white/[0.04]"
            >
              <span className="col-span-2 font-mono text-[10px] tracking-[0.2em] opacity-55 sm:col-span-1">
                {c.n}
              </span>

              <div className="col-span-10 sm:col-span-4">
                <span
                  className="text-4xl tracking-tight sm:text-5xl"
                  style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
                >
                  {c.name}
                </span>
                <p className="mt-2 text-sm opacity-75">{c.line}</p>
              </div>

              <p className="col-span-12 text-sm leading-relaxed opacity-55 sm:col-span-5">
                {c.note}
              </p>

              {/* Colourway chip so the palette is visible before you click. */}
              <span
                className="col-span-12 flex h-10 items-center justify-center sm:col-span-2"
                style={{ background: c.bg, color: c.ink, outline: "1px solid rgba(255,255,255,.2)" }}
              >
                <span className="font-mono text-[9px] tracking-[0.2em]">VIEW →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-20 border-t border-white/15 pt-8">
        <Link
          href="/"
          className="font-mono text-[10px] tracking-[0.2em] opacity-55 underline-offset-4 hover:underline hover:opacity-100"
        >
          ← THE SAFE VERSION (WHAT I BUILT FIRST)
        </Link>
      </div>
    </div>
  );
}
