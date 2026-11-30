// Joins class names, skipping empty values. Consumer classes are appended last (library-conventions).
export function joinClasses(
  ...parts: (string | false | null | undefined)[]
): string {
  return parts.filter(Boolean).join(" ");
}
