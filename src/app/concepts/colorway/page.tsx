import Link from "next/link";
import { syne } from "@/lib/concept-fonts";
import { ColorwayRail } from "@/components/concepts/colorway-rail";

export const metadata = { title: "Concept — Colorway" };

/**
 * CONCEPT 03 — COLORWAY
 *
 * Premise: no metaphor, no cleverness — just conviction. A fashion house
 * campaign site: four full-bleed colour panels, type at a scale that is
 * almost rude, and nothing else on screen. Every panel is one idea.
 *
 * This is the highest-risk, highest-recall option. It says "I have taste and
 * I'm not nervous", which for a data scientist is a genuinely differentiated
 * message. It says nothing about rigour, so the case studies underneath have
 * to carry that weight on their own.
 */

const SWATCHES = [
  { id: "cw-raw", label: "01 RAW", color: "#0E0E0C", ink: "#F3EFE6" },
  { id: "cw-madder", label: "02 MADDER", color: "#7E2113", ink: "#F7E3C9" },
  { id: "cw-indigo", label: "03 INDIGO", color: "#16233F", ink: "#E8ECF5" },
  { id: "cw-bone", label: "04 BONE", color: "#E5DFD1", ink: "#17150F" },
];

export default function ColorwayConcept() {
  return (
    // overflow-x-hidden is a backstop: type this large is one bad line away
    // from dragging a horizontal scrollbar across the whole document.
    <div className={`${syne.variable} overflow-x-hidden`}>
      <ColorwayRail swatches={SWATCHES} />

      {/* ── 01 RAW — the name ───────────────────────────────────────── */}
      <Panel id="cw-raw" bg="#0E0E0C" ink="#F3EFE6">
        <Kicker ink="#FF4A1C">DATA SCIENTIST — BUFFALO, NY</Kicker>
        <Giant>
          ALEXIS
          <br />
          BRIG
          <span style={{ color: "#FF4A1C" }}>NONI</span>
        </Giant>
        <Foot>
          <span>AVAILABLE FOR HIRE</span>
          <span>SCROLL ↓</span>
        </Foot>
      </Panel>

      {/* ── 02 MADDER — the claim ───────────────────────────────────── */}
      <Panel id="cw-madder" bg="#7E2113" ink="#F7E3C9">
        <Kicker ink="#F7E3C9">01 — THE CLAIM</Kicker>
        <Statement>
          I don&rsquo;t build models.
          <br />
          I build the <em className="not-italic underline decoration-2 underline-offset-8">argument</em> that
          <br />
          makes someone act.
        </Statement>
        <Foot>
          <span>MS DATA SCIENCE &amp; ANALYTICS</span>
          <span>BS FASHION &amp; TEXTILE TECHNOLOGY</span>
        </Foot>
      </Panel>

      {/* ── 03 INDIGO — the work ────────────────────────────────────── */}
      <Panel id="cw-indigo" bg="#16233F" ink="#E8ECF5">
        <Kicker ink="#C8FF4D">02 — SELECTED WORK</Kicker>
        <ul className="w-full">
          {[
            ["01", "COSMETICS RECOMMENDER", "2024"],
            ["02", "FOOD PRODUCT CLUSTERING", "2023"],
            ["03", "NEXT", "—"],
          ].map(([n, title, year]) => (
            <li
              key={n}
              className="group flex items-baseline justify-between gap-6 border-t py-5"
              style={{ borderColor: "rgba(232,236,245,.28)" }}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] opacity-60">
                {n}
              </span>
              <span
                className="flex-1 text-[7vw] leading-[0.95] tracking-[-0.02em] transition-colors duration-300 group-hover:text-[#C8FF4D] sm:text-[4.4vw]"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
              >
                {title}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] opacity-60">
                {year}
              </span>
            </li>
          ))}
        </ul>
        <Foot>
          <span>FULL CASE STUDIES INSIDE</span>
          <span>03/04</span>
        </Foot>
      </Panel>

      {/* ── 04 BONE — the ask ───────────────────────────────────────── */}
      <Panel id="cw-bone" bg="#E5DFD1" ink="#17150F">
        <Kicker ink="#7E2113">03 — CONTACT</Kicker>
        {/* Five characters on the longest line, so it can run much larger. */}
        <Giant vw={17}>
          LET&rsquo;S
          <br />
          WORK
        </Giant>
        <Foot>
          <a href="mailto:alexisbrignoni@gmail.com" className="underline underline-offset-4">
            ALEXISBRIGNONI@GMAIL.COM
          </a>
          <Link href="/concepts" className="underline underline-offset-4">
            ← ALL CONCEPTS
          </Link>
        </Foot>
      </Panel>
    </div>
  );
}

/* ── Panel primitives ─────────────────────────────────────────────── */

function Panel({
  id,
  bg,
  ink,
  children,
}: {
  id: string;
  bg: string;
  ink: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="flex min-h-screen flex-col justify-between px-6 py-10 sm:px-12 sm:py-14"
      style={{ background: bg, color: ink }}
    >
      {children}
    </section>
  );
}

function Kicker({ children, ink }: { children: React.ReactNode; ink: string }) {
  return (
    <p
      className="font-mono text-[10px] tracking-[0.22em]"
      style={{ color: ink }}
    >
      {children}
    </p>
  );
}

/**
 * Type at the largest scale the viewport will take.
 *
 * `vw` has to be set against the *longest* line. Measured from the render,
 * Syne ExtraBold caps advance almost a full 1em each — so an 8-character word
 * like BRIGNONI needs ~8em and clips anywhere above ~11vw. Set this per panel
 * from the longest line's character count: vw ≈ 88 / chars.
 */
function Giant({
  children,
  vw = 11,
}: {
  children: React.ReactNode;
  vw?: number;
}) {
  return (
    <h1
      className="my-auto py-10 leading-[0.82] tracking-[-0.045em]"
      style={{
        fontFamily: "var(--font-syne)",
        fontWeight: 800,
        fontSize: `${vw}vw`,
      }}
    >
      {children}
    </h1>
  );
}

function Statement({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="my-auto py-10 text-[9vw] leading-[1.02] tracking-[-0.03em] sm:text-[5.6vw]"
      style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
    >
      {children}
    </p>
  );
}

function Foot({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] opacity-80">
      {children}
    </div>
  );
}
