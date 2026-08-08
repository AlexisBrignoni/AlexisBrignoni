"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Companion } from "@/components/concepts/companion";

/**
 * BRIGNONI OS — a modern desktop.
 *
 * Evokes the current-generation desktop idiom rather than copying a specific
 * product: translucent "vibrancy" materials, large corner radii, a sidebar,
 * a floating dock, and a command palette. Every icon here is drawn from
 * scratch and the fonts are open — the borrowed part is the *layout
 * grammar*, which is common property, not anyone's artwork or wordmark.
 *
 * Three things carry the modern look, and all three are cheap:
 *   1. backdrop-filter: blur + saturate. Without the saturate boost the
 *      translucency reads as grey fog rather than as glass over colour.
 *   2. A bright, high-chroma wallpaper. Frosted panels have nothing to do
 *      unless there is something worth blurring behind them.
 *   3. Two-tone edges — a light inner top highlight over a dark hairline —
 *      which is what keeps a pale panel from dissolving into the background.
 *
 * The interactive parts are real: Spotlight filters live, selection drives
 * the Get Info pane, windows focus on click.
 */

/* ── Palette ──────────────────────────────────────────────────────── */

const CORAL = "#FF6A5A";
const PINK = "#FF8FA8";
const INK = "#1D1B22";
const MUTED = "#6E6A78";
const HAIRLINE = "rgba(29,27,34,.14)";

/** Glass material. Used on every floating surface so they read as one system. */
const glass = (alpha = 0.72): React.CSSProperties => ({
  background: `rgba(252,250,252,${alpha})`,
  backdropFilter: "blur(40px) saturate(180%)",
  WebkitBackdropFilter: "blur(40px) saturate(180%)",
});

const WALLPAPER =
  "radial-gradient(1200px 820px at 12% 12%, #FFD2B4 0%, transparent 60%)," +
  "radial-gradient(1000px 900px at 88% 22%, #FF8FA8 0%, transparent 62%)," +
  "radial-gradient(1100px 950px at 62% 88%, #C86BC0 0%, transparent 65%)," +
  "radial-gradient(900px 720px at 8% 92%, #FF6A5A 0%, transparent 60%)," +
  "linear-gradient(155deg, #FFDCC9 0%, #FB8FA2 46%, #8E4BA6 100%)";

/* ── Content ──────────────────────────────────────────────────────── */

type Item = {
  id: string;
  name: string;
  kind: string;
  size: string;
  created: string;
  modified: string;
  tags: string[];
  comment: string;
  grad: string;
};

const ITEMS: Item[] = [
  {
    id: "cosmetics",
    name: "Cosmetics Recommender",
    kind: "Case Study",
    size: "1.2 MB",
    created: "14 Feb 2024",
    modified: "4 Nov 2024",
    tags: ["Machine Learning", "Recommenders"],
    comment:
      "The interesting part wasn't the model — it was deciding what “similar customer” should mean in a category where fit is subjective.",
    grad: "linear-gradient(150deg,#FF8FA8,#B8478F)",
  },
  {
    id: "clustering",
    name: "Food Product Clustering",
    kind: "Case Study",
    size: "884 KB",
    created: "2 Mar 2023",
    modified: "18 Jun 2023",
    tags: ["Machine Learning", "Analytics"],
    comment:
      "Unlabelled nutrition panels in, eight defensible clusters out. One grouping surprised the client enough to change the planogram.",
    grad: "linear-gradient(150deg,#FFB07A,#E0559B)",
  },
  {
    id: "translations",
    name: "Stakeholder Translations",
    kind: "Folder",
    size: "—",
    created: "9 Jan 2025",
    modified: "27 Feb 2025",
    tags: ["Visualization"],
    comment:
      "Dashboards and decks where the whole job was making a result survive contact with a room that hadn't read the notebook.",
    grad: "linear-gradient(150deg,#7FC8F8,#5B6BE0)",
  },
  {
    id: "failures",
    name: "Failed Experiments",
    kind: "Folder",
    size: "—",
    created: "3 Sep 2024",
    modified: "9 Jan 2025",
    tags: ["Research"],
    comment:
      "Kept on purpose. The fastest way to show someone how you actually work is to show them what didn't.",
    grad: "linear-gradient(150deg,#B9B4C4,#6E6A78)",
  },
];

