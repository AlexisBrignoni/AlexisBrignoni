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
  {
    slug: "workbook",
    n: "04",
    name: "WORKBOOK",
    line: "The site is a spreadsheet — formula bar, selected cell, sheet tabs.",
    note: "Everyone who might hire you lives in spreadsheets, so it reads instantly to a recruiter and lands as a joke with an analyst. The only format where putting your outcomes in a literal table is the right call.",
    bg: "#FCFCFB",
    ink: "#13161A",
  },
  {
    slug: "model-card",
    n: "05",
    name: "MODEL CARD",
    line: "You, documented in the format ML teams use to release a model.",
    note: "Intended Use, Evaluation, Limitations. The Limitations section is the weapon — nobody volunteers weaknesses, and this format makes doing so look like rigour. Wit lands with ML people; still readable to everyone else.",
    bg: "#0C0F11",
    ink: "#B8FF3C",
  },
  {
    slug: "shelf",
    n: "07",
    name: "SHELF",
    line: "A bookshop. Every section is a book, spine out, on a wooden shelf.",
    note: "Built entirely in CSS — no illustration to commission. The shelf-talker card taped under the staff pick is the detail that makes it a bookshop rather than a bookshelf.",
    bg: "#2B211A",
    ink: "#C9A55C",
  },
  {
    slug: "character",
    n: "08",
    name: "CHARACTER SELECT",
    line: "An RPG character sheet. Stat bars, skill tree, quest log.",
    note: "A stat bar says how good at what relative to what else in one glance, which a skills list cannot. The skill tree makes the textiles degree a root node the rest depends on, not a gap to explain away.",
    bg: "#070A0F",
    ink: "#4DE1FF",
  },
  {
    slug: "one-sheet",
    n: "09",
    name: "ONE SHEET",
    line: "A film poster, then a lobby of them. Laurels, halftone, billing block.",
    note: "The billing block is what sells it — squashed condensed caps in the industry's fixed credit order, set deliberately too small to read. Poster art is pure geometry, nothing to license.",
    bg: "#08070A",
    ink: "#E8B24C",
  },
  {
    slug: "os",
    n: "12",
    name: "BRIGNONI OS",
    line: "Chosen direction. A modern desktop — glass, coral, ⌘K Spotlight.",
    note: "Current-generation desktop grammar with coral and pink accents. Real interactivity: Spotlight filters live, selection drives a Get Info pane, the dock magnifies. Every icon drawn from scratch — no vendor logo, icons, fonts or product names.",
    bg: "#FB8FA2",
    ink: "#2A0F2E",
  },
  {
    slug: "desktop",
    n: "10",
    name: "DESKTOP (RETRO)",
    line: "The 90s take on the same idea. Windows, pixel icons, a walking guide.",
    note: "The file listing with Name/Kind/Size/Modified is what creates the 'archive' feeling — a grid says look at these, a directory says there is more of this. BIT the robot lives here; an OS assistant is the one place a walking helper is native.",
    bg: "#2C5A5E",
    ink: "#D8D4CB",
  },
  {
    slug: "vault",
    n: "11",
    name: "VAULT",
    line: "Not the gallery — the storage room behind it. Racks, crates, tags.",
    note: "A gallery shows what someone chose to display; storage implies a collection the display was selected from. With three projects, that implication is worth a lot. Mesh, crates and condition tags are all CSS.",
    bg: "#3A3835",
    ink: "#EDE7D9",
  },
  {
    slug: "catalog",
    n: "06",
    name: "CATALOG",
    line: "Typed library cards on manila stock. Punch holes, date stamps.",
    note: "The analogue one — no screen metaphor anywhere. Entirely set in a typewriter face, which is most of why it looks like nothing else. Warm and physical rather than designed-on-a-screen.",
    bg: "#DDD0B4",
    ink: "#1B1813",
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
