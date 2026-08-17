"use client";

import { Avatar, type AvatarSize, type ZodiacAnimal } from "@/components/ui/avatar";

const SIZES: AvatarSize[] = ["large", "medium", "normal", "small", "xsmall"];

const ZODIACS: ZodiacAnimal[] = [
  "mouse",
  "buffalo",
  "tiger",
  "cat",
  "dragon",
  "snake",
  "horse",
  "goat",
  "monkey",
  "rooster",
  "dog",
  "pig",
];

// 1x1 solid-colour PNG data URI — stands in for a real photo without making
// an external request (not allowed in this preview).
const SOLID_BLOCK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23DA2128"/></svg>'.replace(
      /%23/g,
      "#",
    ),
  );

export default function AvatarDevPage() {
  return (
    <main className="mx-auto flex w-full max-w-[900px] flex-col gap-40 px-24 py-40">
      <h1 className="text-title2 font-semibold">Avatar</h1>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Placeholder (Figma Type=Empty) — no fill, no border, person icon
        </h2>
        <div className="flex flex-wrap items-end gap-24 rounded-12 bg-neutral-100 p-16">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} variant="placeholder" aria-label="No avatar set" />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Photo (Figma Type=User) — circular image, graceful fallback on error
        </h2>
        <p className="text-caption1 text-neutral-600">
          No external image requests in this preview — a solid-colour SVG data
          URI stands in for a photo.
        </p>
        <div className="flex flex-wrap items-end gap-24 rounded-12 bg-neutral-100 p-16">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} src={SOLID_BLOCK} alt="Nguyễn Văn A" />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Initials (not a Figma Type — added for the src fallback chain)
        </h2>
        <div className="flex flex-wrap items-end gap-24 rounded-12 bg-neutral-100 p-16">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} variant="initials" initials="ĐH" />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Bank (Figma Type=Bank) — Neutral/3 border, swappable logo slot
        </h2>
        <div className="flex flex-wrap items-end gap-24 rounded-12 bg-neutral-100 p-16">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} variant="bank" aria-label="HDBank" />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Zodiac (Figma Type=Zodiac) — Orange/1 fill + white ring, 12 animals
        </h2>
        <div className="flex flex-wrap items-end gap-24 rounded-12 bg-neutral-100 p-16">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} variant="zodiac" aria-label="Zodiac: mouse" />
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-16 rounded-12 bg-neutral-100 p-16">
          {ZODIACS.map((z) => (
            <Avatar key={z} size="normal" variant="zodiac" zodiac={z} aria-label={`Zodiac: ${z}`} />
          ))}
        </div>
      </section>
    </main>
  );
}
