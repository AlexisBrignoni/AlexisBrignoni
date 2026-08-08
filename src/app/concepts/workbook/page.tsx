import Link from "next/link";
import { archivo } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Workbook" };

/**
 * CONCEPT 04 — WORKBOOK
 *
 * Premise: the site *is* a spreadsheet. Not a screenshot of one — a designed
 * object that uses the spreadsheet's grammar: a formula bar, column letters,
 * a selected cell with its fill handle, sheet tabs along the bottom.
 *
 * Why it works for this specific person: everyone who would ever hire her
 * lives in spreadsheets, so it is instantly readable to a recruiter *and* a
 * quiet joke to an analyst. It is also the only portfolio format where
 * putting your outcomes in a literal table is the correct design decision
 * rather than a lazy one.
 *
 * The discipline that keeps it from looking like an Excel clone: oversized
 * type in the content cells, tall rows, and almost no chrome.
 */

const GRID = "#DBDFE4";
const INK = "#13161A";
const MUTED = "#6B7480";
const PAPER = "#FCFCFB";
const HEADER = "#F0F2F5";
const SELECT = "#2F5BFF";
const MARK = "#FFE45C";

const COLUMNS = ["A", "B", "C", "D", "E", "F", "G"];

export default function WorkbookConcept() {
  return (
    <div
      className={`${archivo.variable} min-h-screen`}
      style={{ background: PAPER, color: INK }}
    >
      {/* ── Formula bar ─────────────────────────────────────────────── */}
      <div
        className="sticky top-0 z-20 flex items-stretch"
        style={{ background: HEADER, borderBottom: `1px solid ${GRID}` }}
      >
        <div
          className="grid w-[110px] shrink-0 place-items-center font-mono text-[11px]"
          style={{ borderRight: `1px solid ${GRID}`, color: MUTED }}
        >
          A1
        </div>
        <div className="flex flex-1 items-center gap-2 px-4 py-2.5">
          <span className="font-mono text-[11px]" style={{ color: MUTED }}>
            fx
          </span>
          <span className="font-mono text-[12px]">
            =PROFILE(<em style={{ color: SELECT }}>&quot;Alexis Brignoni&quot;</em>,
            &quot;Data Scientist&quot;, status:&quot;available&quot;)
          </span>
        </div>
      </div>

      {/* ── Column headers ──────────────────────────────────────────── */}
      <Row header>
        <Gutter header> </Gutter>
        {COLUMNS.map((c) => (
          <Cell key={c} header>
            {c}
          </Cell>
        ))}
      </Row>

      {/* ── The name, as the selected cell ──────────────────────────── */}
      <Row>
        <Gutter>1</Gutter>
        <div
          className="relative col-span-5 flex items-center px-5 py-9"
          style={{ borderRight: `1px solid ${GRID}`, outline: `2px solid ${SELECT}`, outlineOffset: -2 }}
        >
          <h1
            className="text-[8vw] leading-[0.9] tracking-[-0.035em] sm:text-[5.2vw]"
            style={{ fontFamily: "var(--font-archivo)", fontWeight: 800 }}
          >
            Alexis Brignoni
          </h1>
          {/* The fill handle — the one detail that makes it read as a real
              selection rather than a box with a blue border. */}
          <span
            aria-hidden
            className="absolute -bottom-[4px] -right-[4px] block size-2"
            style={{ background: SELECT, border: `1.5px solid ${PAPER}` }}
          />
        </div>
        <Cell />
        <Cell />
      </Row>

      <Row>
        <Gutter>2</Gutter>
        <Cell>Data Scientist &amp; Analytics</Cell>
        <Cell>Buffalo, NY</Cell>
        <Cell>
          <span
            className="px-1.5 py-0.5 font-mono text-[11px]"
            style={{ background: MARK }}
          >
            AVAILABLE
          </span>
        </Cell>
        <Cell>MS + BS</Cell>
        <Cell />
        <Cell />
        <Cell />
      </Row>

      <Row>
        <Gutter>3</Gutter>
        <div
          className="col-span-6 px-5 py-6 text-[17px] leading-relaxed"
          style={{ borderRight: `1px solid ${GRID}` }}
        >
          I turn messy data into decisions people actually make — and I write
          the sentence that gets it approved.
        </div>
        <Cell />
      </Row>

      <Spacer n={4} />

      {/* ── Work, as an actual table ────────────────────────────────── */}
      <Row>
        <Gutter>5</Gutter>
        <div
          className="col-span-7 px-5 py-3 font-mono text-[11px] tracking-[0.14em]"
          style={{ color: MUTED }}
        >
          SELECTED WORK
        </div>
      </Row>

      <Row>
        <Gutter>6</Gutter>
        {["PROJECT", "YEAR", "METHOD", "STACK", "OUTCOME", "Δ", "LINK"].map(
          (h) => (
            <Cell key={h} colHead>
              {h}
            </Cell>
          ),
        )}
      </Row>

      {[
        ["Cosmetics Recommender", "2024", "Collaborative filtering", "Python", "Precision@10", "+31%", "→"],
        ["Food Product Clustering", "2023", "k-means / PCA", "Python, R", "Silhouette", "0.62", "→"],
        ["Next project", "—", "—", "—", "—", "—", "→"],
      ].map((row, i) => (
        <Row key={i} hover>
          <Gutter>{7 + i}</Gutter>
          {row.map((v, j) => (
            <Cell key={j} numeric={j === 5} strong={j === 0}>
              {j === 5 && v !== "—" ? (
                <span style={{ color: SELECT }}>{v}</span>
              ) : (
                v
              )}
            </Cell>
          ))}
        </Row>
      ))}

      <Spacer n={10} />

      {/* ── Contact as a formula ────────────────────────────────────── */}
      <Row>
        <Gutter>11</Gutter>
        <div
          className="col-span-7 px-5 py-8"
          style={{ borderRight: `1px solid ${GRID}` }}
        >
          <p className="font-mono text-[11px]" style={{ color: MUTED }}>
            =HYPERLINK(
          </p>
          <a
            href="mailto:alexisbrignoni@gmail.com"
            className="font-mono text-[clamp(18px,3vw,34px)] underline decoration-2 underline-offset-4"
            style={{ color: SELECT }}
          >
            &quot;alexisbrignoni@gmail.com&quot;
          </a>
          <p className="font-mono text-[11px]" style={{ color: MUTED }}>
            , &quot;Let&apos;s talk&quot;)
          </p>
        </div>
      </Row>

      <Spacer n={12} />
      <Spacer n={13} />

      {/* ── Sheet tabs ──────────────────────────────────────────────── */}
      <div
        className="sticky bottom-0 flex items-stretch gap-0 overflow-x-auto"
        style={{ background: HEADER, borderTop: `1px solid ${GRID}` }}
      >
        {["Profile", "Work", "Experience", "Education", "Contact"].map(
          (tab, i) => (
            <span
              key={tab}
              className="whitespace-nowrap px-5 py-2.5 font-mono text-[11px]"
              style={{
                borderRight: `1px solid ${GRID}`,
                background: i === 0 ? PAPER : "transparent",
                color: i === 0 ? INK : MUTED,
                borderTop: i === 0 ? `2px solid ${SELECT}` : "2px solid transparent",
              }}
            >
              {tab}
            </span>
          ),
        )}
        <Link
          href="/concepts"
          className="ml-auto whitespace-nowrap px-5 py-2.5 font-mono text-[11px] underline-offset-4 hover:underline"
          style={{ color: MUTED }}
        >
          ← ALL CONCEPTS
        </Link>
      </div>
    </div>
  );
}

