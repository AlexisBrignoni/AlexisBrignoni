import Link from "next/link";
import { silkscreen } from "@/lib/concept-fonts";
import { Companion } from "@/components/concepts/companion";

export const metadata = { title: "Concept — Desktop" };

/**
 * CONCEPT 10 — DESKTOP
 *
 * A fictional operating system. Not a clone of anyone's — its own palette,
 * its own chrome — but built from the grammar everyone already reads: a menu
 * bar, desktop icons, overlapping windows with title bars, a file list with
 * Name / Kind / Size / Modified columns.
 *
 * That file list is the "stored" feeling doing its work. A portfolio grid
 * says "look at these". A directory listing says "this is an archive, and
 * there is more of it" — which is a much better implication to leave with
 * someone who is deciding whether to book a call.
 *
 * BIT, the guide, lives down on the desktop. An OS assistant is the one
 * context where a walking helper is native rather than bolted on.
 */

const BORDER = "#17161A";
const CHROME = "#D8D4CB";
const LIGHT = "#FFFFFF";
const SHADE = "#8C877D";
const CONTENT = "#F7F5EF";
const DESK = "#2C5A5E";
const ACCENT = "#3B5BDB";
const INK = "#17161A";
const MUTED = "#6C675E";

export default function DesktopConcept() {
  return (
    <div
      className={`${silkscreen.variable} relative min-h-screen overflow-hidden`}
      style={{
        background: DESK,
        // 1-bit dither. Two offset dot grids read as a classic desktop
        // pattern without shipping an image.
        backgroundImage:
          "radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px), radial-gradient(rgba(0,0,0,.10) 1px, transparent 1px)",
        backgroundSize: "6px 6px, 6px 6px",
        backgroundPosition: "0 0, 3px 3px",
        color: INK,
      }}
    >
      <MenuBar />

      <div className="relative mx-auto max-w-6xl px-4 pb-56 pt-8 sm:px-8">
        {/* ── Desktop icons ─────────────────────────────────────────── */}
        <div className="absolute right-4 top-8 flex flex-col gap-5 sm:right-8">
          <DesktopIcon label="Brignoni HD" kind="disk" />
          <DesktopIcon label="Résumé.pdf" kind="doc" />
          <DesktopIcon label="Contact.app" kind="app" />
          <DesktopIcon label="Failures" kind="trash" />
        </div>

        {/* ── Windows ───────────────────────────────────────────────── */}
        <div className="max-w-3xl space-y-5">
          <Window title="Selected Work" width="100%">
            <FileList />
          </Window>

          <div className="flex flex-wrap gap-5">
            <Window title="about_me.txt" width="360px">
              <div className="p-4 text-[12px] leading-[1.75]" style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}>
                <p>
                  Data scientist. MS in Data Science &amp; Analytics, BS in
                  Fashion &amp; Textile Technology.
                </p>
                <p className="mt-3">
                  I do the whole arc — acquisition, cleaning, modelling — and
                  the part most pipelines skip: turning the result into
                  something a stakeholder will act on.
                </p>
                <p className="mt-3" style={{ color: MUTED }}>
                  ▌
                </p>
              </div>
            </Window>

            <Window title="results.chart" width="290px">
              <ResultsChart />
            </Window>
          </div>
        </div>

        <p
          className="mt-10 text-[10px]"
          style={{ fontFamily: "var(--font-silkscreen)", color: "rgba(255,255,255,.55)" }}
        >
          <Link href="/concepts" className="underline-offset-4 hover:underline">
            ← ALL CONCEPTS
          </Link>
        </p>
      </div>

      <Companion
        accent={ACCENT}
        body={CHROME}
        dark={BORDER}
        lines={[
          "Double-click Selected Work — the recommender is the one to read first.",
          "results.chart is real. The baselines are in the tooltip.",
          "Failures isn't a trash can. There's a project in there worth opening.",
          "Contact.app just opens your mail client. No form, no tracking.",
        ]}
      />
    </div>
  );
}

/* ── OS chrome ────────────────────────────────────────────────────── */

