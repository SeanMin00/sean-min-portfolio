import { HomePage } from "@/components/home-page";
import type { RoleKey } from "@/types/portfolio";

type PortfolioPageProps = {
  searchParams: Promise<{
    view?: string;
  }>;
};

function normalizeRole(view?: string): RoleKey {
  if (view === "data" || view === "finance" || view === "product") {
    return view;
  }

  return "all";
}

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const { view } = await searchParams;

  return <HomePage initialRole={normalizeRole(view)} />;
}
