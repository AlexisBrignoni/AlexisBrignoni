import { archivo, bodoni } from "@/lib/concept-fonts";
import { LoomAtelier } from "@/components/concepts/loom-atelier";

export const metadata = { title: "Concept — Loom" };

/**
 * CONCEPT 01 — LOOM
 *
 * Archivo is loaded for the canvas only: heavy grotesque letterforms survive
 * being resolved down to 7px thread crossings, where a fine serif would fall
 * apart. Bodoni Moda carries every word you actually read.
 */
export default function LoomConcept() {
  return (
    <div className={`${archivo.variable} ${bodoni.variable}`}>
      <LoomAtelier />
    </div>
  );
}
