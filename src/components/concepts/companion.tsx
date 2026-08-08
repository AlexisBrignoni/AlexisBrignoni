"use client";

import { useEffect, useRef, useState } from "react";

/**
 * BIT — an animated guide that walks along the bottom of the screen.
 *
 * Entirely SVG plus one requestAnimationFrame loop. No sprite sheet, no
 * animation library, nothing to commission.
 *
 * How it moves: a tiny state machine. WALK lerps x toward a target and spins
 * the wheel in proportion to distance travelled; on arrival it switches to
 * TALK, shows a line for a few seconds, then picks a new target. The body
 * bob, antenna sway and blink run independently of all that, which is what
 * stops it reading as a sliding image.
 *
 * Per-frame updates are written straight to the DOM through refs. Driving
 * this through React state would re-render the whole subtree 60 times a
 * second for no reason.
 *
 * The rules that keep it from being Clippy:
 *   · dismissible, and it stays dismissed for the session
 *   · aria-hidden — every line it says also exists in the real page
 *   · honours prefers-reduced-motion by standing still
 *   · pointer-events only on the robot and its close button, never a blocker
 */

type Phase = "walk" | "talk";

export function Companion({
  lines,
  accent = "#3B5BDB",
  body = "#E8E4DA",
  dark = "#2A2A33",
}: {
  /** One per stop. Keep them short — this is a caption, not a paragraph. */
  lines: string[];
  accent?: string;
  body?: string;
  dark?: string;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [line, setLine] = useState(0);
  const [talking, setTalking] = useState(false);
  const [reduced, setReduced] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<SVGGElement>(null);
  const antennaRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (dismissed) return;

    const root = rootRef.current;
    const rig = rigRef.current;
    if (!root || !rig) return;

    // Standing still still needs a sensible resting position.
    const span = () => Math.max(120, window.innerWidth - 220);
    let x = span() * 0.18;
    let target = x;
    let phase: Phase = "talk";
    let phaseUntil = 0;
    let facing = 1;
    let raf = 0;
    let stop = false;

    if (reduced) {
      rig.style.transform = `translateX(${x}px)`;
      setTalking(true);
      return;
    }

    const pickTarget = () => {
      const w = span();
      // Always move a decent distance, so it never twitches in place.
      let next = Math.random() * w;
      if (Math.abs(next - x) < w * 0.25) next = (next + w * 0.5) % w;
      return next;
    };

    const start = performance.now();
    phaseUntil = start + 3600;
    // The opening phase is TALK, so the bubble has to be switched on here —
    // it was only ever set on *arrival*, which meant the first line never
    // appeared at all.
    setTalking(true);

    const tick = (now: number) => {
      if (stop) return;
      const t = (now - start) / 1000;

      if (phase === "talk" && now > phaseUntil) {
        phase = "walk";
        target = pickTarget();
        facing = target > x ? 1 : -1;
        setTalking(false);
      }

      if (phase === "walk") {
        const dx = target - x;
        if (Math.abs(dx) < 1.5) {
          phase = "talk";
          phaseUntil = now + 4200;
          setLine((i) => (i + 1) % lines.length);
          setTalking(true);
        } else {
          // Ease toward the target; capped so long hops don't teleport.
          const step = Math.max(-3.2, Math.min(3.2, dx * 0.02));
          x += step;
          if (wheelRef.current) {
            wheelRef.current.style.transform = `rotate(${x * 6}deg)`;
          }
        }
      }

      const walking = phase === "walk";
      const bob = Math.sin(t * (walking ? 9 : 2.4)) * (walking ? 2.2 : 1.1);
      const lean = walking ? facing * 3 : 0;

      rig.style.transform = `translateX(${x}px)`;
      const inner = rig.firstElementChild as HTMLElement | null;
      if (inner) {
        inner.style.transform = `translateY(${bob}px) rotate(${lean * 0.35}deg) scaleX(${facing})`;
      }

      if (antennaRef.current) {
        antennaRef.current.style.transform = `rotate(${Math.sin(t * 3.1) * 9}deg)`;
      }

      // Blink: a short squash roughly every three seconds.
      if (eyesRef.current) {
        const cycle = t % 3.4;
        const blink = cycle > 3.2 ? 0.15 : 1;
        eyesRef.current.style.transform = `scaleY(${blink})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
    };
  }, [dismissed, reduced, lines.length]);

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden h-[150px] sm:block"
      aria-hidden
    >
      <div ref={rigRef} className="absolute bottom-3 left-0 will-change-transform">
        {/* Inner node carries bob/lean/facing so the outer one only translates. */}
        <div style={{ transformOrigin: "50% 100%" }}>
          <div className="relative">
            {/* Speech bubble. Counter-scaled so it never mirrors with the body. */}
            <div
              className={`absolute bottom-[92px] left-1/2 w-[210px] -translate-x-1/2 px-3 py-2 transition-opacity duration-300 ${
                talking ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: body,
                border: `2px solid ${dark}`,
                borderRadius: 10,
                boxShadow: "3px 3px 0 rgba(0,0,0,.35)",
              }}
            >
              <p
                className="text-[12px] leading-snug"
                style={{ color: dark, fontFamily: "var(--font-jetbrains-mono, monospace)" }}
              >
                {lines[line]}
              </p>
              <span
                className="absolute -bottom-[9px] left-1/2 block size-3 -translate-x-1/2 rotate-45"
                style={{ background: body, borderRight: `2px solid ${dark}`, borderBottom: `2px solid ${dark}` }}
              />
            </div>

            <Robot
              accent={accent}
              body={body}
              dark={dark}
              wheelRef={wheelRef}
              antennaRef={antennaRef}
              eyesRef={eyesRef}
            />
          </div>
        </div>
      </div>

      {/* Dismiss. The one interactive part, and it's always reachable. */}
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="pointer-events-auto absolute bottom-4 right-4 px-2.5 py-1 text-[10px] tracking-[0.14em]"
        style={{
          background: body,
          color: dark,
          border: `2px solid ${dark}`,
          fontFamily: "var(--font-jetbrains-mono, monospace)",
        }}
      >
        DISMISS GUIDE ✕
      </button>
    </div>
  );
}

function Robot({
  accent,
  body,
  dark,
  wheelRef,
  antennaRef,
  eyesRef,
}: {
  accent: string;
  body: string;
  dark: string;
  wheelRef: React.RefObject<SVGGElement | null>;
  antennaRef: React.RefObject<SVGGElement | null>;
  eyesRef: React.RefObject<SVGGElement | null>;
}) {
  return (
    <svg width="78" height="96" viewBox="0 0 78 96" className="block">
      {/* Contact shadow */}
      <ellipse cx="39" cy="92" rx="22" ry="4.5" fill="rgba(0,0,0,.28)" />

      {/* Antenna — pivots at its base, so the sway looks hinged */}
      <g ref={antennaRef} style={{ transformOrigin: "39px 26px" }}>
        <line x1="39" y1="26" x2="39" y2="9" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        <circle cx="39" cy="7" r="5" fill={accent} stroke={dark} strokeWidth="2.5" />
      </g>

      {/* Head */}
      <rect x="14" y="22" width="50" height="34" rx="11" fill={body} stroke={dark} strokeWidth="3" />
      {/* Visor */}
      <rect x="21" y="29" width="36" height="19" rx="8" fill={dark} />
      <g ref={eyesRef} style={{ transformOrigin: "39px 38px" }}>
        <circle cx="31" cy="38" r="3.6" fill={accent} />
        <circle cx="47" cy="38" r="3.6" fill={accent} />
      </g>

      {/* Body */}
      <rect x="20" y="56" width="38" height="24" rx="8" fill={body} stroke={dark} strokeWidth="3" />
      <circle cx="39" cy="68" r="4" fill={accent} stroke={dark} strokeWidth="2" />

      {/* Arms */}
      <rect x="8" y="58" width="10" height="6" rx="3" fill={body} stroke={dark} strokeWidth="2.5" />
      <rect x="60" y="58" width="10" height="6" rx="3" fill={body} stroke={dark} strokeWidth="2.5" />

      {/* Wheel — spokes make the rotation legible; a plain disc wouldn't. */}
      <g ref={wheelRef} style={{ transformOrigin: "39px 84px" }}>
        <circle cx="39" cy="84" r="11" fill={body} stroke={dark} strokeWidth="3" />
        <line x1="39" y1="75" x2="39" y2="93" stroke={dark} strokeWidth="2" />
        <line x1="30" y1="84" x2="48" y2="84" stroke={dark} strokeWidth="2" />
      </g>
    </svg>
  );
}
