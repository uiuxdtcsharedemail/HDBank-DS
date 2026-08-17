"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { COMPONENTS } from "@/components/registry";
import { PATTERNS } from "@/patterns/registry";
import { cn } from "@/lib/cn";
import packageJson from "../../../package.json";
import { LabNavLink } from "./nav-link";

type NavGroup = "foundations" | "components" | "patterns";

const FOUNDATIONS = [
  { href: "/tokens/color", label: "Color" },
  { href: "/tokens/typography", label: "Typography" },
  { href: "/tokens/spacing", label: "Spacing" },
  { href: "/tokens/radius", label: "Radius" },
  { href: "/tokens/elevation", label: "Elevation" },
  { href: "/icons", label: "Icons" },
];

function groupForPath(pathname: string): NavGroup {
  if (pathname.startsWith("/dev/")) return "components";
  if (pathname.startsWith("/patterns/")) return "patterns";
  return "foundations";
}

export function LabSidebarNav() {
  const pathname = usePathname();
  const [manualState, setManualState] = useState<{
    pathname: string;
    expanded: NavGroup | null;
  }>(() => ({ pathname, expanded: groupForPath(pathname) }));
  const expanded =
    manualState.pathname === pathname
      ? manualState.expanded
      : groupForPath(pathname);

  const toggle = (group: NavGroup) => {
    setManualState({
      pathname,
      expanded: expanded === group ? null : group,
    });
  };

  return (
    <nav className="flex min-h-full flex-col gap-12 p-12 md:gap-20 md:p-20">
      <Link href="/" className="hidden flex-col gap-2 md:flex">
        <span className="text-overline font-semibold text-brand-solid-red">
          DESIGN SYSTEM
        </span>
        <span className="text-body font-semibold text-neutral-1000">
          Đi HDBank DS
        </span>
      </Link>

      <div className="flex gap-4 overflow-x-auto md:hidden">
        <GroupButton
          label="Patterns"
          expanded={expanded === "patterns"}
          onClick={() => toggle("patterns")}
        />
        <GroupButton
          label="Foundations"
          expanded={expanded === "foundations"}
          onClick={() => toggle("foundations")}
        />
        <GroupButton
          label={`Components · ${COMPONENTS.length}`}
          expanded={expanded === "components"}
          onClick={() => toggle("components")}
        />
      </div>

      <div className="flex gap-4 overflow-x-auto md:hidden">
        {expanded ? <GroupLinks group={expanded} /> : null}
      </div>

      <div className="hidden flex-col gap-8 md:flex">
        <DesktopGroup
          group="patterns"
          label="Patterns"
          expanded={expanded === "patterns"}
          onToggle={toggle}
        />
        <DesktopGroup
          group="foundations"
          label="Foundations"
          expanded={expanded === "foundations"}
          onToggle={toggle}
        />
        <DesktopGroup
          group="components"
          label={`Components · ${COMPONENTS.length}`}
          expanded={expanded === "components"}
          onToggle={toggle}
        />
      </div>

      <p className="mt-auto hidden pt-12 text-caption2 text-neutral-500 md:block">
        v{packageJson.version}
      </p>
    </nav>
  );
}

function DesktopGroup({
  group,
  label,
  expanded,
  onToggle,
}: {
  group: NavGroup;
  label: string;
  expanded: boolean;
  onToggle: (group: NavGroup) => void;
}) {
  return (
    <section className="flex flex-col gap-4">
      <GroupButton
        label={label}
        expanded={expanded}
        onClick={() => onToggle(group)}
      />
      {expanded ? (
        <div className="flex flex-col gap-2 pl-4">
          <GroupLinks group={group} />
        </div>
      ) : null}
    </section>
  );
}

function GroupButton({
  label,
  expanded,
  onClick,
}: {
  label: string;
  expanded: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center justify-between gap-8 rounded-8 px-8 py-8 text-left text-caption1 font-semibold transition-colors md:w-full",
        expanded
          ? "bg-neutral-200 text-neutral-1000"
          : "text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900",
      )}
    >
      <span>{label}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "h-16 w-16 shrink-0 fill-current transition-transform",
          expanded ? "rotate-0" : "-rotate-90",
        )}
      >
        {/* Google Material Icons: expand_more */}
        <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
      </svg>
    </button>
  );
}

function GroupLinks({ group }: { group: NavGroup }) {
  if (group === "foundations") {
    return FOUNDATIONS.map((item) => (
      <LabNavLink key={item.href} href={item.href} label={item.label} />
    ));
  }

  if (group === "components") {
    return COMPONENTS.map((component) => (
      <LabNavLink
        key={component.slug}
        href={`/dev/${component.slug}`}
        label={component.name}
      />
    ));
  }

  return PATTERNS.map((pattern) => (
    <LabNavLink
      key={pattern.slug}
      href={`/patterns/${pattern.slug}`}
      label={pattern.title}
    />
  ));
}
