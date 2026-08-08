"use client";

import Link from "next/link";
import { useState } from "react";
import { dyeLots, defaultLot, type DyeLot } from "@/content/dye-lots";
import { LoomCanvas, type Structure } from "@/components/concepts/loom-canvas";

/**
 * LOOM — refined.
 *
 * Three rules this version follows that the first one didn't:
 *
 *   1. Quieter, not busier. The hero carries the name and one line. The
 *      corner telemetry, the shuttle shimmer and the marquee are gone.
 *   2. Specificity instead of volume. Three pieces of real weaving/dyeing
 *      vocabulary on the whole page, each doing work — not a wall of it.
 *   3. The name is damask: same dye lot, figure woven in satin against a
 *      plain ground. It reads as sheen, so the palette can stay this pale.
 */

const WORK: { title: string; year: string; structure: Structure; label: string }[] =
  [
    {
      title: "Personalized Cosmetics Recommender",
      year: "2024",
      structure: "satin",
      label: "Sateen, 5-end",
    },
    {
      title: "Food Product Clustering",
      year: "2023",
      structure: "twill",
      label: "Twill, 2/2",
    },
    {
      title: "Next piece",
      year: "—",
      structure: "basket",
      label: "Basket, 2/2",
    },
  ];

export function LoomAtelier() {
  const [lot, setLot] = useState<DyeLot>(defaultLot);

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ background: lot.paper, color: lot.ink }}
    >
      {/* ── The cloth ───────────────────────────────────────────────── */}
      <section className="relative h-[88vh] min-h-[520px] w-full overflow-hidden">
        <LoomCanvas
          lot={lot}
          text={["ALEXIS", "BRIGNONI"]}
          ground="plain"
          figure="satin"
          className="absolute inset-0 h-full w-full"
        />
        {/* Woven in canvas; this is the heading that actually exists. */}
        <h1 className="sr-only">Alexis Brignoni</h1>
      </section>

      {/* ── One line, then air ──────────────────────────────────────── */}
      <section className="px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p
            className="font-mono text-[10px] tracking-[0.2em]"
            style={{ color: lot.inkSoft }}
          >
            DATA SCIENTIST — BUFFALO, NEW YORK
          </p>
          <DyeLotSwitcher lot={lot} onChange={setLot} />
        </div>
      </section>

      {/* ── The claim ───────────────────────────────────────────────── */}
      <section className="px-6 py-28 sm:px-10 sm:py-40">
        <div className="mx-auto max-w-4xl">
          <p
            className="font-[family-name:var(--font-bodoni)] text-[8vw] leading-[1.05] tracking-[-0.015em] sm:text-[4.2vw]"
            style={{ textWrap: "balance" }}
          >
            Everything I know about data,{" "}
            <em style={{ color: lot.accent }}>I learned from cloth.</em>
          </p>

          <div
            className="mt-12 max-w-xl space-y-5 text-[15px] leading-relaxed"
            style={{ color: lot.inkSoft }}
          >
            <p>
              A weaving draft is a binary matrix. The Jacquard loom read its
              pattern from punched cards a century before anyone called that
              computing. I trained in textiles first and in data science
              second, and I have never once felt like I changed fields.
            </p>
            <p>
              Both are the same discipline: structure you cannot see until
              someone builds it, one decision at a time, and then cannot
              unsee afterwards.
            </p>
          </div>
        </div>
      </section>

      {/* ── Work, as bolts of cloth ─────────────────────────────────── */}
      <section
        className="px-6 py-20 sm:px-10"
        style={{ borderTop: `1px solid ${lot.rule}` }}
      >
        <p
          className="font-mono text-[10px] tracking-[0.2em]"
          style={{ color: lot.inkSoft }}
        >
          SELECTED WORK
        </p>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w) => (
            <li key={w.title} className="group">
              {/* Every cover is real cloth in the current dye lot, woven in
                  the structure named beneath it. No stock photography, and
                  nothing to source before launch. */}
              <div className="aspect-4/5 w-full overflow-hidden">
                <LoomCanvas
                  lot={lot}
                  cell={5}
                  ground={w.structure}
                  threads="shot"
                  animate={false}
                  className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                />
              </div>

              <p
                className="mt-5 font-mono text-[10px] tracking-[0.18em]"
                style={{ color: lot.inkSoft }}
              >
                {w.label} · {w.year}
              </p>
              <h3 className="mt-2.5 font-[family-name:var(--font-bodoni)] text-2xl leading-snug">
                {w.title}
              </h3>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Selvedge ────────────────────────────────────────────────── */}
      <footer
        className="mt-10 px-6 py-16 sm:px-10"
        style={{ borderTop: `1px solid ${lot.rule}` }}
      >
        <a
          href="mailto:alexisbrignoni@gmail.com"
          className="font-[family-name:var(--font-bodoni)] text-[7vw] leading-none sm:text-[3.4vw]"
        >
          alexisbrignoni@gmail.com
        </a>

        <div
          className="mt-14 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.18em]"
          style={{ color: lot.inkSoft }}
        >
          <span>
            DYE LOT {lot.index} · {lot.name.toUpperCase()} (
            <em>{lot.latin}</em>) · SETT 24 EPI
          </span>
          <Link href="/concepts" className="underline-offset-4 hover:underline">
            ← ALL CONCEPTS
          </Link>
        </div>
      </footer>
    </div>
  );
}

/**
 * Dye lot switcher — replaces the light/dark toggle.
 *
 * Each chip is a real scrap of cloth woven in that lot, so you are choosing
 * a dyestuff rather than picking a hex value.
 */
function DyeLotSwitcher({
  lot,
  onChange,
}: {
  lot: DyeLot;
  onChange: (lot: DyeLot) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="font-mono text-[10px] tracking-[0.2em]"
        style={{ color: lot.inkSoft }}
      >
        DYE LOT
      </span>

      <div className="flex items-center gap-1.5">
        {dyeLots.map((l) => {
          const active = l.id === lot.id;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => onChange(l)}
              aria-pressed={active}
              title={`${l.name} — ${l.latin}`}
              className="block size-7 overflow-hidden transition-transform duration-300 hover:scale-110"
              style={{
                outline: active ? `1px solid ${lot.ink}` : `1px solid ${lot.rule}`,
                outlineOffset: 2,
              }}
            >
              <span className="sr-only">{l.name}</span>
              <LoomCanvas
                lot={l}
                cell={3}
                ground="twill"
                threads="figure"
                animate={false}
                className="h-full w-full"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
