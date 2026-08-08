"use client";

import { useEffect, useRef } from "react";
import type { DyeLot } from "@/content/dye-lots";

/**
 * A woven cloth, rendered thread by thread.
 *
 * Warp runs vertically, weft horizontally, and at every crossing one passes
 * over the other. Which one is decided by the *structure* — that decision
 * table is the entire difference between plain weave, twill and satin, and
 * it's also just a binary matrix, which is why a Jacquard loom card and a
 * punch card are the same object.
 *
 * When `text` is supplied the cloth becomes damask: the letterforms are not
 * a different colour laid on top, they're the same dye lot woven in a
 * different structure. Satin floats catch light where plain weave doesn't,
 * so the name appears as sheen rather than as ink. That's why the palette
 * can stay this quiet and the name still reads.
 *
 * Performance: the canvas is never cleared. Weft rows are drawn a few per
 * frame, so the reveal animation and the render are the same operation —
 * which is also, conveniently, how weaving works.
 */

export type Structure = "plain" | "twill" | "satin" | "basket";

/** True when the warp thread passes over the weft at crossing (i, j). */
function warpOver(structure: Structure, i: number, j: number): boolean {
  switch (structure) {
    case "twill": // 2/2 twill — the diagonal you see in denim
      return (i + j) % 4 < 2;
    case "satin": // 5-end satin — long warp floats, scattered tie-down points
      return (i * 2 + j) % 5 !== 0;
    case "basket": // 2/2 basket — plain weave doubled
      return (Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0;
    case "plain":
    default:
      return (i + j) % 2 === 0;
  }
}

export function LoomCanvas({
  lot,
  text,
  cell = 7,
  ground = "plain",
  figure = "satin",
  threads = "ground",
  animate = true,
  className,
}: {
  lot: DyeLot;
  /** Two lines woven in as damask. Omit for plain cloth (swatches). */
  text?: [string, string];
  cell?: number;
  ground?: Structure;
  figure?: Structure;
  /**
   * Which threads the cloth is woven from.
   *
   *  ground — the tonal cloth the damask figure sits in
   *  figure — both threads dyed; saturated, for chips that must read at 28px
   *  shot   — undyed warp, dyed weft. This is how shot silk gets its
   *           two-tone shimmer, and the wide warp/weft contrast is what
   *           makes a structure actually visible. Best for swatches.
   */
  threads?: "ground" | "figure" | "shot";
  animate?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let cancelled = false;
    let cols = 0;
    let rows = 0;
    let mask: Uint8Array = new Uint8Array(0);

    function buildMask(w: number, h: number): Uint8Array {
      const empty = new Uint8Array(cols * rows);
      if (!text) return empty;

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return empty;

      octx.fillStyle = "#000";
      octx.fillRect(0, 0, w, h);

      const TRACK = 0.08;
      const font = (s: number) =>
        `800 ${s}px "Archivo", "Arial Black", sans-serif`;

      const lineWidth = (t: string, s: number) => {
        octx.font = font(s);
        const chars = [...t];
        return (
          chars.reduce((a, c) => a + octx.measureText(c).width, 0) +
          s * TRACK * (chars.length - 1)
        );
      };

      // Fit by measuring, never by guessing an average glyph width.
      let size = h * 0.3;
      const target = w * 0.78;
      const widest = Math.max(lineWidth(text[0], size), lineWidth(text[1], size));
      if (widest > target) size = Math.floor((size * target) / widest);

      octx.fillStyle = "#fff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.font = font(size);

      const drawTracked = (t: string, cy: number) => {
        const chars = [...t];
        const widths = chars.map((c) => octx.measureText(c).width);
        const total =
          widths.reduce((a, b) => a + b, 0) + size * TRACK * (chars.length - 1);
        let x = w / 2 - total / 2;
        chars.forEach((c, i) => {
          octx.fillText(c, x + widths[i] / 2, cy);
          x += widths[i] + size * TRACK;
        });
      };

      drawTracked(text[0], h / 2 - size * 0.56);
      drawTracked(text[1], h / 2 + size * 0.56);

      const px = octx.getImageData(0, 0, w, h).data;
      const out = new Uint8Array(cols * rows);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = Math.min(w - 1, Math.floor(i * cell + cell / 2));
          const y = Math.min(h - 1, Math.floor(j * cell + cell / 2));
          out[j * cols + i] = px[(y * w + x) * 4] > 128 ? 1 : 0;
        }
      }
      return out;
    }

    /** One weft row. The over-thread is drawn second — that overlap is the weave. */
    function drawRow(j: number) {
      const y = j * cell;
      for (let i = 0; i < cols; i++) {
        const x = i * cell;
        const isFigure = mask[j * cols + i] === 1;
        const over = warpOver(isFigure ? figure : ground, i, j);

        let warpColor: string;
        let weftColor: string;
        if (isFigure || threads === "figure") {
          warpColor = lot.figureWarp;
          weftColor = lot.figureWeft;
        } else if (threads === "shot") {
          warpColor = lot.groundWarp;
          weftColor = lot.figureWeft;
        } else {
          warpColor = lot.groundWarp;
          weftColor = lot.groundWeft;
        }

        if (over) {
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, cell, cell - 2);
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, cell - 2, cell);
        } else {
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, cell - 2, cell);
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, cell, cell - 2);
        }
      }
    }

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      if (w === 0 || h === 0) return;

      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      mask = buildMask(w, h);

      ctx!.fillStyle = lot.paper;
      ctx!.fillRect(0, 0, w, h);

      if (!animate || reduced) {
        for (let j = 0; j < rows; j++) drawRow(j);
        return;
      }

      let woven = 0;
      const perFrame = Math.max(2, Math.ceil(rows / 80));
      const weave = () => {
        if (cancelled) return;
        for (let k = 0; k < perFrame && woven < rows; k++) drawRow(woven++);
        if (woven < rows) raf = requestAnimationFrame(weave);
      };
      raf = requestAnimationFrame(weave);
    }

    // Measuring the mask before the webfont lands would size the words
    // against the fallback face.
    if (text && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) setup();
      });
    } else {
      setup();
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        cancelAnimationFrame(raf);
        setup();
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [lot, text, cell, ground, figure, threads, animate]);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