const SIDEBAR = [
  { label: "Overview", icon: "home" },
  { label: "Selected Work", icon: "folder", active: true },
  { label: "Experience", icon: "clock" },
  { label: "Education", icon: "book" },
  { label: "Contact", icon: "mail" },
];

const DOCK = [
  { label: "Work", grad: `linear-gradient(160deg,${PINK},${CORAL})`, glyph: "folder", running: true },
  { label: "About", grad: "linear-gradient(160deg,#FFC46B,#FF7A59)", glyph: "person" },
  { label: "Experience", grad: "linear-gradient(160deg,#8FE3C4,#22A98A)", glyph: "clock" },
  { label: "Résumé", grad: "linear-gradient(160deg,#9FC4FF,#5B6BE0)", glyph: "doc", running: true },
  { label: "Mail", grad: "linear-gradient(160deg,#FF9AAE,#E0559B)", glyph: "mail" },
  { label: "GitHub", grad: "linear-gradient(160deg,#8A8695,#3A3742)", glyph: "code" },
];

/** Everything Spotlight can find. */
const SEARCHABLE = [
  ...ITEMS.map((i) => ({ name: i.name, kind: i.kind })),
  { name: "About Alexis", kind: "Page" },
  { name: "Experience", kind: "Page" },
  { name: "Education — MS Data Science & Analytics", kind: "Page" },
  { name: "Education — BS Fashion & Textile Technology", kind: "Page" },
  { name: "Contact", kind: "Page" },
  { name: "Résumé.pdf", kind: "Document" },
  { name: "Python", kind: "Skill" },
  { name: "SQL", kind: "Skill" },
  { name: "scikit-learn", kind: "Skill" },
  { name: "Tableau", kind: "Skill" },
  { name: "Data Storytelling", kind: "Skill" },
];

/* ── Shell ────────────────────────────────────────────────────────── */

export function OsShell() {
  const [selected, setSelected] = useState<Item>(ITEMS[0]);
  const [spotlight, setSpotlight] = useState(false);
  const [query, setQuery] = useState("");
  const [guide, setGuide] = useState(false);
  const [front, setFront] = useState<"work" | "about">("work");
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl-K opens the palette; "/" is the no-modifier fallback. ⌘Space is
  // deliberately not bound — the real OS eats it before the page ever sees it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        ["INPUT", "TEXTAREA"].includes(e.target.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setSpotlight(true);
      } else if (e.key === "Escape") {
        setSpotlight(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (spotlight) inputRef.current?.focus();
    else setQuery("");
  }, [spotlight]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCHABLE.slice(0, 6);
    return SEARCHABLE.filter((r) => r.name.toLowerCase().includes(q)).slice(0, 7);
  }, [query]);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: WALLPAPER, color: INK }}
    >
      <MenuBar
        guide={guide}
        onGuide={() => setGuide((v) => !v)}
        onSearch={() => setSpotlight(true)}
      />

      {/* ── Desktop ─────────────────────────────────────────────────── */}
      <div className="relative z-10 px-4 pb-60 pt-10 sm:px-8">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-start gap-6">
          <div className="relative min-w-0 flex-1">
            <WorkWindow
              items={ITEMS}
              selected={selected}
              onSelect={setSelected}
              front={front === "work"}
              onFocus={() => setFront("work")}
            />

            <div className="mt-6 sm:-mt-3 sm:ml-28">
              <AboutWindow
                front={front === "about"}
                onFocus={() => setFront("about")}
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-4 sm:w-[240px]">
            <MetricsWidget />
            <StatusWidget />
            <p className="px-1 text-[11px]" style={{ color: "rgba(255,255,255,.85)" }}>
              <Link href="/concepts" className="underline-offset-4 hover:underline">
                ← All concepts
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Dock />

      {spotlight ? (
        <Spotlight
          query={query}
          setQuery={setQuery}
          results={results}
          inputRef={inputRef}
          onClose={() => setSpotlight(false)}
        />
      ) : null}

      {guide ? (
        <Companion
          accent={CORAL}
          body="#FFFFFF"
          dark="#2A2632"
          lines={[
            "Press ⌘K anywhere — that searches every project, page and skill.",
            "Click a project and the right-hand pane shows its Get Info card.",
            "Failed Experiments is a real folder. It's the most honest thing here.",
            "Turn me off from Help in the menu bar whenever you like.",
          ]}
        />
      ) : null}
    </div>
  );
}

