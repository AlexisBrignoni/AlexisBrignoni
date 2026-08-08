/**
 * DYE LOTS
 *
 * The colour story. Every palette is a real historical dyestuff, with the
 * colours it actually yields on protein fibre — madder root gives rose, not
 * fire-engine red; cochineal gives that blue-cast crimson-pink; weld gives a
 * soft green-gold. Choosing the site's palette from the dye garden rather
 * than from a colour picker is the whole point: it's feminine because these
 * are the great historical reds and pinks, not because pink was assigned.
 *
 * A dye lot replaces the usual light/dark toggle.
 */

export interface DyeLot {
  id: string;
  index: string;
  /** Common name, shown in the switcher. */
  name: string;
  /** Botanical binomial — used once, as a caption. */
  latin: string;
  /** Page ground. */
  paper: string;
  /** Ground cloth threads — tone-on-tone, nearly invisible on their own. */
  groundWarp: string;
  groundWeft: string;
  /** Figure threads. Kept close to the ground: damask reads by structure. */
  figureWarp: string;
  figureWeft: string;
  ink: string;
  inkSoft: string;
  accent: string;
  rule: string;
}

export const dyeLots: DyeLot[] = [
  {
    id: "madder",
    index: "01",
    name: "Madder Root",
    latin: "Rubia tinctorum",
    paper: "#F8F1EC",
    groundWarp: "#EFE1D8",
    groundWeft: "#E6D3C8",
    figureWarp: "#E0A69C",
    figureWeft: "#C0716F",
    ink: "#3B2530",
    inkSoft: "#8A6E72",
    accent: "#A8455C",
    rule: "rgba(59,37,48,.16)",
  },
  {
    id: "cochineal",
    index: "02",
    name: "Cochineal",
    latin: "Dactylopius coccus",
    paper: "#F9EEEF",
    groundWarp: "#F0DBDE",
    groundWeft: "#E7CCD1",
    figureWarp: "#DB9CAA",
    figureWeft: "#A93E5B",
    ink: "#341F2A",
    inkSoft: "#8B6773",
    accent: "#97304C",
    rule: "rgba(52,31,42,.16)",
  },
  {
    id: "indigo",
    index: "03",
    name: "Indigo",
    latin: "Indigofera tinctoria",
    paper: "#EFF1F4",
    groundWarp: "#DEE3EA",
    groundWeft: "#D2D9E3",
    figureWarp: "#93A5BF",
    figureWeft: "#3D5477",
    ink: "#1E2836",
    inkSoft: "#697687",
    accent: "#35486B",
    rule: "rgba(30,40,54,.16)",
  },
  {
    id: "weld",
    index: "04",
    name: "Weld & Madder",
    latin: "Reseda luteola",
    paper: "#FAF4E8",
    groundWarp: "#F1E6CE",
    groundWeft: "#E9DABC",
    figureWarp: "#DCBB77",
    figureWeft: "#B5734A",
    ink: "#3A2E20",
    inkSoft: "#8A775E",
    accent: "#B0663F",
    rule: "rgba(58,46,32,.16)",
  },
];

export const defaultLot = dyeLots[0];
