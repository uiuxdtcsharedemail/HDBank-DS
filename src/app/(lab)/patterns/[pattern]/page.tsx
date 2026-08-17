import { notFound } from "next/navigation";
import { PatternPage } from "@/components/patterns/pattern-page";
import {
  getPattern,
  isPatternSlug,
  PATTERNS,
} from "@/patterns/registry";

export function generateStaticParams() {
  return PATTERNS.map(({ slug }) => ({ pattern: slug }));
}

export default async function PatternDetailPage({
  params,
}: {
  params: Promise<{ pattern: string }>;
}) {
  const { pattern } = await params;

  if (!isPatternSlug(pattern)) {
    notFound();
  }

  return <PatternPage title={getPattern(pattern).title} />;
}