function MenuBar() {
  return (
    <div
      className="sticky top-0 z-30 flex items-center gap-5 px-3 py-1.5"
      style={{
        background: CHROME,
        borderBottom: `2px solid ${BORDER}`,
        fontFamily: "var(--font-silkscreen)",
        fontSize: 10,
      }}
    >
      <span style={{ color: ACCENT }}>◆</span>
      <span className="font-bold">BRIGNONI OS</span>
      {["File", "Edit", "View", "Special"].map((m) => (
        <span key={m} className="hidden sm:inline">
          {m}
        </span>
      ))}
      <span className="ml-auto">3:41 PM</span>
    </div>
  );
}

function Window({
  title,
  width,
  children,
}: {
  title: string;
  width: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        width,
        maxWidth: "100%",
        background: CHROME,
        border: `2px solid ${BORDER}`,
        // Hard offset shadow, not a blur — blurred shadows are the fastest
        // way to make a retro GUI look like a 2015 web app.
        boxShadow: `4px 4px 0 rgba(0,0,0,.45)`,
      }}
    >
      <div
        className="flex items-center gap-2 px-2 py-1.5"
        style={{ borderBottom: `2px solid ${BORDER}` }}
      >
        <span
          className="block size-3 shrink-0"
          style={{ background: LIGHT, border: `2px solid ${BORDER}` }}
        />
        {/* Title-bar stripes, the classic "this window is active" signal */}
        <span
          className="h-3 flex-1"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, ${BORDER} 0 1px, transparent 1px 3px)`,
            opacity: 0.55,
          }}
        />
        <span
          className="px-2 text-[10px] whitespace-nowrap"
          style={{ fontFamily: "var(--font-silkscreen)", background: CHROME }}
        >
          {title}
        </span>
        <span
          className="h-3 flex-1"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, ${BORDER} 0 1px, transparent 1px 3px)`,
            opacity: 0.55,
          }}
        />
        <span
          className="block size-3 shrink-0"
          style={{ background: LIGHT, border: `2px solid ${BORDER}` }}
        />
      </div>

      <div style={{ background: CONTENT }}>{children}</div>
    </section>
  );
}

/* ── The archive listing ──────────────────────────────────────────── */

function FileList() {
  const files = [
    ["cosmetics_recommender", "Project", "2024-11-04", "1.2 MB", "doc"],
    ["food_product_clustering", "Project", "2023-06-18", "884 KB", "doc"],
    ["stakeholder_translations", "Folder", "2025-02-27", "—", "folder"],
    ["failed_experiments", "Folder", "2025-01-09", "—", "folder"],
    ["curriculum_vitae", "PDF", "2026-01-02", "204 KB", "doc"],
  ] as const;

  return (
    <div style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}>
      <div
        className="grid gap-2 px-3 py-1.5 text-[10px]"
        style={{
          gridTemplateColumns: "1fr 90px 110px 70px",
          borderBottom: `2px solid ${BORDER}`,
          background: CHROME,
        }}
      >
        <span>Name</span>
        <span>Kind</span>
        <span>Modified</span>
        <span className="text-right">Size</span>
      </div>

      {files.map(([name, kind, mod, size, icon], i) => (
        <div
          key={name}
          className="grid items-center gap-2 px-3 py-2 text-[12px]"
          style={{
            gridTemplateColumns: "1fr 90px 110px 70px",
            borderBottom: `1px solid ${SHADE}44`,
            background: i === 0 ? ACCENT : "transparent",
            color: i === 0 ? "#fff" : INK,
          }}
        >
          <span className="flex min-w-0 items-center gap-2">
            <MiniIcon kind={icon} on={i === 0} />
            <span className="truncate">{name}</span>
          </span>
          <span className="text-[11px]">{kind}</span>
          <span className="text-[11px]">{mod}</span>
          <span className="text-right text-[11px]">{size}</span>
        </div>
      ))}

      <div
        className="px-3 py-1.5 text-[10px]"
        style={{ borderTop: `2px solid ${BORDER}`, background: CHROME, color: MUTED }}
      >
        5 items · 2 folders · 41.2 MB available
      </div>
    </div>
  );
}

