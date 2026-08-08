import { Archivo, Syne } from "next/font/google";

/**
 * Fonts used only by the concept explorations in /concepts.
 *
 * Applied as className on the concept page root rather than on <body>, so
 * the real site never pays for them.
 */

/** Technical grotesque — wide weight range, good at industrial-label scale. */
export const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

/** Quirky geometric with real fashion-graphics attitude at heavy weights. */
export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
});
