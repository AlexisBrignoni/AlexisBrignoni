/**
 * Minimal class joiner. Deliberately not clsx/tailwind-merge — this site has
 * no conflicting-class problem worth a dependency for.
 */
export function cn(
  ...classes: (string | false | null | undefined)[]
): string {
  return classes.filter(Boolean).join(" ");
}

/** "01", "02" … for editorial section numbering. */
export function ordinal(n: number): string {
  return String(n + 1).padStart(2, "0");
}
