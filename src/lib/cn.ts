import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must be taught this design system's scales.
 *
 * Its stock config assumes Tailwind's default theme, which `tokens.css` replaces
 * wholesale. Left unconfigured it classifies `text-body` as a *text colour*
 * (any unrecognised `text-*` value falls through to that group), so
 * `cn("text-body", "text-neutral-600")` would drop the font size and keep only the
 * colour — silently, with no error. Declaring the real scales keeps font size and
 * colour in separate groups where they belong.
 */

const SEMANTIC_HUES = ["red", "orange", "yellow", "green", "blue", "purple"];
const INTENSITIES = Array.from({ length: 10 }, (_, i) => (i + 1) * 100);

const COLORS = [
  "transparent",
  "current",
  "press-overlay",
  "overlay-tooltip",
  "brand-solid-red",
  "brand-solid-orange",
  "brand-solid-yellow",
  "brand-solid-black",
  "brand-solid-white",
  ...INTENSITIES.map((intensity) => `neutral-${intensity}`),
  ...SEMANTIC_HUES.flatMap((hue) =>
    INTENSITIES.map((intensity) => `semantic-${hue}-${intensity}`),
  ),
];

const FONT_SIZES = [
  "large-title",
  "title2",
  "title3",
  "body",
  "subheadline",
  "caption1",
  "caption2",
  "overline",
];

const RADII = ["4", "8", "12", "16", "20", "24", "32", "full"];
const SHADOWS = ["1", "2", "3", "4", "5"];
const WEIGHTS = ["regular", "medium", "semibold", "bold"];

const twMerge = extendTailwindMerge({
  override: {
    theme: {
      color: COLORS,
      text: FONT_SIZES,
      radius: RADII,
      shadow: SHADOWS,
      "font-weight": WEIGHTS,
    },
  },
  extend: {
    classGroups: {
      // Custom @utility rules from tokens.css. Gradients set background-image, so
      // they belong with bg-image rather than the bg-color group.
      "bg-image": ["bg-brand-gradient-horizontal", "bg-brand-gradient-vertical"],
      "text-shadow": ["text-shadow-on-image"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
