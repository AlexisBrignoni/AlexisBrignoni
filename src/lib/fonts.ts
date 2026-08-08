import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";

/**
 * Three voices, each with a job:
 *
 *  - Instrument Serif — display only. High stroke contrast, generous
 *    counters; it's what makes the page read as editorial rather than SaaS.
 *    Never set it below ~1.25rem, it falls apart at text sizes.
 *
 *  - Inter — everything you actually read. Neutral on purpose; the serif is
 *    carrying the personality, so the body face should get out of the way.
 *
 *  - JetBrains Mono — metadata, section numbers, metrics, tags. This is the
 *    "data" half of the fashion/data pairing, and it's the detail that keeps
 *    an editorial layout from feeling like a wedding invitation.
 */

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  axes: ["opsz"],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const fontVariables = [
  instrumentSerif.variable,
  inter.variable,
  jetbrainsMono.variable,
].join(" ");