/* ── Grid primitives ──────────────────────────────────────────────── */

function Row({
  children,
  header,
  hover,
}: {
  children: React.ReactNode;
  header?: boolean;
  hover?: boolean;
}) {
  return (
    <div
      className={`grid ${hover ? "transition-colors hover:bg-[#F5F8FF]" : ""}`}
      style={{
        // Column A is wider: it holds project names, and a spreadsheet
        // that truncates the one column you came to read is authentic in
        // exactly the wrong way.
        gridTemplateColumns: "44px 1.7fr repeat(6, minmax(0, 1fr))",
        borderBottom: `1px solid ${GRID}`,
        background: header ? HEADER : undefined,
      }}
    >
      {children}
    </div>
  );
}

function Gutter({
  children,
  header,
}: {
  children?: React.ReactNode;
  header?: boolean;
}) {
  return (
    <div
      className="grid place-items-center py-3 font-mono text-[11px]"
      style={{
        borderRight: `1px solid ${GRID}`,
        color: MUTED,
        background: HEADER,
      }}
    >
      {header ? "" : children}
    </div>
  );
}

function Cell({
  children,
  header,
  colHead,
  numeric,
  strong,
}: {
  children?: React.ReactNode;
  header?: boolean;
  colHead?: boolean;
  numeric?: boolean;
  strong?: boolean;
}) {
  return (
    <div
      className={`truncate px-5 py-3 ${
        header || colHead ? "font-mono text-[11px] tracking-[0.1em]" : "text-[14px]"
      } ${numeric ? "text-right tabular-nums" : ""}`}
      style={{
        borderRight: `1px solid ${GRID}`,
        color: header || colHead ? MUTED : INK,
        fontWeight: strong ? 600 : undefined,
        textAlign: header ? "center" : undefined,
      }}
    >
      {children}
    </div>
  );
}

/** An empty spreadsheet row — the whitespace of this design language. */
function Spacer({ n }: { n: number }) {
  return (
    <Row>
      <Gutter>{n}</Gutter>
      {COLUMNS.map((c) => (
        <Cell key={c} />
      ))}
    </Row>
  );
}
