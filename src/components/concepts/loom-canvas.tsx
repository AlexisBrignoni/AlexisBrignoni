"use client";

import { useEffect, useRef } from "react";

/**
 * LOOM — the name woven into cloth.
 *
 * A plain-weave textile is drawn cell by cell: warp threads run vertically,
 * weft horizontally, and at every intersection one passes over the other.
 * Where a cell falls inside the text mask, the thread colours change — so
 * "ALEXIS BRIGNONI" isn't drawn on top of the cloth, it's woven into it, the
 * way a jacquard carries a pattern.
 *
 * Performance note: ~20k cells is far too many to repaint every frame, so the
 * canvas is never cleared. Weft rows are drawn once, a few per frame, exactly
 * like a shuttle passing — the reveal animation and the render are the same
 * operation. Afterwards only a narrow band is ever repainted.
 */

const CELL = 7; // px per thread crossing
const GROUND_WARP = "#221E1B";
const GROUND_WEFT = "#191614";
const FIGURE_WARP = "#EFE6D8"; // raw linen
const FIGURE_WEFT = "#C0492C"; // madder
const SHUTTLE = "#F0C9A0";

export function LoomCanvas({ lines }: { lines: [string, string] }) {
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

    /** Render the two words to an offscreen canvas and keep a 1-bit mask. */
    function buildMask(w: number, h: number) {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return new Uint8Array(cols * rows);

      octx.fillStyle = "#000";
      octx.fillRect(0, 0, w, h);

      const TRACK = 0.06; // tracking as a fraction of the font size
      const font = (s: number) =>
        `800 ${s}px "Archivo", "Arial Black", sans-serif`;

      /** Width of a tracked-out line at a given size. */
      const lineWidth = (text: string, s: number) => {
        octx.font = font(s);
        const chars = [...text];
        return (
          chars.reduce((a, c) => a + octx.measureText(c).width, 0) +
          s * TRACK * (chars.length - 1)
        );
      };

      // Fit to the viewport by measuring rather than guessing at an average
      // glyph width — the guess is what pushed BRIGNONI off both edges.
      let size = h * 0.34;
      const target = w * 0.84;
      const widest = Math.max(lineWidth(lines[0], size), lineWidth(lines[1], size));
      if (widest > target) size = Math.floor((size * target) / widest);

      octx.fillStyle = "#fff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.font = font(size);
      // Tracking-out by drawing per character keeps the words airy enough
      // that the weave stays legible inside the letterforms.
      drawTracked(octx, lines[0], w / 2, h / 2 - size * 0.52, size * TRACK);
      drawTracked(octx, lines[1], w / 2, h / 2 + size * 0.52, size * TRACK);

      const px = octx.getImageData(0, 0, w, h).data;
      const out = new Uint8Array(cols * rows);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          // Sample the centre of each thread crossing.
          const x = Math.min(w - 1, Math.floor(i * CELL + CELL / 2));
          const y = Math.min(h - 1, Math.floor(j * CELL + CELL / 2));
          out[j * cols + i] = px[(y * w + x) * 4] > 128 ? 1 : 0;
        }
      }
      return out;
    }

    function drawTracked(
      c: CanvasRenderingContext2D,
      text: string,
      cx: number,
      cy: number,
      tracking: number,
    ) {
      const widths = [...text].map((ch) => c.measureText(ch).width);
      const total =
        widths.reduce((a, b) => a + b, 0) + tracking * (text.length - 1);
      let x = cx - total / 2;
      [...text].forEach((ch, i) => {
        c.fillText(ch, x + widths[i] / 2, cy);
        x += widths[i] + tracking;
      });
    }

    /** One weft row: for each crossing, decide which thread is on top. */
    function drawRow(j: number) {
      const y = j * CELL;
      for (let i = 0; i < cols; i++) {
        const x = i * CELL;
        const figure = mask[j * cols + i] === 1;
        const warpOver = (i + j) % 2 === 0;

        const warpColor = figure ? FIGURE_WARP : GROUND_WARP;
        const weftColor = figure ? FIGURE_WEFT : GROUND_WEFT;

        // Under-thread first, over-thread second — that overlap *is* the weave.
        if (warpOver) {
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, CELL, CELL - 2);
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, CELL - 2, CELL);
        } else {
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, CELL - 2, CELL);
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, CELL, CELL - 2);
        }
      }
    }

    /** Repaint a row with a brighter weft — the travelling shuttle. */
    function drawShuttleRow(j: number, intensity: number) {
      if (j < 0 || j >= rows) return;
      const y = j * CELL;
      for (let i = 0; i < cols; i++) {
        const x = i * CELL;
        const figure = mask[j * cols + i] === 1;
        const warpOver = (i + j) % 2 === 0;
        const weftColor = mix(
          figure ? FIGURE_WEFT : GROUND_WEFT,
          SHUTTLE,
          intensity,
        );
        const warpColor = figure ? FIGURE_WARP : GROUND_WARP;
        if (warpOver) {
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, CELL, CELL - 2);
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, CELL - 2, CELL);
        } else {
          ctx!.fillStyle = warpColor;
          ctx!.fillRect(x + 1, y, CELL - 2, CELL);
          ctx!.fillStyle = weftColor;
          ctx!.fillRect(x, y + 1, CELL, CELL - 2);
        }
      }
    }

    function mix(a: string, b: string, t: number) {
      const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
      const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
      const p = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
      return `rgb(${p[0]},${p[1]},${p[2]})`;
    }

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      mask = buildMask(w, h);

      ctx!.fillStyle = "#0B0A09";
      ctx!.fillRect(0, 0, w, h);

      if (reduced) {
        for (let j = 0; j < rows; j++) drawRow(j);
        return;
      }

      // Weave in, then hand off to the shuttle loop.
      let woven = 0;
      const perFrame = Math.max(2, Math.ceil(rows / 90));

      const weave = () => {
        if (cancelled) return;
        for (let k = 0; k < perFrame && woven < rows; k++) drawRow(woven++);
        if (woven < rows) {
          raf = requestAnimationFrame(weave);
        } else {
          startShuttle();
        }
      };
      raf = requestAnimationFrame(weave);
    }

    /**
     * A soft band that travels down the cloth on a long loop. Each frame it
     * repaints only the handful of rows it covers, plus the rows it just
     * left — so the cost is a few hundred rects, not twenty thousand.
     */
    function startShuttle() {
      // Wide and faint: at BAND 9 / intensity 0.5 the band had visible hard
      // edges and read as a rendering artefact rather than a sheen.
      const BAND = 22;
      const PERIOD = 900; // frames for a full pass
      let f = 0;
      let prev = -1;

      const step = () => {
        if (cancelled) return;
        const head = Math.floor(((f % PERIOD) / PERIOD) * (rows + BAND * 2)) - BAND;

        if (prev >= 0 && prev !== head) {
          // Restore the rows the band has moved past.
          for (let j = prev - BAND; j <= prev + BAND; j++) {
            if (j < head - BAND || j > head + BAND) {
              if (j >= 0 && j < rows) drawRow(j);
            }
          }
        }

        for (let d = -BAND; d <= BAND; d++) {
          const j = head + d;
          if (j < 0 || j >= rows) continue;
          // Cosine falloff so both edges of the band reach zero smoothly.
          const t = Math.abs(d) / BAND;
          const falloff = 0.5 * (1 + Math.cos(Math.PI * t));
          drawShuttleRow(j, falloff * falloff * 0.2);
        }

        prev = head;
        f++;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    // The mask is measured in Archivo. Building it before the webfont lands
    // would size and track the words against the fallback face.
    if (document.fonts?.ready) {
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
  }, [lines]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      // The words are in the DOM as a heading too — see the page — so the
      // canvas is purely presentational.
      aria-hidden
    />
  );
}
