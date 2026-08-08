import { Archivo, Bodoni_Moda, Courier_Prime, Syne } from "next/font/google";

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

/**
 * Didone — the couture-magazine face. Extreme stroke contrast and fine hairs
 * that need real size to work, which suits a page built around whitespace.
 * Optical sizing keeps the hairlines from vanishing at body scale.
 */
export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-bodoni",
});

/**
 * Typewriter. Not a code mono — the letterforms carry ribbon-and-platen
 * history, which is the entire point when the page is pretending to be a
 * catalogue card.
 */
export const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-courier",
});

/** Quirky geometric with real fashion-graphics attitude at heavy weights. */
export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
});
