import Link from "next/link";
import { rajdhani } from "@/lib/concept-fonts";

export const metadata = { title: "Concept — Character Select" };

/**
 * CONCEPT 08 — CHARACTER SELECT
 *
 * An RPG character sheet. Portrait, class, level, stat bars, a skill tree
 * with the actual prerequisite edges drawn, equipment slots, and a quest log
 * where the quests are the projects and the rewards are the metrics.
 *
 * Why it isn't just a gag: a stat bar communicates "how good, at what,
 * relative to what else" in one glance, which is precisely the thing a
 * skills list fails to do. And the skill tree is the only layout that shows
 * a career as *prerequisites* rather than as a list of dates — the textiles
 * degree becomes a visible root node instead of an unexplained detour.
 *
 * The game-HUD look is built from clipped corners, 1px cyan rules, and glow.
 * No sprites, no assets.
 */

const BG = "#070A0F";
const PANEL = "#0E141D";
const EDGE = "#1E3A4C";
const CYAN = "#4DE1FF";
const AMBER = "#FFC24D";
const INK = "#DCE8F0";
const MUTED = "#6C8496";

/** Angled corners — the single cheapest way to make a div read as game UI. */
const CLIP = "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)";

const STATS: [string, number][] = [
  ["STATISTICAL ANALYSIS", 92],
  ["MACHINE LEARNING", 86],
  ["PYTHON", 90],
  ["SQL", 84],
  ["DATA STORYTELLING", 96],
  ["STAKEHOLDER WRANGLING", 94],
  ["DEEP LEARNING", 48],
];

