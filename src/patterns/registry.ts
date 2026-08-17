export const PATTERNS = [
  { slug: "common-actions", title: "Common actions" },
  { slug: "navigation", title: "Navigation" },
  { slug: "notifications", title: "Notifications" },
  { slug: "overflow-content", title: "Overflow content" },
  { slug: "status-indicators", title: "Status indicators" },
] as const;

export type PatternSlug = (typeof PATTERNS)[number]["slug"];

export function isPatternSlug(value: string): value is PatternSlug {
  return PATTERNS.some((pattern) => pattern.slug === value);
}

export function getPattern(slug: PatternSlug) {
  return PATTERNS.find((pattern) => pattern.slug === slug)!;
}