/* ── Menu bar ─────────────────────────────────────────────────────── */

function MenuBar({
  guide,
  onGuide,
  onSearch,
}: {
  guide: boolean;
  onGuide: () => void;
  onSearch: () => void;
}) {
  return (
    <div
      className="sticky top-0 z-40 flex items-center gap-4 px-4 py-1.5 text-[13px]"
      style={{ ...glass(0.5), borderBottom: `1px solid rgba(255,255,255,.28)` }}
    >
      {/* Monogram stands in for the vendor mark — an original glyph, not a
          borrowed logo, and more memorable for being hers. */}
      <span
        className="grid size-[18px] place-items-center rounded-md text-[10px] font-bold text-white"
        style={{ background: `linear-gradient(160deg,${PINK},${CORAL})` }}
      >
        A
      </span>
      <span className="font-semibold">Brignoni</span>
      {["File", "Edit", "View", "Go", "Window", "Help"].map((m) => (
        <span key={m} className="hidden opacity-80 sm:inline">
          {m}
        </span>
      ))}

      <div className="ml-auto flex items-center gap-3.5">
        <button
          type="button"
          onClick={onGuide}
          className="flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[12px] transition-colors"
          style={{
            background: guide ? CORAL : "transparent",
            color: guide ? "#fff" : INK,
          }}
        >
          <Glyph name="sparkle" size={13} />
          <span className="hidden sm:inline">Guide</span>
        </button>
        <button type="button" onClick={onSearch} aria-label="Search">
          <Glyph name="search" size={14} />
        </button>
        <Glyph name="wifi" size={15} />
        <Glyph name="battery" size={19} />
        <span className="tabular-nums opacity-90">Fri 3:41 PM</span>
      </div>
    </div>
  );
}

/* ── Windows ──────────────────────────────────────────────────────── */

