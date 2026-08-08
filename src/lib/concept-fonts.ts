import {
  Anton,
  Archivo,
  Bodoni_Moda,
  Caveat,
  Courier_Prime,
  Oswald,
  Rajdhani,
  Silkscreen,
  Syne,
} from "next/font/google";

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

/**
 * A genuine bitmap face. Used only for OS chrome — menu bar, window titles —
 * where it does more to say "old GUI" than any amount of bevel drawing.
 * Never for body copy; it is unreadable in quantity.
 */
export const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-silkscreen",
});

/** Handwriting — for the shelf-talker card in the bookshop. */
export const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

/** Squarish, slightly technical — the default vernacular of game HUDs. */
export const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-rajdhani",
});

/** Heavy condensed — film title treatments. */
export const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

/**
 * Condensed. Stands in for the compressed grotesques used in a film billing
 * block — that squashed all-caps credit slab at the bottom of a one-sheet.
 */
export const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

/** Quirky geometric with real fashion-graphics attitude at heavy weights. */
export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
});