function MiniIcon({ kind, on }: { kind: string; on: boolean }) {
  const stroke = on ? "#fff" : BORDER;
  const fill = on ? ACCENT : "#EDE9DF";
  if (kind === "folder") {
    return (
      <svg width="14" height="12" viewBox="0 0 14 12" className="shrink-0">
        <path d="M1 3V2h4l1 1h7v8H1z" fill={fill} stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" className="shrink-0">
      <path d="M1 1h7l3 3v9H1z" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <path d="M8 1v3h3" fill="none" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

/* ── Desktop icons ────────────────────────────────────────────────── */

function DesktopIcon({ label, kind }: { label: string; kind: string }) {
  return (
    <div className="flex w-[86px] flex-col items-center gap-1.5 text-center">
      <BigIcon kind={kind} />
      <span
        className="px-1 text-[9px] leading-tight"
        style={{
          fontFamily: "var(--font-silkscreen)",
          background: "rgba(0,0,0,.35)",
          color: "#fff",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function BigIcon({ kind }: { kind: string }) {
  const common = { stroke: BORDER, strokeWidth: 2 };
  if (kind === "disk") {
    return (
      <svg width="42" height="38" viewBox="0 0 42 38">
        <rect x="3" y="6" width="36" height="26" rx="2" fill={CHROME} {...common} />
        <rect x="9" y="12" width="24" height="9" fill={ACCENT} {...common} strokeWidth={1.5} />
        <rect x="3" y="32" width="36" height="4" fill={SHADE} {...common} strokeWidth={1.5} />
      </svg>
    );
  }
  if (kind === "app") {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40">
        <rect x="4" y="4" width="32" height="32" rx="6" fill={ACCENT} {...common} />
        <path d="M11 25l7-9 5 6 3-4 4 7z" fill={CONTENT} />
        <circle cx="14" cy="13" r="2.6" fill={CONTENT} />
      </svg>
    );
  }
  if (kind === "trash") {
    return (
      <svg width="34" height="40" viewBox="0 0 34 40">
        <path d="M6 10h22l-2 26H8z" fill={CHROME} {...common} />
        <rect x="3" y="5" width="28" height="5" rx="1.5" fill={SHADE} {...common} />
        <path d="M13 16v14M21 16v14" stroke={BORDER} strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg width="32" height="40" viewBox="0 0 32 40">
      <path d="M3 3h18l8 8v26H3z" fill={CONTENT} {...common} />
      <path d="M21 3v8h8" fill="none" {...common} />
      <path d="M8 20h16M8 25h16M8 30h10" stroke={SHADE} strokeWidth="1.8" />
    </svg>
  );
}

/* ── A chart in a window ──────────────────────────────────────────── */

function ResultsChart() {
  const bars = [
    ["P@10", 41, 31],
    ["COV", 78, 44],
    ["CST", 62, 38],
  ] as const;

  return (
    <div className="p-4">
      <svg viewBox="0 0 250 130" className="w-full" role="img" aria-label="Results versus baseline">
        {[0, 25, 50, 75, 100].map((g) => (
          <line key={g} x1="30" y1={110 - g} x2="240" y2={110 - g} stroke={SHADE} strokeWidth="0.5" opacity="0.5" />
        ))}
        {bars.map(([label, val, base], i) => {
          const x = 46 + i * 66;
          return (
            <g key={label}>
              <rect x={x} y={110 - base} width="18" height={base} fill={SHADE} stroke={BORDER} strokeWidth="1.5" />
              <rect x={x + 20} y={110 - val} width="18" height={val} fill={ACCENT} stroke={BORDER} strokeWidth="1.5" />
              <text
                x={x + 19}
                y={124}
                textAnchor="middle"
                fontSize="9"
                fill={INK}
                style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-[10px]" style={{ color: MUTED, fontFamily: "var(--font-jetbrains-mono, monospace)" }}>
        ■ baseline &nbsp; <span style={{ color: ACCENT }}>■</span> result
      </p>
    </div>
  );
}