function WindowChrome({
  children,
  title,
  subtitle,
  front,
  onFocus,
  width,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  front: boolean;
  onFocus: () => void;
  width?: string;
}) {
  return (
    <section
      onMouseDown={onFocus}
      className="overflow-hidden rounded-[13px] transition-shadow duration-300"
      style={{
        width,
        maxWidth: "100%",
        ...glass(0.74),
        // Two-tone edge: light highlight inside, dark hairline outside.
        boxShadow: front
          ? `inset 0 1px 0 rgba(255,255,255,.7), 0 0 0 .5px rgba(0,0,0,.16), 0 30px 60px -20px rgba(40,10,45,.55)`
          : `inset 0 1px 0 rgba(255,255,255,.5), 0 0 0 .5px rgba(0,0,0,.12), 0 16px 34px -18px rgba(40,10,45,.4)`,
        position: "relative",
        zIndex: front ? 20 : 10,
      }}
    >
      <div
        className="flex items-center gap-2 px-3 py-2.5"
        style={{ borderBottom: `1px solid ${HAIRLINE}` }}
      >
        <TrafficLights dim={!front} />
        <div className="ml-2 min-w-0">
          <p className="truncate text-[13px] font-semibold leading-tight">{title}</p>
          {subtitle ? (
            <p className="truncate text-[11px] leading-tight" style={{ color: MUTED }}>
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      {children}
    </section>
  );
}

function TrafficLights({ dim }: { dim?: boolean }) {
  const dots = ["#FF5F57", "#FEBC2E", "#28C840"];
  return (
    <div className="flex items-center gap-2">
      {dots.map((c) => (
        <span
          key={c}
          className="block size-3 rounded-full"
          style={{
            background: dim ? "rgba(0,0,0,.16)" : c,
            boxShadow: "inset 0 0 0 .5px rgba(0,0,0,.14)",
          }}
        />
      ))}
    </div>
  );
}

function WorkWindow({
  items,
  selected,
  onSelect,
  front,
  onFocus,
}: {
  items: Item[];
  selected: Item;
  onSelect: (i: Item) => void;
  front: boolean;
  onFocus: () => void;
}) {
  return (
    <WindowChrome title="Selected Work" subtitle="4 items" front={front} onFocus={onFocus}>
      <div className="grid" style={{ gridTemplateColumns: "170px 1fr 232px" }}>
        {/* Sidebar — more translucent than the content pane, which is what
            separates the two without needing a heavy divider. */}
        <aside
          className="hidden p-2.5 sm:block"
          style={{ background: "rgba(255,255,255,.28)", borderRight: `1px solid ${HAIRLINE}` }}
        >
          <p className="px-2 pb-1.5 pt-1 text-[11px] font-semibold" style={{ color: MUTED }}>
            Favourites
          </p>
          {SIDEBAR.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-[13px]"
              style={{
                background: s.active ? CORAL : "transparent",
                color: s.active ? "#fff" : INK,
              }}
            >
              <Glyph name={s.icon} size={14} />
              <span className="truncate">{s.label}</span>
            </div>
          ))}

          <p className="px-2 pb-1.5 pt-4 text-[11px] font-semibold" style={{ color: MUTED }}>
            Tags
          </p>
          {[
            ["Machine Learning", CORAL],
            ["Analytics", "#5B6BE0"],
            ["Visualization", "#22A98A"],
          ].map(([t, c]) => (
            <div key={t} className="flex items-center gap-2 px-2 py-1.5 text-[13px]">
              <span className="block size-2.5 rounded-full" style={{ background: c }} />
              <span className="truncate">{t}</span>
            </div>
          ))}
        </aside>

        {/* Gallery */}
        <div className="min-w-0 p-4">
          <div className="grid grid-cols-2 gap-3.5">
            {items.map((it) => {
              const on = it.id === selected.id;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => onSelect(it)}
                  className="group rounded-[10px] p-1.5 text-left transition-colors"
                  style={{ background: on ? "rgba(255,106,90,.16)" : "transparent" }}
                >
                  <div
                    className="aspect-4/3 w-full rounded-[7px]"
                    style={{
                      background: it.grad,
                      boxShadow: on
                        ? `0 0 0 2px ${CORAL}, 0 6px 14px -6px rgba(0,0,0,.4)`
                        : "0 6px 14px -8px rgba(0,0,0,.35)",
                    }}
                  />
                  <p className="mt-1.5 truncate px-1 text-[12px] font-medium">{it.name}</p>
                  <p className="truncate px-1 text-[11px]" style={{ color: MUTED }}>
                    {it.kind}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Get Info pane */}
        <aside
          className="hidden p-4 lg:block"
          style={{ background: "rgba(255,255,255,.3)", borderLeft: `1px solid ${HAIRLINE}` }}
        >
          <div
            className="aspect-4/3 w-full rounded-[8px]"
            style={{ background: selected.grad, boxShadow: "0 8px 18px -10px rgba(0,0,0,.45)" }}
          />
          <p className="mt-3 text-[13px] font-semibold leading-snug">{selected.name}</p>

          <dl className="mt-3 space-y-1.5 text-[11px]">
            {[
              ["Kind", selected.kind],
              ["Size", selected.size],
              ["Created", selected.created],
              ["Modified", selected.modified],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3">
                <dt style={{ color: MUTED }}>{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {selected.tags.map((t) => (
              <span
                key={t}
                className="rounded-full px-2 py-0.5 text-[10px]"
                style={{ background: "rgba(255,106,90,.16)", color: "#B8382C" }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* The Comments field — the one place in a file inspector meant for
              a human voice, which makes it the best place on this whole page
              for her own unguarded note about the work. */}
          <p className="mt-4 text-[11px] font-semibold" style={{ color: MUTED }}>
            Comments
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed">{selected.comment}</p>
        </aside>
      </div>

      <div
        className="flex items-center justify-between px-4 py-1.5 text-[11px]"
        style={{ borderTop: `1px solid ${HAIRLINE}`, color: MUTED }}
      >
        <span>4 items, 1 selected</span>
        <span>41.2 GB available</span>
      </div>
    </WindowChrome>
  );
}

function AboutWindow({ front, onFocus }: { front: boolean; onFocus: () => void }) {
  return (
    <WindowChrome title="About This Alexis" front={front} onFocus={onFocus} width="466px">
      <div className="flex gap-5 p-6">
        <div
          className="grid size-[104px] shrink-0 place-items-center rounded-[20px] text-[11px] text-white"
          style={{ background: `linear-gradient(160deg,${PINK},${CORAL})` }}
        >
          Portrait
        </div>
        <div className="min-w-0">
          <p className="text-[19px] font-semibold leading-tight">Alexis Brignoni</p>
          <p className="text-[13px]" style={{ color: MUTED }}>
            Data Scientist &amp; Analytics
          </p>

          <dl className="mt-3.5 space-y-1 text-[11.5px]">
            {[
              ["Version", "3.2 (Buffalo, NY)"],
              ["Trained on", "Statistics, ML, retail behaviour"],
              ["Memory", "Two degrees, one field"],
              ["Startup Disk", "Curiosity"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="w-[86px] shrink-0 text-right" style={{ color: MUTED }}>
                  {k}
                </dt>
                <dd className="min-w-0">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="mailto:alexisbrignoni@gmail.com"
              className="rounded-[7px] px-3 py-1.5 text-[12px] font-medium text-white"
              style={{ background: CORAL }}
            >
              Get in touch
            </a>
            <span
              className="rounded-[7px] px-3 py-1.5 text-[12px]"
              style={{ background: "rgba(29,27,34,.07)" }}
            >
              Résumé…
            </span>
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

/* ── Widgets ──────────────────────────────────────────────────────── */

function MetricsWidget() {
  return (
    <div
      className="rounded-[18px] p-4"
      style={{ ...glass(0.66), boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 18px 34px -20px rgba(40,10,45,.5)" }}
    >
      <p className="text-[11px] font-semibold" style={{ color: MUTED }}>
        RESULTS
      </p>
      {[
        ["Precision@10", 41, 31],
        ["Coverage", 78, 44],
        ["Cold start", 62, 38],
      ].map(([label, val, base]) => (
        <div key={label as string} className="mt-2.5">
          <div className="flex justify-between text-[11.5px]">
            <span>{label}</span>
            <span className="tabular-nums font-medium">{val}%</span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full" style={{ background: "rgba(29,27,34,.1)" }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${val}%`, background: `linear-gradient(90deg,${PINK},${CORAL})` }}
            />
          </div>
          <p className="mt-0.5 text-[10px]" style={{ color: MUTED }}>
            baseline {base}%
          </p>
        </div>
      ))}
    </div>
  );
}

function StatusWidget() {
  return (
    <div
      className="rounded-[18px] p-4"
      style={{ ...glass(0.66), boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 18px 34px -20px rgba(40,10,45,.5)" }}
    >
      <div className="flex items-center gap-2">
        <span className="relative flex size-2.5">
          <span
            className="absolute inline-flex size-full animate-ping rounded-full opacity-70"
            style={{ background: CORAL }}
          />
          <span className="relative inline-flex size-2.5 rounded-full" style={{ background: CORAL }} />
        </span>
        <p className="text-[11px] font-semibold" style={{ color: MUTED }}>
          STATUS
        </p>
      </div>
      <p className="mt-2 text-[15px] font-semibold leading-snug">
        Open to data science &amp; analytics roles
      </p>
      <p className="mt-1.5 text-[11.5px]" style={{ color: MUTED }}>
        Buffalo, NY · Remote or hybrid · Usually replies in a couple of days
      </p>
    </div>
  );
}

/* ── Dock ─────────────────────────────────────────────────────────── */

function Dock() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-3">
      <div
        className="pointer-events-auto flex items-end gap-2 rounded-[22px] px-3 py-2"
        style={{
          ...glass(0.5),
          boxShadow: "inset 0 1px 0 rgba(255,255,255,.65), 0 0 0 .5px rgba(0,0,0,.14), 0 20px 40px -18px rgba(40,10,45,.6)",
        }}
      >
        {DOCK.map((d) => (
          <div key={d.label} className="group relative flex flex-col items-center">
            <span
              className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md px-2 py-1 text-[11px] opacity-0 transition-opacity group-hover:opacity-100"
              style={{ ...glass(0.85), boxShadow: "0 0 0 .5px rgba(0,0,0,.14)" }}
            >
              {d.label}
            </span>
            {/* Magnification without JS: scale + lift on hover. */}
            <span
              className="grid size-[46px] place-items-center rounded-[12px] text-white transition-transform duration-200 ease-out group-hover:-translate-y-2 group-hover:scale-125"
              style={{ background: d.grad, boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), 0 6px 12px -6px rgba(0,0,0,.5)" }}
            >
              <Glyph name={d.glyph} size={21} />
            </span>
            <span
              className="mt-1 block size-1 rounded-full"
              style={{ background: d.running ? "rgba(29,27,34,.5)" : "transparent" }}
            />
          </div>
        ))}

        <span className="mx-1 h-11 w-px self-center" style={{ background: "rgba(29,27,34,.16)" }} />

        <div className="group relative flex flex-col items-center">
          <span
            className="grid size-[46px] place-items-center rounded-[12px] transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-125"
            style={{ background: "rgba(255,255,255,.5)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.6)" }}
          >
            <Glyph name="trash" size={21} />
          </span>
          <span className="mt-1 block size-1 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/* ── Spotlight ────────────────────────────────────────────────────── */

function Spotlight({
  query,
  setQuery,
  results,
  inputRef,
  onClose,
}: {
  query: string;
  setQuery: (v: string) => void;
  results: { name: string; kind: string }[];
  inputRef: React.RefObject<HTMLInputElement | null>;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[16vh]"
      style={{ background: "rgba(30,10,35,.28)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] overflow-hidden rounded-[16px]"
        style={{
          ...glass(0.82),
          boxShadow: "inset 0 1px 0 rgba(255,255,255,.7), 0 0 0 .5px rgba(0,0,0,.18), 0 40px 80px -30px rgba(30,10,35,.8)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5">
          <Glyph name="search" size={19} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, pages, skills…"
            className="w-full bg-transparent text-[19px] outline-none placeholder:opacity-45"
          />
          <span
            className="rounded-md px-1.5 py-0.5 text-[10px]"
            style={{ background: "rgba(29,27,34,.1)", color: MUTED }}
          >
            esc
          </span>
        </div>

        {results.length > 0 ? (
          <ul style={{ borderTop: `1px solid ${HAIRLINE}` }}>
            {results.map((r, i) => (
              <li
                key={r.name}
                className="flex items-center gap-3 px-4 py-2.5 text-[13px]"
                style={{ background: i === 0 ? CORAL : "transparent", color: i === 0 ? "#fff" : INK }}
              >
                <Glyph name={r.kind === "Skill" ? "sparkle" : r.kind === "Page" ? "home" : "doc"} size={15} />
                <span className="truncate">{r.name}</span>
                <span
                  className="ml-auto text-[11px]"
                  style={{ color: i === 0 ? "rgba(255,255,255,.8)" : MUTED }}
                >
                  {r.kind}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-5 text-[13px]" style={{ borderTop: `1px solid ${HAIRLINE}`, color: MUTED }}>
            No results for &ldquo;{query}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Icons ────────────────────────────────────────────────────────── */

/**
 * Original line glyphs in the flat, rounded, uniform-stroke idiom modern
 * system icons use. Drawn here rather than imported so nothing ships that
 * belongs to anyone else.
 */
function Glyph({ name, size = 16 }: { name: string; size?: number }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<string, React.ReactNode> = {
    folder: <path d="M2.5 6.5V5A1.5 1.5 0 014 3.5h3.2l1.6 2h6.7A1.5 1.5 0 0117 7v8a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 013 15V6.5z" {...p} />,
    doc: <><path d="M5 2.5h6l4 4V17a.5.5 0 01-.5.5h-9A.5.5 0 015 17V3a.5.5 0 010-.5z" {...p} /><path d="M11 2.5V7h4" {...p} /></>,
    home: <path d="M3 9l7-6 7 6v7.5a1 1 0 01-1 1h-3.5V12h-5v5.5H4a1 1 0 01-1-1z" {...p} />,
    clock: <><circle cx="10" cy="10" r="7.2" {...p} /><path d="M10 5.6V10l3 1.8" {...p} /></>,
    book: <><path d="M3.5 4.5A1.5 1.5 0 015 3h4.5v14H5a1.5 1.5 0 01-1.5-1.5z" {...p} /><path d="M16.5 4.5A1.5 1.5 0 0015 3h-4.5v14H15a1.5 1.5 0 001.5-1.5z" {...p} /></>,
    mail: <><rect x="2.5" y="4.5" width="15" height="11" rx="2" {...p} /><path d="M3 6l7 5 7-5" {...p} /></>,
    person: <><circle cx="10" cy="7" r="3.2" {...p} /><path d="M4 17c.6-3.2 3-4.8 6-4.8s5.4 1.6 6 4.8" {...p} /></>,
    code: <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" {...p} />,
    search: <><circle cx="9" cy="9" r="5.4" {...p} /><path d="M13.2 13.2L17 17" {...p} /></>,
    sparkle: <path d="M10 2.5l1.9 4.9L17 9.3l-5.1 1.9L10 16l-1.9-4.8L3 9.3l5.1-1.9z" {...p} />,
    wifi: <><path d="M3 7.5a11 11 0 0114 0M5.6 10.6a7 7 0 018.8 0" {...p} /><circle cx="10" cy="14.4" r="1.1" fill="currentColor" stroke="none" /></>,
    battery: <><rect x="1.5" y="6" width="14" height="8" rx="2.4" {...p} /><rect x="3.3" y="7.8" width="9" height="4.4" rx="1.2" fill="currentColor" stroke="none" /><path d="M17.4 9v2" {...p} /></>,
    trash: <><path d="M4.5 6h11l-.9 10.1a1.5 1.5 0 01-1.5 1.4H6.9a1.5 1.5 0 01-1.5-1.4z" {...p} /><path d="M2.8 6h14.4M8 3.2h4" {...p} /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" className="shrink-0">
      {paths[name] ?? paths.doc}
    </svg>
  );
}