export default function CharacterConcept() {
  return (
    <div
      className={`${rajdhani.variable} min-h-screen px-4 py-8 sm:px-8`}
      style={{
        background: `radial-gradient(90% 60% at 50% 0%, #0E1826 0%, ${BG} 70%)`,
        color: INK,
        fontFamily: "var(--font-rajdhani)",
      }}
    >
      {/* Scanlines. Kept at 3% — any stronger and it stops reading as a
          screen and starts reading as a broken background. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 1px, transparent 1px 3px)",
        }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <p className="text-[12px] tracking-[0.34em]" style={{ color: CYAN }}>
            CHARACTER SELECT
          </p>
          <p className="text-[12px] tracking-[0.34em]" style={{ color: MUTED }}>
            SLOT 01 / 01
          </p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[300px_1fr]">
          {/* ── Portrait + identity ──────────────────────────────────── */}
          <Panel>
            <div
              className="relative aspect-square w-full"
              style={{ background: "linear-gradient(160deg,#132030,#0A1018)", border: `1px solid ${EDGE}` }}
            >
              {/* Corner brackets */}
              {[
                "left-2 top-2 border-l-2 border-t-2",
                "right-2 top-2 border-r-2 border-t-2",
                "left-2 bottom-2 border-b-2 border-l-2",
                "right-2 bottom-2 border-b-2 border-r-2",
              ].map((c) => (
                <span key={c} aria-hidden className={`absolute size-5 ${c}`} style={{ borderColor: CYAN }} />
              ))}
              <p
                className="absolute inset-0 grid place-items-center text-[11px] tracking-[0.3em]"
                style={{ color: MUTED }}
              >
                PORTRAIT
              </p>
            </div>

            <h1 className="mt-5 text-[30px] font-bold leading-none tracking-wide">
              ALEXIS BRIGNONI
            </h1>
            <p className="mt-1 text-[15px] tracking-[0.18em]" style={{ color: CYAN }}>
              CLASS — DATA SCIENTIST
            </p>
            <p className="text-[13px] tracking-[0.18em]" style={{ color: MUTED }}>
              TITLE — “THE TRANSLATOR”
            </p>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-[11px] tracking-[0.24em]" style={{ color: MUTED }}>
                  LEVEL
                </p>
                <p className="text-[44px] font-bold leading-none" style={{ color: AMBER }}>
                  07
                </p>
              </div>
              <div className="flex-1 pl-5">
                <p className="text-[11px] tracking-[0.2em]" style={{ color: MUTED }}>
                  XP TO NEXT ROLE
                </p>
                <Bar value={78} color={AMBER} />
              </div>
            </div>

            <div className="mt-5 space-y-1.5 text-[13px] tracking-[0.1em]">
              <Row k="REGION" v="BUFFALO, NY" />
              <Row k="STATUS" v="AVAILABLE" accent={CYAN} />
              <Row k="ALIGNMENT" v="RIGOROUS GOOD" />
            </div>

            {/* Achievements fill what was a tall empty column and give the
                soft-skill claims somewhere concrete to live. */}
            <h2 className="mt-6 text-[13px] tracking-[0.3em]" style={{ color: CYAN }}>
              ACHIEVEMENTS
            </h2>
            <ul className="mt-3 space-y-2">
              {[
                ["◈", "POLYGLOT", "Two degrees, two fields"],
                ["◈", "TRANSLATOR", "Shipped a model non-technical staff use"],
                ["◈", "HONEST BROKER", "Reported the null result anyway"],
                ["◇", "PRODUCTION ML", "Locked — next role"],
              ].map(([icon, name, desc], i) => (
                <li key={name} className="flex gap-2.5">
                  <span aria-hidden style={{ color: i === 3 ? MUTED : AMBER }}>
                    {icon}
                  </span>
                  <span>
                    <span
                      className="block text-[13px] tracking-[0.14em]"
                      style={{ color: i === 3 ? MUTED : INK }}
                    >
                      {name}
                    </span>
                    <span className="block text-[12px]" style={{ color: MUTED }}>
                      {desc}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          {/* ── Stats + tree + quests ────────────────────────────────── */}
          <div className="grid gap-4">
            <Panel>
              <PanelTitle>ATTRIBUTES</PanelTitle>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-8">
                {STATS.map(([label, v]) => (
                  <div key={label}>
                    <div className="flex items-baseline justify-between text-[12px] tracking-[0.14em]">
                      <span>{label}</span>
                      <span className="tabular-nums" style={{ color: v < 60 ? MUTED : CYAN }}>
                        {v}
                      </span>
                    </div>
                    <Bar value={v} color={v < 60 ? MUTED : CYAN} />
                  </div>
                ))}
              </div>
            </Panel>

            <div className="grid gap-4 lg:grid-cols-2">
              <Panel>
                <PanelTitle>SKILL TREE</PanelTitle>
                <SkillTree />
              </Panel>

              <Panel>
                <PanelTitle>EQUIPMENT</PanelTitle>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    ["MAIN HAND", "Python"],
                    ["OFF HAND", "SQL"],
                    ["ARMOR", "Statistics"],
                    ["TRINKET", "Tableau"],
                    ["MOUNT", "AWS"],
                    ["CONSUMABLE", "Coffee ×∞"],
                  ].map(([slot, item]) => (
                    <div key={slot} className="p-2.5" style={{ border: `1px solid ${EDGE}`, background: "#0A111A" }}>
                      <p className="text-[10px] tracking-[0.2em]" style={{ color: MUTED }}>
                        {slot}
                      </p>
                      <p className="text-[15px] font-semibold">{item}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>

            <Panel>
              <PanelTitle>QUEST LOG</PanelTitle>
              <ul className="mt-4 divide-y" style={{ borderColor: EDGE }}>
                {[
                  ["Personalized Cosmetics Recommender", "COMPLETE", "+31% Precision@10", CYAN],
                  ["Food Product Clustering", "COMPLETE", "+0.24 Silhouette", CYAN],
                  ["Your next role", "AVAILABLE", "Reward: negotiable", AMBER],
                ].map(([title, status, reward, c]) => (
                  <li key={title} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                    <span aria-hidden style={{ color: c }}>
                      ◆
                    </span>
                    <span className="text-[16px] font-semibold">{title}</span>
                    <span className="ml-auto text-[12px] tracking-[0.18em]" style={{ color: MUTED }}>
                      {reward}
                    </span>
                    <span
                      className="px-2 py-0.5 text-[11px] tracking-[0.18em]"
                      style={{ border: `1px solid ${c}`, color: c }}
                    >
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>

        {/* ── Start ───────────────────────────────────────────────────── */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="mailto:alexisbrignoni@gmail.com"
            className="px-8 py-4 text-[18px] font-bold tracking-[0.28em] transition-colors"
            style={{ background: CYAN, color: BG, clipPath: CLIP }}
          >
            ▶ PRESS START
          </a>
          <Link href="/concepts" className="text-[12px] tracking-[0.28em]" style={{ color: MUTED }}>
            ← ALL CONCEPTS
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── HUD primitives ───────────────────────────────────────────────── */

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <section
      className="p-5"
      style={{ background: PANEL, border: `1px solid ${EDGE}`, clipPath: CLIP }}
    >
      {children}
    </section>
  );
}

function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[13px] tracking-[0.3em]" style={{ color: CYAN }}>
      {children}
    </h2>
  );
}

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="mt-1.5 h-2 w-full" style={{ background: "#0A1119", border: `1px solid ${EDGE}` }}>
      <div
        className="h-full"
        style={{ width: `${value}%`, background: color, boxShadow: `0 0 10px ${color}` }}
      />
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: string }) {
  return (
    <div className="flex justify-between">
      <span style={{ color: MUTED }}>{k}</span>
      <span style={{ color: accent ?? INK }}>{v}</span>
    </div>
  );
}

/**
 * Skill tree.
 *
 * Drawn as SVG so the prerequisite edges are real lines. The point of the
 * layout: the textiles degree is a *root node* the rest depends on, not a
 * gap in the CV to be explained away.
 */
function SkillTree() {
  // A node's rotated box spans ~57px corner to corner, so centres need to sit
  // at least ~60px apart or the diamonds collide. These are ~110 apart.
  const nodes: { id: string; x: number; y: number; label: string; on: boolean }[] = [
    { id: "tex", x: 62, y: 38, label: "TEXTILES", on: true },
    { id: "mer", x: 202, y: 38, label: "MERCH.", on: true },
    { id: "sta", x: 132, y: 132, label: "STATS", on: true },
    { id: "ml", x: 54, y: 226, label: "ML", on: true },
    { id: "viz", x: 210, y: 226, label: "VIZ", on: true },
    { id: "rec", x: 132, y: 318, label: "RECSYS", on: true },
    { id: "dl", x: 272, y: 318, label: "DEEP L.", on: false },
  ];
  const edges: [string, string][] = [
    ["tex", "sta"],
    ["mer", "sta"],
    ["sta", "ml"],
    ["sta", "viz"],
    ["ml", "rec"],
    ["viz", "rec"],
    ["ml", "dl"],
  ];
  const at = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <svg viewBox="0 0 330 362" className="mt-3 w-full" role="img" aria-label="Skill tree">
      {edges.map(([a, b]) => {
        const A = at(a);
        const B = at(b);
        const live = A.on && B.on;
        return (
          <line
            key={`${a}-${b}`}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke={live ? CYAN : EDGE}
            strokeWidth={live ? 1.5 : 1}
            strokeDasharray={live ? undefined : "3 4"}
            opacity={live ? 0.7 : 1}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 30}
            y={n.y - 13}
            width={60}
            height={26}
            fill={n.on ? "#0F2430" : "#0A111A"}
            stroke={n.on ? CYAN : EDGE}
            strokeWidth="1.5"
            transform={`rotate(45 ${n.x} ${n.y})`}
            opacity={n.on ? 1 : 0.7}
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="10"
            letterSpacing="1"
            fill={n.on ? INK : MUTED}
            style={{ fontFamily: "var(--font-rajdhani)", fontWeight: 600 }}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
