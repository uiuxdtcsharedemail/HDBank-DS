"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/**
 * Split out as a client component purely so the layout around it can stay a
 * server component — `usePathname` is all that needs the client boundary.
 */
export function LabNavLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-8 px-8 py-8 transition-colors",
        active ? "bg-brand-solid-red/8" : "hover:bg-neutral-200",
      )}
    >
      <span
        className={cn(
          "text-subheadline",
          active
            ? "font-semibold text-brand-solid-red"
            : "font-medium text-neutral-800",
        )}
      >
        {label}
      </span>
    </Link>
  );
}
