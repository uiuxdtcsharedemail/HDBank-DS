import { notFound } from "next/navigation";
import {
  TOKEN_CATEGORIES,
  TokenCategoryPage,
  type TokenCategory,
  type TokenTab,
} from "@/components/tokens/token-category-page";

export function generateStaticParams() {
  return TOKEN_CATEGORIES.map((category) => ({ category }));
}

export default async function TokenPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const [{ category }, { tab }] = await Promise.all([params, searchParams]);

  if (!TOKEN_CATEGORIES.includes(category as TokenCategory)) {
    notFound();
  }

  const activeTab: TokenTab = tab === "code" ? "code" : "usage";

  return (
    <TokenCategoryPage
      category={category as TokenCategory}
      tab={activeTab}
    />
  );
}
